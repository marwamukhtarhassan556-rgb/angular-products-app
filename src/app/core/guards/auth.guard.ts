import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard to protect routes that require authentication
 * Redirects to login if user is not authenticated
 */
export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  console.log('Auth Guard - Checking authentication...');
  
  if (authService.isLoggedIn()) {
    console.log('Auth Guard - User is authenticated, access granted');
    return true;
  }
  
  console.log('Auth Guard - User not authenticated, redirecting to login');
  return router.parseUrl('/login');
};

/**
 * Guard to protect routes that should only be accessible when NOT authenticated
 * Redirects to home if user is already authenticated
 */
export const noAuthGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  console.log('NoAuth Guard - Checking authentication...');
  
  if (!authService.isLoggedIn()) {
    console.log('NoAuth Guard - User not authenticated, access granted');
    return true;
  }
  
  console.log('NoAuth Guard - User already authenticated, redirecting to home');
  return router.parseUrl('/home');
};