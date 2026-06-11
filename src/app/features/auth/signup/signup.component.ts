import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>📝 Sign Up</h2>
        
        <form #signupForm="ngForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              [(ngModel)]="name"
              required
              #nameField="ngModel"
              class="form-control"
              placeholder="Enter your name">
            <div class="error" *ngIf="nameField.invalid && nameField.touched">
              Name is required
            </div>
          </div>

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

          <button type="submit" [disabled]="signupForm.invalid" class="btn-submit">
            Sign Up
          </button>
        </form>

        <p class="auth-link">
          Already have an account? <a routerLink="/login">Login</a>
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
export class SignupComponent {
  name: string = '';
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.authService.signup(this.name, this.email, this.password)) {
      this.router.navigate(['/home']);
    } else {
      this.errorMessage = 'User already exists or invalid data';
    }
  }
}
