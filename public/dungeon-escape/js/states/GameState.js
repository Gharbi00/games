var background;
var character;
var bounds;
var walls;
var lava;
var power;
var duration;
var acids_right;
var acids_left;
var coins;
var score = 0;
var score_text;

var sndCoin;
var sndJump;
var sndHit;

var isReviving = false;
var savedScore = 0;
var savedPosition = { x: 0, y: 0 };
var reviveCountdownText;
var previousPositions = [];
var gameOverScreen;
var _score;
var _scoreHS;
var restartHitbox;
var reviveHitbox;
var preservedReviveData = null;


var GameState = {


    create: function () {

        // audio
        sndCoin = game.add.audio('sndCoin');
        sndJump = game.add.audio('sndJump');
        sndHit = game.add.audio('sndHit');

        // for fps purposes
        if (debug) game.time.advancedTiming = true;
        // If we're reviving, restore previous state



        // start physics
        game.physics.startSystem(Phaser.Physics.ARCADE);
        game.physics.arcade.gravity.y = 200;

        // add background
        background = game.add.tileSprite(0, 0, 640, 1280, 'background');

        // create bounds
        createBounds();

        // create walls
        createWalls();

        // create coins
        coins = game.add.physicsGroup();

        // create acid
        createAcid();

        // create character
        character = createCharacter();

        // create lava
        lava = createLava();
        if (preservedReviveData) {
            console.log("Restoring revive data");

            score = preservedReviveData.score;
            character.x = preservedReviveData.characterX;
            character.y = preservedReviveData.characterY;
            character.visible = true;
            character.obj.alive = true;
            character.obj.active = false;
            character.animations.play('idle');
            character.body.allowGravity = false;
            lava.body.velocity.y = preservedReviveData.lavaVelocity;

            score_text.text = "Score: " + String(score);

            preservedReviveData = null;
        }
        // create power
        power_background = game.add.sprite(game.world.width / 2, 155, 'power_background');
        power_background.anchor.setTo(0.5);

        power = game.add.sprite(game.world.width / 2 - 150, 140, 'power');
        power.visible = false;

        // register taps and clicks
        game.input.onDown.add(onDown);
        game.input.onUp.add(onUp);

        score_text = game.add.bitmapText(game.world.width / 2, 100, 'roundsBlack28', 'Score: ' + String(score), 60);
        score_text.anchor.setTo(0.5);
        preservedReviveData = null;
        isReviving = false;
        previousPositions = []
        //showStartScreen();

    },

    update: function () {
        // check for character collision against bounds
        game.physics.arcade.collide(character, bounds, onBoundsCollision);
        if (character.obj.alive) {
            previousPositions.push({ x: character.x, y: character.y });
            if (previousPositions.length > 50) {
                previousPositions.shift(); // Keep only the latest 20 positions
            }
        }


        // check for character collision against lava
        if (character.obj.alive) {
            game.physics.arcade.collide(character, lava, onLavaCollision, onLavaCollisionProcess);
        }

        // check for character collision againts acid
        if (character.obj.alive) {
            game.physics.arcade.collide(character, acids_right, onAcidCollision);
            game.physics.arcade.collide(character, acids_left, onAcidCollision);
        }

        // check for character collision against coins
        if (character.obj.alive) {
            game.physics.arcade.collide(character, coins, onCoinCollision, onCoinCollisionProcess);
        }

        // roll character
        if (character.obj.active && character.body.velocity.x != 0) {
            character.angle += Phaser.Math.sign(character.body.velocity.x) * 12;
        }

        if (game.input.activePointer.isDown) {
            duration = Phaser.Math.clamp(game.input.activePointer.duration, 0, 600);
            power.scale.x = duration / 600;

            if (duration == 600) {
                jump();
            }
        }
        // update score text
        score_text.text = "Score: " + String(score);

        if (!character.obj.alive && !isReviving) {
            if (character.y > game.world.height + 200) {
                character.body.velocity = 0;
                character.visible = false;
                showGameOverScreen();
            }
        }

    },

    render: function () {
        if (debug) game.debug.text(game.time.fps, 2, 14, "#00ff00");
    }
};

