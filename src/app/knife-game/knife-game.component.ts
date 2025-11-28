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
      'assets/knife/scripts/phaser.min.js',
      'assets/knife/scripts/lib.js',
      'assets/knife/scripts/global.js',
      'assets/knife/scripts/boot.js',
      'assets/knife/scripts/preload.js',
      'assets/knife/scripts/menu.js',
      'assets/knife/scripts/game.js'
    ];

    for (let src of scripts) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false; // maintain order
      document.body.appendChild(script);
    }
  }

}
