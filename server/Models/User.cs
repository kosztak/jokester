using Microsoft.AspNetCore.Identity;

namespace server.Models
{
    public class User : IdentityUser
    {
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public ICollection<Joke> Jokes { get; set; } = new List<Joke>();
    }
}
