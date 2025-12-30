import { Component, ChangeDetectionStrategy, signal, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GridCell, EventType, Player } from '../../models/map.model';
import { MapService } from '../../../services/map.service';
import { catchError, finalize, of } from 'rxjs';

@Component({
  selector: 'app-game-map',
  templateUrl: './game-map.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class GameMapComponent implements OnInit {
  private mapService = inject(MapService);

  // Signals now get their data from the service
  mapData = this.mapService.mapData;
  
  player1 = signal<Player>({ id: 1, name: 'Player 1', position: this.mapService.player1Position(), color: 'bg-rose-500', textColor: 'text-rose-500' });
  player2 = signal<Player>({ id: 2, name: 'Player 2', position: this.mapService.player2Position(), color: 'bg-sky-500', textColor: 'text-sky-500' });
  
  // These could also be driven by the API in the future
  activePlayer = signal<number>(1);
  diceResult = signal<number | null>(null);
  lastActionMessage = signal<string>('Welcome to the map! Roll the dice to begin.');
  loading = signal(false);

  isPlayerOnCell = computed(() => {
    const p1Pos = this.mapService.player1Position();
    const p2Pos = this.mapService.player2Position();
    return (cellId: number) => ({
      isP1: p1Pos === cellId,
      isP2: p2Pos === cellId,
    });
  });
  
  // player position computed from service signal
  player1Position = computed(() => this.mapService.player1Position());
  player2Position = computed(() => this.mapService.player2Position());

  ngOnInit() {
    this.loading.set(true);
    this.mapService.getCurrentMap().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      error: err => {
        console.error("Failed to load map", err);
        this.lastActionMessage.set("Could not load map data.");
      }
    });
  }

  rollDice() {
    this.loading.set(true);
    this.diceResult.set(null);
    this.mapService.rollDice().pipe(
      finalize(() => this.loading.set(false)),
      catchError(err => {
        console.error("Failed to roll dice", err);
        this.lastActionMessage.set("An error occurred while rolling the dice.");
        return of(null);
      })
    ).subscribe(response => {
      if (response) {
        this.diceResult.set(response.dice_roll);
        this.lastActionMessage.set(`You rolled a ${response.dice_roll}! ${response.event?.description || 'You move forward.'}`);
        // Switch active player (client-side for now)
        this.activePlayer.update(p => (p === 1 ? 2 : 1));
      }
    });
  }
}
