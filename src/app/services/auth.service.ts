import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'https://angular-project-backend-kp9i.onrender.com/api/auth'; // change if needed

  constructor(private http: HttpClient) {}

  // LOGIN
  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  // FORGOT PASSWORD
  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/forgot-password`, { email });
  }

  // RESET PASSWORD
  resetPassword(data: { email: string; password: string; otp: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/reset-password`, data);
  }
}