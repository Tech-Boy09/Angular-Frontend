import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environment';

export interface RequestItem {
  id: number;
  task_id: number;
  requester_id: number;
  status: string;
  created_at: string;
  title?: string;
  location?: string;
  first_name?: string;
}

@Injectable({
  providedIn: 'root',
})
export class RequestsService {
  constructor(private http: HttpClient) {}

  // 🔑 COMMON AUTH HEADER
  private getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    };
  }

  // 🔥 SEND REQUEST
  sendRequest(taskId: number): Observable<{ message: string; request: RequestItem }> {
    return this.http.post<{ message: string; request: RequestItem }>(
      `${environment.apiBaseUrl}/api/requests`,
      { task_id: taskId },
      this.getAuthHeaders()
    );
  }

  // 🔥 MY REQUESTS
  getMyRequests(): Observable<RequestItem[]> {
    return this.http.get<RequestItem[]>(
      `${environment.apiBaseUrl}/api/requests/my`,
      this.getAuthHeaders()
    );
  }

  // 🔥 RECEIVED REQUESTS
  getReceivedRequests(): Observable<RequestItem[]> {
    return this.http.get<RequestItem[]>(
      `${environment.apiBaseUrl}/api/requests/received`,
      this.getAuthHeaders()
    );
  }

  // 🔥 ACCEPT REQUEST
  acceptRequest(id: number) {
    return this.http.put(
      `${environment.apiBaseUrl}/api/requests/accept/${id}`,
      {},
      this.getAuthHeaders()
    );
  }

  // 🔥 REJECT REQUEST
  rejectRequest(id: number) {
    return this.http.put(
      `${environment.apiBaseUrl}/api/requests/reject/${id}`,
      {},
      this.getAuthHeaders()
    );
  }
}