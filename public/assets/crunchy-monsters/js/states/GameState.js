// inject dependencies
addJS('assets/crunchy-monsters/js/states/game/Crunchy.js');
addJS('assets/crunchy-monsters/js/states/game/Arrow.js');
addJS('assets/crunchy-monsters/js/states/game/Cannonball.js');
addJS('assets/crunchy-monsters/js/states/game/PowerBar.js');
addJS('assets/crunchy-monsters/js/states/game/Monster.js');
addJS('assets/crunchy-monsters/js/states/game/HealthPanel.js');
addJS('assets/crunchy-monsters/js/states/game/Spawner.js');
addJS('assets/crunchy-monsters/js/states/game/LevelComplete.js');
addJS('assets/crunchy-monsters/js/states/game/GameOver.js');

var performance = window.performance || window.mozPerformance || window.msPerformance || window.webkitPerformance || {};
var navigation = performance.navigation || {};

localStorage.removeItem("lastWaveNumber");
localStorage.removeItem("mode");
localStorage.removeItem("levels");

console.log("LocalStorage items cleared");

if (navigation.type === 1) {
    console.log("Page was reloaded");
} else {
    console.log("Game started fresh");
}
// define global variables
var ground;
var crunchy;
var balls;
var healthPanel;
var powerBar;
var monsters;
var spawner;
var emitter;
var emitterDust;

var mute = false;
var btnMute;

var sndHit;
var sndShot;
var sndPop;

var GameState = {
    init: function (level) {
        this.levelNo = level;
    },

    create: function () {

        // start ARCADE physics
        game.physics.startSystem(Phaser.Physics.ARCADE);
        game.physics.arcade.gravity.y = 600

        // set bg
        setBg(this.levelNo);

        // add ground
        ground = game.add.sprite(-100, game.world.height - 77, 'ground');
        ground.scale.x = game.world.width + 300;
        game.physics.arcade.enable(ground);
        ground.body.allowGravity = false;
        ground.body.immovable = true;
        ground.visible = false;

        // add group to store cannonballs
        balls = game.add.group();

        // create crunchy
        crunchy = new Crunchy(game, 118, 360);

        // create monsters group
        monsters = game.add.physicsGroup();

        // crate health panel
        healthPanel = new HealthPanel(game, 32, 32);

        // create power bar
        powerBar = new PowerBar(game, 220, 32);

        // create spawner
        spawner = new Spawner(game, this.levelNo);

        // create emitters
        emitter = game.add.emitter(0, 0, 20);
        emitter.makeParticles('levelSelectStar');
        emitter.setYSpeed(-600, -200)
        emitter.gravity = 200;

        emitterDust = game.add.emitter(0, 0, 20);
        emitterDust.makeParticles('dust');
        emitterDust.setYSpeed(-300, -100)
        emitterDust.gravity = 200;

        // add tap handlers
        game.input.onDown.add(onTapDown);
        game.input.onUp.add(onTapUp);

        // add sounds
        sndHit = game.add.audio('sndHit');
        sndShot = game.add.audio('sndShot');
        sndPop = game.add.audio('sndPop');

        // add control buttons
        btnMute = game.add.button(game.world.width - 72, 40, 'buttonSound', onMuteSound);
        game.add.button(game.world.width - 72 - 108, 40, 'buttonRestart', onRestart);
        game.add.button(game.world.width - 72 - 54, 40, 'buttonLevelsSm', onLevels);
    },

    update: function () {

    }
};

// handle tap down event
function onTapDown() {
    crunchy.aim();
}

// handle tap up event
function onTapUp() {
    crunchy.fire();
}

function setBg(levelNo) {
    if (levelNo < 5) {
        game.add.image(0, 0, 'bgLevel1');
    } else if (levelNo < 9) {
        game.add.image(0, 0, 'bgLevel2');
    } else if (levelNo < 13) {
        game.add.image(0, 0, 'bgLevel3');
    } else if (levelNo < 18) {
        game.add.image(0, 0, 'bgLevel4');
    } else {
        game.add.image(0, 0, 'bgLevel5');
    }
}

function onMuteSound() {
    if (mute) {
        mute = false;
        game.sound.mute = false;
        btnMute.alpha = 1;
    } else {
        mute = true;
        game.sound.mute = true;
        btnMute.alpha = 0.5;
    }
}

function onRestart() {
    game.state.start("GameState", true, false, spawner.obj.level);
}

function onLevels() {
    game.state.start('LevelSelectState');
}