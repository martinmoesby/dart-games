namespace DartGames.Api.Models;

public class Club
{
    public Guid Id { get; set; }
    public required string Name { get; set; }
    public required string OwnerId { get; set; }
    public ApplicationUser Owner { get; set; } = null!;
    public ICollection<DartLane> DartLanes { get; set; } = new List<DartLane>();
    public ICollection<ClubMembership> Memberships { get; set; } = new List<ClubMembership>();
}
