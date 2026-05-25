import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ProductService } from '../../services/product';

import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  products:any[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {

    this.productService
      .getProducts()
      .subscribe({

        next: (data:any) => {

          console.log(data);

          this.products = data;

        },

        error: (error:any) => {

          console.log(error);

        }

      });

  }

  addToCart(product:any){

    this.cartService.addToCart(product);

    alert('Added To Cart');

  }

}