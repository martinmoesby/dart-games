using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using DartGames.Api.Data;
using DartGames.Api.Endpoints;
using DartGames.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace DartGames.Api.Services;

public interface IAccountService
{
    Task<IResult> Register(CredentialsRequest request);
    Task<IResult> Login(CredentialsRequest request);
    Task<IResult> Logout(ClaimsPrincipal principal);
    Task<IResult> Get(ClaimsPrincipal principal);
    Task<IResult> Update(ClaimsPrincipal principal, UpdateUserRequest request);
    Task<IResult> ChangePassword(ClaimsPrincipal principal, ChangePasswordRequest request);
    Task<IResult> Delete(ClaimsPrincipal principal, DeleteUserRequest request);
}

public sealed class AccountService(
    UserManager<ApplicationUser> users,
    SignInManager<ApplicationUser> signIn,
    DartGamesDbContext db) : IAccountService
{
    private static bool ValidEmail(string? email) =>
        !string.IsNullOrWhiteSpace(email) && email.Length <= 256 && new EmailAddressAttribute().IsValid(email);

    private static IResult Errors(IdentityResult result) =>
        Results.ValidationProblem(result.Errors.GroupBy(error => error.Code)
            .ToDictionary(group => group.Key, group => group.Select(error => error.Description).ToArray()));

    public async Task<IResult> Register(CredentialsRequest request)
    {
        if (!ValidEmail(request.Email) || string.IsNullOrEmpty(request.Password))
            return Results.BadRequest(new { error = "A valid email and password are required." });

        var email = request.Email!.Trim();
        var user = new ApplicationUser { UserName = email, Email = email };
        var result = await users.CreateAsync(user, request.Password);
        return result.Succeeded
            ? Results.Created("/api/account/me", new UserResponse(user.Id, email))
            : Errors(result);
    }

    public async Task<IResult> Login(CredentialsRequest request)
    {
        if (!ValidEmail(request.Email) || string.IsNullOrEmpty(request.Password))
            return Results.BadRequest(new { error = "A valid email and password are required." });
        var user = await users.FindByNameAsync(request.Email!.Trim());
        if (user is null)
            return Results.Unauthorized();
        var result = await signIn.PasswordSignInAsync(user, request.Password, false, lockoutOnFailure: true);
        return result.Succeeded ? Results.Ok(new UserResponse(user.Id, user.Email!)) : Results.Unauthorized();
    }

    public async Task<IResult> Logout(ClaimsPrincipal principal)
    {
        var user = await users.GetUserAsync(principal);
        if (user is null) return Results.Unauthorized();
        var result = await users.UpdateSecurityStampAsync(user);
        if (!result.Succeeded) return Errors(result);
        await signIn.SignOutAsync();
        return Results.NoContent();
    }

    public async Task<IResult> Get(ClaimsPrincipal principal)
    {
        var user = await users.GetUserAsync(principal);
        return user is null ? Results.Unauthorized() : Results.Ok(new UserResponse(user.Id, user.Email!));
    }

    public async Task<IResult> Update(ClaimsPrincipal principal, UpdateUserRequest request)
    {
        if (!ValidEmail(request.Email))
            return Results.BadRequest(new { error = "A valid email is required." });
        var user = await users.GetUserAsync(principal);
        if (user is null) return Results.Unauthorized();
        var email = request.Email!.Trim();
        user.Email = email;
        user.UserName = email;
        var result = await users.UpdateAsync(user);
        if (!result.Succeeded) return Errors(result);
        await signIn.RefreshSignInAsync(user);
        return Results.Ok(new UserResponse(user.Id, email));
    }

    public async Task<IResult> ChangePassword(ClaimsPrincipal principal, ChangePasswordRequest request)
    {
        if (string.IsNullOrEmpty(request.CurrentPassword) || string.IsNullOrEmpty(request.NewPassword))
            return Results.BadRequest(new { error = "Both passwords are required." });
        var user = await users.GetUserAsync(principal);
        if (user is null) return Results.Unauthorized();
        var result = await users.ChangePasswordAsync(user, request.CurrentPassword, request.NewPassword);
        if (!result.Succeeded) return Errors(result);
        await signIn.RefreshSignInAsync(user);
        return Results.NoContent();
    }

    public async Task<IResult> Delete(ClaimsPrincipal principal, DeleteUserRequest request)
    {
        var user = await users.GetUserAsync(principal);
        if (user is null) return Results.Unauthorized();
        if (string.IsNullOrEmpty(request.Password) || !await users.CheckPasswordAsync(user, request.Password))
            return Results.BadRequest(new { error = "Incorrect password." });
        if (await db.Clubs.AnyAsync(club => club.OwnerId == user.Id))
            return Results.Conflict(new { error = "Delete your club before deleting your account." });
        var result = await users.DeleteAsync(user);
        if (!result.Succeeded) return Errors(result);
        await signIn.SignOutAsync();
        return Results.NoContent();
    }
}
