using Microsoft.EntityFrameworkCore;

public class WebApplication5Context(DbContextOptions<WebApplication5Context> options) : DbContext(options)
{
    public DbSet<WebApplication5.Models.Employee> Employee { get; set; } = default!;
}
