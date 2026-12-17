using System.Diagnostics;
using System.Net;
using System.Net.Http.Json;
using System.Net.Sockets;
using System.Text.Json;
using DartGames.Api.Data;
using Microsoft.EntityFrameworkCore;
using Testcontainers.PostgreSql;

namespace DartGames.Api.Tests;

public sealed class ApiTests
{
    [Fact]
    public async Task AccountsAndClubsEnforceAuthenticationAndOwnership()
    {
        await using var database = new PostgreSqlBuilder("postgres:18-alpine")
            .WithDatabase("api_tests")
            .WithUsername("api_tests")
            .WithPassword(Guid.NewGuid().ToString("N"))
            .Build();
        await database.StartAsync();
        var options = new DbContextOptionsBuilder<DartGamesDbContext>().UseNpgsql(database.GetConnectionString()).Options;
        await using (var db = new DartGamesDbContext(options)) await db.Database.MigrateAsync();

        var listener = new TcpListener(IPAddress.Loopback, 0);
        listener.Start();
        var port = ((IPEndPoint)listener.LocalEndpoint).Port;
        listener.Stop();
        var project = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", "DartGames.Api", "DartGames.Api.csproj"));
        var configuration = Directory.GetParent(AppContext.BaseDirectory.TrimEnd(Path.DirectorySeparatorChar))!.Name;
        using var process = new Process
        {
            StartInfo = new ProcessStartInfo("dotnet")
            {
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true,
            }
        };
        foreach (var arg in new[] { "run", "--project", project, "--configuration", configuration, "--no-build", "--no-launch-profile", "--urls", $"http://127.0.0.1:{port}" })
            process.StartInfo.ArgumentList.Add(arg);
        process.StartInfo.Environment["ConnectionStrings__DefaultConnection"] = database.GetConnectionString();
        process.StartInfo.Environment["ASPNETCORE_ENVIRONMENT"] = "Development";
        var output = new System.Text.StringBuilder();
        process.OutputDataReceived += (_, e) => { if (e.Data is not null) lock (output) output.AppendLine(e.Data); };
        process.ErrorDataReceived += (_, e) => { if (e.Data is not null) lock (output) output.AppendLine(e.Data); };
        process.Start();
        process.BeginOutputReadLine();
        process.BeginErrorReadLine();
        try
        {
            using var alice = Client(port);
            using var bob = Client(port);
            using var bobOtherSession = Client(port);
            using var carol = Client(port);
            var ready = false;
            for (var i = 0; i < 80 && !ready && !process.HasExited; i++)
            {
                try { ready = (await alice.GetAsync("/health")).IsSuccessStatusCode; }
                catch (HttpRequestException) { await Task.Delay(250); }
            }
            Assert.True(ready, $"API failed to start: {output}");
            Assert.Equal(HttpStatusCode.Unauthorized, (await alice.GetAsync("/api/clubs")).StatusCode);
            using (var unverified = new HttpClient { BaseAddress = alice.BaseAddress })
                Assert.Equal(HttpStatusCode.BadRequest, (await unverified.PostAsJsonAsync("/api/account/login", new { email = "a@example.com", password = "Password1!" })).StatusCode);

            const string password = "Password1!";
            Assert.Equal(HttpStatusCode.Created, (await alice.PostAsJsonAsync("/api/account/register", new { email = "a@example.com", password })).StatusCode);
            Assert.Equal(HttpStatusCode.Created, (await bob.PostAsJsonAsync("/api/account/register", new { email = "b@example.com", password })).StatusCode);
            Assert.Equal(HttpStatusCode.Created, (await carol.PostAsJsonAsync("/api/account/register", new { email = "c@example.com", password })).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await alice.PostAsJsonAsync("/api/account/login", new { email = "a@example.com", password = "incorrect" })).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await alice.PostAsJsonAsync("/api/account/login", new { email = "a@example.com", password })).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await bob.PostAsJsonAsync("/api/account/login", new { email = "b@example.com", password })).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await bobOtherSession.PostAsJsonAsync("/api/account/login", new { email = "b@example.com", password })).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await carol.PostAsJsonAsync("/api/account/login", new { email = "c@example.com", password })).StatusCode);
            var concurrentClubs = await Task.WhenAll(
                carol.PostAsJsonAsync("/api/clubs", new { name = "Concurrent one" }),
                carol.PostAsJsonAsync("/api/clubs", new { name = "Concurrent two" }));
            Assert.Single(concurrentClubs, response => response.StatusCode == HttpStatusCode.Created);
            Assert.Single(concurrentClubs, response => response.StatusCode == HttpStatusCode.Conflict);

            var created = await alice.PostAsJsonAsync("/api/clubs", new { name = "First" });
            Assert.Equal(HttpStatusCode.Created, created.StatusCode);
            var club = await created.Content.ReadFromJsonAsync<JsonElement>();
            var id = club.GetProperty("id").GetGuid();
            var ownerId = club.GetProperty("ownerId").GetString();
            Assert.Equal(HttpStatusCode.Conflict, (await alice.PostAsJsonAsync("/api/clubs", new { name = "Duplicate" })).StatusCode);
            Assert.Equal(HttpStatusCode.Created, (await bob.PostAsJsonAsync("/api/clubs", new { name = "Second" })).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await alice.PostAsJsonAsync($"/api/clubs/{id}/members", new { email = "b@example.com" })).StatusCode);
            Assert.Equal(HttpStatusCode.Conflict, (await alice.PostAsJsonAsync($"/api/clubs/{id}/members", new { email = "b@example.com" })).StatusCode);
            var clubs = await bob.GetFromJsonAsync<JsonElement>("/api/clubs");
            Assert.Equal(2, clubs.GetArrayLength());
            var bobId = (await bob.GetFromJsonAsync<JsonElement>("/api/account/me")).GetProperty("id").GetString();
            Assert.Equal(HttpStatusCode.NotFound, (await bob.PutAsJsonAsync($"/api/clubs/{id}", new { name = "Unauthorized" })).StatusCode);
            Assert.Equal(HttpStatusCode.NotFound, (await bob.PostAsJsonAsync($"/api/clubs/{id}/members", new { email = "a@example.com" })).StatusCode);
            Assert.Equal(HttpStatusCode.NotFound, (await bob.DeleteAsync($"/api/clubs/{id}/members/{bobId}")).StatusCode);
            Assert.Equal(HttpStatusCode.Conflict, (await alice.DeleteAsync($"/api/clubs/{id}/members/{ownerId}")).StatusCode);
            Assert.Equal(HttpStatusCode.NoContent, (await alice.DeleteAsync($"/api/clubs/{id}/members/{bobId}")).StatusCode);
            Assert.Single((await bob.GetFromJsonAsync<JsonElement>("/api/clubs")).EnumerateArray());
            Assert.Equal(HttpStatusCode.OK, (await alice.PutAsJsonAsync($"/api/clubs/{id}", new { name = "Renamed" })).StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await alice.PutAsJsonAsync("/api/account/me", new { email = "new@example.com" })).StatusCode);
            Assert.Equal(HttpStatusCode.NoContent, (await alice.PostAsJsonAsync("/api/account/me/password", new { currentPassword = password, newPassword = "NewPassword2!" })).StatusCode);
            using var deleteAccount = new HttpRequestMessage(HttpMethod.Delete, "/api/account/me") { Content = JsonContent.Create(new { password = "NewPassword2!" }) };
            Assert.Equal(HttpStatusCode.Conflict, (await alice.SendAsync(deleteAccount)).StatusCode);
            Assert.Equal(HttpStatusCode.NoContent, (await alice.DeleteAsync($"/api/clubs/{id}")).StatusCode);
            using var deleteAfterClub = new HttpRequestMessage(HttpMethod.Delete, "/api/account/me") { Content = JsonContent.Create(new { password = "NewPassword2!" }) };
            Assert.Equal(HttpStatusCode.NoContent, (await alice.SendAsync(deleteAfterClub)).StatusCode);
            Assert.Equal(HttpStatusCode.NoContent, (await bob.PostAsync("/api/account/logout", null)).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await bob.GetAsync("/api/account/me")).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await bobOtherSession.GetAsync("/api/account/me")).StatusCode);
        }
        finally
        {
            if (!process.HasExited) process.Kill(entireProcessTree: true);
            await process.WaitForExitAsync();
        }
    }

    private static HttpClient Client(int port)
    {
        var client = new HttpClient(new HttpClientHandler { CookieContainer = new CookieContainer(), AllowAutoRedirect = false })
        {
            BaseAddress = new Uri($"http://127.0.0.1:{port}"),
        };
        client.DefaultRequestHeaders.Add("X-Requested-With", "DartGames");
        return client;
    }
}
