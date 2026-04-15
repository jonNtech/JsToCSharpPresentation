namespace DotnetApi.Models;

public class TodoTaskItem
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DayOfWeek ScheduledDay { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime? CompletedAtUtc { get; set; }
    public DayOfWeek? CompletedOnDay { get; set; }
    public int? AssignedUserId { get; set; }
    public TodoUser? AssignedUser { get; set; }

}
