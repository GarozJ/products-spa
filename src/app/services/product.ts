import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://jsonblob.com/api/1313446273633935360';
  private products: Product[] = [];

  async loadProducts(): Promise<Product[]> {
    const response = await fetch(this.apiUrl);
    this.products = await response.json();
    return this.products;
  }

  getProducts(): Product[] {
    return this.products;
  }

  addProduct(product: Product) {
    this.products.push(product);
  }

  deleteProduct(id: string) {
    this.products = this.products.filter(p => p._id !== id);
  }
}
