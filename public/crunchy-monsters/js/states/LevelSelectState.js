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
  var textOffsetY = -20; // Move text up by 50 pixels from button center
  var offsetX = 140; // Horizontal spacing

  // === PLAY BUTTON (Left) ===
  var playButton = game.add.button(
    game.world.centerX - offsetX,
    buttonY,
    "playBtn",
    function () {
      localStorage.setItem("mode", "play"); // Set mode to play
      onStartLevel({ level: 0 });
    }
  );
  playButton.anchor.set(0.5);

  var playText = game.add.text(
    playButton.x,
    playButton.y + textOffsetY,
    "PLAY"
  );
  playText.anchor.set(0.5);
  playText.align = "center";
  playText.font = "Arial Black";
  playText.fontSize = 30;
  playText.fill = "#ffffff";
  playText.stroke = "#b8860b";
  playText.strokeThickness = 6;

  // === PRACTICE BUTTON (Right) ===
  var practiceButton = game.add.button(
    game.world.centerX + offsetX,
    buttonY,
    "practiceBtn",
    function () {
      localStorage.setItem("mode", "practice"); // Set mode to practice
      onStartLevel({ level: 0 });
    }
  );
  practiceButton.anchor.set(0.5);

  var practiceText = game.add.text(
    practiceButton.x,
    practiceButton.y + textOffsetY,
    "PRACTICE"
  );
  practiceText.anchor.set(0.5);
  practiceText.align = "center";
  practiceText.font = "Arial Black";
  practiceText.fontSize = 30;
  practiceText.fill = "#ffffff";
  practiceText.stroke = "#b8860b";
  practiceText.strokeThickness = 6;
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

  // ✅ PASS waveList (not null!)
  game.spawner = new Spawner(game, 0, waveList);

  game.state.start("GameState", true, false, button.level + 1);
}
