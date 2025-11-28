import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-crunchy-vs-monsters',
  imports: [],
  templateUrl: './crunchy-vs-monsters.html',
  styleUrl: './crunchy-vs-monsters.scss',
  standalone: true,
   encapsulation: ViewEncapsulation.Emulated 
})
export class CrunchyVsMonstersComponent implements OnInit, OnDestroy {
  private scripts: HTMLScriptElement[] = [];

  ngOnInit(): void {
    const scriptUrls = [
      'assets/crunchy-monsters/js/phaser.min.js',
      'assets/crunchy-monsters/js/util.js',
      'assets/crunchy-monsters/js/states/BootState.js',
      'assets/crunchy-monsters/js/states/PreloadState.js',
      'assets/crunchy-monsters/js/states/MainMenuState.js',
      'assets/crunchy-monsters/js/states/LevelSelectState.js',
      'assets/crunchy-monsters/js/states/GameState.js',
      'assets/crunchy-monsters/js/main.js'
    ];

    this.loadScriptsSequentially(scriptUrls);
  }

  private loadScriptsSequentially(urls: string[], index = 0): void {
    if (index >= urls.length) return;

    const script = document.createElement('script');
    script.src = urls[index];
    script.async = false;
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