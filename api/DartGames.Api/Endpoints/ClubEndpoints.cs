using System.Security.Claims;
using DartGames.Api.Services;

namespace DartGames.Api.Endpoints;

/// <summary>A club name.</summary>
public sealed record ClubRequest(string? Name);
/// <summary>The email address of a registered user to add.</summary>
public sealed record AddMemberRequest(string? Email);
/// <summary>A member of a club.</summary>
public sealed record ClubMemberResponse(string Id, string Email, string Role);
/// <summary>A club and its members.</summary>
public sealed record ClubResponse(Guid Id, string Name, string OwnerId, IReadOnlyList<ClubMemberResponse> Members);

public static class ClubEndpoints
{
    public static void MapClubEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/clubs").WithTags("Clubs");
        group.MapGet("/", (ClaimsPrincipal user, IClubService service, CancellationToken ct) => service.List(user, ct))
            .Produces<IReadOnlyList<ClubResponse>>();
        group.MapGet("/{id:guid}", (Guid id, ClaimsPrincipal user, IClubService service, CancellationToken ct) => service.Get(id, user, ct))
            .Produces<ClubResponse>();
        group.MapPost("/", (ClubRequest request, ClaimsPrincipal user, IClubService service, CancellationToken ct) => service.Create(request, user, ct))
            .Produces<ClubResponse>(StatusCodes.Status201Created);
        group.MapPut("/{id:guid}", (Guid id, ClubRequest request, ClaimsPrincipal user, IClubService service, CancellationToken ct) => service.Update(id, request, user, ct))
            .Produces<ClubResponse>();
        group.MapDelete("/{id:guid}", (Guid id, ClaimsPrincipal user, IClubService service, CancellationToken ct) => service.Delete(id, user, ct))
            .Produces(StatusCodes.Status204NoContent);
        group.MapPost("/{id:guid}/members", (Guid id, AddMemberRequest request, ClaimsPrincipal user, IClubService service, CancellationToken ct) => service.AddMember(id, request, user, ct))
            .Produces<ClubResponse>();
        group.MapDelete("/{id:guid}/members/{memberId}", (Guid id, string memberId, ClaimsPrincipal user, IClubService service, CancellationToken ct) => service.RemoveMember(id, memberId, user, ct))
            .Produces(StatusCodes.Status204NoContent);
    }
}
