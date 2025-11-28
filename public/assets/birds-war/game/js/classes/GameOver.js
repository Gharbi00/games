GameOver = function () {
  Phaser.Sprite.call(
    this,
    game,
    game.world.centerX,
    game.world.height + 400,
    "gameover_bg"
  );
  this.anchor.setTo(0.5);

  game.add
    .tween(this)
    .to({ y: game.world.centerY }, 1000, "Bounce", true)
    .onComplete.add(this.showScore, this);

  this.highscore = game.storage.getItem("highscore", "int");
  this.highscore =
    game.gui.score > this.highscore ? game.gui.score : this.highscore;
  game.storage.setItem("highscore", this.highscore);

  game.add.existing(this);
  game.groups.gui.add(this);
};

GameOver.prototype = Object.create(Phaser.Sprite.prototype);
GameOver.prototype.constructor = GameOver;

GameOver.prototype.showScore = function () {
  // Use the current score from game.gui or 0 if missing
  var currentScore = game.gui ? game.gui.score : 0;

  // Score text
  this.scoreText = game.add.text(
    game.world.centerX,
    game.world.centerY - 200,
    currentScore
  );
  game.groups.gui.add(this.scoreText);
  this.scoreText.fill = "#FF0000";
  this.scoreText.anchor.x = 0.5;
  this.scoreText.align = "center";
  this.scoreText.fontSize = 60;
  this.scoreText.fontWeight = "bold";

  // High score text
  this.highScoreText = game.add.text(
    game.world.centerX,
    game.world.centerY - 50,
    this.highscore
  );
  game.groups.gui.add(this.highScoreText);
  this.highScoreText.fill = "#c06e3b";
  this.highScoreText.anchor.x = 0.5;
  this.highScoreText.align = "center";
  this.highScoreText.fontSize = 50;
  this.highScoreText.fontWeight = "bold";

  // Button Y position and spacing
  var buttonY = game.world.centerY + 120;
  var spacing = 300;

  // Home Button
  this.buttonHome = game.add.button(
    game.world.centerX - spacing / 2,
    buttonY,
    'home',
    function () {
      game.paused = false;
      game.state.start("MainMenuState");
    },
    this
  );
  this.buttonHome.anchor.setTo(0.5);
  this.buttonHome.scale.setTo(0.3);
  game.groups.gui.add(this.buttonHome);

  // Revive Button - FIXED
  this.buttonRevive = game.add.button(
    game.world.centerX + spacing / 2,
    buttonY,
    'revive',
    function () {
      if (game.lastDeadPlane) {
        // Only destroy GameOver screen elements, not ALL GUI
        this.destroyGameOverScreen();
        
        // Revive the plane with current score
        var currentScore = game.gui ? game.gui.score : 0;
        game.lastDeadPlane.revivePlayer(currentScore);
      }
    },
    this
  );
  this.buttonRevive.anchor.setTo(0.5);
  this.buttonRevive.scale.setTo(0.3);
  game.groups.gui.add(this.buttonRevive);
};

// Add method to properly destroy only GameOver elements
GameOver.prototype.destroyGameOverScreen = function() {
  // Destroy all GameOver screen elements
  if (this.scoreText) this.scoreText.destroy();
  if (this.highScoreText) this.highScoreText.destroy();
  if (this.buttonHome) this.buttonHome.destroy();
  if (this.buttonRevive) this.buttonRevive.destroy();
  
  // Destroy the main GameOver background
  this.destroy();
};