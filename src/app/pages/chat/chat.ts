import { Component, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.scss']
})
export class Chat implements OnDestroy, AfterViewInit {

  taskId: any;
  userId: any;          
  currentUserId: any;   
  messages: any[] = [];
  newMessage = '';

  @ViewChild('chatBox') chatBox!: ElementRef;

  interval: any;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private location: Location
  ) {
    this.taskId = this.route.snapshot.queryParams['task_id'];
    this.userId = this.route.snapshot.queryParams['user_id'];

    this.currentUserId = localStorage.getItem('user_id');

    this.loadMessages();

    this.interval = setInterval(() => this.loadMessages(), 3000);
  }

  ngAfterViewInit() {
    this.scrollToBottom();
  }

  loadMessages() {
  this.http.get<any[]>(
    `https://angular-project-backend-kp9i.onrender.com/api/chat/messages?task_id=${this.taskId}&user_id=${this.currentUserId}`
  ).subscribe(res => {

    if (JSON.stringify(this.messages) !== JSON.stringify(res)) {

  
      this.messages = res.map(m => ({
        ...m,
        is_read: true  
      }));

      setTimeout(() => {
        this.scrollToBottom();
      }, 100);
    }

  });
}

scrollToBottom() {
  setTimeout(() => {
    this.chatBox.nativeElement.scrollTop =
      this.chatBox.nativeElement.scrollHeight;
  }, 100);
}

  send() {
    if (!this.newMessage.trim()) return;

    const msg = this.newMessage;

   this.messages.push({
  message: msg,
  sender_id: this.currentUserId,
  created_at: new Date(),
  is_read: false
});

    this.newMessage = '';
    this.scrollToBottom();

    this.http.post('https://angular-project-backend-kp9i.onrender.com/api/chat/send', {
      task_id: this.taskId,
      receiver_id: this.userId,   
      message: msg
    }).subscribe(() => {
      this.loadMessages();
    });
  }

  goBack() {
    this.location.back();
  }

  ngOnDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}