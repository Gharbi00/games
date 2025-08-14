import { Injectable } from '@angular/core';
import { PhysicsBody, PhysicsConfig } from '../interfaces/game.interfaces';

import * as Matter from 'matter-js';

@Injectable({
  providedIn: 'root'
})
export class PhysicsService {
  private engine: any;
  private render: any;
  private playerBall: any;
  private ground: any;
  private leftWall: any;
  private rightWall: any;
  private mouseConstraint: any;
  private canvas: HTMLCanvasElement | null = null;
  
  private config: PhysicsConfig = {
    gravity: 5.7,
    wallSize: 80,
    ballRadius: 56,
    ballFriction: 0.5,
    ballRestitution: 0.8
  };
  
  constructor() {}
  
  public initialize(canvas: HTMLCanvasElement, width: number, height: number): void {
    this.canvas = canvas;
    
    // Initialize Matter.js engine
    this.engine = Matter.Engine.create();
    this.engine.world.gravity.y = this.config.gravity;
    
    // Create render (needed for mouse/touch)
    this.render = Matter.Render.create({
      element: document.body,
      canvas: canvas,
      engine: this.engine,
      options: {
        width: width,
        height: height,
        wireframes: false,
        background: 'transparent'
      }
    });
    
    // Setup mouse constraint
    const mouseMATTER = Matter.Mouse.create(this.render.canvas);
    this.mouseConstraint = Matter.MouseConstraint.create(this.engine, { mouse: mouseMATTER });
    
    this.createPhysicsBodies(width, height);
  }
  
  private createPhysicsBodies(width: number, height: number): void {
    // Remove existing bodies if they exist
    this.removeAllBodies();
    
    // Create walls
    this.leftWall = Matter.Bodies.rectangle(
      0, 
      height, 
      this.config.wallSize, 
      height * 4, 
      { isStatic: true, label: 'leftWall' }
    );
    
    this.rightWall = Matter.Bodies.rectangle(
      width, 
      height, 
      this.config.wallSize, 
      height * 4, 
      { isStatic: true, label: 'rightWall' }
    );
    
    this.ground = Matter.Bodies.rectangle(
      width / 2, 
      height + (this.config.wallSize * 10) / 2 - this.config.wallSize / 2, 
      width, 
      this.config.wallSize * 10, 
      { isStatic: true, label: "ground" }
    );
    
    // Create player ball
    this.playerBall = Matter.Bodies.circle(
      width / 2, 
      height / 2 - 100, 
      this.config.ballRadius, 
      {
        friction: this.config.ballFriction,
        restitution: this.config.ballRestitution,
        isStatic: true,
        label: "ball"
      }
    );
    
    // Add bodies to world
    Matter.Composite.add(this.engine.world, [
      this.playerBall, 
      this.ground, 
      this.rightWall, 
      this.leftWall
    ]);
  }
  
  public update(): void {
    if (this.engine) {
      Matter.Engine.update(this.engine);
    }
  }
  
  public getPlayerBall(): any {
    return this.playerBall;
  }
  
  public getBallPosition(): { x: number; y: number } {
    if (this.playerBall) {
      return {
        x: this.playerBall.position.x,
        y: this.playerBall.position.y
      };
    }
    return { x: 0, y: 0 };
  }
  
  public getBallAngle(): number {
    return this.playerBall ? this.playerBall.angle : 0;
  }
  
  public applyForceToPlayer(force: { x: number; y: number }): void {
    if (this.playerBall) {
      Matter.Body.setStatic(this.playerBall, false);
      Matter.Body.setVelocity(this.playerBall, { x: this.playerBall.velocity.x, y: 0 });
      Matter.Body.applyForce(
        this.playerBall, 
        { x: this.playerBall.position.x, y: this.playerBall.position.y }, 
        force
      );
    }
  }
  
  public setPlayerAngularVelocity(velocity: number): void {
    if (this.playerBall) {
      Matter.Body.setAngularVelocity(this.playerBall, velocity);
    }
  }
  
  public resetPlayerBall(width: number, height: number): void {
    if (this.playerBall) {
      Matter.Body.setPosition(this.playerBall, { x: width / 2, y: height / 2 - 100 });
      Matter.Body.setVelocity(this.playerBall, { x: 0, y: 0 });
      Matter.Body.setAngularVelocity(this.playerBall, 0);
      Matter.Body.setStatic(this.playerBall, true);
    }
  }
  
  public onMouseDown(callback: (event: any) => void): void {
    if (this.mouseConstraint) {
      Matter.Events.on(this.mouseConstraint, "mousedown", callback);
    }
  }
  
  public onCollisionStart(callback: (event: any) => void): void {
    if (this.engine) {
      Matter.Events.on(this.engine, 'collisionStart', callback);
    }
  }
  
  public updateMouseScale(scaleX: number, scaleY: number): void {
    if (this.mouseConstraint && this.mouseConstraint.mouse) {
      this.mouseConstraint.mouse.scale.x = scaleX;
      this.mouseConstraint.mouse.scale.y = scaleY;
    }
  }
  
  public getMouseConstraintBody(): any {
    return this.mouseConstraint ? this.mouseConstraint.body : null;
  }
  
  public resize(width: number, height: number): void {
    if (this.render) {
      this.render.options.width = width;
      this.render.options.height = height;
    }
    
    this.createPhysicsBodies(width, height);
  }
  
  public removeAllBodies(): void {
    if (this.engine) {
      if (this.playerBall) {
        Matter.Composite.remove(this.engine.world, this.playerBall);
      }
      if (this.ground) {
        Matter.Composite.remove(this.engine.world, this.ground);
      }
      if (this.leftWall) {
        Matter.Composite.remove(this.engine.world, this.leftWall);
      }
      if (this.rightWall) {
        Matter.Composite.remove(this.engine.world, this.rightWall);
      }
    }
  }
  
  public setGravity(gravity: number): void {
    if (this.engine) {
      this.engine.world.gravity.y = gravity;
    }
  }
  
  public getGravity(): number {
    return this.engine ? this.engine.world.gravity.y : 0;
  }
  
  public setBallFriction(friction: number): void {
    if (this.playerBall) {
      this.playerBall.friction = friction;
    }
  }
  
  public setBallRestitution(restitution: number): void {
    if (this.playerBall) {
      this.playerBall.restitution = restitution;
    }
  }
  
  public getConfig(): PhysicsConfig {
    return { ...this.config };
  }
  
  public updateConfig(newConfig: Partial<PhysicsConfig>): void {
    this.config = { ...this.config, ...newConfig };
    
    // Apply config changes
    if (newConfig.gravity !== undefined) {
      this.setGravity(newConfig.gravity);
    }
    if (newConfig.ballFriction !== undefined) {
      this.setBallFriction(newConfig.ballFriction);
    }
    if (newConfig.ballRestitution !== undefined) {
      this.setBallRestitution(newConfig.ballRestitution);
    }
  }
  
  public destroy(): void {
    this.removeAllBodies();
    
    if (this.engine) {
      Matter.Engine.clear(this.engine);
    }
    
    if (this.render) {
      Matter.Render.stop(this.render);
    }
  }
}
