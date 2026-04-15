using System.ComponentModel.DataAnnotations;

namespace RazorToDo.Models;

// These records are close cousins to TypeScript interfaces: compact data shapes for API payloads.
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

public class CreateUserInput
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [StringLength(200)]
    public string Email { get; set; } = string.Empty;
}

public class CreateTaskInput
{
    [Required]
    [StringLength(150)]
    public string Title { get; set; } = string.Empty;

    [StringLength(500)]
    public string Description { get; set; } = string.Empty;

    [Required]
    public DayOfWeek ScheduledDay { get; set; } = DayOfWeek.Monday;

    public int? AssignedUserId { get; set; }
}
