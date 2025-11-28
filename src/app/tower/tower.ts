import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tower',
  imports: [],
  templateUrl: './tower.html',
  styleUrl: './tower.scss',
  standalone:true
})
export class Tower implements OnInit {
  ngOnInit(): void {
    this.injectFontFace();
    this.loadScripts();
  }

  private injectFontFace() {
    const style = document.createElement('style');
    style.textContent = `
      @font-face {
        font-family: 'amaranth';
        src: url('assets/tower-challenge/assets/fonts/amaranth-regular-webfont.woff2') format('woff2'),
             url('assets/tower-challenge/assets/fonts/amaranth-regular-webfont.woff') format('woff');
        font-weight: normal;
        font-style: normal;
      }
    `;
    document.head.appendChild(style);
  }

  private loadScripts() {
    const scripts = [
      'assets/tower-challenge/js/phaser.min.js',
      'assets/tower-challenge/js/box2d-plugin-full.js',
      'assets/tower-challenge/js/util.js',
      'assets/tower-challenge/js/states/BootState.js',
      'assets/tower-challenge/js/states/PreloadState.js',
      'assets/tower-challenge/js/states/MainMenuState.js',
      'assets/tower-challenge/js/states/GameState.js',
      'assets/tower-challenge/js/main.js'
    ];

    scripts.forEach(src => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      document.body.appendChild(script);
    });
  }
}
