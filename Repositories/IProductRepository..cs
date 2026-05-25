using RetailOrderingAPI.Models;

namespace RetailOrderingAPI.Repositories;

public interface IProductRepository
{
    List<Product> GetProducts();

    void AddProduct(Product product);
}