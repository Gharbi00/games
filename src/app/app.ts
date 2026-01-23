import { Component, signal ,Renderer2} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GameTrackerService } from './shared/services/game-tracker.service';


@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App  {
  protected readonly title = signal('ball');
  constructor(private tracker: GameTrackerService,private renderer: Renderer2) { }
}
