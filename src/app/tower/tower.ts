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
        src: url('tower-challenge/assets/fonts/amaranth-regular-webfont.woff2') format('woff2'),
             url('tower-challenge/assets/fonts/amaranth-regular-webfont.woff') format('woff');
        font-weight: normal;
        font-style: normal;
      }
    `;
    document.head.appendChild(style);
  }

  private loadScripts() {
    const scripts = [
      'tower-challenge/js/phaser.min.js',
      'tower-challenge/js/box2d-plugin-full.js',
      'tower-challenge/js/util.js',
      'tower-challenge/js/states/BootState.js',
      'tower-challenge/js/states/PreloadState.js',
      'tower-challenge/js/states/MainMenuState.js',
      'tower-challenge/js/states/GameState.js',
      'tower-challenge/js/main.js'
    ];

    scripts.forEach(src => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      document.body.appendChild(script);
    });
  }
}
