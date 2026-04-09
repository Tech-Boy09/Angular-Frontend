import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../environment';
import { ChangeDetectorRef } from '@angular/core';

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
  salary: number | null = null;

  selectedFile: File | null = null;
  imagePreview: string | null = null;

  loading = false;
  isPageLoading = true;

  minDateTime = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const now = new Date();
    this.minDateTime = now.toISOString().slice(0, 16);

    setTimeout(() => {
      this.isPageLoading = false;
      this.cd.detectChanges();
    }, 300);
  }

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

    const now = new Date();
    const start = new Date(this.start_time);
    const end = this.end_time ? new Date(this.end_time) : null;

    if (start < now) {
      this.toastr.error("Start time cannot be in the past ❌");
      return;
    }

    if (end && end <= start) {
      this.toastr.error("End time must be after start time ❌");
      return;
    }

    this.loading = true;

    const formData = new FormData();

    formData.append('title', this.title);
    formData.append('description', this.description);
    formData.append('location', this.location);
    formData.append('start_time', this.start_time);

    // ✅ FIX: empty end_time mat bhej
    if (this.end_time) {
      formData.append('end_time', this.end_time);
    }

    formData.append('salary', this.salary ? this.salary.toString() : '0');

    // ✅ IMPORTANT: Cloudinary ke liye same field name
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.http.post(`${environment.apiBaseUrl}/api/tasks`, formData)
      .subscribe({
        next: () => {
          this.toastr.success('Task created successfully 🚀');
          this.router.navigate(['/my-tasks']);
        },
        error: (err) => {
          const msg = err?.error?.message || 'Failed to create task';
          this.toastr.error(msg);
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        }
      });
  }
}