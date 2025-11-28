Spawner = function (game, level, customWaves) {
  Phaser.Sprite.call(this, game, 0, 0, "ground");
  game.add.existing(this);
  this.visible = false;

  var wavesArray = [];
  this.isRevive = game.reviveMode === true; // we read from a global flag set in onStartLevel()

  var wavesLevelData = game.cache.getJSON("wavesData")["level_1"].waves;

  if (this.isRevive) {
    console.log("[Revive] Revive logic triggered ✅");

    var lastWaveNumber = parseInt(localStorage.getItem("lastWaveNumber"), 10) || 0;
    console.log("[Revive] Last wave number from localStorage:", lastWaveNumber);

    for (var i = 0; i < wavesLevelData.length; i++) {
      if (wavesLevelData[i].number >= lastWaveNumber) {
        wavesArray.push(wavesLevelData[i]);
      }
    }

    console.log("[Revive] Waves pushed from revive checkpoint:");
    //console.table(wavesArray);
  }

  else if (customWaves && Array.isArray(customWaves)) {
    wavesArray = customWaves;
  } else {
    // Normal mode - full waves
    for (var i = 0; i < wavesLevelData.length; i++) {
      wavesArray.push(wavesLevelData[i]);
    }
  }

  this.obj = {
    spawnCount: wavesArray.length,
    aliveCount: wavesArray.length,
    waves: wavesArray,
    level: level,
  };

  this.startSpawnTimer();
};

Spawner.prototype = Object.create(Phaser.Sprite.prototype);
Spawner.prototype.constructor = Spawner;

Spawner.prototype.startSpawnTimer = function () {
  if (this.obj.waves.length > 0) {
    var wave = this.obj.waves.shift();

    // Log current wave number always
    console.log("[Wave] Starting wave number:", wave.number);

    // ✅ Only skip saving wave number for the first wave in revive mode
    if (!this.skipSaveOnce) {
      console.log("[Wave] Saving wave number:", wave.number);
      localStorage.setItem("lastWaveNumber", wave.number);
    } else {
      console.log("[Wave] Skipping save due to initial revive wave");
      this.skipSaveOnce = false; // Only skip once
    }

    if (wave.monster === "level_end") {
      game.time.events.add(wave.delay, this.startSpawnTimer, this);
    } else {
      game.time.events.add(wave.delay, this.spawn, this, wave.monster);
    }
  }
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

Spawner.prototype.decreaseAliveCount = function () {
  this.obj.aliveCount -= 1;
  if (this.obj.aliveCount == 0 && crunchy.obj.health > 0) {
    crunchy.completeLevel();
  }
};

function revivePlayer() {
  localStorage.setItem("revive", "true"); 
  
  // Force health to 1 by modifying the player after creation
  setTimeout(function() {
    if (window.crunchy && crunchy.obj) {
      crunchy.obj.health = 1;
      if (window.healthPanel && healthPanel.updateHealth) {
        healthPanel.updateHealth(); // Update UI if needed
      }
      console.log("[Revive] Health forced to 1 heart ❤️");
    }
  }, 100); // Small delay to ensure player is created
  
  onStartLevel({ level: 0 });           
}