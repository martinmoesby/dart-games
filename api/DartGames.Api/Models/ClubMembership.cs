namespace DartGames.Api.Models;

public enum ClubRole
{
    Member,
    Administrator
}

public class ClubMembership
{
    public Guid ClubId { get; set; }
    public required string UserId { get; set; }
    public ClubRole Role { get; set; } = ClubRole.Member;
    public Club Club { get; set; } = null!;
    public ApplicationUser User { get; set; } = null!;
}
