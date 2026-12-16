using DartGames.Api.Data;
using DartGames.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.Extensions.DependencyInjection;
using Npgsql;
using Testcontainers.PostgreSql;

namespace DartGames.Api.Tests;

public sealed class DatabaseTests : IAsyncLifetime
{
    private readonly PostgreSqlContainer _database = new PostgreSqlBuilder("postgres:18-alpine")
        .WithDatabase("dartgames_tests")
        .WithUsername("dartgames_tests")
        .WithPassword(Guid.NewGuid().ToString("N"))
        .Build();

    public async Task InitializeAsync()
    {
        await _database.StartAsync();
        await using var context = CreateContext();
        await context.Database.MigrateAsync();
    }

    public async Task DisposeAsync() => await _database.DisposeAsync();

    [Fact]
    public async Task LaneNumbersAreUniqueWithinAClubButCanBeReusedAcrossClubs()
    {
        var firstClub = new Club { Id = Guid.NewGuid(), Name = "First club" };
        var secondClub = new Club { Id = Guid.NewGuid(), Name = "Second club" };
        await using var context = CreateContext();
        context.Clubs.AddRange(firstClub, secondClub);
        context.DartLanes.AddRange(
            new DartLane { ClubId = firstClub.Id, Number = 1 },
            new DartLane { ClubId = secondClub.Id, Number = 1 });
        await context.SaveChangesAsync();

        context.DartLanes.Add(new DartLane { ClubId = firstClub.Id, Number = 1 });
        var error = await Assert.ThrowsAsync<DbUpdateException>(() => context.SaveChangesAsync());

        Assert.Equal(PostgresErrorCodes.UniqueViolation, Assert.IsType<PostgresException>(error.InnerException).SqlState);
    }

    [Fact]
    public async Task LaneNumbersMustBePositive()
    {
        await using var context = CreateContext();
        var club = new Club { Name = "Club" };
        context.DartLanes.Add(new DartLane { Club = club, Number = 0 });

        var error = await Assert.ThrowsAsync<DbUpdateException>(() => context.SaveChangesAsync());

        Assert.Equal(PostgresErrorCodes.CheckViolation, Assert.IsType<PostgresException>(error.InnerException).SqlState);
    }

    [Fact]
    public async Task AUserCanHaveOnlyOneMembershipPerClub()
    {
        var clubId = Guid.NewGuid();
        var userId = Guid.NewGuid().ToString();
        await using (var context = CreateContext())
        {
            context.Clubs.Add(new Club { Id = clubId, Name = "Club" });
            context.Users.Add(new ApplicationUser { Id = userId, UserName = "member" });
            context.ClubMemberships.Add(new ClubMembership { ClubId = clubId, UserId = userId });
            await context.SaveChangesAsync();
        }

        await using var duplicateContext = CreateContext();
        duplicateContext.ClubMemberships.Add(new ClubMembership { ClubId = clubId, UserId = userId });
        var error = await Assert.ThrowsAsync<DbUpdateException>(() => duplicateContext.SaveChangesAsync());

        Assert.Equal(PostgresErrorCodes.UniqueViolation, Assert.IsType<PostgresException>(error.InnerException).SqlState);
    }

    [Fact]
    public async Task IdentityStoresUsersAndVerifiesPasswords()
    {
        var services = new ServiceCollection();
        services.AddLogging();
        services.AddDbContext<DartGamesDbContext>(options =>
            options.UseNpgsql(_database.GetConnectionString()));
        services.AddIdentityCore<ApplicationUser>()
            .AddRoles<IdentityRole>()
            .AddEntityFrameworkStores<DartGamesDbContext>();

        await using var provider = services.BuildServiceProvider(validateScopes: true);
        await using var scope = provider.CreateAsyncScope();
        var users = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var roles = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();
        var user = new ApplicationUser { UserName = "member" };
        const string password = "Test-password-42!";

        var result = await users.CreateAsync(user, password);

        Assert.True(result.Succeeded, string.Join(", ", result.Errors.Select(error => error.Description)));
        Assert.NotEqual(password, user.PasswordHash);
        Assert.True(await users.CheckPasswordAsync(user, password));
        Assert.True((await roles.CreateAsync(new IdentityRole("TestRole"))).Succeeded);
        Assert.True((await users.AddToRoleAsync(user, "TestRole")).Succeeded);
        Assert.True(await users.IsInRoleAsync(user, "TestRole"));
    }

    [Fact]
    public async Task IdentityMigrationPreservesExistingUserAndRelatedRecords()
    {
        await using var context = CreateContext();
        var migrator = context.Database.GetService<IMigrator>();
        await migrator.MigrateAsync("20261216114330_InitialCreate");
        var userId = Guid.NewGuid();
        var clubId = Guid.NewGuid();
        await context.Database.ExecuteSqlInterpolatedAsync($"""
            INSERT INTO "AspNetUsers" ("Id", "UserName", "EmailConfirmed", "PhoneNumberConfirmed", "TwoFactorEnabled", "LockoutEnabled", "AccessFailedCount")
            VALUES ({userId}, 'member', false, false, false, false, 0);
            INSERT INTO "Clubs" ("Id", "Name") VALUES ({clubId}, 'Club');
            INSERT INTO "ClubMemberships" ("ClubId", "UserId", "Role") VALUES ({clubId}, {userId}, 'Member');
            INSERT INTO "AspNetUserClaims" ("UserId", "ClaimType", "ClaimValue") VALUES ({userId}, 'test', 'value');
            INSERT INTO "AspNetUserLogins" ("UserId", "LoginProvider", "ProviderKey") VALUES ({userId}, 'test', 'key');
            INSERT INTO "AspNetUserTokens" ("UserId", "LoginProvider", "Name", "Value") VALUES ({userId}, 'test', 'token', 'value');
            """);

        await migrator.MigrateAsync();
        var id = userId.ToString();
        Assert.NotNull(await context.Users.FindAsync(id));
        Assert.True(await context.ClubMemberships.AnyAsync(x => x.UserId == id && x.ClubId == clubId));
        Assert.True(await context.UserClaims.AnyAsync(x => x.UserId == id));
        Assert.True(await context.UserLogins.AnyAsync(x => x.UserId == id));
        Assert.True(await context.UserTokens.AnyAsync(x => x.UserId == id));

        await migrator.MigrateAsync("20261216114330_InitialCreate");
        await migrator.MigrateAsync();
        Assert.NotNull(await context.Users.FindAsync(id));
        Assert.True(await context.ClubMemberships.AnyAsync(x => x.UserId == id && x.ClubId == clubId));
    }

    private DartGamesDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<DartGamesDbContext>()
            .UseNpgsql(_database.GetConnectionString())
            .Options;
        return new DartGamesDbContext(options);
    }
}
