var GUI = function() {
    // Timer
    this.timer = game.add.text(game.world.centerX, 40, game.session.timeLeft);
    this.timer.anchor.setTo(0.5);
    this.timer.align = 'center';
    this.timer.font = 'amaranth';
    this.timer.fontSize = 40;
    this.timer.fill = '#fff';
    this.timer.stroke = '#2b3a6e';
    this.timer.strokeThickness = 6;
    game.groups.gui.add(this.timer);

    // Home button (top-right)
    this.homeBtn = game.add.button(game.world.width - 110, 40, 'atlas', function() {
        game.state.start('MainMenuState');
    }, this, 'icon_home_on', 'icon_home_off', 'icon_home_off');
    this.homeBtn.anchor.setTo(0.5);

    // Replay button (top-right)
    this.replayBtn = game.add.button(game.world.width - 40, 40, 'atlas', function() {
        game.state.start('GameState');
    }, this, 'icon_replay_on', 'icon_replay_off', 'icon_replay_off');
    this.replayBtn.anchor.setTo(0.5);

    new SwitchSound(40, 40);
    new SwitchMusic(110, 40);
};

GUI.prototype.updateTimer = function() {
    if (this.timer) this.timer.text = String(game.session.timeLeft);
};

GUI.prototype.initFinalScore = function() {
    // Destroy timer since we're showing final score screen
    if (this.timer) {
        this.timer.destroy();
        this.timer = null;
    }

    var hs = JSON.parse(game.storage.getItem('highscore', 'string'))[game.mode];

    this.labelHs = game.add.image(game.world.centerX, game.world.centerY - 290, 'atlas', 'labelHS');
    this.labelHs.anchor.setTo(0.5);
    game.groups.gui.add(this.labelHs);

    this.hs = game.add.text(game.world.centerX, game.world.centerY - 230, hs);
    this.hs.anchor.setTo(0.5);
    this.hs.align = 'center';
    this.hs.font = 'amaranth';
    this.hs.fontSize = 80;
    this.hs.fill = '#fff';
    this.hs.stroke = '#0021a6';
    this.hs.strokeThickness = 12;
    game.groups.gui.add(this.hs);

    this.labelScore = game.add.sprite(game.world.centerX, game.world.centerY - 95, 'atlas', 'labelScore');
    this.labelScore.anchor.setTo(0.5);
    game.groups.gui.add(this.labelScore);

    this.score = game.add.text(game.world.centerX, game.world.centerY - 30, game.session.score);
    this.score.anchor.setTo(0.5);
    this.score.align = 'center';
    this.score.font = 'amaranth';
    this.score.fontSize = 100;
    this.score.fill = "#fff";
    this.score.stroke = '#ab0009';
    this.score.strokeThickness = 16;
    game.groups.gui.add(this.score);

    // Create home button bottom-left
    this.endHomeBtn = game.add.button(game.world.width / 3, game.world.height - 300, 'atlas',
        function() { game.state.start('MainMenuState'); },
        this, 'button_home_on', 'button_home', 'button_home');
    this.endHomeBtn.anchor.setTo(0.5);
    game.groups.gui.add(this.endHomeBtn);

    // Create revive button bottom-right
    this.reviveBtn = game.add.button(game.world.width / 3 * 2, game.world.height - 300, 'reviveGray', this.reviveGame, this);
    this.reviveBtn.anchor.setTo(0.5);
    this.reviveBtn.scale.setTo(0.3);
    this.reviveBtn.onInputOver.add(() => this.reviveBtn.loadTexture('reviveGreen'), this);
    this.reviveBtn.onInputOut.add(() => this.reviveBtn.loadTexture('reviveGray'), this);
    game.groups.gui.add(this.reviveBtn);
};

GUI.prototype.updateScore = function() {
    if (this.score) this.score.text = game.session.score;
};

GUI.prototype.finalizeScore = function() {
    var hs = parseInt(this.hs.text);
    if (game.session.score > hs) {
        var hsRecord = JSON.parse(game.storage.getItem('highscore', 'string'));
        hsRecord[game.mode] = game.session.score;
        game.storage.setItem('highscore', JSON.stringify(hsRecord));
        this.hs.text = game.session.score;
        game.add.tween(this.hs.scale).to({x: 1.2, y: 1.2}, 250, 'Linear', true).yoyo(true);
    }
};
GUI.prototype.reviveGame = function() {
    if (!game.session.over) return;

    // Clear final UI but keep the score displayed
    this.undisplay(true); // pass true to keep score (also destroys timer)

    // Recreate the timer text, since undisplay() destroyed it
    this.timer = game.add.text(game.world.centerX, 40, game.session.timeLeft);
    this.timer.anchor.setTo(0.5);
    this.timer.align = 'center';
    this.timer.font = 'amaranth';
    this.timer.fontSize = 40;
    this.timer.fill = '#fff';
    this.timer.stroke = '#2b3a6e';
    this.timer.strokeThickness = 6;
    game.groups.gui.add(this.timer);

    // Resume game state
    game.session.over = false;
    game.session.canMove = true;

    // Add 30 seconds
    game.session.timeLeft += 30;
    this.updateTimer();

    // Show controls
    if (game.boxControl && typeof game.boxControl.show === 'function') {
        game.boxControl.show();
    }

    // Restart tick timer
    game.time.events.add(Phaser.Timer.SECOND, tick);

    // Unfreeze crates physics
    game.groups.crates.children.forEach(crate => {
        if (crate) {
            crate.visible = true;
            if (crate.body) {
                crate.body.static = false;
                crate.body.enable = true;
            }
        }
    });

    // Optional sound
    /* if (game.audio && typeof game.audio.playSound === 'function') {
        game.audio.playSound('reviveSound');
    } */
};



GUI.prototype.undisplay = function(keepScore = false) {
    // Destroy timer if exists
    if (this.timer && this.timer.destroy) {
        this.timer.destroy();
        this.timer = null;
    }

    if (!keepScore) {
        if (this.score && this.score.destroy) {
            this.score.destroy();
            this.score = null;
        }
        if (this.hs && this.hs.destroy) {
            this.hs.destroy();
            this.hs = null;
        }
        if (this.labelHs && this.labelHs.destroy) {
            this.labelHs.destroy();
            this.labelHs = null;
        }
        if (this.labelScore && this.labelScore.destroy) {
            this.labelScore.destroy();
            this.labelScore = null;
        }
    }

    if (this.homeBtn && this.homeBtn.destroy) {
        this.homeBtn.destroy();
        this.homeBtn = null;
    }
    if (this.replayBtn && this.replayBtn.destroy) {
        this.replayBtn.destroy();
        this.replayBtn = null;
    }
    if (this.endHomeBtn && this.endHomeBtn.destroy) {
        this.endHomeBtn.destroy();
        this.endHomeBtn = null;
    }
    if (this.reviveBtn && this.reviveBtn.destroy) {
        this.reviveBtn.destroy();
        this.reviveBtn = null;
    }

    // Clean up gui group children as fallback
    if (game.groups && game.groups.gui) {
        game.groups.gui.removeAll(true);
    }
};

