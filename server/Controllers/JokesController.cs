using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Data;
using server.Dtos;
using server.Models;
using System.Security.Claims;

namespace server.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class JokesController(AppDbContext db) : ControllerBase
    {
        private readonly AppDbContext _db = db;

        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAll()
        {
            var jokes = await _db.Jokes
                .Include(joke => joke.Owner)
                .OrderByDescending(joke => joke.CreatedAt)
                .Select(joke => new
                {
                    joke.Id,
                    joke.Setup,
                    joke.Punchline,
                    joke.CreatedAt,
                    OwnerUsername = joke.Owner!.UserName
                })
                .ToListAsync();

            return Ok(jokes);
        }

        [HttpGet("user")]
        [Authorize]
        public async Task<IActionResult> GetAllByUser()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var jokes = _db.Jokes
                .Where(joke => joke.OwnerId == userId)
                .ToList();

            return Ok(jokes);
        }

        [HttpGet("{id:int}")]
        [Authorize]
        public async Task<IActionResult> GetById(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var joke = await _db.Jokes.FindAsync(id);
            if (joke == null) return NotFound();

            return Ok(joke);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Create([FromBody] JokeCreateUpdateDto dto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var joke = new Joke
            {
                Setup = dto.Setup,
                Punchline = dto.Punchline,
                OwnerId = userId
            };

            _db.Jokes.Add(joke);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAll), new { id = joke.Id }, new { joke.Id });
        }

        [HttpPut("{id:int}")]
        [Authorize]
        public async Task<IActionResult> Update(int id, [FromBody] JokeCreateUpdateDto dto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var joke = await _db.Jokes.FindAsync(id);
            if (joke == null) return NotFound();
            if (joke.OwnerId != userId) return Forbid();

            joke.Setup = dto.Setup;
            joke.Punchline = dto.Punchline;
            joke.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id:int}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var joke = await _db.Jokes.FindAsync(id);
            if (joke == null) return NotFound();
            if (joke.OwnerId != userId) return Forbid();

            _db.Jokes.Remove(joke);
            await _db.SaveChangesAsync();

            return NoContent();
        }
    }
}
