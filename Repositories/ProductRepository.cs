using RetailOrderingAPI.Data;
using RetailOrderingAPI.Models;

namespace RetailOrderingAPI.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _context;

    public ProductRepository(AppDbContext context)
    {
        _context = context;
    }

    public List<Product> GetProducts()
    {
        return _context.Products.ToList();
    }

    public void AddProduct(Product product)
    {
        _context.Products.Add(product);

        _context.SaveChanges();
    }
}