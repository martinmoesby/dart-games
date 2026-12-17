using System.Security.Claims;
using DartGames.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DartGames.Api.Endpoints;

/// <summary>Credentials used to register or sign in.</summary>
public sealed record CredentialsRequest(string? Email, string? Password);
/// <summary>A new email address for the current account.</summary>
public sealed record UpdateUserRequest(string? Email);
/// <summary>The current and replacement passwords.</summary>
public sealed record ChangePasswordRequest(string? CurrentPassword, string? NewPassword);
/// <summary>The current password required to delete an account.</summary>
public sealed record DeleteUserRequest(string? Password);
/// <summary>The signed-in user's public profile.</summary>
public sealed record UserResponse(string Id, string Email);

public static class AccountEndpoints
{
    public static void MapAccountEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/account").WithTags("Account");
        group.MapPost("/register", (CredentialsRequest request, IAccountService service) =>
            service.Register(request)).AllowAnonymous().Produces<UserResponse>(StatusCodes.Status201Created);
        group.MapPost("/login", (CredentialsRequest request, IAccountService service) =>
            service.Login(request)).AllowAnonymous().Produces<UserResponse>();
        group.MapPost("/logout", (ClaimsPrincipal user, IAccountService service) => service.Logout(user))
            .Produces(StatusCodes.Status204NoContent);
        group.MapGet("/me", (ClaimsPrincipal user, IAccountService service) => service.Get(user))
            .Produces<UserResponse>();
        group.MapPut("/me", (ClaimsPrincipal user, UpdateUserRequest request, IAccountService service) =>
            service.Update(user, request)).Produces<UserResponse>();
        group.MapPost("/me/password", (ClaimsPrincipal user, ChangePasswordRequest request, IAccountService service) =>
            service.ChangePassword(user, request)).Produces(StatusCodes.Status204NoContent);
        group.MapDelete("/me", (ClaimsPrincipal user, [FromBody] DeleteUserRequest request, IAccountService service) =>
            service.Delete(user, request)).Produces(StatusCodes.Status204NoContent);
    }
}
