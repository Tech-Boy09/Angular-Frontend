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

  
  completedCount = 0;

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

  ngOnInit() {
    import('../add-task/add-task'); // pre-load
  }

  loadUser() {
    this.http.get<User>('https://angular-project-backend-kp9i.onrender.com/api/users/me')
      .subscribe({
        next: (res) => {
          this.user = res;

          if (!res.is_profile_complete) {
            this.showProfilePopup = true;
          }
        },
        error: () => {
          console.log('Failed to load user');
        }
      });
  }

  loadTasks() {
    this.http.get<Task[]>('https://angular-project-backend-kp9i.onrender.com/api/tasks/my')
      .subscribe({
        next: (res) => {
          this.tasks = res;

          // 🔥 COUNT COMPLETED TASKS
          this.completedCount = this.tasks.filter(
            t => t.status === 'COMPLETED'
          ).length;
        },
        error: () => {
          console.log('No tasks found');
        }
      });
  }

  onFileSelect(event: any) {
    this.selectedFile = event.target.files[0];
  }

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

    this.http.put('https://angular-project-backend-kp9i.onrender.com/api/users/update-profile', formData)
      .subscribe({
        next: () => {
          this.toastr.success('Profile setup completed!');
          this.showProfilePopup = false;
        },
        error: () => {
          this.toastr.error('Failed to save profile');
        }
      });
  }

  logout() {
    this.auth.logout();
    this.toastr.info("You are successfully logged out!");
    this.router.navigate(['/login']);
  }

}