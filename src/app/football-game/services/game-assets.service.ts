import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AssetLoadResult {
  img?: HTMLImageElement;
  err?: string;
}

export interface AudioAsset {
  name: string;
  url: string;
  audio?: HTMLAudioElement;
}

export interface ImageAsset {
  name: string;
  url: string;
  visible?: boolean;
  clickable?: boolean;
  x?: number;
  y?: number;
}

@Injectable({
  providedIn: 'root'
})
export class GameAssetsService {
  private loadingProgress = new BehaviorSubject<number>(0);
  private loadingComplete = new BehaviorSubject<boolean>(false);
  private loadingError = new BehaviorSubject<string>('');
  
  public loadingProgress$ = this.loadingProgress.asObservable();
  public loadingComplete$ = this.loadingComplete.asObservable();
  public loadingError$ = this.loadingError.asObservable();
  
  private loadedAssets: { [key: string]: any } = {};
  private loadedAudio: { [key: string]: HTMLAudioElement } = {};
  
  constructor() {}
  
  public async loadAssets(
    imageAssets: ImageAsset[],
    audioAssets: AudioAsset[]
  ): Promise<{ images: { [key: string]: any }, audio: { [key: string]: HTMLAudioElement } }> {
    this.loadingProgress.next(0);
    this.loadingComplete.next(false);
    this.loadingError.next('');
    
    const totalAssets = imageAssets.length + audioAssets.length;
    let loadedCount = 0;
    
    // Load images
    const imagePromises = imageAssets.map(asset => 
      this.loadImage(asset).then(result => {
        if (result.err) {
          this.loadingError.next(`${result.err}: ${asset.url}`);
        } else {
          this.loadedAssets[asset.name] = {
            ...asset,
            file: result
          };
        }
        loadedCount++;
        this.loadingProgress.next((loadedCount / totalAssets) * 100);
      })
    );
    
    // Load audio
    const audioPromises = audioAssets.map(asset =>
      this.loadAudio(asset).then(audio => {
        this.loadedAudio[asset.name] = audio;
        loadedCount++;
        this.loadingProgress.next((loadedCount / totalAssets) * 100);
      })
    );
    
    try {
      await Promise.all([...imagePromises, ...audioPromises]);
      this.loadingComplete.next(true);
      return {
        images: this.loadedAssets,
        audio: this.loadedAudio
      };
    } catch (error) {
      this.loadingError.next(`Failed to load assets: ${error}`);
      throw error;
    }
  }
  
  private loadImage(asset: ImageAsset): Promise<AssetLoadResult> {
    return new Promise((resolve) => {
      const img = new Image();
      let attempts = 0;
      const maxAttempts = 3;
      const timeoutDuration = 10000; // 10 seconds
      
      const tryLoad = () => {
        attempts++;
        
        const timeout = setTimeout(() => {
          if (attempts < maxAttempts) {
            tryLoad();
          } else {
            resolve({ err: 'timeout' });
          }
        }, timeoutDuration);
        
        img.onload = () => {
          clearTimeout(timeout);
          if (img.width && img.height) {
            resolve({ img });
          } else {
            resolve({ err: 'Invalid image dimensions' });
          }
        };
        
        img.onerror = () => {
          clearTimeout(timeout);
          if (attempts < maxAttempts) {
            tryLoad();
          } else {
            resolve({ err: 'Failed to load image' });
          }
        };
        
        img.src = asset.url;
      };
      
      tryLoad();
    });
  }
  
  private loadAudio(asset: AudioAsset): Promise<HTMLAudioElement> {
    return new Promise((resolve, reject) => {
      const audio = new Audio();
      
      audio.addEventListener('canplaythrough', () => {
        resolve(audio);
      });
      
      audio.addEventListener('error', () => {
        // Still resolve even if audio fails to load
        resolve(audio);
      });
      
      audio.src = asset.url;
      audio.preload = 'auto';
    });
  }
  
  public getAsset(name: string): any {
    return this.loadedAssets[name];
  }
  
  public getAudio(name: string): HTMLAudioElement | undefined {
    return this.loadedAudio[name];
  }
  
  public getAllAssets(): { [key: string]: any } {
    return this.loadedAssets;
  }
  
  public getAllAudio(): { [key: string]: HTMLAudioElement } {
    return this.loadedAudio;
  }
  
  public resetLoading(): void {
    this.loadingProgress.next(0);
    this.loadingComplete.next(false);
    this.loadingError.next('');
  }
}
