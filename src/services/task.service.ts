import { Injectable, inject, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../models/task.model';
import { environment } from '../environments/environment';
import { map, tap } from 'rxjs/operators';
import { signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);

  private _dailyTasks = signal<Task[]>([]);

  // Public signals derived from the private one
  dailyTasks = computed(() => this._dailyTasks());

  getDailyTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${environment.apiUrl}/tasks/daily`).pipe(
      map(tasks => tasks.map(task => ({
        ...task,
        // Add client-side derived properties for UI logic
        completed: task.status === 'VERIFIED',
        requiresSubmission: task.status !== 'VERIFIED' && task.status !== 'REJECTED'
      }))),
      tap(tasks => this._dailyTasks.set(tasks))
    );
  }

  getTask(type: 'daily' | 'couple', assignment_id: number): Task | undefined {
    // For now, only daily tasks are handled
    if (type === 'daily') {
      return this._dailyTasks().find(t => t.assignment_id === assignment_id);
    }
    return undefined;
  }

  startTask(assignmentId: number): Observable<any> {
    return this.http.post(`${environment.apiUrl}/tasks/${assignmentId}/start`, {});
  }

  submitTask(assignmentId: number, submission: { content: string, image_url?: string }): Observable<any> {
    return this.http.post(`${environment.apiUrl}/tasks/${assignmentId}/submit`, submission).pipe(
      tap(() => this.getDailyTasks().subscribe()) // Refresh task list after submission
    );
  }
}
