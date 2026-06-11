import { Routes } from '@angular/router';
import { authGuard, noAuthGuard } from './core/guards/auth.guard';


export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [noAuthGuard]
  },
  { 
    path: 'signup', 
    loadComponent: () => import('./features/auth/signup/signup.component').then(m => m.SignupComponent),
    canActivate: [noAuthGuard]
  },
  { 
    path: 'home', 
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    canActivate: [authGuard]
  },
  {
    path: 'products',
    children: [
      {
        path: 'add',
        loadComponent: () => import('./features/products/add-product/add-product.component').then(m => m.AddProductComponent),
        canActivate: [authGuard]
      },
      {
        path: 'edit/:id',
        loadComponent: () => import('./features/products/edit-product/edit-product.component').then(m => m.EditProductComponent),
        canActivate: [authGuard]
      }
    ]
  },
  { path: '**', redirectTo: '/login' }
];