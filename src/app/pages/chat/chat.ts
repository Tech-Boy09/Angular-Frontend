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
  userId: any;          // 👉 other user
  currentUserId: any;   // 👉 logged-in user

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

    // 🔥 GET CURRENT USER
    this.currentUserId = localStorage.getItem('user_id');

    this.loadMessages();

    this.interval = setInterval(() => this.loadMessages(), 3000);
  }

  ngAfterViewInit() {
    this.scrollToBottom();
  }

  // ✅ LOAD MESSAGES (FIXED)
  loadMessages() {
  this.http.get<any[]>(
    `http://localhost:5000/api/chat/messages?task_id=${this.taskId}&user_id=${this.currentUserId}`
  ).subscribe(res => {

    if (JSON.stringify(this.messages) !== JSON.stringify(res)) {

      // ✅ REPLACE THIS LINE
      this.messages = res.map(m => ({
        ...m,
        is_read: true   // 🔥 mark as read (UI for now)
      }));

      setTimeout(() => {
        this.scrollToBottom();
      }, 100);
    }

  });
}

  // 🔽 SCROLL
  scrollToBottom() {
    if (this.chatBox) {
      this.chatBox.nativeElement.scrollTop =
        this.chatBox.nativeElement.scrollHeight;
    }
  }

  // ✅ SEND MESSAGE (FIXED)
  send() {
    if (!this.newMessage.trim()) return;

    const msg = this.newMessage;

    // 🔥 show instantly (correct sender)
   this.messages.push({
  message: msg,
  sender_id: this.currentUserId,
  created_at: new Date(),
  is_read: false
});

    this.newMessage = '';
    this.scrollToBottom();

    this.http.post('http://localhost:5000/api/chat/send', {
      task_id: this.taskId,
      receiver_id: this.userId,   // 👉 other user
      message: msg
    }).subscribe(() => {
      this.loadMessages();
    });
  }

  // 🔙 BACK
  goBack() {
    this.location.back();
  }

  // 🧹 CLEANUP
  ngOnDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}