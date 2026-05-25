using Microsoft.AspNetCore.Mvc;
using RetailOrderingAPI.Data;
using RetailOrderingAPI.Models;

namespace RetailOrderingAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrderController : ControllerBase
{
    private readonly AppDbContext _context;

    public OrderController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public IActionResult PlaceOrder(Order order)
    {
        _context.Orders.Add(order);

        _context.SaveChanges();

        return Ok("Order Placed Successfully");
    }

    [HttpGet]
    public IActionResult GetOrders()
    {
        return Ok(_context.Orders.ToList());
    }
}