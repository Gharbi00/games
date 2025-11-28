import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-birds-war',
  imports: [],
  templateUrl: './birds-war.html',
  styleUrl: './birds-war.scss',
  standalone: true,
  encapsulation: ViewEncapsulation.Emulated
})
export class BirdsWar implements OnInit, OnDestroy {
  ngOnInit(): void {
    this.loadScripts();
  }

  ngOnDestroy(): void {
    // Clean up any game resources if needed
    const gameElements = document.querySelectorAll('script[src*="js/"]');
    gameElements.forEach(element => element.remove());
  }

  loadScripts() {
    const scripts = [
      'assets/birds-war/game/js/phaser.min.js',
      'assets/birds-war/game/js/util.js',
      'assets/birds-war/game/js/states/BootState.js',
      'assets/birds-war/game/js/states/PreloadState.js',
      'assets/birds-war/game/js/states/MainMenuState.js',
      'assets/birds-war/game/js/states/GameState.js',
      'assets/birds-war/game/js/main.js'
    ];

    scripts.forEach(src => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false; // maintain execution order
      document.body.appendChild(script);
    });
  }
}
