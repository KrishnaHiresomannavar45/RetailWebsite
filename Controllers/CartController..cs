using Microsoft.AspNetCore.Mvc;
using RetailOrderingAPI.DTOs;

namespace RetailOrderingAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CartController : ControllerBase
{
    [HttpPost]
    public IActionResult SaveCart(CartDto cart)
    {
        return Ok(cart);
    }
}