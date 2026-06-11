import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { User } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/users';
  private currentUserSignal = signal<User | null>(null);
  currentUser = this.currentUserSignal.asReadonly();

  constructor(private http: HttpClient) {
    // Check localStorage on init
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        this.currentUserSignal.set(JSON.parse(storedUser));
      } catch(e) {
        console.error('Error parsing stored user', e);
      }
    }
  }

  login(email: string, password: string): Observable<boolean> {
    console.log('AuthService.login called with:', email, password);
    return this.http.get<User[]>(`${this.apiUrl}?email=${email}&password=${password}`).pipe(
      map(users => {
        console.log('Users found:', users);
        if (users && users.length > 0) {
          const user = users[0];
          this.currentUserSignal.set(user);
          localStorage.setItem('currentUser', JSON.stringify(user));
          console.log('Login successful, user set:', user);
          return true;
        }
        console.log('No user found with these credentials');
        return false;
      }),
      catchError(error => {
        console.error('HTTP error during login:', error);
        return of(false);
      })
    );
  }

  signup(name: string, email: string, password: string): Observable<boolean> {
    return this.http.get<User[]>(`${this.apiUrl}?email=${email}`).pipe(
      map(existingUsers => {
        if (existingUsers && existingUsers.length > 0) {
          return false;
        }
        
        const newUser: User = {
          id: Date.now(),
          name,
          email,
          password,
          createdAt: new Date()
        };
        
        this.http.post<User>(this.apiUrl, newUser).subscribe();
        this.currentUserSignal.set(newUser);
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        return true;
      })
    );
  }

  logout(): void {
    this.currentUserSignal.set(null);
    localStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean {
    return this.currentUserSignal() !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSignal();
  }
}