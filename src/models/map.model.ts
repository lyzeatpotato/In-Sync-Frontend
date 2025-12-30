export enum EventType {
  Empty = 'EMPTY',
  Treasure = 'TREASURE',
  Quest = 'QUEST',
  Memory = 'MEMORY',
  Start = 'START',
  Finish = 'FINISH'
}

export interface GridCell {
  id: number;
  type: EventType;
  icon: string;
  description: string;
  color: string; // Tailwind bg color class
}

export interface Player {
  id: number;
  name: string;
  position: number; // index in the grid array
  color: string; // Tailwind color class for token
  textColor: string;
}
