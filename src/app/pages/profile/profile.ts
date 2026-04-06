import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class Profile {

  profile: any = {};
  selectedFile: File | null = null;
  previewImage: any = null;

  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) {
    this.loadProfile();
  }

  // ✅ LOAD PROFILE
  loadProfile() {
    this.http.get<any>('http://localhost:5000/api/users/me')
      .subscribe(res => {
        this.profile = res;

        if (res.profile_image) {
          this.previewImage = `http://localhost:5000${res.profile_image}`;
        }
      });
  }

  // ✅ FILE SELECT
  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewImage = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // ✅ UPDATE PROFILE
  updateProfile() {
    const formData = new FormData();

    formData.append('mobile', this.profile.mobile || '');
    formData.append('address', this.profile.address || '');
    formData.append('present_address', this.profile.present_address || '');
    formData.append('experience', this.profile.experience || '');
    formData.append('skills', this.profile.skills || '');
    formData.append('description', this.profile.description || '');

    if (this.selectedFile) {
      formData.append('profile_image', this.selectedFile);
    }

    this.http.put('http://localhost:5000/api/users/update-profile', formData)
      .subscribe({
        next: () => {
  this.toastr.success('Profile updated!');

  // 🔥 RELOAD USER FROM SERVER
  this.http.get<any>('http://localhost:5000/api/users/me')
    .subscribe(res => {
      localStorage.setItem('user', JSON.stringify(res));
    });

  this.loadProfile();
},
        error: () => {
          this.toastr.error('Update failed');
        }
      });
  }
}