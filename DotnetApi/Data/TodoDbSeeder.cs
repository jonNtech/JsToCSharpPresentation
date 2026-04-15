using DotnetApi.Models;
using Microsoft.EntityFrameworkCore;

namespace DotnetApi.Data;

public static class TodoDbSeeder
{
    public static async Task SeedAsync(TodoDbContext dbContext)
    {
        if (await dbContext.Users.AnyAsync() || await dbContext.Tasks.AnyAsync())
        {
            return;
        }

        var users = new[]
        {
            new TodoUser { Name = "Avery", Email = "avery@example.com" },
            new TodoUser { Name = "Jordan", Email = "jordan@example.com" }
        };

        dbContext.Users.AddRange(users);
        await dbContext.SaveChangesAsync();

        dbContext.Tasks.AddRange(
            new TodoTaskItem
            {
                Title = "Prepare sprint notes",
                Description = "Show how a C# minimal API can power both Razor and React clients.",
                ScheduledDay = DayOfWeek.Monday,
                AssignedUserId = users[0].Id
            },
            new TodoTaskItem
            {
                Title = "Review React parity",
                Description = "Confirm the same domain model works for the TypeScript and Razor clients.",
                ScheduledDay = DayOfWeek.Wednesday,
                AssignedUserId = users[1].Id
            });

        await dbContext.SaveChangesAsync();
    }
}
