import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-my-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-tasks.html',
  styleUrl: './my-tasks.scss'
})
export class MyTasks {

  tasks: any[] = [];
  loading = true;

  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  // 🔥 LOAD TASKS
  loadTasks() {
    const headers = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    };

    this.http.get<any[]>("https://angular-project-backend-kp9i.onrender.com/api/tasks/my", headers)
      .subscribe({
        next: (data) => {
          this.tasks = data;
          this.loading = false;
        },
        error: (err) => {
          console.error("Error loading tasks", err);
          this.loading = false;
        }
      });
  }

  // 🔥 CLOSE TASK
  closeTask(id: number) {
    const headers = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    };

    this.http.put(`https://angular-project-backend-kp9i.onrender.com/api/tasks/${id}/status`, {}, headers)
      .subscribe({
        next: () => {
          this.toastr.success("Task closed successfully ✅");
          this.loadTasks(); // 🔥 refresh UI
        },
        error: (err) => {
          console.error("Error closing task", err);
          this.toastr.error("Failed to close task ❌");
        }
      });
  }

}