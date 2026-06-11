import { Component, OnInit, effect, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { LoadingService } from '../../core/services/loading.service';
import { Product } from '../../core/interfaces/product.interface';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { DarkModeDirective } from '../../shared/directives/dark-mode.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, DarkModeDirective],
  template: `
    <div class="app-container" appDarkMode>
      <!-- Loading Spinner -->
      <div class="loading-overlay" *ngIf="isLoading">
        <div class="spinner"></div>
        <p>Loading products...</p>
      </div>
      
      <div class="sidebar">
        <h3>📌 Filters</h3>
        
        <div class="filter-section">
          <h4>Brands</h4>
          <label *ngFor="let brand of brands">
            <input 
              type="checkbox" 
              [value]="brand"
              (change)="onBrandFilterChange($event, brand)">
            {{ brand }}
          </label>
        </div>
        
        <div class="filter-section">
          <h4>Sort By</h4>
          <select [(ngModel)]="sortOption" (change)="applyFilters()">
            <option value="">None</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="stock-desc">Most Quantity</option>
          </select>
        </div>
        
        <div class="filter-section">
          <h4>Stock Status</h4>
          <select [(ngModel)]="stockFilter" (change)="applyFilters()">
            <option value="all">All</option>
            <option value="in-stock">In Stock Only</option>
            <option value="out-of-stock">Out of Stock Only</option>
          </select>
        </div>
        
        <button class="clear-filters" (click)="clearFilters()">🗑️ Clear Filters</button>
      </div>
      
      <div class="main-content">
        <div class="header">
          <h1>🛍️ Our Products</h1>
          <div class="theme-toggle">
            <button (click)="toggleTheme()">🌓 Dark/Light</button>
          </div>
          <div class="total-price">
            🛒 Total: {{ totalPrice | currency }}
          </div>
        </div>
        
        <div class="toast" *ngIf="showToast" [class.show]="showToast">
          ✅ {{ toastMessage }}
        </div>
        
        <div *ngIf="filteredProducts.length === 0 && !isLoading" class="no-products">
          No products available.
        </div>
        
        <div class="products-grid" *ngIf="filteredProducts.length > 0">
          <app-product-card
            *ngFor="let product of filteredProducts"
            [product]="product"
            (quantityChange)="onQuantityChange($event)"
            (buyEvent)="onBuy($event)">
          </app-product-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      min-height: 100vh;
    }
    .sidebar {
      width: 260px;
      padding: 20px;
      background: #f5f5f5;
      border-right: 1px solid #ddd;
      position: sticky;
      top: 0;
      height: 100vh;
      overflow-y: auto;
    }
    .filter-section {
      margin-bottom: 25px;
    }
    .filter-section h4 {
      margin-bottom: 10px;
      color: #667eea;
    }
    .filter-section label {
      display: block;
      margin: 8px 0;
      cursor: pointer;
    }
    .filter-section select {
      width: 100%;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid #ddd;
      background: white;
    }
    .main-content {
      flex: 1;
      padding: 20px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
      flex-wrap: wrap;
      gap: 15px;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 25px;
    }
    .total-price {
      font-size: 22px;
      font-weight: bold;
      color: #667eea;
      background: rgba(102, 126, 234, 0.1);
      padding: 8px 16px;
      border-radius: 30px;
    }
    .clear-filters {
      width: 100%;
      padding: 10px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: bold;
      margin-top: 10px;
    }
    .clear-filters:hover {
      background: #5a67d8;
    }
    .theme-toggle button {
      padding: 8px 20px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 25px;
      cursor: pointer;
      font-weight: bold;
    }
    .theme-toggle button:hover {
      background: #5a67d8;
    }
    .toast {
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4caf50;
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      z-index: 1000;
      opacity: 0;
      transform: translateX(100%);
      transition: all 0.3s ease;
      font-weight: bold;
    }
    .toast.show {
      opacity: 1;
      transform: translateX(0);
    }
    .no-products {
      text-align: center;
      padding: 50px;
      font-size: 18px;
      color: #666;
    }
    .loading-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      flex-direction: column;
    }
    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 15px;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .loading-overlay p {
      color: white;
      font-size: 16px;
    }
  `]
})
export class HomeComponent implements OnInit {
  @ViewChild(DarkModeDirective) darkModeDirective!: DarkModeDirective;
  
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  brands: string[] = [];
  selectedBrands: Set<string> = new Set();
  sortOption: string = '';
  stockFilter: string = 'all';
  totalPrice: number = 0;
  showToast: boolean = false;
  toastMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private loadingService: LoadingService
  ) {
    // Listen to loading changes
    effect(() => {
      this.isLoading = this.loadingService.loading();
    });
    
    // Listen to total price changes
    effect(() => {
      this.totalPrice = this.cartService.totalPrice();
    });
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.allProducts = products;
        this.filteredProducts = [...products];
        this.brands = [...new Set(products.map(p => p.brand))];
        this.applyFilters();
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.toastMessage = 'Error loading products!';
        this.showToast = true;
        setTimeout(() => { this.showToast = false; }, 3000);
      }
    });
  }

  onBrandFilterChange(event: any, brand: string) {
    if (event.target.checked) {
      this.selectedBrands.add(brand);
    } else {
      this.selectedBrands.delete(brand);
    }
    this.applyFilters();
  }

  applyFilters() {
    let result = [...this.allProducts];
    
    if (this.selectedBrands.size > 0) {
      result = result.filter(p => this.selectedBrands.has(p.brand));
    }
    
    if (this.stockFilter === 'in-stock') {
      result = result.filter(p => p.stock > 0);
    } else if (this.stockFilter === 'out-of-stock') {
      result = result.filter(p => p.stock === 0);
    }
    
    if (this.sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (this.sortOption === 'stock-desc') {
      result.sort((a, b) => b.stock - a.stock);
    }
    
    this.filteredProducts = result;
  }

  clearFilters() {
    this.selectedBrands.clear();
    this.sortOption = '';
    this.stockFilter = 'all';
    this.applyFilters();
  }

  onQuantityChange(event: { productId: number; quantity: number }) {
    this.cartService.updateQuantity(event.productId, event.quantity);
  }

  onBuy(event: { product: Product; quantity: number }) {
    this.cartService.addToCart(event.product, event.quantity);
    this.toastMessage = `Added ${event.quantity} × ${event.product.title} to cart!`;
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 2000);
  }

  toggleTheme() {
    if (this.darkModeDirective) {
      this.darkModeDirective.toggleTheme();
    }
  }
}