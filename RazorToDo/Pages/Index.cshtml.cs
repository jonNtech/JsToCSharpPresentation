using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using RazorToDo.Models;
using RazorToDo.Services;

namespace RazorToDo.Pages;

public class IndexModel(TodoApiClient todoApiClient) : PageModel
{
    // Razor Talking point #3: Razor uses bound properties plus page handlers where React would typically use component state and event handlers.
    // Razor Talking point #9: Depending on TodoApiClient through dependency injection is a practical example of the Dependency Inversion Principle.
    public IReadOnlyList<TodoUserDto> Users { get; private set; } = [];
    public IReadOnlyList<TodoTaskDto> Tasks { get; private set; } = [];

    [BindProperty]
    public CreateUserInput NewUser { get; set; } = new();

    [BindProperty]
    public CreateTaskInput NewTask { get; set; } = new();

    public string? ErrorMessage { get; private set; }

    [TempData]
    public string? ToastMessage { get; set; }

    public async Task OnGetAsync()
    {
        await LoadDashboardAsync();
    }

    public async Task<IActionResult> OnPostCreateUserAsync()
    {
        ModelState.Clear();

        if (!TryValidateModel(NewUser, nameof(NewUser)))
        {
            await LoadDashboardAsync();
            return Page();
        }

        return await ExecuteMutationAsync(
            () => todoApiClient.CreateUserAsync(NewUser),
            "User created");
    }

    public async Task<IActionResult> OnPostCreateTaskAsync()
    {
        ModelState.Clear();

        if (!TryValidateModel(NewTask, nameof(NewTask)))
        {
            await LoadDashboardAsync();
            return Page();
        }

        return await ExecuteMutationAsync(
            () => todoApiClient.CreateTaskAsync(NewTask),
            "Task created");
    }

    public async Task<IActionResult> OnPostCompleteTaskAsync(int id)
    {
        return await ExecuteMutationAsync(
            () => todoApiClient.CompleteTaskAsync(id),
            "Task completed");
    }

    public async Task<IActionResult> OnPostDeleteTaskAsync(int id)
    {
        return await ExecuteMutationAsync(
            () => todoApiClient.DeleteTaskAsync(id),
            "Task deleted");
    }

    private async Task<IActionResult> ExecuteMutationAsync(Func<Task> action, string successMessage)
    {
        try
        {
            // Razor Talking point #4: Post/redirect/get keeps the Razor page clean after mutations, similar to refreshing client state after a React mutation.
            await action();
            ToastMessage = successMessage;
            return RedirectToPage();
        }
        catch (HttpRequestException)
        {
            ErrorMessage = "The API is unavailable. Start DotnetApi first so Razor can load shared todo data.";
            await LoadDashboardAsync();
            return Page();
        }
    }

    private async Task LoadDashboardAsync()
    {
        try
        {
            var dashboard = await todoApiClient.GetDashboardAsync();
            Users = dashboard.Users;
            Tasks = dashboard.Tasks;
        }
        catch (HttpRequestException)
        {
            ErrorMessage = "The API is unavailable. Start DotnetApi first so Razor can load shared todo data.";
            Users = [];
            Tasks = [];
        }
    }
}
