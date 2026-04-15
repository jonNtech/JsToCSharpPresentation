using System.Text.Json.Serialization;
using DotnetApi.Data;
using DotnetApi.Endpoints;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// API Talking point #2: The API serializes enums as strings so both Razor and React can consume readable JSON like "Monday".
//Example:
//C#
//{
//  "scheduledDay": 1
//}
//json
//{
//  "scheduledDay": "Monday"
//}
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddDbContext<TodoDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("TodoDb")));
builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend-clients", policy =>
    {
        policy.WithOrigins(
                "http://localhost:5268",
                "https://localhost:7178",
                "http://localhost:52893",
                "http://localhost:14786",
                "https://localhost:44384")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("frontend-clients");

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<TodoDbContext>();
    // API Talking point #3: For the demo, the database is created and seeded automatically on startup.
    await dbContext.Database.EnsureCreatedAsync();
    await TodoDbSeeder.SeedAsync(dbContext);
}

app.MapTodoEndpoints();

app.Run();
