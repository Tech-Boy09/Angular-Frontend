import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.scss']
})
export class Notifications {

  notifications: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadNotifications();
    this.markAllAsRead(); // 🔥 important
  }

  // 🔔 LOAD NOTIFICATIONS
  loadNotifications() {
    const token = localStorage.getItem('token');

    this.http.get<any[]>('https://angular-project-backend-kp9i.onrender.com/api/notifications', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe(res => {
      this.notifications = res;
    });
  }

  // ✅ MARK ALL AS READ
  markAllAsRead() {
    const token = localStorage.getItem('token');

    this.http.put('https://angular-project-backend-kp9i.onrender.com/api/notifications/read-all', {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe();
  }

  // 💬 OPEN CHAT
  openChat(n: any) {
    this.router.navigate(['/chat'], {
      queryParams: {
        task_id: n.task_id,
        user_id: n.sender_id
      }
    });
  }

}