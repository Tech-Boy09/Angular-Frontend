import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { RequestsService } from '../../services/requests.service';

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
    private router: Router
  ) {}

  ngOnInit() {
    this.service.getReceivedRequests().subscribe(res => this.requests = res);
  }

  acceptRequest(id: number) {
    this.service.acceptRequest(id).subscribe(() => this.ngOnInit());
  }

  rejectRequest(id: number) {
    this.service.rejectRequest(id).subscribe(() => this.ngOnInit());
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