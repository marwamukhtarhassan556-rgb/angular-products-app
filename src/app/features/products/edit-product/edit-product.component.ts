import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/interfaces/product.interface';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="form-container">
      <div class="form-card">
        <h2>✏️ Edit Product</h2>
        
        <div *ngIf="isLoading" class="loading">
          Loading product...
        </div>
        
        <form #productForm="ngForm" (ngSubmit)="onSubmit()" *ngIf="!isLoading && product">
          <div class="form-row">
            <div class="form-group">
              <label>Title *</label>
              <input 
                type="text" 
                name="title"
                [(ngModel)]="product.title"
                required
                #titleField="ngModel"
                class="form-control"
                placeholder="Product title">
              <div class="error" *ngIf="titleField.invalid && titleField.touched">
                Title is required
              </div>
            </div>
            
            <div class="form-group">
              <label>Brand *</label>
              <input 
                type="text" 
                name="brand"
                [(ngModel)]="product.brand"
                required
                #brandField="ngModel"
                class="form-control"
                placeholder="Brand name">
              <div class="error" *ngIf="brandField.invalid && brandField.touched">
                Brand is required
              </div>
            </div>
          </div>
          
          <div class="form-group">
            <label>Description</label>
            <textarea 
              name="description"
              [(ngModel)]="product.description"
              rows="4"
              class="form-control"
              placeholder="Product description"></textarea>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>Price *</label>
              <input 
                type="number" 
                name="price"
                [(ngModel)]="product.price"
                required
                min="0"
                step="0.01"
                #priceField="ngModel"
                class="form-control"
                placeholder="Price">
              <div class="error" *ngIf="priceField.invalid && priceField.touched">
                Valid price is required
              </div>
            </div>
            
            <div class="form-group">
              <label>Stock *</label>
              <input 
                type="number" 
                name="stock"
                [(ngModel)]="product.stock"
                required
                min="0"
                step="1"
                #stockField="ngModel"
                class="form-control"
                placeholder="Quantity in stock">
              <div class="error" *ngIf="stockField.invalid && stockField.touched">
                Valid stock quantity is required
              </div>
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>Category</label>
              <input 
                type="text" 
                name="category"
                [(ngModel)]="product.category"
                class="form-control"
                placeholder="Category">
            </div>
            
            <div class="form-group">
              <label>Image URL</label>
              <input 
                type="text" 
                name="thumbnail"
                [(ngModel)]="product.thumbnail"
                class="form-control"
                placeholder="Image URL">
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>Discount (%)</label>
              <input 
                type="number" 
                name="discountPercentage"
                [(ngModel)]="product.discountPercentage"
                min="0"
                max="100"
                step="1"
                class="form-control"
                placeholder="Discount percentage">
            </div>
            
            <div class="form-group">
              <label>Rating</label>
              <input 
                type="number" 
                name="rating"
                [(ngModel)]="product.rating"
                min="0"
                max="5"
                step="0.1"
                class="form-control"
                placeholder="Rating (0-5)">
            </div>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn-cancel" routerLink="/home">Cancel</button>
            <button type="submit" [disabled]="productForm.invalid" class="btn-submit">
              💾 Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 80px);
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .form-card {
      background: white;
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      width: 100%;
      max-width: 800px;
    }
    .form-card h2 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 20px;
    }
    .form-group {
      margin-bottom: 20px;
    }
    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #555;
    }
    .form-control {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 16px;
    }
    .form-control:focus {
      outline: none;
      border-color: #667eea;
    }
    .form-control.ng-invalid.ng-touched {
      border-color: #ff4444;
    }
    .error {
      color: #ff4444;
      font-size: 12px;
      margin-top: 5px;
    }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      margin-top: 20px;
    }
    .btn-submit {
      padding: 12px 30px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
    }
    .btn-submit:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .btn-cancel {
      padding: 12px 30px;
      background: #6c757d;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
    }
    .btn-cancel:hover {
      background: #5a6268;
    }
    .loading {
      text-align: center;
      padding: 40px;
      font-size: 18px;
      color: #666;
    }
  `]
})
export class EditProductComponent implements OnInit {
  product: Product | null = null;
  productId: number = 0;
  isLoading: boolean = true;

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(this.productId).subscribe({
      next: (product) => {
        this.product = product;
        this.isLoading = false;
      },
      error: () => {
        this.router.navigate(['/home']);
      }
    });
  }

  onSubmit() {
    if (this.product) {
      const { id, ...productWithoutId } = this.product;
      this.productService.updateProduct(this.productId, productWithoutId).subscribe({
        next: () => {
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Error updating product:', err);
        }
      });
    }
  }
}