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

  private getAuthHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    };
  }

  sendRequest(taskId: number): Observable<{ message: string; request: RequestItem }> {
    return this.http.post<{ message: string; request: RequestItem }>(
      `${environment.apiBaseUrl}/api/requests`,
      { task_id: taskId },
      this.getAuthHeaders()
    );
  }

  getMyRequests(): Observable<RequestItem[]> {
    return this.http.get<RequestItem[]>(
      `${environment.apiBaseUrl}/api/requests/my`,
      this.getAuthHeaders()
    );
  }

  getReceivedRequests(): Observable<RequestItem[]> {
    return this.http.get<RequestItem[]>(
      `${environment.apiBaseUrl}/api/requests/received`,
      this.getAuthHeaders()
    );
  }

  acceptRequest(id: number) {
    return this.http.put(
      `${environment.apiBaseUrl}/api/requests/accept/${id}`,
      {},
      this.getAuthHeaders()
    );
  }

  rejectRequest(id: number) {
    return this.http.put(
      `${environment.apiBaseUrl}/api/requests/reject/${id}`,
      {},
      this.getAuthHeaders()
    );
  }
}