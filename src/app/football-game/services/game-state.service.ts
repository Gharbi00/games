import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface GameScore {
  current: number;
  best: number;
}

export interface GameSettings {
  soundEnabled: boolean;
  language: string;
  fullscreen: boolean;
}

export type GameState = 'loading' | 'menu' | 'playing' | 'paused' | 'gameOver' | 'revive';

@Injectable({
  providedIn: 'root'
})
export class GameStateService {
  private readonly LOCAL_STORAGE_PREFIX = 'kick_the_soccer_ball';
  
  private gameState = new BehaviorSubject<GameState>('loading');
  private score = new BehaviorSubject<GameScore>({ current: 0, best: 0 });
  private reviveScore = 0; // Store the score to revive at
  private settings = new BehaviorSubject<GameSettings>({
    soundEnabled: true,
    language: 'en',
    fullscreen: false
  });
  
  public gameState$ = this.gameState.asObservable();
  public score$ = this.score.asObservable();
  public settings$ = this.settings.asObservable();
  
  constructor() {
    this.loadSettings();
    this.loadScore();
  }
  
  // Game State Management
  public setGameState(state: GameState): void {
    this.gameState.next(state);
  }
  
  public getCurrentGameState(): GameState {
    return this.gameState.value;
  }
  
  public isGameState(state: GameState): boolean {
    return this.gameState.value === state;
  }
  
  // Score Management
  public updateScore(newScore: number): void {
    const currentScore = this.score.value;
    const updatedScore = {
      current: newScore,
      best: Math.max(currentScore.best, newScore)
    };
    
    this.score.next(updatedScore);
    this.saveScore();
  }
  
  public incrementScore(): void {
    const currentScore = this.score.value;
    this.updateScore(currentScore.current + 1);
  }
  
  public resetCurrentScore(): void {
    const currentScore = this.score.value;
    this.score.next({
      current: 0,
      best: currentScore.best
    });
  }

  public setReviveScore(score: number): void {
    this.reviveScore = score;
  }

  public getReviveScore(): number {
    return this.reviveScore;
  }

  public reviveGame(): void {
    this.updateScore(this.reviveScore);
    this.setGameState('playing');
  }
  
  public getCurrentScore(): number {
    return this.score.value.current;
  }
  
  public getBestScore(): number {
    return this.score.value.best;
  }
  
  // Settings Management
  public updateSettings(newSettings: Partial<GameSettings>): void {
    const currentSettings = this.settings.value;
    const updatedSettings = { ...currentSettings, ...newSettings };
    
    this.settings.next(updatedSettings);
    this.saveSettings();
  }
  
  public toggleSound(): void {
    const currentSettings = this.settings.value;
    this.updateSettings({ soundEnabled: !currentSettings.soundEnabled });
  }
  
  public setLanguage(language: string): void {
    this.updateSettings({ language });
  }
  
  public toggleFullscreen(): void {
    const currentSettings = this.settings.value;
    const newFullscreenState = !currentSettings.fullscreen;
    
    this.updateSettings({ fullscreen: newFullscreenState });
    
    if (newFullscreenState) {
      this.enterFullscreen();
    } else {
      this.exitFullscreen();
    }
  }
  
  public isSoundEnabled(): boolean {
    return this.settings.value.soundEnabled;
  }
  
  public getCurrentLanguage(): string {
    return this.settings.value.language;
  }
  
  public isFullscreen(): boolean {
    return this.settings.value.fullscreen;
  }
  
  // Browser Language Detection
  public detectBrowserLanguage(): string {
    const nav = window.navigator;
    const browserLanguagePropertyKeys = ['language', 'browserLanguage', 'systemLanguage', 'userLanguage'];
    
    if (Array.isArray(nav.languages)) {
      for (let i = 0; i < nav.languages.length; i++) {
        const language = nav.languages[i];
        if (language && language.length) {
          if (language === "pt-BR" || language === "pt-PT" || language === "zh-CN") {
            return language.toLowerCase().replace("-", "_");
          } else {
            return language.length > 2 ? language.slice(0, 2) : language;
          }
        }
      }
    }
    
    for (let i = 0; i < browserLanguagePropertyKeys.length; i++) {
      const language = (nav as any)[browserLanguagePropertyKeys[i]];
      if (language && language.length) {
        return language.length > 2 ? language.slice(0, 2) : language;
      }
    }
    
    return "en";
  }
  
  // Fullscreen Management
  private enterFullscreen(): void {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log('Error attempting to enable fullscreen:', err);
      });
    }
  }
  
  private exitFullscreen(): void {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(err => {
        console.log('Error attempting to exit fullscreen:', err);
      });
    }
  }
  
  // Local Storage Operations
  private saveScore(): void {
    const score = this.score.value;
    localStorage.setItem(`${this.LOCAL_STORAGE_PREFIX}_bestScore`, score.best.toString());
  }
  
  private loadScore(): void {
    const savedScore = localStorage.getItem(`${this.LOCAL_STORAGE_PREFIX}_bestScore`);
    if (savedScore) {
      const bestScore = parseInt(savedScore, 10);
      this.score.next({
        current: 0,
        best: isNaN(bestScore) ? 0 : bestScore
      });
    }
  }
  
  private saveSettings(): void {
    const settings = this.settings.value;
    localStorage.setItem(`${this.LOCAL_STORAGE_PREFIX}_settings`, JSON.stringify(settings));
  }
  
  private loadSettings(): void {
    const savedSettings = localStorage.getItem(`${this.LOCAL_STORAGE_PREFIX}_settings`);
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        this.settings.next({
          soundEnabled: parsedSettings.soundEnabled ?? true,
          language: parsedSettings.language ?? this.detectBrowserLanguage(),
          fullscreen: parsedSettings.fullscreen ?? false
        });
      } catch (error) {
        console.error('Error loading settings:', error);
        this.resetSettings();
      }
    } else {
      this.resetSettings();
    }
  }
  
  private resetSettings(): void {
    this.settings.next({
      soundEnabled: true,
      language: this.detectBrowserLanguage(),
      fullscreen: false
    });
  }
  
  // Utility Methods
  public resetGame(): void {
    this.resetCurrentScore();
    this.setGameState('menu');
  }
  
  public startGame(): void {
    this.resetCurrentScore();
    this.setGameState('playing');
  }
  
  public pauseGame(): void {
    if (this.isGameState('playing')) {
      this.setGameState('paused');
    }
  }
  
  public resumeGame(): void {
    if (this.isGameState('paused')) {
      this.setGameState('playing');
    }
  }
  
  public endGame(): void {
    this.setGameState('gameOver');
  }

  public showRevivePopup(): void {
    this.setReviveScore(this.getCurrentScore());
    this.setGameState('revive');
  }
  
  public goToMenu(): void {
    this.setGameState('menu');
  }
  
  // Mobile/Touch Detection
  public isMobileDevice(): boolean {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    return /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(userAgent) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(userAgent.substr(0, 4));
  }
  
  public isTouchDevice(): boolean {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0 || (navigator as any).msMaxTouchPoints > 0;
  }
}
