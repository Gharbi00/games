import { isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, Inject, OnDestroy, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';

@Component({
  selector: 'app-drop-it',
  imports: [],
  templateUrl: './drop-it.html',
  styleUrl: './drop-it.scss'
})
export class DropIt implements OnInit, OnDestroy {
  @ViewChild('gameContainer', { static: true }) gameContainer!: ElementRef;

  private scripts: HTMLScriptElement[] = [];
  private game: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // List of scripts in order
    const scriptUrls = [
      'assets/drop-it/scripts/phaser.min.js',
      'assets/drop-it/scripts/boot.js',
      'assets/drop-it/scripts/preload.js',
      'assets/drop-it/scripts/menu.js',
      'assets/drop-it/scripts/game.js'
    ];

    this.loadScriptsSequentially(scriptUrls);
  }

  private loadScriptsSequentially(urls: string[], index = 0): void {
    if (index >= urls.length) {
      this.initGameContainer(); // Init after all scripts loaded
      return;
    }

    const script = document.createElement('script');
    script.src = urls[index];
    script.async = false;
    script.onload = () => this.loadScriptsSequentially(urls, index + 1);
    script.onerror = () => console.error(`Failed to load script: ${urls[index]}`);
    this.gameContainer.nativeElement.appendChild(script); // attach only to this component
    this.scripts.push(script);
  }

  private initGameContainer(): void {
    // If your boot.js or game scripts automatically create a Phaser.Game using `document.getElementById('game_content')`, 
    // no extra initialization may be needed.
    // Otherwise, you could initialize Phaser here:
    // const Phaser = (window as any).Phaser;
    // this.game = new Phaser.Game(1280, 720, Phaser.CANVAS, this.gameContainer.nativeElement);
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Remove dynamically loaded scripts
    for (const script of this.scripts) {
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    // Destroy Phaser game instance if it exists
    if (this.game) {
      this.game.destroy(true);
    }
  }
}