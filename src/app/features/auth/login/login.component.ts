import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>🔐 Login</h2>
        
        <form #loginForm="ngForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email"
              [(ngModel)]="email"
              required
              email
              #emailField="ngModel"
              class="form-control"
              placeholder="Enter your email">
            <div class="error" *ngIf="emailField.invalid && emailField.touched">
              Valid email is required
            </div>
          </div>
          
          <div class="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              [(ngModel)]="password"
              required
              minlength="6"
              #passwordField="ngModel"
              class="form-control"
              placeholder="Enter your password">
            <div class="error" *ngIf="passwordField.invalid && passwordField.touched">
              Password is required (min 6 characters)
            </div>
          </div>
          
          <div class="error-message" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>
          
          <div class="success-message" *ngIf="successMessage">
            {{ successMessage }}
          </div>
          
          <button type="submit" [disabled]="loginForm.invalid" class="btn-submit">
            Login
          </button>
        </form>
        
        <p class="auth-link">
          Don't have an account? <a routerLink="/signup">Sign up</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .auth-card {
      background: white;
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      width: 100%;
      max-width: 400px;
    }
    .auth-card h2 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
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
    .error-message {
      background: #ffebee;
      color: #ff4444;
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 20px;
      text-align: center;
    }
    .success-message {
      background: #e8f5e9;
      color: #4caf50;
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 20px;
      text-align: center;
    }
    .btn-submit {
      width: 100%;
      padding: 12px;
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
    .auth-link {
      text-align: center;
      margin-top: 20px;
      color: #666;
    }
    .auth-link a {
      color: #667eea;
      text-decoration: none;
    }
  `]
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    console.log('Login attempt with:', this.email, this.password);
    
    this.authService.login(this.email, this.password).subscribe({
      next: (result) => {
        console.log('Login result:', result);
        if (result) {
          this.successMessage = 'Login successful! Redirecting...';
          setTimeout(() => {
            this.router.navigate(['/home']);
          }, 1000);
        } else {
          this.errorMessage = 'Invalid email or password';
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        this.errorMessage = 'An error occurred. Please try again.';
      }
    });
  }
}