// on tap
function onDown() {
    if (!character.obj.active && !power.visible && character.obj.alive) {
        power.visible = true;
    }
}

function onUp() {
    if (power.visible) {
        jump();
    }
}

function jump() {
    if (!character.obj.active && power.visible) {
        var jumpPower = duration / 600 * character.obj.velocityY;
        jumpPower = Phaser.Math.clamp(jumpPower, character.obj.velocityY, -400);
        var velocityDirection = (character.obj.direction == 'right') ? 1 : -1;
        character.obj.active = true;
        character.body.velocity.x = character.obj.velocityX * velocityDirection;
        character.body.velocity.y = jumpPower;
        character.body.allowGravity = true;

        power.visible = false;
        duration = 0;

        sndJump.play();
    }
}

// move everything down
function moveDown() {
    var score_add = Math.ceil((character.obj.baseY - character.y - 238) / 10);
    score += score_add;

    var moveToY = character.obj.baseY - character.y;

    game.add.tween(background.tilePosition).to({ y: String(moveToY / 5) }, moveToY, 'Linear', true);

    game.add.tween(lava).to({ y: String(moveToY) }, moveToY, 'Linear', true);

    for (var i = 0; i < walls.children.length; i++) {
        game.add.tween(walls.children[i].tilePosition).to({ y: String(moveToY) }, moveToY, 'Linear', true);
    }

    for (var i = 0; i < acids_right.children.length; i++) {
        game.add.tween(acids_right.children[i]).to({ y: String(moveToY) }, moveToY, 'Linear', true);
    }

    for (var i = 0; i < acids_left.children.length; i++) {
        game.add.tween(acids_left.children[i]).to({ y: String(moveToY) }, moveToY, 'Linear', true);
    }

    for (var i = 0; i < coins.children.length; i++) {
        game.add.tween(coins.children[i]).to({ y: String(moveToY) }, moveToY, 'Linear', true);
    }

    game.add.tween(character)
        .to({ y: String(moveToY) }, moveToY, 'Linear', true)
        .onComplete.add(updateAfterMoveDown);
}

function updateAfterMoveDown() {
    character.obj.active = false;
    lava.y = game.world.height;

    processAcid();
    increaseLavaSpeed();
    processCoins();

    //console.log(acids_left.total + acids_right.total + coins.total);
}

// check for collision against lava
function onLavaCollision(character, lava) {
    die();
}

function onLavaCollisionProcess(character, lava) {
    if (lava.y < character.y + 20) {
        return true;
    } else {
        return false;
    }
}

function onAcidCollision(character, acid) {
    sndHit.play();
    die();
}

function onCoinCollision(character, coin) {
}


function onCoinCollisionProcess(character, coin) {
    coins.remove(coin);
    coin.kill();
    score += 100;
    sndCoin.play();
    return false;
}

// check for collision against bounds
function onBoundsCollision(char, bound) {
    var boundX = (character.obj.direction == 'right') ? 576 : 0;
    if (bound.x == boundX) {
        character.obj.direction = (character.obj.direction == 'right') ? 'left' : 'right';
        character.body.velocity.x = 0;
        character.body.velocity.y = 0;
        character.scale.x *= -1;
        character.angle = 0;
        character.body.allowGravity = false;

        moveDown();
    }
}

