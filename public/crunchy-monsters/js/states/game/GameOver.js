GameOver = function (game) {
  Phaser.Sprite.call(
    this,
    game,
    game.world.centerX,
    game.world.height + 155,
    "gameOverBG"
  );
  this.anchor.setTo(0.5);

  this.scale.setTo(1.7);

  game.add.existing(this);

  game.add
    .tween(this)
    .to({ y: game.world.centerY }, 1500, Phaser.Easing.Bounce.Out, true)
    .onComplete.add(this.showButtons, this);
};

GameOver.prototype = Object.create(Phaser.Sprite.prototype);
GameOver.prototype.constructor = GameOver;

GameOver.prototype.showButtons = function () {
  var buttonY = this.y + 60;
  var textOffsetY = -15; // Move text up by 40 pixels
  var spacing = 200;

  var textStyle = {
    font: "Arial Black",
    fontSize: 26,
    fill: "#ffffff",
    stroke: "#b8860b",
    strokeThickness: 6,
    align: "center",
  };

  var mode = localStorage.getItem("mode");

  if (mode === "play") {
    // === HOME BUTTON (LEFT) ===
    var homeButton = game.add.button(
      this.x - spacing / 2,
      buttonY,
      "playBtn",
      function () {
        onLevels(); // Now goes to LevelSelectState
      },
      this
    );
    homeButton.anchor.set(0.5);
    homeButton.scale.setTo(0.75);
    var homeText = game.add.text(
      homeButton.x,
      homeButton.y + textOffsetY,
      "HOME",
      textStyle
    );
    homeText.anchor.set(0.5);

    // === REVIVE BUTTON (RIGHT) ===
    var reviveButton = game.add.button(
      this.x + spacing / 2,
      buttonY,
      "reviveBtn",
      function () {
        if (typeof revivePlayer === "function") {
          revivePlayer();
        } else {
          console.warn("revivePlayer function not defined");
        }
      },
      this
    );
    reviveButton.anchor.set(0.5);
    reviveButton.scale.setTo(0.75);
    var reviveText = game.add.text(
      reviveButton.x,
      reviveButton.y + textOffsetY,
      "REVIVE",
      textStyle
    );
    reviveText.anchor.set(0.5);
  } else {
    // === ONLY HOME BUTTON IN PRACTICE MODE ===
    var homeButton = game.add.button(
      this.x,
      buttonY,
      "playBtn",
      function () {
        game.state.start("MainMenu"); // Changed to go to main menu
      },
      this
    );
    homeButton.anchor.set(0.5);
    homeButton.scale.setTo(0.75);
    var homeText = game.add.text(
      homeButton.x,
      homeButton.y + textOffsetY,
      "HOME",
      textStyle
    );
    homeText.anchor.set(0.5);
  }
};




