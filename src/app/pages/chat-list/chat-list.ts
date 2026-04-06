import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chat-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chat-list.html',
  styleUrls: ['./chat-list.scss']
})
export class ChatList implements OnInit {

  chats: any[] = [];
  currentUserId: any;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.currentUserId = localStorage.getItem('user_id');
    this.loadChats();
  }

  loadChats() {
    this.http.get<any[]>(`http://localhost:5000/api/chat/list?user_id=${this.currentUserId}`)
      .subscribe(res => {
        this.chats = res;
      });
  }

  openChat(chat: any) {
    this.router.navigate(['/chat'], {
      queryParams: {
        task_id: chat.task_id,
        user_id: chat.other_user_id
      }
    });
  }

}