// create character 
function createCharacter() {
    var character = game.add.sprite(0, 0, 'character');
    character.anchor.setTo(0.5);

    character.animations.add('idle', [0, 1, 2, 3, 4, 5, 6, 7], 10, true);
    character.animations.add('death', [8, 9], 10, true);
    character.animations.play('idle');

    character.obj = {
        'alive': true,
        'active': false,
        'direction': 'right',
        'velocityX': 600,
        'velocityY': -1200,
        'baseX': 100,
        'baseY': game.world.height - 250,
    }

    character.x = character.obj.baseX;
    character.y = character.obj.baseY;

    game.physics.arcade.enable(character);
    character.body.allowGravity = false;
    character.body.friction = 0;

    return character;
}

// create bounds

function createBounds() {
    bounds = game.add.physicsGroup();

    var boundsLeft = game.add.sprite(0, 0, 'block');
    var boundsRight = game.add.sprite(640 - 64, 0, 'block');

    bounds.add(boundsLeft);
    bounds.add(boundsRight);

    boundsLeft.visible = false;
    boundsLeft.scale.y = 20;
    boundsLeft.body.allowGravity = false;
    boundsLeft.body.immovable = true;

    boundsRight.visible = false;
    boundsRight.scale.y = 20;
    boundsRight.body.allowGravity = false;
    boundsRight.body.immovable = true;
}

// create walls
function createWalls() {
    walls = game.add.group();

    var wallLeft = game.add.tileSprite(0, 0, 216, 1280, 'wall');
    var wallRight = game.add.tileSprite(640, 0, 216, 1280, 'wall');
    wallRight.scale.x = -1;

    walls.add(wallLeft);
    walls.add(wallRight);
}

function createLava() {
    var lava = game.add.sprite(0, game.world.height, 'lava');
    lava.animations.add('idle', [0, 1], 3, true);
    lava.animations.play('idle');

    game.physics.arcade.enable(lava);
    lava.body.allowGravity = false;
    lava.body.friction = 0;
    lava.body.velocity.y = -50;

    return lava;
}

function createAcid() {
    acids_right = game.add.physicsGroup();
    for (var i = 0; i < 3; i++) {
        var acid = acids_right.create(640 - 65, 640 - i * 460, 'acid');
        acid.scale.x = -1;
        acid.body.allowGravity = false;
        acid.body.immovable = true;
    }

    acids_left = game.add.physicsGroup();
    for (var i = 0; i < 3; i++) {
        var acid = acids_left.create(64, 640 - i * 460, 'acid');
        acid.body.allowGravity = false;
        acid.body.immovable = true;
    }

}

function processAcid() {
    while (true) {
        var lastY = acids_right.children[acids_right.children.length - 1].y
        if (lastY < -1280) break;

        var startY = lastY - game.rnd.integerInRange(300, 400);
        var size = game.rnd.integerInRange(1, 3);

        if (size == 1) {
            var acid = acids_right.create(640 - 65, startY - size * 64, 'acid');
        } else if (size == 2) {
            var acid = acids_right.create(640 - 65, startY - size * 64, 'acid2');
        } else if (size == 3) {
            var acid = acids_right.create(640 - 65, startY - size * 64, 'acid3');
        }

        acid.anchor.setTo(0.5);
        acid.x -= acid.width / 2;
        acid.y -= acid.height / 2;

        acid.body.width *= 0.5;
        acid.body.height *= 0.7;

        acid.scale.x = -1;
        acid.body.allowGravity = false;
        acid.body.immovable = true;
    }

    var temp_acids = [];
    for (var i = 0; i < acids_right.children.length; i++) {
        if (acids_right.children[i].worldPosition.y > game.world.height + 64) {
            temp_acids.push(acids_right.children[i]);
        }
    }
    removeFromGroup(temp_acids, acids_right);


    while (true) {
        var lastY = acids_left.children[acids_left.children.length - 1].y;
        if (lastY < -1280) break;

        var startY = lastY - game.rnd.integerInRange(300, 400);
        var size = game.rnd.integerInRange(1, 3);

        if (size == 1) {
            var acid = acids_left.create(64, startY - size * 64, 'acid');
        } else if (size == 2) {
            var acid = acids_left.create(64, startY - size * 64, 'acid2');
        } else if (size == 3) {
            var acid = acids_left.create(64, startY - size * 64, 'acid3');
        }

        acid.anchor.setTo(0.5);
        acid.x += acid.width / 2;
        acid.y += acid.height / 2;

        acid.body.width *= 0.5;
        acid.body.height *= 0.7;

        acid.body.allowGravity = false;
        acid.body.immovable = true;
    }

    var temp_acids = [];
    for (var i = 0; i < acids_left.children.length; i++) {
        if (acids_left.children[i].worldPosition.y > game.world.height + 64) {
            temp_acids.push(acids_left.children[i]);
        }
    }
    removeFromGroup(temp_acids, acids_left);
}

