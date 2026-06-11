import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../interfaces/product.interface';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<CartItem[]>([]);
  
  // Total price using computed signal
  totalPrice = computed(() => {
    return this.cartItems().reduce(
      (total, item) => total + (item.product.price * item.quantity), 
      0
    );
  });

  // Get all cart items
  getCartItems() {
    return this.cartItems.asReadonly();
  }

  // Add product to cart
  addToCart(product: Product, quantity: number) {
    const currentItems = this.cartItems();
    const existingIndex = currentItems.findIndex(
      item => item.product.id === product.id
    );

    if (existingIndex !== -1) {
      // Add to existing quantity instead of replacing it
      currentItems[existingIndex].quantity += quantity;
      this.cartItems.set([...currentItems]);
    } else {
      // Add new item
      this.cartItems.set([...currentItems, { product, quantity }]);
    }
  }

  // Update quantity
  updateQuantity(productId: number, quantity: number) {
    const currentItems = this.cartItems();
    const index = currentItems.findIndex(item => item.product.id === productId);
    
    if (index !== -1) {
      if (quantity <= 0) {
        currentItems.splice(index, 1);
      } else {
        currentItems[index].quantity = quantity;
      }
      this.cartItems.set([...currentItems]);
    }
  }

  // Clear cart
  clearCart() {
    this.cartItems.set([]);
  }

  // Get total items count
  getTotalItems(): number {
    return this.cartItems().reduce((total, item) => total + item.quantity, 0);
  }
}