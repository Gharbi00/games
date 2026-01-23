var GameState = {
    create: function () {
        // sound hook
        game.hitPlaying = false;

        // create sprite groups
        game.groups = {
            'bg': game.add.group(),
            'cameraGroup': game.add.group(),
            'crates': game.add.group(),
            'ground': game.add.group(),
            'gui': game.add.group(),
            'guiTop': game.add.group(),
        };

        game.groups.cameraGroup.add(game.groups.crates);
        game.groups.cameraGroup.add(game.groups.ground);

        // add session values
        game.session = {
            over: false,
            canMove: false,
            timeLeft: 60,
            score: 0
        }

        // add bg
        game.groups.bg.create(0, 0, 'atlas', 'bg_easy');

        // start physics
        game.physics.startSystem(Phaser.Physics.BOX2D);
        game.physics.box2d.gravity.y = 2000;

        // create ground
        game.ground = game.add.sprite(game.world.centerX, game.world.height - 35, 'atlas', 'ground_easy');
        game.physics.box2d.enable(game.ground);
        game.ground.body.kinematic = true;
        game.ground.body.friction = 1;
        game.ground.body.setCollisionCategory(1);
        ground = game.add.sprite()
        game.groups.ground.add(game.ground);
        
        game.ground.direction = choose('left', 'right');

        // create box control
        game.boxControl = new BoxControl();

        // init gui
        game.gui = new GUI();

        // start registering touches
        game.input.onDown.add(spawnCrate, this);

        // init camera scale
        game.cameraScale = 1;

        // init clouds
        new CloudController();

        // start game
        startGame();
    },

    update: function() {
        game.groups.crates.children.forEach(function(crate) {
            if (crate.y > game.height + 100) crate.destroy();
        });

        if (game.mode === 'hard') {
            if (game.ground.direction === 'left') {
                if (game.ground.x < 140) game.ground.direction = 'right';
            } else {
                if (game.ground.x > game.world.width - 140) game.ground.direction = 'left';
            }

            if (!game.session.over) {
                if (game.ground.direction === 'left') {
                    game.ground.body.moveLeft(50);
                } else {
                    game.ground.body.moveRight(50);
                }
            } else {
                game.ground.body.setZeroVelocity();
            }
        }
    }
};

function spawnCrate() {
    if (!game.session.canMove || game.session.over) return;
    game.session.canMove = false;
    game.boxControl.hide();
    game.time.events.add(1000, scaleCamera);

    var crate = game.add.sprite(game.boxControl.x, game.boxControl.y, '');
    crate.loadTexture(game.boxControl.texture);
    game.groups.crates.add(crate);
    game.physics.box2d.enable(crate);
    crate.body.friction = 1;
    crate.body.bullet = true;
    crate.body.setCollisionCategory(1);
    crate.body.setCategoryContactCallback(1, function(body1, body2, fixture1, fixture2, impulseInfo){
        if (body1.bullet) body1.bullet = false;
        if (!game.hitPlaying) {
            game.hitPlaying = true;
            game.audio.playSound(choose('sndWoodenHit1', 'sndWoodenHit2', 'sndWoodenHit3'))
            game.time.events.add(250, function() {
                game.hitPlaying = false;
            }, this);
        }
    });
}

function nextTurn() {
    if(game.session.over) return;
    game.session.canMove = true;
    game.boxControl.show();
    game.boxControl.y = 120 - game.groups.cameraGroup.y;
}

function scaleCamera() {
    var scale;
    if (getTowerHeight() === 0) {
        scale = 0;
    } else {
        scale = Math.floor(Math.abs(getTowerHeight() - 850) / 64); 
    }
    game.cameraScale = 1 - scale * 0.05;

    game.add.tween(game.groups.cameraGroup).to({
        x: (game.width - game.width * game.cameraScale) / 2,
        y: (game.height - game.height * game.cameraScale)
    }, 300, 'Linear', true);

    game.add.tween(game.groups.cameraGroup.scale).to({
        x: game.cameraScale,
        y: game.cameraScale
    }, 300, 'Linear', true).onComplete.add(nextTurn, this);
}

function getTowerHeight() {
    var height = 0;
    game.groups.crates.children.forEach(function(crate) {
        if (crate.body) {
            if (height === 0) {
                height = crate.y;
            } else {
                height = Math.min(height, crate.y);
            }
        }
    });    
   return Math.round(height) * (1 + (1 - game.cameraScale));
}

function startGame() {
    game.session.canMove = true;
    game.time.events.add(1000, tick);
}

function tick() {
    game.session.timeLeft -= 1;
    game.gui.updateTimer();
    if (game.session.timeLeft === 0) {
        gameOver();
    } else {
        game.time.events.add(1000, tick);
    }    
}

function gameOver() {
    game.session.canMode = false;
    game.session.over = true;
    game.boxControl.hide();

    checkIfAwake();
}

function checkIfAwake() {
    var flag = false;
    game.groups.crates.children.forEach(function(crate) {
        if (crate.body) {
            if (Math.abs(crate.body.velocity.x) > 0.3 || Math.abs(crate.body.velocity.y) > 0.3) {
                flag = true;
            }
        }
    });
    if (!flag) {
        resetCamera();
    } else {
        game.time.events.add(500, checkIfAwake);
    }
}

function resetCamera() {
    game.cameraScale = 1;

    game.add.tween(game.groups.cameraGroup).to({
        x: (game.width - game.width * game.cameraScale) / 2,
        y: (game.height - game.height * game.cameraScale)
    }, 300, 'Linear', true);

    game.add.tween(game.groups.cameraGroup.scale).to({
        x: game.cameraScale,
        y: game.cameraScale
    }, 300, 'Linear', true).onComplete.add(processScores, this);
}

function processScores() {
    var currentScore = 0;
    var visibleCrates = [];
    
    game.groups.crates.children.forEach(function(crate) {
        if (crate && crate.body && crate.visible !== false) {
            crate.body.static = true;
            crate.visible = false;
            
            var score = Math.ceil(Math.abs(crate.y - 850) / 50) * 5;
            crate.score = score;
            currentScore += score;
            
            visibleCrates.push(crate);
        }
    });

    // Sort crates by score for display animation
    visibleCrates.sort(function(a, b) {
        if (a.score > b.score) return 1;
        if (a.score < b.score) return -1;
        return 0;
    });

    // Update session score with current blocks only
    game.session.score = currentScore;

    game.gui.initFinalScore();
    showScoresWithHiddenCrates(visibleCrates);
}

function showScoresWithHiddenCrates(crates) {
    if (crates.length === 0) {
        end();
    } else {
        var crate = crates.shift();
        
        // Show score at crate's position
        var scoreText = game.add.text(crate.x, crate.y, crate.score);
        scoreText.anchor.setTo(0.5);
        scoreText.align = 'center';
        scoreText.font = 'amaranth';
        scoreText.fill = '#fff';
        scoreText.stroke = '#ab0009';
        scoreText.strokeThickness = 4;
        scoreText.scale.setTo(0);
        game.groups.guiTop.add(scoreText);
        
        game.add.tween(scoreText.scale).to({x: 2, y: 2}, 500, 'Linear', true).onComplete.add(function() {
            scoreText.destroy();
        }, this);

        game.session.score += crate.score;
        
        // DON'T destroy, just keep hidden
        game.time.events.add(150, showScoresWithHiddenCrates, this, crates);
        game.gui.updateScore();
    }
}


function end() {
    game.gui.finalizeScore();
}


