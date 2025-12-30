import { Component, ChangeDetectionStrategy } from '@angular/core';
import { GameMapComponent } from './components/game-map/game-map.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GameMapComponent],
})
export class AppComponent {
  title = '同频 (In Sync)';
}
