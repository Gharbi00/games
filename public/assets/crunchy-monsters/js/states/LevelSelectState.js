var LevelSelectState = {
  create: function () {
    // add background
    game.add.image(0, 0, "abstractBg");

    // init level records
    if (localStorage.getItem("levels") == null) initLevelRecords();
    //initLevelRecords();

    showLevelSelection();
  },
};

function initLevelRecords() {
  var levels = [];
  for (var i = 0; i < 18; i++) {
    levels.push({
      unlocked: false,
      stars: 0,
    });
  }

  levels[0].unlocked = true;

  localStorage.setItem("levels", JSON.stringify(levels));
}

function showLevelSelection() {
  game.add
    .image(game.world.centerX, game.world.centerY, "levelSelectBg")
    .anchor.setTo(0.5);

  var buttonY = game.world.centerY + 80;
  var textOffsetY = -20;
  var offsetX = 140;

  var language = localStorage.getItem('lang') || 'eng';

  var translations = {
    'eng': {
      'PLAY': 'PLAY'
    },
    'fr': {
      'PLAY': 'JOUER'
    },
    'ar': {
      'PLAY': 'لعب'
    }
  };

  var langTranslations = translations[language] || translations['eng'];
  var playTextTranslated = langTranslations['PLAY'] || 'PLAY';

  var playButton = game.add.button(
    game.world.centerX - offsetX + 150,
    buttonY,
    "playBtn",
    function () {
      onStartLevel({ level: 0 });
    }
  );
  playButton.anchor.set(0.5);

  var playText = game.add.text(
    playButton.x,
    playButton.y + textOffsetY,
    playTextTranslated,
    {
      font: "Arial Black",
      fontSize: 30,
      fill: "#ffffff",
      stroke: "#b8860b",
      strokeThickness: 6,
      align: "center"
    }
  );
  playText.anchor.set(0.5);
}

function onStartLevel(button) {
  var isRevive = localStorage.getItem("revive") === "true";
  var allWaves = game.cache.getJSON("wavesData")["level_1"].waves;
  var waveList = null;

  if (isRevive) {
    var lastWaveNumber = parseInt(localStorage.getItem("lastWaveNumber"), 10) || 0;

    waveList = allWaves.filter(function (w) {
      return w.number >= lastWaveNumber;
    });

    console.log("[onStartLevel] Revive mode ON. Starting from wave number:", lastWaveNumber);


    localStorage.setItem("revive", "false");
  }

  game.reviveMode = isRevive;
  game.spawner = new Spawner(game, 0, waveList);

  game.state.start("GameState", true, false, button.level + 1);
}
