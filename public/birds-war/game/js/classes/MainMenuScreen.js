MainMenuScreen = function () {
  Phaser.Sprite.call(
    this,
    game,
    game.world.centerX,
    game.world.height + 400,
    "start_menu"
  );

  this.anchor.setTo(0.5);

  game.add
    .tween(this)
    .to({ y: game.world.centerY }, 1000, "Bounce", true)
    .onComplete.add(this.showButtons, this);

  game.add.existing(this);
  game.groups.gui.add(this);
};

MainMenuScreen.prototype = Object.create(Phaser.Sprite.prototype);
MainMenuScreen.prototype.constructor = MainMenuScreen;

MainMenuScreen.prototype.showButtons = function () {
  var buttonY = game.world.centerY;
  var spacing = 300;

  // Play Button
  this.buttonPlay = game.add.button(
    game.world.centerX + spacing / 2,
    buttonY,
    'play', // 👈 image key
    function () {
      game.storage.setItem("mode", "play");
      game.state.start("GameState");
    },
    this
  );
  this.buttonPlay.anchor.setTo(0.5);
  this.buttonPlay.scale.setTo(0.3 );
  game.groups.gui.add(this.buttonPlay);

  // Practice Button
  this.buttonPractice = game.add.button(
    game.world.centerX - spacing / 2,
    buttonY,
    'practice', // 👈 image key
    function () {
      game.storage.setItem("mode", "practice");
      game.state.start("GameState");
    },
    this
  );
  this.buttonPractice.anchor.setTo(0.5);
  this.buttonPractice.scale.setTo(0.3);
  game.groups.gui.add(this.buttonPractice);
};

