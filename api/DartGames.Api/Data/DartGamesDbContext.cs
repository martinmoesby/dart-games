using DartGames.Api.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace DartGames.Api.Data;

public class DartGamesDbContext(DbContextOptions<DartGamesDbContext> options)
    : IdentityDbContext<ApplicationUser>(options)
{
    public DbSet<Club> Clubs => Set<Club>();
    public DbSet<DartLane> DartLanes => Set<DartLane>();
    public DbSet<ClubMembership> ClubMemberships => Set<ClubMembership>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<Club>(entity =>
        {
            entity.Property(club => club.Name).HasMaxLength(150).IsRequired();
            entity.HasIndex(club => club.OwnerId).IsUnique();
            entity.HasOne(club => club.Owner)
                .WithOne()
                .HasForeignKey<Club>(club => club.OwnerId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        builder.Entity<DartLane>(entity =>
        {
            entity.ToTable(table => table.HasCheckConstraint(
                "CK_DartLanes_Number_Positive", "\"Number\" > 0"));
            entity.HasIndex(lane => new { lane.ClubId, lane.Number }).IsUnique();
            entity.HasOne(lane => lane.Club)
                .WithMany(club => club.DartLanes)
                .HasForeignKey(lane => lane.ClubId);
        });

        builder.Entity<ClubMembership>(entity =>
        {
            entity.HasKey(membership => new { membership.ClubId, membership.UserId });
            entity.Property(membership => membership.Role)
                .HasConversion<string>()
                .HasMaxLength(20);
            entity.ToTable(table => table.HasCheckConstraint(
                "CK_ClubMemberships_Role", "\"Role\" IN ('Member', 'Administrator')"));
            entity.HasOne(membership => membership.Club)
                .WithMany(club => club.Memberships)
                .HasForeignKey(membership => membership.ClubId);
            entity.HasOne(membership => membership.User)
                .WithMany(user => user.ClubMemberships)
                .HasForeignKey(membership => membership.UserId);
        });
    }
}
