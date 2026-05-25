using Microsoft.AspNetCore.Mvc;
using RetailOrderingAPI.Data;
using RetailOrderingAPI.DTOs;
using RetailOrderingAPI.Models;

namespace RetailOrderingAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("register")]
    public IActionResult Register(RegisterDto dto)
    {
        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email,
            Password = dto.Password
        };

        _context.Users.Add(user);

        _context.SaveChanges();

        return Ok("User Registered Successfully");
    }

    [HttpPost("login")]
    public IActionResult Login(LoginDto dto)
    {
        var user = _context.Users.FirstOrDefault(x =>
            x.Email == dto.Email &&
            x.Password == dto.Password);

        if (user == null)
            return Unauthorized("Invalid Credentials");

        return Ok("Login Success");
    }
}