import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { AuthResponse, LoginRequest } from '../models/auth.models';
import { API_URL } from './api.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = API_URL ; // غيّر الـ Port ده ليطابق الـ Backend بتاعك
  private tokenKey = 'alekhwa_token';
  private userKey = 'alekhwa_user';

  isLoggedIn = signal<boolean>(this.hasValidToken());

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(credentials: LoginRequest) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials)
      .pipe(
        tap(response => {
          localStorage.setItem(this.tokenKey, response.token);
          localStorage.setItem(this.userKey, JSON.stringify(response));
          this.isLoggedIn.set(true);
        })
      );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.isLoggedIn.set(false);
    this.router.navigate(['/admin/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getCurrentUser(): AuthResponse | null {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  isAdmin(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));

      // الـ Role بتاعة .NET بتيجي بالاسم ده الطويل
      const roleKey = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';
      const role = payload[roleKey];

      // ممكن تكون Role واحدة (string) أو أكتر (array)
      if (Array.isArray(role)) {
        return role.includes('Admin');
      }
      return role === 'Admin';

    } catch {
      return false;
    }
  }

  private hasValidToken(): boolean {
    const token = localStorage.getItem(this.tokenKey);
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  changePassword(currentPassword: string, newPassword: string) {
  return this.http.post(
    `${this.apiUrl}/auth/change-password`,
    { currentPassword, newPassword }
  );
}
}
