using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using server.Models;

namespace server.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : IdentityDbContext<User>(options)
    {
        public DbSet<Joke> Jokes => Set<Joke>();

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<User>()
                .HasMany(user => user.Jokes)
                .WithOne(joke => joke.Owner)
                .HasForeignKey(joke => joke.OwnerId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
