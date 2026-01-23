var LanguageManager = {
  getCurrentLang: function () {
    return localStorage.getItem('lang') || 'eng';
  },

  getImageKey: function (baseKey) {
    var lang = this.getCurrentLang();
    var langKey = baseKey + '-' + lang;

    if (game && game.cache && game.cache.checkImageKey(langKey)) {
      return langKey;
    }

    return baseKey;
  },


};

GameOver = function () {
  var gameOverImageKey = LanguageManager.getImageKey('game-over');

  Phaser.Sprite.call(
    this,
    game,
    game.world.centerX,
    game.world.height + 400,
    gameOverImageKey
  );
  this.anchor.setTo(0.5);

  game.add
    .tween(this)
    .to({ y: game.world.centerY }, 1200, "Bounce", true)
    .onComplete.add(this.showScore, this);

  this.highscore = game.storage.getItem("highscore", "int");
  this.highscore = game.gui.score > this.highscore ? game.gui.score : this.highscore;
  game.storage.setItem("highscore", this.highscore);

  game.add.existing(this);
  game.groups.gui.add(this);
};
GameOver.prototype = Object.create(Phaser.Sprite.prototype);
GameOver.prototype.constructor = GameOver;
GameOver.prototype.showScore = function () {
  var currentScore = game.gui ? game.gui.score : 0;

  this.scoreText = game.add.text(
    game.world.centerX,
    game.world.centerY - 30,
    currentScore,
    {
      fontSize: 40,
      fill: "#FF0000",
      fontWeight: "bold",
      align: "center"
    }
  );
  this.scoreText.anchor.setTo(0.5);
  game.groups.gui.add(this.scoreText);

  this.highScoreText = game.add.text(
    game.world.centerX,
    game.world.centerY + 100,
    this.highscore,
    {
      fontSize: 36,
      fill: "#c06e3b",
      fontWeight: "bold",
      align: "center"
    }
  );
  this.highScoreText.anchor.setTo(0.5);
  game.groups.gui.add(this.highScoreText);

  var buttonY = game.world.centerY + 120;
  var spacing = 300;

  this.buttonHome = game.add.button(
    game.world.centerX - spacing / 2,
    buttonY,
    LanguageManager.getImageKey('home'),
    function () {
      game.paused = false;
      game.state.start("MainMenuState");
    },
    this
  );
  this.buttonHome.anchor.setTo(0.5);
  this.buttonHome.scale.setTo(0.6);
  game.groups.gui.add(this.buttonHome);

  this.buttonRevive = game.add.button(
    game.world.centerX + spacing / 2,
    buttonY,
    LanguageManager.getImageKey('revive'),
    function () {
      if (game.lastDeadPlane) {
        this.destroyGameOverScreen();
        var currentScore = game.gui ? game.gui.score : 0;
        game.lastDeadPlane.revivePlayer(currentScore);
      }
    },
    this
  );
  this.buttonRevive.anchor.setTo(0.5);
  this.buttonRevive.scale.setTo(0.6);
  game.groups.gui.add(this.buttonRevive);
};





GameOver.prototype.destroyGameOverScreen = function () {
  if (this.scoreText) this.scoreText.destroy();
  if (this.highScoreText) this.highScoreText.destroy();
  if (this.buttonHome) this.buttonHome.destroy();
  if (this.buttonRevive) this.buttonRevive.destroy();

  this.destroy();
};