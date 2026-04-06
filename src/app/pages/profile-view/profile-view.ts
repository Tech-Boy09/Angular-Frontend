import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';

@Component({
  selector: 'app-profile-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-view.html',
  styleUrls: ['./profile-view.scss']
})
export class ProfileView {

  user: any = null;
  loading = true;
  errorMessage: string | null = null;

constructor(
  private http: HttpClient,
  private route: ActivatedRoute,
  private location: Location
) {
  const userId = this.route.snapshot.queryParams['user_id'];

  const token = localStorage.getItem('token');

  this.http.get(`https://angular-project-backend-kp9i.onrender.com/api/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).subscribe({
    next: (res) => {
      this.user = res;
    },
    error: (err) => {
      console.log(err);
      alert("Profile not loading ❌");
    }
  });
}

  // 🔥 INIT FUNCTION
  init() {
    const userId = this.route.snapshot.queryParams['user_id'];

    if (!userId) {
      this.errorMessage = "No user ID found ❌";
      this.loading = false;
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = "User not logged in ❌";
      this.loading = false;
      return;
    }

    // 🔔 API CALL (FIXED)
    this.http.get(`https://angular-project-backend-kp9i.onrender.com/api/users/profile/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe({
      next: (res) => {
        this.user = res;
        this.loading = false;
      },
      error: (err) => {
        console.error("Profile Error:", err);
        this.errorMessage = "Failed to load profile ❌";
        this.loading = false;
      }
    });
  }

  // 🔙 BACK BUTTON
  goBack() {
    this.location.back();
  }
}