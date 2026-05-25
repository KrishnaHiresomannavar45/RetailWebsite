using RetailOrderingAPI.Models;
using RetailOrderingAPI.Repositories;

namespace RetailOrderingAPI.Services;

public class ProductService : IProductService
{
    private readonly IProductRepository _repository;

    public ProductService(IProductRepository repository)
    {
        _repository = repository;
    }

    public List<Product> GetProducts()
    {
        return _repository.GetProducts();
    }

    public void AddProduct(Product product)
    {
        _repository.AddProduct(product);
    }
}