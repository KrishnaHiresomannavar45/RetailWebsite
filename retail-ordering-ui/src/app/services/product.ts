import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://localhost:7299/api/Product';

  constructor(private http: HttpClient) {}

  getProducts() {

    return this.http.get<any[]>(this.apiUrl);

  }

}