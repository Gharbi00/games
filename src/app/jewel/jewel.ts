import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-jewel',
  imports: [],
  templateUrl: './jewel.html',
  styleUrl: './jewel.scss'
})
export class Jewel implements OnInit, OnDestroy {

  ngOnInit(): void {
    this.setMetaTags();
    this.loadScripts();
  }

  ngOnDestroy(): void {
    this.cleanUp();
  }

  private setMetaTags(): void {
    const metaTags = [
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, minimal-ui' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'black' },
      { name: 'HandheldFriendly', content: 'true' },
      { name: 'mobile-web-app-capable', content: 'yes' }
    ];

    metaTags.forEach(tag => {
      const meta = document.createElement('meta');
      meta.name = tag.name;
      meta.content = tag.content;
      document.head.appendChild(meta);
    });
  }

  loadScripts() {
    const scripts = [
      'assets/jewel-block/scripts/phaser.min.js',
      'assets/jewel-block/scripts/lib.js',
      'assets/jewel-block/scripts/global.js',
      'assets/jewel-block/scripts/boot.js',
      'assets/jewel-block/scripts/preload.js',
      'assets/jewel-block/scripts/menu.js',
      'assets/jewel-block/scripts/game.js'
    ];

    for (let src of scripts) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false; // maintain order
      document.body.appendChild(script);
    }
  }

  private cleanUp(): void {
    // Remove game content
    const gameContent = document.getElementById('game_content');
    if (gameContent) {
      gameContent.innerHTML = '';
    }

    // Remove all canvas elements
    document.querySelectorAll('canvas').forEach(canvas => {
      canvas.remove();
    });

    // Remove any scripts we added
    const scripts = [
      'assets/jewel-block/scripts/phaser.min.js',
      'assets/jewel-block/scripts/lib.js',
      'assets/jewel-block/scripts/global.js',
      'assets/jewel-block/scripts/boot.js',
      'assets/jewel-block/scripts/preload.js',
      'assets/jewel-block/scripts/menu.js',
      'assets/jewel-block/scripts/game.js'
    ];

    scripts.forEach(src => {
      const script = document.querySelector(`script[src="${src}"]`);
      if (script) {
        script.remove();
      }
    });

    // Remove meta tags we added
    const metaTagsToRemove = [
      'viewport',
      'apple-mobile-web-app-capable',
      'apple-mobile-web-app-status-bar-style',
      'HandheldFriendly',
      'mobile-web-app-capable'
    ];

    metaTagsToRemove.forEach(name => {
      const meta = document.querySelector(`meta[name="${name}"]`);
      if (meta) {
        meta.remove();
      }
    });
  }
}