function increaseLavaSpeed() {
    lava.body.velocity.y -= 5;
}

function processCoins() {
    if (coins.children.length > 0) {
        var lastY = coins.children[coins.children.length - 1].y;
    } else {
        var lastY = 0;
    }

    while (true) {
        if (lastY < -1280) break;

        var coin = coins.create(game.rnd.integerInRange(200, 440), game.rnd.integerInRange(lastY - 256, lastY - 512), 'coin');
        coin.anchor.setTo(0.5);
        coin.animations.add('idle', [0, 1, 2, 3, 4, 5], 10, true);
        coin.animations.play('idle');

        coin.body.allowGravity = false;
        coin.body.immobile = true;

        coin.scale.setTo(0.75);

        var lastY = coins.children[coins.children.length - 1].y;
    }

    var temp_coins = [];
    for (var i = 0; i < coins.children.length; i++) {
        if (coins.children[i].worldPosition.y > game.world.height + 64) {
            temp_coins.push(coins.children[i]);
        }
    }
    removeFromGroup(temp_coins, coins);
}

function die() {
    savedScore = score;

    const lastJump = localStorage.getItem('lastJumpPosition');
    if (lastJump) {
        try {
            const parsed = JSON.parse(lastJump);
            savedPosition = { x: parsed.x, y: parsed.y };
        } catch (e) {
            savedPosition = { x: character.x, y: character.y };
        }
    } else {
        savedPosition = { x: character.x, y: character.y };
    }

    character.obj.alive = false;
    character.animations.play('death');
    character.body.velocity.x = 0;
    character.body.velocity.y = 600;
    lava.body.velocity.y = 0;

    var highscore = localStorage.getItem("highscore");
    if (score > highscore) {
        localStorage.setItem("highscore", score);
    }
}


