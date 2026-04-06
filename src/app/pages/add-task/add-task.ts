import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

import { environment } from '../../../environment';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.scss'
})
export class AddTask {

  title = "";
  description = "";
  location = "";
  start_time = "";
  end_time = "";

  // ✅ NEW: SALARY
  salary: number | null = null;

  // 🔥 IMAGE VARIABLES
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  loading = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {}

  // 🔥 HANDLE IMAGE
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (file) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  createTask() {

    if (this.loading) return;
    this.loading = true;

    const formData = new FormData();

    formData.append('title', this.title);
    formData.append('description', this.description);
    formData.append('location', this.location);
    formData.append('start_time', this.start_time);
    formData.append('end_time', this.end_time);

    // ✅ ADD SALARY
    formData.append('salary', this.salary ? this.salary.toString() : '0');

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.http.post<{ message: string }>(
      `${environment.apiBaseUrl}/api/tasks`,
      formData
    ).subscribe({
      next: () => {
        this.toastr.success('Task created successfully');
        this.router.navigate(['/my-tasks']);
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to create task. Please try again.';
        this.toastr.error(msg);
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });

  }

}