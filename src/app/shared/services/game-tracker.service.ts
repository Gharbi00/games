import { Injectable } from '@angular/core';
import { Router, NavigationStart, NavigationEnd } from '@angular/router';
import { HttpClient } from '@angular/common/http';


@Injectable({ providedIn: 'root' })
export class GameTrackerService {
  private currentGame: string | null = null;
  private enterTime = 0;
  private saveIntervalId: any = null;
  private backendUrl = 'http://localhost:3000'; // Node.js server URL

  constructor(private router: Router, private http: HttpClient) {
    // Track route changes
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) this.leaveGame();
      if (event instanceof NavigationEnd) this.enterGame(event.urlAfterRedirects);
    });

    // Save before page unload
    window.addEventListener('beforeunload', () => this.leaveGame());
  }

  private enterGame(url: string) {
    const route = url.replace('/', '');
    if (!this.isGameRoute(route)) return;

    this.currentGame = route;
    this.enterTime = Date.now();

    // Start auto-save every 10 seconds
    if (!this.saveIntervalId) {
      this.saveIntervalId = setInterval(() => this.autoSave(), 10000); // 10 sec
    }
  }

  private leaveGame() {
    if (!this.currentGame) return;

    // Save final time
    const seconds = Math.floor((Date.now() - this.enterTime) / 1000);
    this.saveTime(this.currentGame, seconds);

    // Reset state
    this.currentGame = null;
    this.enterTime = 0;

    // Stop auto-save timer
    if (this.saveIntervalId) {
      clearInterval(this.saveIntervalId);
      this.saveIntervalId = null;
    }
  }

  private autoSave() {
    if (!this.currentGame) return;

    const now = Date.now();
    const seconds = Math.floor((now - this.enterTime) / 1000);

    if (seconds > 0) {
      this.saveTime(this.currentGame, seconds);
      this.enterTime = now; // reset timer
    }
  }

  private saveTime(game: string, seconds: number) {
    if (seconds <= 0) return;

    const email = localStorage.getItem('userEmail') || 'guest';

    // Send stats to backend Node.js server
    this.http.post(`${this.backendUrl}/track`, { email, game, seconds })
      .subscribe({
        next: () => console.log(`Saved ${seconds}s for ${game} (${email})`),
        error: (err) => console.error('Error saving game stats', err)
      });
  }

  private isGameRoute(route: string): boolean {
    return [
      'dungeon','crunchy','ball','knife','birdswar','tower',
      'infuriated','dropit','dropnmerge','jewelblock','onet'
    ].includes(route);
  }
}
