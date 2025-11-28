import { Component, OnInit, OnDestroy, ElementRef, ViewChild, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-dungeon-game',
  imports: [],
  templateUrl: './dungeon-game.html',
  styleUrl: './dungeon-game.scss',
  standalone: true,
    encapsulation: ViewEncapsulation.Emulated 
})


export class DungeonGame implements OnInit, OnDestroy {

  private scripts: HTMLScriptElement[] = [];

  ngOnInit(): void {
    const scriptUrls = [
      'assets/dungeon-escape/js/phaser.min.js', // Phaser FIRST
      'assets/dungeon-escape/js/util.js',
      'assets/dungeon-escape/js/states/BootState.js',
      'assets/dungeon-escape/js/states/PreloadState.js',
      'assets/dungeon-escape/js/states/MainMenuState.js',
      'assets/dungeon-escape/js/states/GameState.js',
      'assets/dungeon-escape/js/main.js', // Main LAST
    ];

    this.loadScriptsSequentially(scriptUrls);
  }

  loadScriptsSequentially(urls: string[], index = 0): void {
    if (index >= urls.length) return;

    const script = document.createElement('script');
    script.src = urls[index];
    script.onload = () => this.loadScriptsSequentially(urls, index + 1);
    script.onerror = () => console.error(`Failed to load script: ${urls[index]}`);
    document.body.appendChild(script);
    this.scripts.push(script);
  }

  ngOnDestroy(): void {
    for (const script of this.scripts) {
      document.body.removeChild(script);
    }

    if ((window as any).game) {
      (window as any).game.destroy(true);
    }
  }
}