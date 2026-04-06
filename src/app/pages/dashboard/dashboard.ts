import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Auth } from '../../core/auth';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';

interface User {
  id: number;
  first_name: string;
  email: string;
  is_profile_complete?: boolean;
}

interface Task {
  id: number;
  title: string;
  description: string;
  location: string;
  start_time: string;
  status: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard {

  user: User | null = null;
  tasks: Task[] = [];

  // ✅ Profile Popup
  showProfilePopup = false;

  profile: any = {
    mobile: '',
    address: '',
    present_address: '',
    experience: '',
    skills: '',
    description: ''
  };

  selectedFile: File | null = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private auth: Auth,
    private toastr: ToastrService
  ) {
    this.loadUser();
    this.loadTasks();
  }

  // ✅ Load User + Check Profile
  loadUser() {
    this.http.get<User>('http://localhost:5000/api/users/me')
      .subscribe({
        next: (res) => {
          this.user = res;

          // 🔥 MAIN LOGIC
          if (!res.is_profile_complete) {
            this.showProfilePopup = true;
          }
        },
        error: () => {
          console.log('Failed to load user');
        }
      });
  }

  // ✅ Load Tasks
  loadTasks() {
    this.http.get<Task[]>('http://localhost:5000/api/tasks/my')
      .subscribe({
        next: (res) => {
          this.tasks = res;
        },
        error: () => {
          console.log('No tasks found');
        }
      });
  }

  // ✅ File Select
  onFileSelect(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // ✅ Save Profile
  saveProfile() {
    const formData = new FormData();

    formData.append('mobile', this.profile.mobile);
    formData.append('address', this.profile.address);
    formData.append('present_address', this.profile.present_address);
    formData.append('experience', this.profile.experience);
    formData.append('skills', this.profile.skills);
    formData.append('description', this.profile.description);

    if (this.selectedFile) {
      formData.append('profile_image', this.selectedFile);
    }

    this.http.put('http://localhost:5000/api/users/update-profile', formData)
      .subscribe({
        next: () => {
          this.toastr.success('Profile setup completed!');
          this.showProfilePopup = false; // ✅ hide popup
        },
        error: () => {
          this.toastr.error('Failed to save profile');
        }
      });
  }

  // ✅ Logout
  logout() {
    this.auth.logout();
    this.toastr.info("You are successfully logged out!");
    this.router.navigate(['/login']);
  }

}