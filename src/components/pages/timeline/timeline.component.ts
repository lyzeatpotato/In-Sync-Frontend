import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TimelineEvent {
  id: number;
  icon: string;
  title: string;
  description: string;
  timestamp: string;
  color: string; // Tailwind color class
}

@Component({
  selector: 'app-timeline',
  templateUrl: './timeline.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class TimelineComponent {
  events = signal<TimelineEvent[]>([
    { id: 1, icon: '🎁', title: 'Found a Treasure!', description: 'You landed on a treasure square and got a special item.', timestamp: 'Yesterday', color: 'bg-yellow-400' },
    { id: 2, icon: '✅', title: 'Task Completed: Date Night', description: 'You both planned a wonderful date night.', timestamp: '2 days ago', color: 'bg-green-400' },
    { id: 3, icon: '💖', title: 'Unlocked a Memory', description: 'Landed on a memory square, reliving a special moment.', timestamp: '3 days ago', color: 'bg-pink-400' },
    { id: 4, icon: '🏁', title: 'Started a New Journey', description: 'You began your adventure on the map together.', timestamp: '4 days ago', color: 'bg-indigo-400' },
  ]);
}
