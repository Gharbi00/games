Crunchy = function (game, x, y) {
  Phaser.Sprite.call(this, game, x, y, "crunchy");

  this.anims = {
    idle: this.animations.add("idle", [0, 1, 2, 1]),
    shoot: this.animations.add("shoot", [5, 6, 7, 8, 9, 10, 11, 12, 13]),
  };

  this.obj = {
    aiming: false,
    reloading: false,
    power: 0,
    powerMax: 1000,
    health: 3,
  };

  this.anims.shoot.onComplete.add(this.setAnimIdle, this);

  game.add.existing(this);
  this.setAnimIdle();

  this.createArrow();
};

Crunchy.prototype = Object.create(Phaser.Sprite.prototype);
Crunchy.prototype.constructor = Crunchy;

// update function
Crunchy.prototype.update = function () {
  if (this.obj.aiming) {
    this.obj.power = game.input.activePointer.duration;
    this.obj.power = Phaser.Math.clamp(this.obj.power, 0, this.obj.powerMax);
  }

  if (this.obj.power >= this.obj.powerMax) {
    this.fire();
  }
};

// create arrow object
Crunchy.prototype.createArrow = function () {
  this.obj.arrow = new Arrow(game, 178, 400);
};

// start idle animation (looped);
Crunchy.prototype.setAnimIdle = function () {
  this.anims.idle.play(10, true);
};

// start shooting animation
Crunchy.prototype.setAnimShoot = function () {
  this.anims.shoot.play(25, false);
};

// get damage from monster
Crunchy.prototype.damage = function () {
  this.obj.health -= 3;
  healthPanel.updateHealth();
  if (this.obj.health <= 0) {
    this.gameOver();
    game.time.events.add(
      Phaser.Timer.SECOND * 4,
      function () {
        game.state.start("GameOverState");
      },
      this
    );
  }
};


// start aiming
Crunchy.prototype.aim = function () {
  // exit if already aiming or reloading
  if (this.obj.aiming || this.obj.reloading) return;

  this.obj.aiming = true;

  // stop arrow
  this.obj.arrow.stop();

  // activate power bar
  powerBar.activate();
};

// fire cannonball
Crunchy.prototype.fire = function () {
  // exit if not aiming or is reloading
  if (!this.obj.aiming || this.obj.reloading) return;

  // create and shoot a ball
  var ball = new Cannonball(game, this.obj.arrow.x, this.obj.arrow.y);

  var velX = 1 + this.obj.arrow.angle / 90;
  var velY = this.obj.arrow.angle / 90;
  var shotPower = Math.max(0.2, this.obj.power / 1000);

  ball.body.velocity.x = ball.obj.velocityMax * velX * shotPower;
  ball.body.velocity.y = ball.obj.velocityMax * velY * shotPower;

  this.obj.power = 0;

  // set shooting animation
  this.setAnimShoot();

  this.obj.aiming = false;
  this.obj.reloading = true;

  // start reload timer
  game.time.events.add(2000, this.reload, this);

  // deactivate power bar
  powerBar.reset();

  // hide arrow
  this.obj.arrow.visible = false;

  sndShot.play();
};

// finish reloading
Crunchy.prototype.reload = function () {
  this.obj.reloading = false;
  this.obj.arrow.start();
  this.obj.arrow.visible = true;
};

// level complete
Crunchy.prototype.completeLevel = function () {
  var levelComplete = new LevelComplete(game, this.obj.health);

  powerBar.remove();
  healthPanel.remove();
  this.obj.arrow.destroy();
  //this.destroy();
  game.input.onDown.removeAll();
  game.input.onUp.removeAll();
};

Crunchy.prototype.gameOver = function () {
  var gameOver = new GameOver(game);

  powerBar.remove();
  healthPanel.remove();
  this.obj.arrow.destroy();
  //this.destroy();
  game.input.onDown.removeAll();
  game.input.onUp.removeAll();
};
