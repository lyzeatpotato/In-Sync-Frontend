import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TaskService } from '../../../services/task.service';
import { Task } from '../../../models/task.model';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class TasksComponent implements OnInit {
  private taskService = inject(TaskService);
  private router = inject(Router);

  dailyTasks = this.taskService.dailyTasks;
  // For now, couple tasks are not implemented via API in this iteration
  coupleTasks = this.taskService.coupleTasks;

  ngOnInit() {
    this.taskService.getDailyTasks().pipe(
      catchError(err => {
        console.error('Failed to load tasks', err);
        return of([]); // Return an empty array on error
      })
    ).subscribe();
  }

  selectTask(task: Task, taskType: 'daily' | 'couple') {
    if (task.completed) {
      // Logic for un-completing can be added here if the API supports it
      return;
    }

    if (task.requiresSubmission) {
      // First, "start" the task with the API
      this.taskService.startTask(task.assignment_id).subscribe({
        next: () => {
          this.router.navigate(['/tasks', taskType, task.assignment_id]);
        },
        error: (err) => {
          // If already started, we can probably just navigate
          if (err.status === 409) { // Conflict - already started
            this.router.navigate(['/tasks', taskType, task.assignment_id]);
          } else {
            console.error('Failed to start task', err);
          }
        }
      });
    }
    // Simple toggle tasks are no longer part of the current API design
  }
}
