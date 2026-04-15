using DotnetApi.Contracts;
using DotnetApi.Data;
using DotnetApi.Models;
using Microsoft.EntityFrameworkCore;

namespace DotnetApi.Endpoints;

public static class TodoEndpoints
{
    // API Talking point #10: This supports the Single Responsibility Principle because endpoint mapping is separated from Program.cs startup wiring.
    public static IEndpointRouteBuilder MapTodoEndpoints(this IEndpointRouteBuilder endpoints)
    {
        var todoGroup = endpoints.MapGroup("/api");

        // API Talking point #6: One .NET API group acts as the shared backend for both the Razor and React frontends.
        todoGroup.MapGet("/dashboard", async (TodoDbContext dbContext) =>
        {
            var users = await dbContext.Users
                .OrderBy(user => user.Name)
                .Select(user => new TodoUserDto(user.Id, user.Name, user.Email))
                .ToListAsync();

            var tasks = await dbContext.Tasks
                .Include(task => task.AssignedUser)
                .OrderBy(task => task.IsCompleted)
                .ThenBy(task => task.ScheduledDay)
                .ThenBy(task => task.Title)
                .Select(task => new TodoTaskDto(
                    task.Id,
                    task.Title,
                    task.Description,
                    task.ScheduledDay,
                    task.IsCompleted,
                    task.CompletedAtUtc,
                    task.CompletedOnDay,
                    task.AssignedUserId,
                    task.AssignedUser == null ? null : task.AssignedUser.Name))
                .ToListAsync();

            //this is like EXPRESS - res.status(200).json(...)
            return Results.Ok(new DashboardDto(users, tasks));
        })
        .WithName("GetDashboard")
        .WithOpenApi();

        todoGroup.MapPost("/users", async (CreateUserRequest request, TodoDbContext dbContext) =>
        {
            // API Talking point #7: Input validation still belongs in the backend even if the frontend already validates first.
            if (string.IsNullOrWhiteSpace(request.Name) || string.IsNullOrWhiteSpace(request.Email))
            {
                //TypeScript like : res.status(400).json({ errors: { task: ['Title is required.'] } })
                return Results.ValidationProblem(new Dictionary<string, string[]>
                {
                    ["user"] = ["Name and email are required."]
                });
            }

            var user = new TodoUser
            {
                Name = request.Name.Trim(),
                Email = request.Email.Trim()
            };

            dbContext.Users.Add(user);
            await dbContext.SaveChangesAsync();

            return Results.Created($"/api/users/{user.Id}", new TodoUserDto(user.Id, user.Name, user.Email));
        })
        .WithName("CreateUser")
        .WithOpenApi();

        todoGroup.MapPost("/tasks", async (CreateTaskRequest request, TodoDbContext dbContext) =>
        {
            if (string.IsNullOrWhiteSpace(request.Title))
            {
                return Results.ValidationProblem(new Dictionary<string, string[]>
                {
                    ["task"] = ["Title is required."]
                });
            }

            if (request.AssignedUserId.HasValue)
            {
                var userExists = await dbContext.Users.AnyAsync(user => user.Id == request.AssignedUserId.Value);
                if (!userExists)
                {
                    return Results.ValidationProblem(new Dictionary<string, string[]>
                    {
                        ["assignedUserId"] = ["The selected user does not exist."]
                    });
                }
            }

            var task = new TodoTaskItem
            {
                // API Talking point #8: Business rules like assignment and scheduled day live in the backend, not only in the UI.
                Title = request.Title.Trim(),
                Description = request.Description.Trim(),
                ScheduledDay = request.ScheduledDay,
                AssignedUserId = request.AssignedUserId
            };

            dbContext.Tasks.Add(task);
            await dbContext.SaveChangesAsync();

            task = await dbContext.Tasks
                .Include(item => item.AssignedUser)
                .SingleAsync(item => item.Id == task.Id);

            return Results.Created($"/api/tasks/{task.Id}", new TodoTaskDto(
                task.Id,
                task.Title,
                task.Description,
                task.ScheduledDay,
                task.IsCompleted,
                task.CompletedAtUtc,
                task.CompletedOnDay,
                task.AssignedUserId,
                task.AssignedUser?.Name));
        })
        .WithName("CreateTask")
        .WithOpenApi();

        todoGroup.MapPut("/tasks/{id:int}/complete", async (int id, TodoDbContext dbContext) =>
        {
            var task = await dbContext.Tasks
                .Include(item => item.AssignedUser)
                .SingleOrDefaultAsync(item => item.Id == id);

            if (task is null)
            {
                return Results.NotFound();
            }

            task.IsCompleted = true;
            // API Talking point #9: The API records completion details centrally so both frontends display the same truth.
            task.CompletedAtUtc = DateTime.UtcNow;
            task.CompletedOnDay = DateTime.UtcNow.DayOfWeek;

            await dbContext.SaveChangesAsync();

            return Results.Ok(new TodoTaskDto(
                task.Id,
                task.Title,
                task.Description,
                task.ScheduledDay,
                task.IsCompleted,
                task.CompletedAtUtc,
                task.CompletedOnDay,
                task.AssignedUserId,
                task.AssignedUser?.Name));
        })
        .WithName("CompleteTask")
        .WithOpenApi();

        todoGroup.MapDelete("/tasks/{id:int}", async (int id, TodoDbContext dbContext) =>
        {
            var task = await dbContext.Tasks.SingleOrDefaultAsync(item => item.Id == id);
            if (task is null)
            {
                return Results.NotFound();
            }

            dbContext.Tasks.Remove(task);
            await dbContext.SaveChangesAsync();

            return Results.NoContent();
        })
        .WithName("DeleteTask")
        .WithOpenApi();

        return endpoints;
    }
}
