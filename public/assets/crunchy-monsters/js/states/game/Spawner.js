Spawner = function (game, level, customWaves) {
  Phaser.Sprite.call(this, game, 0, 0, "ground");
  game.add.existing(this);
  this.visible = false;

  var wavesArray = [];
  this.isRevive = game.reviveMode === true;

  var wavesLevelData = game.cache.getJSON("wavesData")["level_1"].waves;

  if (this.isRevive) {
    var lastWaveNumber = parseInt(localStorage.getItem("lastWaveNumber"), 10) || 0;
    for (var i = 0; i < wavesLevelData.length; i++) {
      if (wavesLevelData[i].number >= lastWaveNumber) {
        wavesArray.push(wavesLevelData[i]);
      }
    }
  }
  else if (customWaves && Array.isArray(customWaves)) {
    wavesArray = customWaves;
  } else {
    var lastWaveCompleted = parseInt(localStorage.getItem("lastWaveCompleted"), 10) || 0;
    var infiniteMode = localStorage.getItem("infiniteMode") === "true";
    var currentWave = parseInt(localStorage.getItem("lastWaveNumber"), 10) || 0;

    console.log("[DEBUG] Starting conditions:", {
      lastWaveCompleted: lastWaveCompleted,
      infiniteMode: infiniteMode,
      currentWave: currentWave
    });

    // Check if infinite mode should start
    if (infiniteMode || lastWaveCompleted >= 1823) {
      wavesArray = this.createInfiniteWaves();
      localStorage.setItem("infiniteMode", "true");
      localStorage.setItem("lastWaveCompleted", "1823");
    } else {
      var startWave = 10;

      if (currentWave > 0 && currentWave < 1823) {
        startWave = currentWave;
      }

      localStorage.setItem("lastWaveNumber", startWave.toString());

      for (var i = 0; i < wavesLevelData.length; i++) {
        if (wavesLevelData[i].number >= startWave) {
          wavesArray.push(wavesLevelData[i]);
        }
      }
    }
  }

  this.obj = {
    spawnCount: wavesArray.length,
    aliveCount: wavesArray.length,
    waves: wavesArray,
    level: level,
    isInfinite: wavesArray[0] && wavesArray[0].number >= 10000
  };
  this.startSpawnTimer();
};

Spawner.prototype = Object.create(Phaser.Sprite.prototype);
Spawner.prototype.constructor = Spawner;

Spawner.prototype.startSpawnTimer = function () {
  if (this.obj.isInfinite && this.obj.waves.length <= 5) {
    var newWaves = this.createInfiniteWaves();
    this.obj.waves = this.obj.waves.concat(newWaves);
    this.obj.spawnCount += newWaves.length;
    this.obj.aliveCount += newWaves.length;
  }

  if (this.obj.waves.length > 0) {
    var nextWave = this.obj.waves[0];

    if (!this.obj.isInfinite && nextWave.number >= 1823) {

      localStorage.setItem("lastWaveCompleted", "1823");
      localStorage.setItem("infiniteMode", "true");

      game.time.events.add(13000, this.startInfiniteModeNow, this);
      return;
    }
    var wave = this.obj.waves.shift();

    if (!this.skipSaveOnce) {
      localStorage.setItem("lastWaveNumber", wave.number);
    } else {
      this.skipSaveOnce = false;
    }

    if (wave.monster === "level_end") {
      game.time.events.add(wave.delay, this.startSpawnTimer, this);
    } else {
      game.time.events.add(wave.delay, this.spawn, this, wave.monster);
    }
  } else if (this.obj.isInfinite) {
    var newWaves = this.createInfiniteWaves();
    this.obj.waves = newWaves;
    this.obj.spawnCount = newWaves.length;
    this.obj.aliveCount = newWaves.length;
    this.startSpawnTimer();
  }
};

Spawner.prototype.decreaseAliveCount = function () {
  this.obj.aliveCount -= 1;
};

Spawner.prototype.startInfiniteModeNow = function () {
  this.obj.waves = [];
  var infiniteWaves = this.createInfiniteWaves();
  this.obj.waves = infiniteWaves;
  this.obj.spawnCount = infiniteWaves.length;
  this.obj.aliveCount = infiniteWaves.length;
  this.obj.isInfinite = true;

  this.startSpawnTimer();
};

Spawner.prototype.spawn = function (monster) {
  var m = new Monster(game, monster);
  this.obj.spawnCount -= 1;

  if (this.obj.spawnCount == 0) {
    // done spawning
  } else {
    this.startSpawnTimer();
  }
};

Spawner.prototype.createInfiniteWaves = function () {
  var infiniteWaves = [];
  var waveNumber = 10000;
  var allWaves = game.cache.getJSON("wavesData")["level_1"].waves;
  var monsterWaves = allWaves.filter(wave => wave.monster !== "level_end");
  var waveCount = Math.floor(Math.random() * 11) + 15;

  for (var i = 0; i < waveCount; i++) {
    var randomWave = monsterWaves[Math.floor(Math.random() * monsterWaves.length)];

    var delayOptions = [
      { delay: 3000, weight: 60 },
      { delay: 4000, weight: 30 },
      { delay: 5000, weight: 15 },
      { delay: 6000, weight: 5 },

    ];

    var randomDelay = getWeightedRandom(delayOptions);

    infiniteWaves.push({
      delay: randomDelay,
      monster: randomWave.monster,
      number: waveNumber + i
    });
    if (i < waveCount - 1 && Math.random() < 0.4) {
      infiniteWaves.push({
        delay: 3000,
        monster: "level_end",
        number: waveNumber + i + 0.5
      });
      i++;
    }
  }

  infiniteWaves.push({
    delay: 4000,
    monster: "level_end",
    number: waveNumber + waveCount
  });

  return infiniteWaves;
};

function getWeightedRandom(options) {
  var totalWeight = 0;
  for (var j = 0; j < options.length; j++) {
    totalWeight += options[j].weight;
  }

  var random = Math.random() * totalWeight;

  for (var j = 0; j < options.length; j++) {
    random -= options[j].weight;
    if (random <= 0) {
      return options[j].delay;
    }
  }

  return options[0].delay; // Fallback
}

function revivePlayer() {
  localStorage.setItem("revive", "true");

  setTimeout(function () {
    if (window.crunchy && crunchy.obj) {
      crunchy.obj.health = 1;
      if (window.healthPanel && healthPanel.updateHealth) {
        healthPanel.updateHealth();
      }
    }
  }, 100);

  onStartLevel({ level: 0 });
}

