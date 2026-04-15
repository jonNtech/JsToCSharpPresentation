namespace DotnetApi.Contracts;

// API Talking point #1: These C# records play the same role as TypeScript types/interfaces on the frontend.
public record TodoUserDto(int Id, string Name, string Email);

public record TodoTaskDto(
    int Id,
    string Title,
    string Description,
    DayOfWeek ScheduledDay,
    bool IsCompleted,
    DateTime? CompletedAtUtc,
    DayOfWeek? CompletedOnDay,
    int? AssignedUserId,
    string? AssignedUserName);

public record DashboardDto(IReadOnlyList<TodoUserDto> Users, IReadOnlyList<TodoTaskDto> Tasks);

public record CreateUserRequest(string Name, string Email);

public record CreateTaskRequest(string Title, string Description, DayOfWeek ScheduledDay, int? AssignedUserId);
