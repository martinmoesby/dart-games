using Microsoft.AspNetCore.Identity;

namespace DartGames.Api.Models;

public class ApplicationUser : IdentityUser
{
    public ICollection<ClubMembership> ClubMemberships { get; set; } = new List<ClubMembership>();
}
