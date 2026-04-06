import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  id: number; 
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

  private baseUrl = 'https://angular-project-backend-kp9i.onrender.com/api/tasks';

  constructor(private http: HttpClient) {}

  getFeedTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/feed`);
  }

}