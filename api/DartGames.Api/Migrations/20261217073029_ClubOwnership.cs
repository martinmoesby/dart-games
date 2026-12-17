using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DartGames.Api.Migrations
{
    /// <inheritdoc />
    public partial class ClubOwnership : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("""
                DO $$ BEGIN
                    IF EXISTS (SELECT 1 FROM "Clubs") THEN
                        RAISE EXCEPTION 'ClubOwnership requires an empty Clubs table; existing clubs need an explicit owner migration.';
                    END IF;
                END $$;
                """);
            migrationBuilder.AddColumn<string>(
                name: "OwnerId",
                table: "Clubs",
                type: "text",
                nullable: false);

            migrationBuilder.CreateIndex(
                name: "IX_Clubs_OwnerId",
                table: "Clubs",
                column: "OwnerId",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Clubs_AspNetUsers_OwnerId",
                table: "Clubs",
                column: "OwnerId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Clubs_AspNetUsers_OwnerId",
                table: "Clubs");

            migrationBuilder.DropIndex(
                name: "IX_Clubs_OwnerId",
                table: "Clubs");

            migrationBuilder.DropColumn(
                name: "OwnerId",
                table: "Clubs");
        }
    }
}
