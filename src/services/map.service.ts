import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { GridCell, Player } from '../models/map.model';
import { tap } from 'rxjs';

export interface MapState {
  map_data: GridCell[];
  player1_position: number;
  player2_position: number;
}

@Injectable({ providedIn: 'root' })
export class MapService {
  private http = inject(HttpClient);

  mapData = signal<GridCell[]>([]);
  player1Position = signal<number>(0);
  player2Position = signal<number>(0);

  getCurrentMap() {
    return this.http.get<MapState>(`${environment.apiUrl}/map/current`).pipe(
      tap(state => {
        this.mapData.set(state.map_data);
        this.player1Position.set(state.player1_position);
        this.player2Position.set(state.player2_position);
      })
    );
  }

  rollDice() {
    return this.http.post<{ dice_roll: number; new_position: number; event: any }>(`${environment.apiUrl}/map/roll-dice`, {}).pipe(
      tap(response => {
        // After rolling, refresh the map state to get the updated position of the active player
        this.getCurrentMap().subscribe();
      })
    );
  }
}
