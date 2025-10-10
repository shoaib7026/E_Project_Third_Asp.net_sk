using E_Project_Third_Asp.net_sk.Areas.Identity.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace E_Project_Third_Asp.net_sk.Data;

public class E_Project_Third_Aspnet_skContext : IdentityDbContext<Applicationuser>
{
    public E_Project_Third_Aspnet_skContext(DbContextOptions<E_Project_Third_Aspnet_skContext> options)
        : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        // Customize the ASP.NET Identity model and override the defaults if needed.
        // For example, you can rename the ASP.NET Identity table names and more.
        // Add your customizations after calling base.OnModelCreating(builder);
    }
}
