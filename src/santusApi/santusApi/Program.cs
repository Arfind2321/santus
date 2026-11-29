using Microsoft.EntityFrameworkCore;
using santusApi.Controllers;
using santusApi.Middlewares;
using santusApi.Models;
using santusApi.Service;
using santusApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<ApplicationDbContext>(o =>
{
    o.UseSqlite("Data Source=/db/app.db");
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

app.Run();
