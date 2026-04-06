import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { RequestsService } from '../../services/requests.service';
import { HttpClient } from '@angular/common/http'; // ✅ ADD THIS

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './requests.html'
})
export class Requests {

  requests: any[] = [];

  constructor(
    private service: RequestsService,
    private router: Router,
    private http: HttpClient // ✅ ADD THIS
  ) {}

  ngOnInit() {
    this.loadRequests();
  }

  // 🔥 LOAD FUNCTION (missing tha)
  loadRequests() {
    this.service.getReceivedRequests()
      .subscribe(res => this.requests = res);
  }

  // ✅ ACCEPT
  acceptRequest(id: number) {
    console.log("Accept clicked:", id);

    this.http.put(`https://angular-project-backend-kp9i.onrender.com/api/requests/accept/${id}`, {})
      .subscribe({
        next: () => {
          alert("Accepted ✅");
          this.loadRequests();
        },
        error: (err) => {
          console.error(err);
          alert("Error ❌");
        }
      });
  }

  // ❌ REJECT
  rejectRequest(id: number) {
    console.log("Reject clicked:", id);

    this.http.put(`https://angular-project-backend-kp9i.onrender.com/api/requests/reject/${id}`, {})
      .subscribe({
        next: () => {
          alert("Rejected ❌");
          this.loadRequests();
        },
        error: (err) => {
          console.error(err);
          alert("Error ❌");
        }
      });
  }

  openChat(r: any) {
    this.router.navigate(['/chat'], {
      queryParams: {
        task_id: r.task_id,
        user_id: r.requester_id
      }
    });
  }

  viewProfile(r: any) {
    this.router.navigate(['/profile-view'], {
      queryParams: {
        user_id: r.requester_id
      }
    });
  }
}