function showGameOverScreen() {
    score_text.visible = false;
    power.visible = false;
    power_background.visible = false;

    gameOverGroup = game.add.group();

    const screenOffsetY = 50;

    gameOverScreen = game.add.image(game.world.width / 2, game.world.height / 2 + screenOffsetY, 'gameover');
    gameOverScreen.anchor.setTo(0.5);
    gameOverScreen.scale.setTo(0.6, 0.7);
    gameOverGroup.add(gameOverScreen);

    var style = { font: "50px Arial", fill: "#362315", align: "center" };
    _score = game.add.text(game.world.centerX, game.world.centerY - 120 + screenOffsetY, score, style);
    _score.anchor.setTo(0.5);
    gameOverGroup.add(_score);

    var hs = localStorage.getItem("highscore");
    var styleHS = { font: "30px Arial", fill: "#362315", align: "center" };
    _scoreHS = game.add.text(game.world.centerX, game.world.centerY +0 + screenOffsetY, hs, styleHS);
    _scoreHS.anchor.setTo(0.5);
    gameOverGroup.add(_scoreHS);

    const buttonWidth = 200;
    const buttonHeight = 80;
    const buttonY = game.world.centerY + 110 + screenOffsetY;

    // Home button (transparent)
    const homeHitbox = game.add.graphics(0, 0);
    homeHitbox.beginFill(0x000000, 0); // fully transparent
    homeHitbox.drawRect(0, 0, buttonWidth, buttonHeight);
    homeHitbox.endFill();
    homeHitbox.x = game.world.centerX - buttonWidth - 40;
    homeHitbox.y = buttonY;
    homeHitbox.inputEnabled = true;
    homeHitbox.input.useHandCursor = true;
    homeHitbox.events.onInputDown.add(() => {
        console.log("Going back to Main Menu");
        if (gameOverGroup) {
            gameOverGroup.destroy(true);
            gameOverGroup = null;
        }
        game.state.start('MainMenuState');
    }, this);
    gameOverGroup.add(homeHitbox);

    // Hidden Home label
    const homeLabel = game.add.text(
        homeHitbox.x + buttonWidth / 2,
        homeHitbox.y + buttonHeight / 2,
        'Home',
        { font: "30px Arial", fill: "#362315" }
    );
    homeLabel.anchor.setTo(0.5);
    homeLabel.alpha = 0; // Make text transparent
    gameOverGroup.add(homeLabel);

    // Revive button (transparent)
    const reviveHitbox = game.add.graphics(0, 0);
    reviveHitbox.beginFill(0x000000, 0); // fully transparent
    reviveHitbox.drawRect(0, 0, buttonWidth, buttonHeight);
    reviveHitbox.endFill();
    reviveHitbox.x = game.world.centerX + 40;
    reviveHitbox.y = buttonY;
    reviveHitbox.inputEnabled = true;
    reviveHitbox.input.useHandCursor = true;
    reviveHitbox.events.onInputDown.add(() => {
        revivePlayer();
    }, this);
    gameOverGroup.add(reviveHitbox);

    // Hidden Revive label
    const reviveLabel = game.add.text(
        reviveHitbox.x + buttonWidth / 2,
        reviveHitbox.y + buttonHeight / 2,
        'Revive',
        { font: "30px Arial", fill: "#362315" }
    );
    reviveLabel.anchor.setTo(0.5);
    reviveLabel.alpha = 0; // Make text transparent
    gameOverGroup.add(reviveLabel);
}








function revivePlayer() {
    if (isReviving) return;

    isReviving = true;

    // Destroy game over UI group
    if (gameOverGroup) {
        gameOverGroup.destroy(true);
        gameOverGroup = null;
    }

    // Preserve state before restart
    preservedReviveData = {
        score: savedScore,
        characterX: savedPosition.x,
        characterY: savedPosition.y,
        lavaVelocity: lava.body.velocity.y
    };

    localStorage.removeItem('lastJumpPosition');

    // Create semi-transparent dark overlay
    const overlay = game.add.graphics(0, 0);
    overlay.beginFill(0x000000, 0.6); // black with 60% opacity
    overlay.drawRect(0, 0, game.width, game.height);
    overlay.endFill();

    // Show countdown text
    let count = 3;
    const countdownText = game.add.text(game.world.centerX, game.world.centerY, count, {
        font: "70px Arial",
        fill: "#ffffff",
        align: "center"
    });
    countdownText.anchor.setTo(0.5);

    // Countdown logic
    const countdownTimer = game.time.events.loop(Phaser.Timer.SECOND, function () {
        count--;
        if (count > 0) {
            countdownText.text = count;
        } else {
            game.time.events.remove(countdownTimer);
            countdownText.destroy();
            overlay.destroy(); // Remove the dark screen

            // Restart the game
            game.state.restart();
        }
    }, this);
}

//tap to resume mode

