import { Injectable, signal } from '@angular/core';
import { User } from '../interfaces/user.interface';
import mockUsers from '../../data/mock-users.json';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users: User[] = mockUsers.users;
  private currentUserSignal = signal<User | null>(null);
  
  // Observable for current user
  currentUser = this.currentUserSignal.asReadonly();

  // Login with email and password
  login(email: string, password: string): boolean {
    const user = this.users.find(
      u => u.email === email && u.password === password
    );
    
    if (user) {
      this.currentUserSignal.set(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  }

  // Signup new user
  signup(name: string, email: string, password: string): boolean {
    // Check if user already exists
    const existingUser = this.users.find(u => u.email === email);
    if (existingUser) {
      return false;
    }
    
    // Create new user
    const newUser: User = {
      id: this.users.length + 1,
      name,
      email,
      password,
      createdAt: new Date()
    };
    
    this.users.push(newUser);
    this.currentUserSignal.set(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return true;
  }

  // Logout
  logout(): void {
    this.currentUserSignal.set(null);
    localStorage.removeItem('currentUser');
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    // Check localStorage first
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser && !this.currentUserSignal()) {
      this.currentUserSignal.set(JSON.parse(storedUser));
    }
    return this.currentUserSignal() !== null;
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.currentUserSignal();
  }
}