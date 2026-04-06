import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../core/auth';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {

  otp = '';
  email = '';
  password = '';
  loading = false;
  error = '';

  showPassword = false;

  view: 'login' | 'forgot' | 'reset' = 'login';

  newPassword = '';
  confirmPassword = '';
  message = '';

  constructor(
    private auth: Auth,
    private router: Router,
    private toastr: ToastrService
  ) {}
  // 🔥 TOGGLE FUNCTION
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {

    this.error = '';

    if (!this.email || !this.password) {
      this.error = 'Email and password are required';
      return;
    }

    this.loading = true;

    this.auth.login({
      email: this.email,
      password: this.password
    }).subscribe({

      next: (res: any) => {
        this.loading = false;

        // 🔥 STORE USER DATA
        if (res?.user) {
  localStorage.setItem('user', JSON.stringify(res.user));

  // 🔥 IMPORTANT FIX
  localStorage.setItem('user_id', res.user.id);  // ✅ ADD THIS
}

        // ✅ LOGIN POPUP
        this.toastr.success('You are successfully logged in!', 'Success');

        this.router.navigate(['/dashboard']);
      },

      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Login failed';

        this.toastr.error(this.error, 'Login Failed');
      }

    });

  }
  sendReset() {

    if (!this.email) {
      this.toastr.error('Enter email');
      return;
    }

    this.auth.forgotPassword(this.email).subscribe({
      next: () => {
        this.message = 'Reset link sent to your email 📩';
        this.toastr.success('Check your email');
        this.view = 'reset';
      },
      error: () => {
        this.toastr.error('Failed to send reset link');
      }
    });
  }

  resetPassword() {

    if (!this.newPassword || !this.confirmPassword || !this.otp) {
      this.toastr.error('All fields required');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.toastr.error('Passwords do not match');
      return;
    }

    this.auth.resetPassword({
      email: this.email,
      password: this.newPassword,
      otp: this.otp
    }).subscribe({
      next: () => {
        this.toastr.success('Password updated');
        this.view = 'login';
      },
      error: () => {
        this.toastr.error('Reset failed');
      }
    });
  }


  goToRegister() {
    this.router.navigate(['/register']);
  }

}