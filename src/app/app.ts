import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { FootBallComponent } from './football-game';
import { KnifeGameComponent } from './knife-game/knife-game.component';
import { DungeonGame } from './dungeon-game/dungeon-game';
import {  CrunchyVsMonstersComponent } from './crunchy-vs-monsters/crunchy-vs-monsters';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ CommonModule,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ball');
}
