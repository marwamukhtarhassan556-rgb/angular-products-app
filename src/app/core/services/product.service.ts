import { Injectable, signal } from '@angular/core';
import { Product } from '../interfaces/product.interface';
import mockData from '../../data/mock-products.json';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsSignal = signal<Product[]>(mockData.products);
  
  // Readonly signal for components
  products = this.productsSignal.asReadonly();

  getAllProducts(): Product[] {
    return this.productsSignal();
  }

  getProductById(id: number): Product | undefined {
    return this.productsSignal().find(p => p.id === id);
  }

  getBrands(): string[] {
    return [...new Set(this.productsSignal().map(p => p.brand))];
  }

  // Create
  addProduct(product: Omit<Product, 'id'>): void {
    const newProduct: Product = {
      ...product,
      id: Date.now()
    };
    this.productsSignal.update(products => [...products, newProduct]);
  }

  // Update
  updateProduct(id: number, updatedProduct: Omit<Product, 'id'>): void {
    this.productsSignal.update(products => 
      products.map(p => p.id === id ? { ...updatedProduct, id } : p)
    );
  }

  // Delete
  deleteProduct(id: number): void {
    this.productsSignal.update(products => products.filter(p => p.id !== id));
  }
}