import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

export interface TimelineEvent {
  id: number;
  event_type: string;
  description: string;
  timestamp: string;
  // Add other fields from API as needed
}

@Injectable({ providedIn: 'root' })
export class EventService {
  private http = inject(HttpClient);

  getTimeline(limit = 50, days = 7) {
    return this.http.get<TimelineEvent[]>(`${environment.apiUrl}/event/timeline`, {
      params: {
        limit: limit.toString(),
        days: days.toString()
      }
    });
  }
}
