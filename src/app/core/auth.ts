import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

interface VerifyOtpPayload {
  email: string;
  otp: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  message: string;
  token: string;
  user: {
    id: number;
    first_name: string;
    email: string;
  };
}

const API_BASE_URL = 'http://localhost:5000';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(private http: HttpClient, private router: Router) {}

  register(payload: RegisterPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${API_BASE_URL}/api/auth/register`, payload);
  }

  verifyOtp(payload: VerifyOtpPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${API_BASE_URL}/api/auth/verify-otp`, payload);
  }

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API_BASE_URL}/api/auth/login`, payload).pipe(
      tap((res) => {
        if (res.token) {
          localStorage.setItem('hirehelper_token', res.token);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('hirehelper_token');
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('hirehelper_token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
