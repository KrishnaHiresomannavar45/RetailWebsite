import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'https://localhost:7299/api/Order';

  constructor(private http: HttpClient) {}

  getOrders(){

    return this.http.get<any[]>(this.apiUrl);

  }

  placeOrder(data:any){

    return this.http.post(
      this.apiUrl,
      data
    );

  }

}