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
      'onet-cartoon/scripts/phaser.min.js',
      'onet-cartoon/scripts/lib.js',
      'onet-cartoon/scripts/global.js',
      'onet-cartoon/scripts/boot.js',
      'onet-cartoon/scripts/preload.js',
      'onet-cartoon/scripts/home.js',
      'onet-cartoon/scripts/game.js'
    ];

    for (let src of scripts) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false; // maintain order
      document.body.appendChild(script);
    }
  }

}