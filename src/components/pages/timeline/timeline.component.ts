import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService, TimelineEvent as ApiTimelineEvent } from '../../../services/event.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

interface TimelineEvent {
  id: number;
  icon: string;
  title: string;
  description: string;
  timestamp: string;
  color: string; // Tailwind color class
}

const eventTypeMapping: { [key: string]: { icon: string; color: string; title: string } } = {
  'TREASURE': { icon: '🎁', color: 'bg-yellow-400', title: 'Found a Treasure!' },
  'TASK_COMPLETED': { icon: '✅', color: 'bg-green-400', title: 'Task Completed' },
  'MEMORY_UNLOCKED': { icon: '💖', color: 'bg-pink-400', title: 'Unlocked a Memory' },
  'LEVEL_UP': { icon: '⭐', color: 'bg-amber-400', title: 'Leveled Up!' },
  'DEFAULT': { icon: '🗺️', color: 'bg-indigo-400', title: 'Adventure Event' },
};

@Component({
  selector: 'app-timeline',
  templateUrl: './timeline.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class TimelineComponent implements OnInit {
  private eventService = inject(EventService);
  
  events = signal<TimelineEvent[]>([]);

  ngOnInit() {
    this.eventService.getTimeline().pipe(
      catchError(() => of([])) // On error, return empty array
    ).subscribe(apiEvents => {
      const mappedEvents = apiEvents.map(event => this.mapApiEventToViewModel(event));
      this.events.set(mappedEvents);
    });
  }

  private mapApiEventToViewModel(apiEvent: ApiTimelineEvent): TimelineEvent {
    const mapping = eventTypeMapping[apiEvent.event_type] || eventTypeMapping['DEFAULT'];
    return {
      id: apiEvent.id,
      icon: mapping.icon,
      title: mapping.title,
      description: apiEvent.description,
      timestamp: new Date(apiEvent.timestamp).toLocaleString(),
      color: mapping.color,
    };
  }
}
