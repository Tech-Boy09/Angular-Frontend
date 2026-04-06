import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RequestsService } from '../../services/requests.service';

@Component({
  selector: 'app-my-requests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-requests.html'
})
export class MyRequests {

  requests: any[] = [];

  constructor(
    private service: RequestsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.service.getMyRequests().subscribe(res => this.requests = res);
  }

  openChat(r: any) {
    this.router.navigate(['/chat'], {
      queryParams: {
        task_id: r.task_id,
        user_id: r.requester_id
      }
    });
  }
}