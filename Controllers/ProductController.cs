using Microsoft.AspNetCore.Mvc;
using RetailOrderingAPI.Models;
using RetailOrderingAPI.Services;
using RetailOrderingAPI.Data;

namespace RetailOrderingAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductController : ControllerBase
{
    private readonly IProductService _service;

    private readonly AppDbContext _context;

    public ProductController(
        IProductService service,
        AppDbContext context)
    {
        _service = service;

        _context = context;
    }

    [HttpGet]
    public IActionResult GetProducts()
    {
        return Ok(_service.GetProducts());
    }

    [HttpPost]
    public IActionResult AddProduct(Product product)
    {
        _service.AddProduct(product);

        return Ok(product);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteProduct(int id)
    {
        var product = _context.Products.Find(id);

        if (product == null)
        {
            return NotFound("Product Not Found");
        }

        _context.Products.Remove(product);

        _context.SaveChanges();

        return Ok("Product Deleted Successfully");
    }
}