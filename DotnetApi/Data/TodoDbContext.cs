using DotnetApi.Models;
using Microsoft.EntityFrameworkCore;

namespace DotnetApi.Data;

public class TodoDbContext(DbContextOptions<TodoDbContext> options) : DbContext(options)
{
    // API Talking point #4: EF Core is a lot like Prisma or TypeORM in .NET.
    // It lets us work with typed models and relationships instead of writing raw SQL everywhere.
    // API Talking point #11: This also supports the Single Responsibility Principle because the DbContext owns persistence rules while endpoints own HTTP behavior.
    public DbSet<TodoUser> Users => Set<TodoUser>();
    public DbSet<TodoTaskItem> Tasks => Set<TodoTaskItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TodoUser>()
            .Property(user => user.Name)
            .HasMaxLength(100);

        modelBuilder.Entity<TodoUser>()
            .Property(user => user.Email)
            .HasMaxLength(200);

        modelBuilder.Entity<TodoTaskItem>()
            .Property(task => task.Title)
            .HasMaxLength(150);

        modelBuilder.Entity<TodoTaskItem>()
            .Property(task => task.Description)
            .HasMaxLength(500);

        modelBuilder.Entity<TodoTaskItem>()
            .HasOne(task => task.AssignedUser)
            .WithMany(user => user.Tasks)
            .HasForeignKey(task => task.AssignedUserId)
            // API Talking point #5: Relationship rules like SetNull on delete are backend decisions that protect data consistency across all clients.
            .OnDelete(DeleteBehavior.SetNull);
    }
}
