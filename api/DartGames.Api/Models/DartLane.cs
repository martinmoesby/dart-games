namespace DartGames.Api.Models;

public class DartLane
{
    public Guid Id { get; set; }
    public Guid ClubId { get; set; }
    public int Number { get; set; }
    public Club Club { get; set; } = null!;
}
