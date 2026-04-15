namespace DotnetApi.Models;

public class TodoUser
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public ICollection<TodoTaskItem> Tasks { get; set; } = new List<TodoTaskItem>();
}
