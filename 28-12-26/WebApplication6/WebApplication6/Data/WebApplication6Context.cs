using Microsoft.EntityFrameworkCore;

public class WebApplication6Context(DbContextOptions<WebApplication6Context> options) : DbContext(options)
{
    public DbSet<WebApplication6.Models.Product> Product { get; set; } = default!;

    public DbSet<WebApplication6.Models.Order> Order { get; set; } = default!;
}
