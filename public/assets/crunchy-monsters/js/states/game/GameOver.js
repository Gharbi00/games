GameOver = function (game) {
  var language = localStorage.getItem('lang') || 'eng';
  var gameOverImageKey = 'game-over-' + language;

  if (!game.cache.checkImageKey(gameOverImageKey)) {
    gameOverImageKey = 'game-over-eng';
  }

  Phaser.Sprite.call(
    this,
    game,
    game.world.centerX,
    game.world.height + 155,
    gameOverImageKey
  );
  this.anchor.setTo(0.5);
  this.scale.setTo(1);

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
  var textOffsetY = -15;
  var spacing = 300;

  var textStyle = {
    font: "Arial Black",
    fontSize: 26,
    fill: "#ffffff",
    stroke: "#b8860b",
    strokeThickness: 6,
    align: "center",
  };

  var language = localStorage.getItem('lang') || 'eng';

  var translations = {
    'eng': {
      'HOME': 'HOME',
      'REVIVE': 'REVIVE'
    },
    'fr': {
      'HOME': 'ACCUEIL',
      'REVIVE': 'RÉANIMER'
    },
    'ar': {
      'HOME': 'الرئيسية',
      'REVIVE': 'إحياء'
    }
  };

  var langTranslations = translations[language] || translations['eng'];
  var homeTextTranslated = langTranslations['HOME'] || 'HOME';
  var reviveTextTranslated = langTranslations['REVIVE'] || 'REVIVE';

  var homeButton = game.add.button(
    this.x - spacing / 2,
    buttonY,
    "playBtn",
    function () {
      localStorage.removeItem("lastWaveNumber");
      onLevels();
    },
    this
  );
  homeButton.anchor.set(0.5);
  homeButton.scale.setTo(1);
  var homeText = game.add.text(
    homeButton.x,
    homeButton.y + textOffsetY,
    homeTextTranslated,
    textStyle
  );
  homeText.anchor.set(0.5);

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
  reviveButton.scale.setTo(1);
  var reviveText = game.add.text(
    reviveButton.x,
    reviveButton.y + textOffsetY,
    reviveTextTranslated,
    textStyle
  );
  reviveText.anchor.set(0.5);

};




