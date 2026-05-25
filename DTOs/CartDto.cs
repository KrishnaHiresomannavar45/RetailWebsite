using RetailOrderingAPI.Models;

namespace RetailOrderingAPI.DTOs;

public class CartDto
{
    public List<CartItem> Items { get; set; } = new();

    public decimal TotalAmount { get; set; }
}