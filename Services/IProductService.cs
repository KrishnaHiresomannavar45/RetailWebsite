using RetailOrderingAPI.Models;

namespace RetailOrderingAPI.Services;

public interface IProductService
{
    List<Product> GetProducts();

    void AddProduct(Product product);
}