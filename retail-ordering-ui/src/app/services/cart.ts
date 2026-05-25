import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  items:any[] = [];

  addToCart(product:any){

    this.items.push(product);

  }

  getCartItems(){

    return this.items;

  }

  getTotal(){

    return this.items.reduce(
      (total, item) => total + item.price,
      0
    );

  }

}