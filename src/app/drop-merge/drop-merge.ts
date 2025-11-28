import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-drop-merge',
  imports: [],
  templateUrl: './drop-merge.html',
  styleUrl: './drop-merge.scss'
})
export class DropMerge implements OnInit {

  ngOnInit(): void {
    this.loadScript('assets/drop-merge/scripts/phaser.min.js')
      .then(() => this.loadScript('assets/drop-merge/scripts/boot.js'))
      .then(() => this.loadScript('assets/drop-merge/scripts/preload.js'))
      .then(() => this.loadScript('assets/drop-merge/scripts/menu.js'))
      .then(() => this.loadScript('assets/drop-merge/scripts/game.js'));
  }

  private loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve();
      script.onerror = () => reject(`Failed to load ${src}`);
      document.body.appendChild(script);
    });
  }
}