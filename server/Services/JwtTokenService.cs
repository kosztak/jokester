using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using server.Models;

namespace server.Services
{
    public class JwtTokenService(IConfiguration config)
    {
        private readonly IConfiguration _config = config;

        public string GenerateToken(User user, out DateTime expiresAt)
        {
            var jwt = _config.GetSection("JWT");
            var key = jwt["Key"] ?? throw new InvalidOperationException("Missing JWT key");
            var issuer = jwt["Issuer"];
            var audience = jwt["Audience"];
            var expiresMinutes = int.Parse(jwt["ExpiresMinutes"] ?? "120");

            expiresAt = DateTime.UtcNow.AddMinutes(expiresMinutes);

            var claims = new List<Claim>
            {
                new(JwtRegisteredClaimNames.Sub, user.Id),
                new(JwtRegisteredClaimNames.UniqueName, user.UserName ?? string.Empty)
            };

            var creds = new SigningCredentials(new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)), SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer,
                audience,
                claims,
                expires: expiresAt,
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
