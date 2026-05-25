import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { CartService } from '../../services/cart';

import { OrderService } from '../../services/order';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  items:any[] = [];

  total = 0;

  constructor(
    private cartService: CartService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {

    this.items =
      this.cartService.getCartItems();

    this.total =
      this.cartService.getTotal();

  }

  placeOrder(){

    const order = {

      userId: 1,

      totalAmount: this.total,

      orderDate: new Date()

    };

    this.orderService
      .placeOrder(order)
      .subscribe({

        next: (response:any) => {

          alert('Order Placed Successfully');

          console.log(response);

        },

        error: (error:any) => {

          console.log(error);

          alert('Order Failed');

        }

      });

  }

}