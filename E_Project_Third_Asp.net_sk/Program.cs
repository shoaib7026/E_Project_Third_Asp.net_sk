using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using E_Project_Third_Asp.net_sk.Data;
using E_Project_Third_Asp.net_sk.Areas.Identity.Data;


var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("E_Project_Third_Aspnet_skContextConnection") ?? throw new InvalidOperationException("Connection string 'E_Project_Third_Aspnet_skContextConnection' not found.");

builder.Services.AddDbContext<E_Project_Third_Aspnet_skContext>(options => options.UseSqlServer(connectionString));

builder.Services.AddDefaultIdentity<Applicationuser>(options => options.SignIn.RequireConfirmedAccount = false).AddEntityFrameworkStores<E_Project_Third_Aspnet_skContext>();

// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddRazorPages();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
}
app.UseStaticFiles();

app.UseRouting();
app.MapRazorPages();

app.UseAuthorization();
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
