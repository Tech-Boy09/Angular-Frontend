import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../../core/auth';

@Component({
  selector: 'app-verify-otp',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './verify-otp.html',
  styleUrl: './verify-otp.scss',
})
export class VerifyOtp {
  email = '';
  otp = '';
  loading = false;
  message = '';
  error = '';

  constructor(
    private auth: Auth,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParams.subscribe((params) => {
      this.email = params['email'] || '';
    });
  }

  onSubmit() {
    this.error = '';
    this.message = '';

    if (!this.email || !this.otp) {
      this.error = 'Email and OTP are required';
      return;
    }

    this.loading = true;
    this.auth.verifyOtp({ email: this.email, otp: this.otp }).subscribe({
      next: (res) => {
        this.loading = false;
        this.message = res.message;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'OTP verification failed';
      },
    });
  }
}
