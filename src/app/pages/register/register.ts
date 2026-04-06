import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../core/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register {

  first_name = '';
  last_name = '';
  email = '';
  password = '';
  confirmPassword = ''; // 🔥 NEW

  loading = false;
  message = '';
  error = '';
  

  // 🔥 PASSWORD TOGGLE
  showPassword = false;
  showConfirmPassword = false;

  constructor(private auth: Auth, private router: Router) {}

  // 🔥 TOGGLE FUNCTIONS
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit() {

    this.error = '';
    this.message = '';

    // ✅ REQUIRED CHECK
    if (!this.first_name || !this.last_name || !this.email || !this.password || !this.confirmPassword) {
      this.error = 'All fields are required';
      return;
    }

    // 🔥 PASSWORD MATCH CHECK
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    this.loading = true;

    this.auth.register({
      first_name: this.first_name,
      last_name: this.last_name,
      email: this.email,
      password: this.password
    }).subscribe({

      next: (res) => {
        this.message = res.message;
        this.loading = false;

        this.router.navigate(['/verify-otp'], {
          queryParams: { email: this.email }
        });
      },

      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Registration failed';
      }

    });
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(this.email)) {
        alert("Enter valid email ❌");
        return;
    }

  }

}