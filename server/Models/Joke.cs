using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace server.Models
{
    public class Joke
    {
        public int Id { get; set; }

        [Required, MaxLength(500)]
        public string Setup { get; set; } = string.Empty;

        [Required, MaxLength(500)]
        public string Punchline { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }

        [Required]
        public string OwnerId { get; set; } = string.Empty;

        [ForeignKey(nameof(OwnerId))]
        public User? Owner { get; set; }
    }
}
