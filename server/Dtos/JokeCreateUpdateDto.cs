using System.ComponentModel.DataAnnotations;

namespace server.Dtos
{
    public class JokeCreateUpdateDto
    {
        [Required, MaxLength(500)]
        public string Setup { get; set; } = string.Empty;

        [Required, MaxLength(500)]
        public string Punchline { get; set; } = string.Empty;
    }
}
