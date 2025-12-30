import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class TasksComponent {
  dailyTasks = signal<Task[]>([
    { id: 1, title: 'Share a photo from your day', description: 'A pic is worth a thousand words!', completed: false },
    { id: 2, title: 'Say "I love you"', description: 'Remind each other.', completed: true },
    { id: 3, title: 'Ask about their day', description: 'And really listen.', completed: false },
  ]);

  coupleTasks = signal<Task[]>([
    { id: 1, title: 'Plan a date night', description: 'Something fun for the weekend.', completed: false },
    { id: 2, title: 'Cook a meal together', description: 'Teamwork makes the dream work (and dinner).', completed: false },
  ]);

  toggleTask(task: Task, taskType: 'daily' | 'couple') {
    if (taskType === 'daily') {
      this.dailyTasks.update(tasks =>
        tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t)
      );
    } else {
      this.coupleTasks.update(tasks =>
        tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t)
      );
    }
  }
}
