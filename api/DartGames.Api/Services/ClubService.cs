using System.Security.Claims;
using DartGames.Api.Data;
using DartGames.Api.Endpoints;
using DartGames.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace DartGames.Api.Services;

public interface IClubService
{
    Task<IResult> List(ClaimsPrincipal user, CancellationToken ct);
    Task<IResult> Get(Guid id, ClaimsPrincipal user, CancellationToken ct);
    Task<IResult> Create(ClubRequest request, ClaimsPrincipal user, CancellationToken ct);
    Task<IResult> Update(Guid id, ClubRequest request, ClaimsPrincipal user, CancellationToken ct);
    Task<IResult> Delete(Guid id, ClaimsPrincipal user, CancellationToken ct);
    Task<IResult> AddMember(Guid id, AddMemberRequest request, ClaimsPrincipal user, CancellationToken ct);
    Task<IResult> RemoveMember(Guid id, string memberId, ClaimsPrincipal user, CancellationToken ct);
}

public sealed class ClubService(DartGamesDbContext db, UserManager<ApplicationUser> users) : IClubService
{
    private static string UserId(ClaimsPrincipal user) => user.FindFirstValue(ClaimTypes.NameIdentifier)!;
    private static bool ValidName(string? name) => !string.IsNullOrWhiteSpace(name) && name.Trim().Length <= 150;
    private IQueryable<Club> Clubs => db.Clubs.Include(c => c.Memberships).ThenInclude(m => m.User);
    private static ClubResponse Response(Club club) => new(club.Id, club.Name, club.OwnerId,
        club.Memberships.Select(m => new ClubMemberResponse(m.UserId, m.User.Email!, m.Role.ToString())).ToList());
    private static IResult InvalidName() => Results.BadRequest(new { error = "Club name must be between 1 and 150 characters." });

    public async Task<IResult> List(ClaimsPrincipal user, CancellationToken ct)
    {
        var id = UserId(user);
        var clubs = await Clubs.AsNoTracking().Where(c => c.Memberships.Any(m => m.UserId == id)).ToListAsync(ct);
        return Results.Ok(clubs.Select(Response));
    }

    public async Task<IResult> Get(Guid id, ClaimsPrincipal user, CancellationToken ct)
    {
        var userId = UserId(user);
        var club = await Clubs.AsNoTracking().SingleOrDefaultAsync(c => c.Id == id && c.Memberships.Any(m => m.UserId == userId), ct);
        return club is null ? Results.NotFound() : Results.Ok(Response(club));
    }

    public async Task<IResult> Create(ClubRequest request, ClaimsPrincipal user, CancellationToken ct)
    {
        if (!ValidName(request.Name)) return InvalidName();
        var userId = UserId(user);
        if (await db.Clubs.AnyAsync(c => c.OwnerId == userId, ct))
            return Results.Conflict(new { error = "You already own a club." });
        var club = new Club { Id = Guid.NewGuid(), Name = request.Name!.Trim(), OwnerId = userId };
        club.Memberships.Add(new ClubMembership { UserId = userId, Role = ClubRole.Administrator });
        db.Clubs.Add(club);
        try { await db.SaveChangesAsync(ct); }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException { SqlState: PostgresErrorCodes.UniqueViolation, ConstraintName: "IX_Clubs_OwnerId" })
        {
            return Results.Conflict(new { error = "You already own a club." });
        }
        return Results.Created($"/api/clubs/{club.Id}", new ClubResponse(club.Id, club.Name, userId,
            [new ClubMemberResponse(userId, user.FindFirstValue(ClaimTypes.Email) ?? (await users.FindByIdAsync(userId))!.Email!, ClubRole.Administrator.ToString())]));
    }

    public async Task<IResult> Update(Guid id, ClubRequest request, ClaimsPrincipal user, CancellationToken ct)
    {
        if (!ValidName(request.Name)) return InvalidName();
        var club = await Clubs.SingleOrDefaultAsync(c => c.Id == id && c.OwnerId == UserId(user), ct);
        if (club is null) return Results.NotFound();
        club.Name = request.Name!.Trim();
        await db.SaveChangesAsync(ct);
        return Results.Ok(Response(club));
    }

    public async Task<IResult> Delete(Guid id, ClaimsPrincipal user, CancellationToken ct)
    {
        var club = await db.Clubs.SingleOrDefaultAsync(c => c.Id == id && c.OwnerId == UserId(user), ct);
        if (club is null) return Results.NotFound();
        db.Clubs.Remove(club);
        await db.SaveChangesAsync(ct);
        return Results.NoContent();
    }

    public async Task<IResult> AddMember(Guid id, AddMemberRequest request, ClaimsPrincipal user, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Email)) return Results.BadRequest(new { error = "Email is required." });
        var club = await Clubs.SingleOrDefaultAsync(c => c.Id == id && c.OwnerId == UserId(user), ct);
        if (club is null) return Results.NotFound();
        var member = await users.FindByEmailAsync(request.Email.Trim());
        if (member is null) return Results.NotFound(new { error = "User not found." });
        if (club.Memberships.Any(m => m.UserId == member.Id)) return Results.Conflict(new { error = "User is already a member." });
        club.Memberships.Add(new ClubMembership { UserId = member.Id, User = member });
        try { await db.SaveChangesAsync(ct); }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException { SqlState: PostgresErrorCodes.UniqueViolation, ConstraintName: "PK_ClubMemberships" })
        {
            return Results.Conflict(new { error = "User is already a member." });
        }
        return Results.Ok(Response(club));
    }

    public async Task<IResult> RemoveMember(Guid id, string memberId, ClaimsPrincipal user, CancellationToken ct)
    {
        var club = await Clubs.SingleOrDefaultAsync(c => c.Id == id && c.OwnerId == UserId(user), ct);
        if (club is null) return Results.NotFound();
        if (memberId == club.OwnerId) return Results.Conflict(new { error = "The owner cannot be removed." });
        var member = club.Memberships.SingleOrDefault(m => m.UserId == memberId);
        if (member is null) return Results.NotFound();
        db.ClubMemberships.Remove(member);
        await db.SaveChangesAsync(ct);
        return Results.NoContent();
    }
}
