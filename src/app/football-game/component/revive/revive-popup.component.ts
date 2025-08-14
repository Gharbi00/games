import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-revive-popup',
  templateUrl: './revive-popup.component.html',
  styleUrls: ['./revive-popup.component.scss'],
  standalone: true,
  imports: []
})
export class RevivePopupComponent {
  @Input() visible = false;
  @Input() score = 0;
  
  @Output() revive = new EventEmitter<void>();
  @Output() goToMenu = new EventEmitter<void>();

  onRevive(): void {
    this.revive.emit();
  }

  onGoToMenu(): void {
    this.goToMenu.emit();
  }
}
