import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-knife-game',
  templateUrl: './knife-game.component.html',
  styleUrls: ['./knife-game.component.scss'],
  standalone:true,
    encapsulation: ViewEncapsulation.Emulated 
})
export class KnifeGameComponent implements OnInit {

  ngOnInit(): void {
    
    this.loadScripts();
    
  }

  loadScripts() {
    const scripts = [
      'knife-game/scripts/phaser.min.js',
      'knife-game/scripts/lib.js',
      'knife-game/scripts/global.js',
      'knife-game/scripts/boot.js',
      'knife-game/scripts/preload.js',
      'knife-game/scripts/menu.js',
      'knife-game/scripts/game.js'
    ];

    for (let src of scripts) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false; // maintain order
      document.body.appendChild(script);
    }
  }

}
