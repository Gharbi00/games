import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-infur-birds',
  imports: [],
  templateUrl: './infur-birds.html',
  styleUrl: './infur-birds.scss'
})
export class InfurBirds implements OnInit, OnDestroy {
  private scripts: HTMLScriptElement[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const scriptUrls = [
      'assets/infur-bird/js/phaser.min.js',
      'assets/infur-bird/js/loader.js'
      ];

      this.loadScriptsSequentially(scriptUrls);
    }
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
    if (isPlatformBrowser(this.platformId)) {
      for (const script of this.scripts) {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      }

      if ((window as any).game) {
        (window as any).game.destroy(true);
      }
    }
  }
}