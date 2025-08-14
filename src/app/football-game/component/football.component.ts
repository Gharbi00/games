import { Component, OnInit, OnDestroy, ViewChild, ElementRef, HostListener, NgZone, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { GameConfig, Sprite, InputEvent } from '../interfaces/game.interfaces';
import { AudioService } from '../services/audio.service';
import { PhysicsService } from '../services/physics.service';
import { InputService } from '../services/input.service';
import { LanguageService } from '../services/language.service';
import { GameAssetsService } from '../services/game-assets.service';
import { GameStateService } from '../services/game-state.service';
import { RevivePopupComponent } from './revive/revive-popup.component';

declare const Matter: any;

@Component({
  selector: 'app-footbal-game',
  templateUrl: './football.component.html',
  styleUrls: ['football.component.scss'],
  standalone: true,
  imports: [RevivePopupComponent],
  encapsulation: ViewEncapsulation.Emulated 


})
export class FootBallComponent implements OnInit, OnDestroy {
  @ViewChild('gameCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private destroy$ = new Subject<void>();
  private ctx!: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private animationId!: number;
  private then = Date.now();
  private tapInfo = true;

  // Game configuration
  private config: GameConfig = {
    baseWidth: 1024,
    baseHeight: 768,
    maxFPS: 60,
    gameTitle: "KICK THE SOCCER BALL",
    localStoragePrefix: "kick_the_soccer_ball",
    nameFont: "Arial",
    wallSize: 80,
    physics: {
      gravity: 5.7,
      wallSize: 80,
      ballRadius: 56,
      ballFriction: 0.5,
      ballRestitution: 0.8
    }
  };

  // Game assets
  private assets = {
    graphic: [
      { name: "bg", url: "ball-game/img/bg.jpg" },
      { name: "ball", url: "ball-game/img/ball.png" },
      { name: "tap", url: "ball-game/img/tap.png" },
      { name: "sound_on", url: "ball-game/img/sound_on.png", visible: true, clickable: true },
      { name: "sound_off", url: "ball-game/img/sound_off.png", visible: false, clickable: true },
      { name: "fullscreen", url: "ball-game/img/fullscreen.png", visible: true, clickable: true },
      { name: "language", url: "ball-game/img/empty.png", visible: true, clickable: true },
      { name: "play", url: "ball-game/img/button_play.png", visible: true, clickable: true }
    ],
    audio: [
      { name: "mainMusic", url: "ball-game/music/mainMusic.mp" },
      { name: "button", url: "ball-game/snd/button.mp3" },
      { name: "ball", url: "ball-game/snd/ball.ogg" }
    ]
  };

  private sprites: { [key: string]: Sprite } = {};
  private gameLoaded = false;
  private loadingProgress = 0;
  private loadingError = '';

  // Revive popup properties
  public showRevivePopup = false;
  public currentScore = 0;

  constructor(
    private zone: NgZone,
    private cdRef: ChangeDetectorRef,
    private audioService: AudioService,
    private physicsService: PhysicsService,
    private inputService: InputService,
    private languageService: LanguageService,
    private assetsService: GameAssetsService,
    private gameStateService: GameStateService
  ) { }

  ngOnInit(): void {
    this.initializeGame();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    this.cleanup();
  }

  private async initializeGame(): Promise<void> {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;

    // Set page title
    document.title = this.config.gameTitle;

    // Setup services
    this.setupEventListeners();
    this.resizeHandler();

    // Load assets
    await this.loadAssets();

    // Initialize game systems
    this.physicsService.initialize(canvas, this.width, this.height);
    this.inputService.initialize(canvas, this.width, this.height);

    // Setup physics events
    this.setupPhysicsEvents();

    // Start game loop
    this.gameLoaded = true;
    this.gameStateService.setGameState('menu');
    this.positionAssets();
    this.mainLoop();
  }

  private setupEventListeners(): void {
    // Input events
    this.inputService.inputEvent$
      .pipe(takeUntil(this.destroy$))
      .subscribe((event: InputEvent) => {
        this.handleInput(event);
      });

    // Audio events
    this.audioService.soundEnabled$
      .pipe(takeUntil(this.destroy$))
      .subscribe((enabled: boolean) => {
        this.updateSoundButton(enabled);
      });

    // Language events
    this.languageService.currentLanguage$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        // Language changed, could trigger UI update
      });

    // Game state events
    this.gameStateService.score$
      .pipe(takeUntil(this.destroy$))
      .subscribe((score) => {
        this.currentScore = score.current;
      });

    // Game state changes
    this.gameStateService.gameState$
      .pipe(takeUntil(this.destroy$))
      .subscribe((state) => {
        this.showRevivePopup = state === 'revive';
      });
  }

  private async loadAssets(): Promise<void> {
    try {
      // Subscribe to loading progress
      this.assetsService.loadingProgress$
        .pipe(takeUntil(this.destroy$))
        .subscribe((progress: number) => {
          this.loadingProgress = progress;
        });

      this.assetsService.loadingError$
        .pipe(takeUntil(this.destroy$))
        .subscribe((error: string) => {
          this.loadingError = error;
        });

      // Load assets
      const { images, audio } = await this.assetsService.loadAssets(
        this.assets.graphic,
        this.assets.audio
      );

      // Convert loaded images to sprites
      this.createSprites(images);

      // Load audio
      await this.audioService.loadAudio(this.assets.audio);

      // Start main music
      if (this.audioService.isSoundEnabled()) {
        this.audioService.playSoundLoop('mainMusic');
      }

    } catch (error) {
      console.error('Failed to load assets:', error);
    }
  }

  private createSprites(images: any): void {
    for (const [name, imageData] of Object.entries(images)) {
      const asset = this.assets.graphic.find(a => a.name === name);
      if (asset && imageData) {
        this.sprites[name] = {
          x: (asset as any).x || 0,
          y: (asset as any).y || 0,
          width: (imageData as any).file.img.width,
          height: (imageData as any).file.img.height,
          name: name,
          file: (imageData as any).file,
          type: '',
          frame: 0,
          frameMaxTime: 59,
          frameTime: 0,
          rotation: 0,
          angle: 0,
          centerX: 0,
          centerY: 0,
          shadowOffsetX: 0,
          shadowOffsetY: 0,
          visible: asset.visible,
          clickable: asset.clickable,
          render: () => { },
          update: () => { }
        };
      }
    }
  }

  private setupPhysicsEvents(): void {
    // Handle ball interaction
    this.physicsService.onMouseDown((event: any) => {
      if (this.gameStateService.isGameState('playing')) {
        this.handleBallInteraction(event);
      }
    });

    // Handle collisions
    this.physicsService.onCollisionStart((event: any) => {
      if (this.gameStateService.isGameState('playing')) {
        this.handleCollisions(event);
      }
    });
  }

  private handleBallInteraction(event: any): void {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const scaleX = this.width / rect.width;
    const scaleY = this.height / rect.height;

    this.physicsService.updateMouseScale(scaleX, scaleY);

    const ball = this.physicsService.getMouseConstraintBody();

    if (ball && ball.label === 'ball') {
      if (this.tapInfo) this.tapInfo = false;

      this.audioService.playSound('ball');
      this.gameStateService.incrementScore();

      const x = (ball.position.x - event.mouse.mousedownPosition.x) / 50;

      this.physicsService.applyForceToPlayer({ x, y: -1 });
      this.physicsService.setPlayerAngularVelocity(x / 35);
    }
  }

  private handleCollisions(event: any): void {
    for (let b = 0; b < event.pairs.length; b++) {
      const pair = event.pairs[b];

      const labelA = pair.bodyA.label;
      const labelB = pair.bodyB.label;

      const isBallGroundCollision =
        (labelA === 'ball' && labelB === 'ground') ||
        (labelA === 'ground' && labelB === 'ball');

      if (isBallGroundCollision) {
        this.audioService.playSound('ball');

        const score = this.gameStateService.getCurrentScore();
        console.debug(`[Collision] Ball hit ground. Score: ${score}`);

        // ✅ Trigger popup before pausing or changing game state
        if (score > 0) {
          console.debug(`[Revive] Triggering popup`);
          this.zone.run(() => {
            this.gameStateService.showRevivePopup();
            this.cdRef.detectChanges();
          });


          // ✅ If needed, pause AFTER showing popup
          // this.physicsService.pause(); // or your custom pause logic
        } else {
          console.debug(`[Game] No score, resetting...`);
          this.gameStateService.resetCurrentScore();
          // this.restartLevel();
        }

        break;
      }
    }
  }



  private handleInput(event: InputEvent): void {
    if (!this.gameLoaded) return;

    const mouse = this.inputService.getMouse();

    // Check button clicks
    for (const spriteName in this.sprites) {
      const sprite = this.sprites[spriteName];
      if (sprite.clickable && sprite.visible && this.inputService.checkCollision(mouse, sprite)) {
        this.handleButtonClick(spriteName);
        break;
      }
    }
  }

  private handleButtonClick(buttonName: string): void {
    this.audioService.playSound('button');

    switch (buttonName) {
      case 'play':
        this.startGame();
        break;
      case 'fullscreen':
        this.gameStateService.toggleFullscreen();
        break;
      case 'sound_on':
        this.audioService.toggleSound();
        break;
      case 'language':
        this.languageService.nextLanguage();
        break;
    }
  }

  private startGame(): void {
    if (!this.gameStateService.isGameState('playing')) {
      this.gameStateService.startGame();

      if (this.sprites['play']) {
        this.sprites['play'].visible = false;
      }

      if (!this.audioService.isSoundPlaying('mainMusic')) {
        this.audioService.playSoundLoop('mainMusic');
      }
    }
  }

  private updateSoundButton(enabled: boolean): void {
    if (this.sprites['sound_on'] && this.sprites['sound_on'].file) {
      this.sprites['sound_on'].file.img.src = enabled ?
        "ball-game/img/sound_on.png" :
        "ball-game/img/sound_off.png";
    }
  }

  public onRevive(): void {
    this.gameStateService.reviveGame();

    // Reset ball to starting position
    this.physicsService.resetPlayerBall(this.width, this.height);
  }

  public onGoToMenu(): void {
    this.gameStateService.resetGame();
    this.physicsService.resetPlayerBall(this.width, this.height);
    this.gameStateService.resetCurrentScore();

    if (this.sprites['play']) {
      this.sprites['play'].visible = true;
    }
  }

  private mainLoop = (): void => {
    const now = Date.now();
    const delta = now - this.then;
    const interval = 1000 / this.config.maxFPS;

    if (delta > interval) {
      this.then = now - (delta % interval);

      // Clear canvas
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.ctx.font = `30px ${this.config.nameFont}`;

      if (!this.gameLoaded) {
        this.renderLoading();
      } else {
        // Update physics
        this.physicsService.update();

        // Render game
        this.renderGame();
      }
    }

    this.animationId = requestAnimationFrame(this.mainLoop);
  };

  private renderLoading(): void {
    const text = `${this.languageService.translate("loading")}: ${Math.round(this.loadingProgress)}%`;
    const textWidth = this.ctx.measureText(text).width;

    this.ctx.fillStyle = "#FFFFFF";
    this.ctx.fillText(text, this.width / 2 - textWidth / 2, this.height / 2 + 17);

    if (this.loadingError) {
      this.ctx.save();
      this.ctx.font = `14px ${this.config.nameFont}`;
      this.ctx.fillStyle = "#ff0000";
      const errorWidth = this.ctx.measureText(this.loadingError).width;
      this.ctx.fillText(this.loadingError, this.width / 2 - errorWidth / 2, this.height / 2 + 45);
      this.ctx.restore();
    }
  }

  private renderGame(): void {
    if (this.gameStateService.isGameState('playing')) {
      this.renderGameplay();
    } else if (this.gameStateService.isGameState('revive')) {
      // Show last game state when revive popup is open
      this.renderGameplay();
    } else {
      this.renderMenu();
    }

    // Don't render UI when revive popup is open
    if (!this.gameStateService.isGameState('revive')) {
      this.renderUI();
    }
  }

  private renderGameplay(): void {
    // Draw ball
    const ballPosition = this.physicsService.getBallPosition();
    const ballAngle = this.physicsService.getBallAngle();

    if (this.sprites['ball'] && this.sprites['ball'].file) {
      this.ctx.save();
      this.ctx.translate(ballPosition.x, ballPosition.y);
      this.ctx.rotate(ballAngle);
      this.ctx.drawImage(
        this.sprites['ball'].file.img,
        -(this.sprites['ball'].height / 4),
        -(this.sprites['ball'].height / 4),
        this.sprites['ball'].width / 2,
        this.sprites['ball'].height / 2
      );
      this.ctx.restore();
    }

    // Draw walls
    const marginTop = 10;
    this.ctx.strokeStyle = "#FFF";
    this.ctx.setLineDash([6]);
    this.ctx.strokeRect(
      this.config.wallSize / 2,
      -marginTop,
      this.width - this.config.wallSize,
      this.height - this.config.wallSize / 2 + marginTop
    );

    // Draw tap info
    if (this.tapInfo && this.sprites['tap']) {
      this.ctx.drawImage(this.sprites['tap'].file.img, ballPosition.x, ballPosition.y);
    }

    // Draw scores
    const currentScore = this.gameStateService.getCurrentScore();
    const bestScore = this.gameStateService.getBestScore();

    const scoreText = `${this.languageService.translate("score")}: ${currentScore}`;
    const scoreWidth = this.ctx.measureText(scoreText).width;
    this.ctx.fillStyle = "#FFF";
    this.ctx.fillText(scoreText, this.width / 2 - scoreWidth / 2, 40);

    const bestText = `${this.languageService.translate("best_score")}: ${bestScore}`;
    const bestWidth = this.ctx.measureText(bestText).width;
    this.ctx.fillText(bestText, this.width / 2 - bestWidth / 2, 70);
  }

  private renderMenu(): void {
    this.ctx.font = `50px ${this.config.nameFont}`;
    const titleWidth = this.ctx.measureText(this.config.gameTitle).width;
    this.ctx.fillStyle = "#FFF";
    this.ctx.fillText(this.config.gameTitle, this.width / 2 - titleWidth / 2, this.height / 2 - 100);

    if (this.sprites['play'] && this.sprites['play'].visible && this.sprites['play'].file) {
      this.ctx.drawImage(this.sprites['play'].file.img, this.sprites['play'].x, this.sprites['play'].y);
    }
  }

  private renderUI(): void {
    // Fullscreen button
    if (this.sprites['fullscreen'] && this.sprites['fullscreen'].visible && this.sprites['fullscreen'].file) {
      this.ctx.drawImage(this.sprites['fullscreen'].file.img, this.sprites['fullscreen'].x, this.sprites['fullscreen'].y);
    }

    // Sound button
    if (this.sprites['sound_on'] && this.sprites['sound_on'].visible && this.sprites['sound_on'].file) {
      this.ctx.drawImage(this.sprites['sound_on'].file.img, this.sprites['sound_on'].x, this.sprites['sound_on'].y);
    }

    // Language button
    if (this.sprites['language'] && this.sprites['language'].visible && this.sprites['language'].file) {
      this.ctx.drawImage(this.sprites['language'].file.img, this.sprites['language'].x, this.sprites['language'].y);

      this.ctx.save();
      this.ctx.font = `28px ${this.config.nameFont}`;
      this.ctx.fillStyle = "#000000";
      const langText = this.languageService.getCurrentLanguage().toUpperCase();
      const langWidth = this.ctx.measureText(langText).width;
      this.ctx.fillText(
        langText,
        this.sprites['language'].x + this.sprites['language'].width / 2 - langWidth / 2,
        this.sprites['language'].y + this.sprites['language'].height / 2 + 10
      );
      this.ctx.restore();
    }
  }

  private positionAssets(): void {
    if (!this.gameLoaded) return;

    // Position play button
    if (this.sprites['play']) {
      this.sprites['play'].x = this.width / 2 - this.sprites['play'].width / 2;
      this.sprites['play'].y = this.height / 2 - this.sprites['play'].height / 2 + 20;
      this.sprites['play'].visible = !this.gameStateService.isGameState('playing');
    }

    // Position UI buttons
    if (this.sprites['fullscreen']) {
      this.sprites['fullscreen'].x = this.width - this.sprites['fullscreen'].width - 40;
      this.sprites['fullscreen'].y = 15;
    }

    if (this.sprites['sound_on']) {
      this.sprites['sound_on'].x = this.sprites['fullscreen'].x - this.sprites['sound_on'].width + 5;
      this.sprites['sound_on'].y = 15;
    }

    if (this.sprites['language']) {
      this.sprites['language'].x = this.sprites['sound_on'].x - this.sprites['language'].width + 5;
      this.sprites['language'].y = 15;
    }

    // Update physics world
    this.physicsService.resize(this.width, this.height);
  }

  private cleanup(): void {
    this.audioService.stopAllSounds();
    this.physicsService.destroy();
    this.inputService.destroy();
  }

  @HostListener('window:resize')
  public resizeHandler(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const scale = Math.min(w / this.config.baseWidth, h / this.config.baseHeight);

    const canvas = this.canvasRef.nativeElement;
    canvas.style.transform = `scale(${scale})`;
    canvas.style.transformOrigin = 'top left';

    this.width = w / scale;
    this.height = h / scale;

    canvas.width = this.width;
    canvas.height = this.height;

    this.inputService.updateDimensions(this.width, this.height);
    this.positionAssets();
  }

  @HostListener('window:visibilitychange')
  onVisibilityChange(): void {
    if (document.visibilityState === 'hidden') {
      this.audioService.stopSound('mainMusic');
    } else if (document.visibilityState === 'visible') {
      if (this.audioService.isSoundEnabled()) {
        this.audioService.playSoundLoop('mainMusic');
      }
    }
  }
}
