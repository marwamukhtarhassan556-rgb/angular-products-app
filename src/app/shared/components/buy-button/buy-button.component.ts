import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/interfaces/product.interface';

@Component({
  selector: 'app-buy-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      class="buy-btn"
      [disabled]="isDisabled"
      (click)="onBuy()">
      🛒 Buy Now
    </button>
  `,
  styles: [`
    .buy-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: bold;
      transition: transform 0.2s;
      width: 100%;
    }
    .buy-btn:hover:not(:disabled) {
      transform: translateY(-2px);
    }
    .buy-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class BuyButtonComponent {
  @Input() product!: Product;
  @Input() quantity: number = 1;
  @Output() buy = new EventEmitter<{ product: Product; quantity: number }>();

  get isDisabled(): boolean {
    return !this.product || this.product.stock === 0;
  }

  onBuy() {
    if (!this.isDisabled) {
      this.buy.emit({ product: this.product, quantity: this.quantity });
    }
  }
}