using Microsoft.EntityFrameworkCore;
using santusApi.Controllers;
using santusApi.Middlewares;
using santusApi.Models;
using santusApi.Service;
using santusApi.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddOpenApi();

builder.Services.AddDbContext<ApplicationDbContext>(o =>
{
    if (builder.Environment.IsDevelopment())
    {
        o.UseSqlite("Data Source=../../santusApi-db/app.db");
    }
    else
    {
        o.UseSqlite("Data Source=/db/app.db");
    }
});

builder.Services.AddScoped<GiftingService>();
builder.Services.AddScoped<TokenAuth>();
builder.Services.AddScoped<SettingsService>();
builder.Services.AddScoped<UserService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    await db.Database.MigrateAsync();
}

app.Run();
