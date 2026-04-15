using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using RazorToDo.Models;

namespace RazorToDo.Services;

public class TodoApiClient(HttpClient httpClient)
{
    // Razor Talking point #2: This HttpClient wrapper is the Razor equivalent of a small typed API helper in TypeScript.
    // Razor Talking point #8: This also reflects the Single Responsibility Principle because API communication is isolated from the page model and UI markup.
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter() }
    };

    public async Task<DashboardDto> GetDashboardAsync(CancellationToken cancellationToken = default)
    {
        return await httpClient.GetFromJsonAsync<DashboardDto>("/api/dashboard", JsonOptions, cancellationToken)
            ?? new DashboardDto([], []);
    }

    public async Task CreateUserAsync(CreateUserInput input, CancellationToken cancellationToken = default)
    {
        var response = await httpClient.PostAsJsonAsync("/api/users", input, JsonOptions, cancellationToken);
        response.EnsureSuccessStatusCode();
    }

    public async Task CreateTaskAsync(CreateTaskInput input, CancellationToken cancellationToken = default)
    {
        var response = await httpClient.PostAsJsonAsync("/api/tasks", input, JsonOptions, cancellationToken);
        response.EnsureSuccessStatusCode();
    }

    public async Task CompleteTaskAsync(int id, CancellationToken cancellationToken = default)
    {
        var response = await httpClient.PutAsync($"/api/tasks/{id}/complete", null, cancellationToken);
        response.EnsureSuccessStatusCode();
    }

    public async Task DeleteTaskAsync(int id, CancellationToken cancellationToken = default)
    {
        var response = await httpClient.DeleteAsync($"/api/tasks/{id}", cancellationToken);
        response.EnsureSuccessStatusCode();
    }
}
