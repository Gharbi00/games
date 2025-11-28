import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-onet',
  imports: [],
  templateUrl: './onet.html',
  styleUrl: './onet.scss'
})
export class Onet implements OnInit {

  ngOnInit(): void {
    
    this.loadScripts();
    
  }

  loadScripts() {
    const scripts = [
      'assets/onet-cartoon/scripts/phaser.min.js',
      'assets/onet-cartoon/scripts/lib.js',
      'assets/onet-cartoon/scripts/global.js',
      'assets/onet-cartoon/scripts/boot.js',
      'assets/onet-cartoon/scripts/preload.js',
      'assets/onet-cartoon/scripts/home.js',
      'assets/onet-cartoon/scripts/game.js'
    ];

    for (let src of scripts) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false; // maintain order
      document.body.appendChild(script);
    }
  }

}