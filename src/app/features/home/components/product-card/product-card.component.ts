import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../../core/interfaces/product.interface';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';
import { ImageZoomDirective } from '../../../../shared/directives/image-zoom.directive';
import { BuyButtonComponent } from '../../../../shared/components/buy-button/buy-button.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, TruncatePipe, ImageZoomDirective, BuyButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @defer (on interaction) {
      <div class="product-card" [class.out-of-stock]="product.stock === 0">
        <div class="image-container">
          <img 
            [src]="product.thumbnail" 
            [alt]="product.title"
            appImageZoom
            [zoomScale]="1.3">
          <span *ngIf="product.stock === 0" class="out-of-stock-badge">
            Out of Stock
          </span>
          <span *ngIf="product.discountPercentage > 0" class="discount-badge">
            -{{ product.discountPercentage }}%
          </span>
        </div>
        
        <div class="card-content">
          <h3 class="product-title">{{ product.title }}</h3>
          <p class="product-brand">{{ product.brand }}</p>
          <p class="product-description">
            {{ showFullDesc ? product.description : (product.description | truncate : 3) }}
            <button *ngIf="product.description.split(' ').length > 3" class="more-btn" (click)="showFullDesc = !showFullDesc">
              {{ showFullDesc ? 'less' : 'more' }}
            </button>
          </p>
          
          <div class="price-row">
            <span class="price">{{ product.price | currency }}</span>
            <span class="stock" [class.low-stock]="product.stock < 5 && product.stock > 0">
              📦 {{ product.stock === 0 ? 'Out of Stock' : product.stock + ' left' }}
            </span>
          </div>
          
          <div class="quantity-selector">
            <button (click)="decrementQuantity()" [disabled]="quantity <= 1">-</button>
            <span>{{ quantity }}</span>
            <button (click)="incrementQuantity()" [disabled]="quantity >= product.stock && product.stock > 0">
              +
            </button>
          </div>
          
          <app-buy-button 
            [product]="product"
            [quantity]="quantity"
            (buy)="onBuy()">
          </app-buy-button>
        </div>
      </div>
    } @placeholder {
      <div class="card-placeholder">
        <p>Click to load product details</p>
      </div>
    }
  `,
  styles: [`
    .product-card {
      border: 1px solid #ddd;
      border-radius: 12px;
      overflow: hidden;
      transition: all 0.3s ease;
      background: white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 20px rgba(0,0,0,0.15);
    }
    .product-card.out-of-stock {
      opacity: 0.7;
      background: #f5f5f5;
    }
    .image-container {
      position: relative;
      height: 180px;
      overflow: hidden;
    }
    .image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .out-of-stock-badge {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(0,0,0,0.7);
      color: white;
      padding: 5px 10px;
      border-radius: 5px;
      font-size: 12px;
    }
    .discount-badge {
      position: absolute;
      top: 10px;
      left: 10px;
      background: #ff4444;
      color: white;
      padding: 5px 10px;
      border-radius: 5px;
      font-size: 12px;
    }
    .card-content {
      padding: 15px;
    }
    .product-title {
      margin: 0 0 5px;
      font-size: 18px;
    }
    .product-brand {
      color: #666;
      font-size: 14px;
      margin-bottom: 10px;
    }
    .price-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 10px 0;
    }
    .price {
      font-size: 20px;
      font-weight: bold;
      color: #667eea;
    }
    .stock {
      font-size: 12px;
      color: #28a745;
    }
    .stock.low-stock {
      color: #ff9800;
    }
    .quantity-selector {
      display: flex;
      align-items: center;
      gap: 15px;
      justify-content: center;
      margin: 15px 0;
    }
    .quantity-selector button {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px solid #ddd;
      background: white;
      cursor: pointer;
    }
    .quantity-selector button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .more-btn {
      background: none;
      border: none;
      color: #667eea;
      cursor: pointer;
      font-size: 12px;
      margin-left: 5px;
    }
    .card-placeholder {
      border: 1px solid #ddd;
      border-radius: 12px;
      padding: 60px 20px;
      text-align: center;
      background: #f9f9f9;
      color: #666;
    }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() quantity: number = 1;
  @Output() quantityChange = new EventEmitter<{ productId: number; quantity: number }>();
  @Output() buyEvent = new EventEmitter<{ product: Product; quantity: number }>();
  
  showFullDesc: boolean = false;

  incrementQuantity() {
    if (this.quantity < this.product.stock) {
      const newQuantity = this.quantity + 1;
      this.quantity = newQuantity;
      this.quantityChange.emit({ productId: this.product.id, quantity: newQuantity });
    }
  }

  decrementQuantity() {
    if (this.quantity > 1) {
      const newQuantity = this.quantity - 1;
      this.quantity = newQuantity;
      this.quantityChange.emit({ productId: this.product.id, quantity: newQuantity });
    }
  }

  onBuy() {
    this.buyEvent.emit({ product: this.product, quantity: this.quantity });
  }
}