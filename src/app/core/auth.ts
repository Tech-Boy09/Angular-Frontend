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

const API_BASE_URL = 'https://angular-project-backend-kp9i.onrender.com';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  constructor(private http: HttpClient, private router: Router) {}

  // ✅ REGISTER
  register(payload: RegisterPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${API_BASE_URL}/api/auth/register`,
      payload
    );
  }

  // ✅ VERIFY OTP
  verifyOtp(payload: VerifyOtpPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${API_BASE_URL}/api/auth/verify-otp`,
      payload
    );
  }

  // ✅ LOGIN
  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${API_BASE_URL}/api/auth/login`,
      payload
    ).pipe(
      tap((res) => {
        if (res.token) {
          localStorage.setItem('hirehelper_token', res.token);
        }

        // 🔥 ADD USER STORAGE (login.ts ke saath sync)
        if (res.user) {
          localStorage.setItem('user', JSON.stringify(res.user));
          localStorage.setItem('user_id', res.user.id.toString());
        }
      })
    );
  }

  // ✅ FORGOT PASSWORD
  forgotPassword(email: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${API_BASE_URL}/api/auth/forgot-password`,
      { email }
    );
  }

  // ✅ RESET PASSWORD
  resetPassword(payload: {
    email: string;
    password: string;
    otp: string;
  }): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      `${API_BASE_URL}/api/auth/reset-password`,
      payload
    );
  }

  // ✅ LOGOUT
  logout(): void {
    localStorage.removeItem('hirehelper_token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_id');
    this.router.navigate(['/login']);
  }

  // ✅ GET TOKEN
  getToken(): string | null {
    return localStorage.getItem('hirehelper_token');
  }

  // ✅ CHECK AUTH
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}