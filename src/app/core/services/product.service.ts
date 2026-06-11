import { Injectable } from '@angular/core';
import { Product } from '../interfaces/product.interface';
import mockData from '../../data/mock-products.json';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = mockData.products;

  getAllProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getBrands(): string[] {
    return [...new Set(this.products.map(p => p.brand))];
  }
}