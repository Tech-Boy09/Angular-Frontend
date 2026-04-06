import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.scss']
})
export class Notifications {

  notifications: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadNotifications();
  }
  

  loadNotifications() {
    const token = localStorage.getItem('token');

    this.http.get<any[]>('http://localhost:5000/api/notifications', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).subscribe(res => {
      this.notifications = res;
    });
  }
}