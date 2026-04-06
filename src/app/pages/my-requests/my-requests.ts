import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RequestsService } from '../../services/requests.service';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-requests',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-requests.html'
})
export class MyRequests {

  requests: any[] = [];

  // 🔐 OTP STATES
  showOtpModal = false;
  selectedRequest: any = null;
  otp: string = '';
  isSendingOtp = false;

  constructor(
    private service: RequestsService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.loadRequests();
  }

  loadRequests() {
    this.service.getMyRequests().subscribe(res => this.requests = res);
  }

  // 💬 CHAT
  openChat(r: any) {
    this.router.navigate(['/chat'], {
      queryParams: {
        task_id: r.task_id,
        user_id: r.requester_id
      }
    });
  }

  // 🔥 START COMPLETION (SEND OTP)
  startCompletion(r: any) {

  if (this.isSendingOtp) return;

  this.isSendingOtp = true;
  this.selectedRequest = r;

  // 🔥 UI instantly open
  this.showOtpModal = true;

  // 🔥 API background me
  this.http.post('https://angular-project-backend-kp9i.onrender.com/api/tasks/send-otp', {
    task_id: r.task_id
  }).subscribe({
    next: () => {
      // nothing (already opened modal)
    },
    error: () => {
      alert("Failed to send OTP ❌");
      this.showOtpModal = false;
    },
    complete: () => {
      this.isSendingOtp = false;
    }
  });
}
  // 🔐 VERIFY OTP
  verifyOtp() {
    if (!this.otp) {
      alert("Enter OTP first");
      return;
    }

    this.http.post('https://angular-project-backend-kp9i.onrender.com/api/tasks/verify-otp', {
      task_id: this.selectedRequest.task_id,
      otp: this.otp
    }).subscribe({
      next: () => {
        alert("Task marked as completed ✅");
        this.showOtpModal = false;
        this.otp = '';
        this.loadRequests(); // refresh
      },
      error: () => {
        alert("Invalid OTP ❌");
      }
    });
  }

  // ❌ CLOSE MODAL
  closeOtp() {
    this.showOtpModal = false;
    this.otp = '';
  }

}