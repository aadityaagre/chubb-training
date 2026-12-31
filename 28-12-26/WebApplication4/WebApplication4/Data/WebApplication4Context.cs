using Microsoft.EntityFrameworkCore;
using WebApplication4.Models;

public class WebApplication4Context(DbContextOptions<WebApplication4Context> options) : DbContext(options)
{
    public DbSet<WebApplication4.Models.Student> Student { get; set; } = default!;
    public DbSet<Course> Courses { get; set; }
}