import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Sound } from '../interfaces/game.interfaces';
import { AudioAsset } from './game-assets.service';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private sounds: { [key: string]: Sound } = {};
  private soundEnabled = new BehaviorSubject<boolean>(true);
  
  public soundEnabled$ = this.soundEnabled.asObservable();
  
  constructor() {}
  
  public async loadAudio(assets: AudioAsset[]): Promise<void> {
    const loadPromises = assets.map(asset => this.loadSingleAudio(asset));
    await Promise.all(loadPromises);
  }
  
  private loadSingleAudio(asset: AudioAsset): Promise<void> {
    return new Promise((resolve) => {
      const audio = new Audio();
      
      const sound: Sound = {
        audio,
        played: false,
        action: false,
        playLoop: () => {
          if (this.soundEnabled.value) {
            audio.play().catch(() => {});
            sound.played = true;
            audio.addEventListener('timeupdate', () => {
              const buffer = 0.44;
              if (audio.currentTime > audio.duration - buffer) {
                audio.currentTime = 0;
                audio.play().catch(() => {});
              }
            });
          }
        },
        play: () => {
          if (this.soundEnabled.value) {
            audio.currentTime = 0;
            const playPromise = audio.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {});
            }
          }
        },
        stop: () => {
          audio.pause();
          audio.currentTime = 0;
          sound.played = false;
        }
      };
      
      audio.addEventListener('canplaythrough', () => {
        this.sounds[asset.name] = sound;
        resolve();
      });
      
      audio.addEventListener('error', () => {
        // Create a dummy sound object even if loading fails
        this.sounds[asset.name] = sound;
        resolve();
      });
      
      audio.src = asset.url;
      audio.preload = 'auto';
    });
  }
  
  public playSound(name: string): void {
    if (this.sounds[name]) {
      this.sounds[name].play();
    }
  }
  
  public playSoundLoop(name: string): void {
    if (this.sounds[name]) {
      this.sounds[name].playLoop();
    }
  }
  
  public stopSound(name: string): void {
    if (this.sounds[name]) {
      this.sounds[name].stop();
    }
  }
  
  public stopAllSounds(): void {
    Object.values(this.sounds).forEach(sound => {
      sound.stop();
    });
  }
  
  public setSoundEnabled(enabled: boolean): void {
    this.soundEnabled.next(enabled);
    
    if (!enabled) {
      this.stopAllSounds();
    }
  }
  
  public isSoundEnabled(): boolean {
    return this.soundEnabled.value;
  }
  
  public toggleSound(): void {
    this.setSoundEnabled(!this.soundEnabled.value);
  }
  
  public getSound(name: string): Sound | undefined {
    return this.sounds[name];
  }
  
  public getAllSounds(): { [key: string]: Sound } {
    return { ...this.sounds };
  }
  
  public isSoundPlaying(name: string): boolean {
    return this.sounds[name]?.played || false;
  }
  
  public getSoundVolume(name: string): number {
    return this.sounds[name]?.audio?.volume || 0;
  }
  
  public setSoundVolume(name: string, volume: number): void {
    if (this.sounds[name]) {
      this.sounds[name].audio.volume = Math.max(0, Math.min(1, volume));
    }
  }
  
  public setMasterVolume(volume: number): void {
    const normalizedVolume = Math.max(0, Math.min(1, volume));
    Object.values(this.sounds).forEach(sound => {
      sound.audio.volume = normalizedVolume;
    });
  }
}
