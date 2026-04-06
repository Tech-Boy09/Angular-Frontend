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

  email = '';
  password = '';
  loading = false;
  error = '';

  // 🔥 NEW: PASSWORD TOGGLE
  showPassword = false;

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

  goToRegister() {
    this.router.navigate(['/register']);
  }

}