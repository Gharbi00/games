import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Mouse, Touch, InputEvent } from '../interfaces/game.interfaces';

@Injectable({
  providedIn: 'root'
})
export class InputService {
  private mouse: Mouse = { x: 0, y: 0, width: 1, height: 1, dir: false };
  private touches: Touch[] = [];
  private isMobile = false;
  private userTouchedScreen = false;
  private canvas: HTMLCanvasElement | null = null;
  private width = 0;
  private height = 0;
  private baseWidth = 1024;
  private baseHeight = 768;
  
  // Event subjects
  private mouseClick = new Subject<InputEvent>();
  private touchStart = new Subject<InputEvent>();
  private touchEnd = new Subject<InputEvent>();
  private inputEvent = new Subject<InputEvent>();
  
  public mouseClick$ = this.mouseClick.asObservable();
  public touchStart$ = this.touchStart.asObservable();
  public touchEnd$ = this.touchEnd.asObservable();
  public inputEvent$ = this.inputEvent.asObservable();
  
  constructor() {
    this.isMobile = this.detectMobileDevice();
  }
  
  public initialize(canvas: HTMLCanvasElement, width: number, height: number): void {
    this.canvas = canvas;
    this.width = width;
    this.height = height;
    
    this.setupEventListeners();
  }
  
  private setupEventListeners(): void {
    if (!this.canvas) return;
    
    // Mouse events
    this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this));
    this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
    
    // Touch events
    this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this));
    this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this));
    this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this));
    
    // Prevent context menu
    //this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  
  private handleMouseUp(event: MouseEvent): void {
    if (!this.isMobile) {
      this.updateMousePosition(event);
      const inputEvent: InputEvent = {
        type: 'mouse',
        x: this.mouse.x,
        y: this.mouse.y,
        isPressed: true
      };
      this.mouseClick.next(inputEvent);
      this.inputEvent.next(inputEvent);
    }
  }
  
  private handleMouseMove(event: MouseEvent): void {
    if (!this.isMobile) {
      this.updateMousePosition(event);
    }
  }
  
  private handleTouchStart(event: TouchEvent): void {
    event.preventDefault();
    this.updateTouchPosition(event);
    this.userTouchedScreen = true;
    
    const inputEvent: InputEvent = {
      type: 'touch',
      x: this.mouse.x,
      y: this.mouse.y,
      isPressed: true
    };
    this.touchStart.next(inputEvent);
    this.inputEvent.next(inputEvent);
  }
  
  private handleTouchMove(event: TouchEvent): void {
    event.preventDefault();
    this.updateTouchPosition(event);
  }
  
  private handleTouchEnd(event: TouchEvent): void {
    event.preventDefault();
    this.updateTouchPosition(event);
    
    // Clear touches
    for (let i = 0; i < this.touches.length; i++) {
      if (this.touches[i].touched) {
        this.touches[i].touched = false;
      }
    }
    
    this.userTouchedScreen = false;
    
    const inputEvent: InputEvent = {
      type: 'touch',
      x: this.mouse.x,
      y: this.mouse.y,
      isPressed: false
    };
    this.touchEnd.next(inputEvent);
    this.inputEvent.next(inputEvent);
  }
  
  private updateMousePosition(event: MouseEvent): void {
    if (!this.canvas) return;
    
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.width / rect.width;
    const scaleY = this.height / rect.height;
    
    this.mouse.x = (event.clientX - rect.left) * scaleX;
    this.mouse.y = (event.clientY - rect.top) * scaleY;
    this.mouse.pageX = event.pageX;
    this.mouse.pageY = event.pageY;
  }
  
  private updateTouchPosition(event: TouchEvent): void {
    if (!this.canvas) return;
    
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.width / rect.width;
    const scaleY = this.height / rect.height;
    
    if (event.touches.length > 0) {
      const touch = event.touches[0];
      this.mouse.x = (touch.clientX - rect.left) * scaleX;
      this.mouse.y = (touch.clientY - rect.top) * scaleY;
      
      // Handle multiple touches
      for (let i = 0; i < event.touches.length; i++) {
        const touchEvent = event.touches[i];
        this.touches[i] = {
          x: (touchEvent.clientX - rect.left) * scaleX,
          y: (touchEvent.clientY - rect.top) * scaleY
        };
        
        if (!this.touches[i].touched) {
          this.touches[i].startX = this.touches[i].x;
          this.touches[i].startY = this.touches[i].y;
          this.touches[i].touched = true;
        }
      }
    }
  }
  
  public getMouse(): Mouse {
    return { ...this.mouse };
  }
  
  public getTouches(): Touch[] {
    return [...this.touches];
  }
  
  public isMobileDevice(): boolean {
    return this.isMobile;
  }
  
  public isUserTouchingScreen(): boolean {
    return this.userTouchedScreen;
  }
  
  public checkCollision(rect1: any, rect2: any): boolean {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
  }
  
  public updateDimensions(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }
  
  public setBaseSize(baseWidth: number, baseHeight: number): void {
    this.baseWidth = baseWidth;
    this.baseHeight = baseHeight;
  }
  
  private detectMobileDevice(): boolean {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    return /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(userAgent) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(userAgent.substr(0, 4));
  }
  
  public isTouchDevice(): boolean {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0 || (navigator as any).msMaxTouchPoints > 0;
  }
  
  public destroy(): void {
    // Clean up event listeners
    if (this.canvas) {
      this.canvas.removeEventListener('mouseup', this.handleMouseUp);
      this.canvas.removeEventListener('mousemove', this.handleMouseMove);
      this.canvas.removeEventListener('touchstart', this.handleTouchStart);
      this.canvas.removeEventListener('touchmove', this.handleTouchMove);
      this.canvas.removeEventListener('touchend', this.handleTouchEnd);
    }
    
    // Complete subjects
    this.mouseClick.complete();
    this.touchStart.complete();
    this.touchEnd.complete();
    this.inputEvent.complete();
  }
}
