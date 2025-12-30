import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridCell, EventType, Player } from '../../models/map.model';

const MAP_SIZE = 64; // 8x8 grid

@Component({
  selector: 'app-game-map',
  templateUrl: './game-map.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class GameMapComponent {
  mapData = signal<GridCell[]>(this.generateMap());
  
  player1 = signal<Player>({ id: 1, name: 'Player 1', position: 0, color: 'bg-rose-500', textColor: 'text-rose-500' });
  player2 = signal<Player>({ id: 2, name: 'Player 2', position: 0, color: 'bg-sky-500', textColor: 'text-sky-500' });
  
  activePlayer = signal<number>(1);
  diceResult = signal<number | null>(null);
  lastActionMessage = signal<string>('Game started! Player 1, it\'s your turn to roll the dice.');

  isPlayerOnCell = computed(() => {
    const p1Pos = this.player1().position;
    const p2Pos = this.player2().position;
    return (cellId: number) => ({
      isP1: p1Pos === cellId,
      isP2: p2Pos === cellId,
    });
  });

  private generateMap(): GridCell[] {
    const map: GridCell[] = [];
    for (let i = 0; i < MAP_SIZE; i++) {
      let type = EventType.Empty;
      const rand = Math.random();

      if (i === 0) {
        type = EventType.Start;
      } else if (i === MAP_SIZE - 1) {
        type = EventType.Finish;
      } else if (rand < 0.15) {
        type = EventType.Treasure;
      } else if (rand < 0.3) {
        type = EventType.Quest;
      } else if (rand < 0.4) {
        type = EventType.Memory;
      }
      map.push(this.createCell(i, type));
    }
    return map;
  }

  private createCell(id: number, type: EventType): GridCell {
    const cellData = {
      [EventType.Empty]: { icon: '🐾', description: 'An empty path. A moment of peace.', color: 'bg-green-100' },
      [EventType.Treasure]: { icon: '🎁', description: 'You found a treasure chest!', color: 'bg-yellow-200' },
      [EventType.Quest]: { icon: '❓', description: 'A new quest awaits!', color: 'bg-blue-200' },
      [EventType.Memory]: { icon: '💖', description: 'A shared memory is unlocked!', color: 'bg-pink-200' },
      [EventType.Start]: { icon: '🏁', description: 'The journey begins!', color: 'bg-gray-300' },
      [EventType.Finish]: { icon: '🏆', description: 'Goal! You\'ve reached the end of this chapter.', color: 'bg-amber-400' },
    };
    return { id, type, ...cellData[type] };
  }

  rollDice() {
    const roll = Math.floor(Math.random() * 6) + 1;
    this.diceResult.set(roll);
    
    const currentPlayer = this.activePlayer() === 1 ? this.player1 : this.player2;
    
    currentPlayer.update(p => {
      const newPosition = Math.min(p.position + roll, MAP_SIZE - 1);
      return { ...p, position: newPosition };
    });

    const newCell = this.mapData()[currentPlayer().position];
    this.lastActionMessage.set(`Player ${this.activePlayer()} rolled a ${roll}! ${newCell.description}`);
    
    this.activePlayer.update(p => (p === 1 ? 2 : 1));
  }
}