/* function revivePlayer() {
    if (isReviving) return;

    isReviving = true;

    // Destroy game over UI group
    if (gameOverGroup) {
        gameOverGroup.destroy(true);
        gameOverGroup = null;
    }

    // Preserve state before restart
    preservedReviveData = {
        score: savedScore,
        characterX: savedPosition.x,
        characterY: savedPosition.y,
        lavaVelocity: lava.body.velocity.y
    };

    localStorage.removeItem('lastJumpPosition');

    // Create semi-transparent dark overlay
    const overlay = game.add.graphics(0, 0);
    overlay.beginFill(0x000000, 0.6); // black with 60% opacity
    overlay.drawRect(0, 0, game.width, game.height);
    overlay.endFill();

    // Show "Tap to Resume" text
    const resumeText = game.add.text(game.world.centerX, game.world.centerY, 'Tap to Resume', {
        font: "50px Arial",
        fill: "#ffffff",
        align: "center"
    });
    resumeText.anchor.setTo(0.5);

    // Set input handler
    const onResume = () => {
        overlay.destroy();
        resumeText.destroy();
        game.input.onDown.remove(onResume); // remove listener
        game.state.restart(); // revive!
    };

    // Wait for tap
    game.input.onDown.add(onResume);
}
 */


function jump() {
    if (!character.obj.active && power.visible) {
        const jumpPosition = {
            x: character.x,
            y: character.y,
            scrollY: background.tilePosition.y
        };
        localStorage.setItem('lastJumpPosition', JSON.stringify(jumpPosition));


        var jumpPower = duration / 600 * character.obj.velocityY;
        jumpPower = Phaser.Math.clamp(jumpPower, character.obj.velocityY, -400);
        var velocityDirection = (character.obj.direction == 'right') ? 1 : -1;
        character.obj.active = true;
        character.body.velocity.x = character.obj.velocityX * velocityDirection;
        character.body.velocity.y = jumpPower;
        character.body.allowGravity = true;

        power.visible = false;
        duration = 0;

        sndJump.play();
    }
}

function showStartScreen() {
    if (!score_text || !power || !power_background) {
        console.warn("Missing UI elements: define score_text, power, and power_background before calling showStartScreen");
        return;
    }

    // Hide HUD
    score_text.visible = false;
    power.visible = false;
    power_background.visible = false;

    gameOverGroup = game.add.group();

    const screenOffsetY = 50;

    const gameOverScreen = game.add.image(game.world.width / 2, game.world.height / 2 + screenOffsetY, 'gamestart');
    gameOverScreen.anchor.setTo(0.5);
/*     gameOverScreen.scale.setTo(0.6, 0.6); */
    gameOverGroup.add(gameOverScreen);




    const buttonWidth = 200;
    const buttonHeight = 80;
    const buttonY = game.world.centerY -30 + screenOffsetY;

function createButton(x, label, mode) {
    // Invisible hitbox
    const hitbox = game.add.graphics(0, 0);
    hitbox.beginFill(0x000000, 0); // Fully transparent
    hitbox.drawRect(0, 0, buttonWidth, buttonHeight);
    hitbox.endFill();
    hitbox.x = x;
    hitbox.y = buttonY;
    hitbox.inputEnabled = true;
    hitbox.input.useHandCursor = true;

    hitbox.events.onInputDown.addOnce(() => {
        console.log(`Starting in ${mode} mode`);
        localStorage.setItem("mode", mode);
        score = 0;

        if (gameOverGroup) {
            gameOverGroup.destroy(true);
            gameOverGroup = null;
        }

        game.state.start("GameState");
    });

    gameOverGroup.add(hitbox);

    // Add label with transparent text
    const labelText = game.add.text(x + buttonWidth / 2, buttonY + buttonHeight / 2, label, {
        font: "30px Arial",
        fill: "rgba(0,0,0,0)"
    });
    labelText.anchor.setTo(0.5);
    gameOverGroup.add(labelText);
}


    // ➤ Position Practice to the left of the center
    const practiceX = game.world.centerX - buttonWidth - 60;

    // ➤ Position Play to the right of the center
    const playX = game.world.centerX + 60;

    createButton(practiceX + 30, "Practice", "practice");
    createButton(playX -30 , "Play", "play");
}


