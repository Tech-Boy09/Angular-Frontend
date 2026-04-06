import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  id: number; // 🔥 IMPORTANT FIX
  title: string;
  description: string;
  location: string;
  start_time: string;
  status: string;
  picture?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TasksService {

  private baseUrl = 'http://localhost:5000/api/tasks';

  constructor(private http: HttpClient) {}

  // ✅ FEED
  getFeedTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/feed`);
  }

}