import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Task } from '../../../models/task.model';
import { TaskService } from '../../../services/task.service';
import { toObservable } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-task-submission',
  templateUrl: './task-submission.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
})
export class TaskSubmissionComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private taskService = inject(TaskService);

  loading = signal(false);
  errorMessage = signal<string | null>(null);

  task = signal<Task | undefined>(undefined);

  constructor() {
    const type = this.route.snapshot.paramMap.get('type') as 'daily' | 'couple';
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task.set(this.taskService.getTask(type, id));
  }

  submissionText = signal('');

  submitTask() {
    const currentTask = this.task();
    if (!currentTask || this.submissionText().trim().length === 0) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    
    const submission = { content: this.submissionText().trim() };

    this.taskService.submitTask(currentTask.assignment_id, submission)
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: () => this.router.navigate(['/tasks']),
        error: (err) => {
          console.error('Submission failed', err);
          this.errorMessage.set('Could not submit task. Please try again.');
        }
      });
  }

  goBack() {
    this.location.back();
  }
}
