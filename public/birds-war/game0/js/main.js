var Phaser = Phaser || {};
var gameWidth = 1280;
var gameHeight = 720;

var game = new Phaser.Game(gameWidth, gameHeight, Phaser.CANVAS);
game.settings = {
    'lockOrientation': true, // should we prevent a player from playing using incorrect orientation?
    'displayOrientation': 'landscape', // portrait, landscape
    'storagePrefix': 'bow6_' // prefix for local storage items
}

game.state.add('BootState', BootState);
game.state.add('PreloadState', PreloadState);
game.state.add('MainMenuState', MainMenuState);
game.state.add('GameState', GameState);

game.state.start('BootState'); 

// inject js
addJS('birds-war/game0/js/classes/util/Orientation.js');
addJS('birds-war/game0/js/classes/util/Storage.js');
addJS('birds-war/game0/js/classes/util/AudioController.js');

addJS('birds-war/game0/js/classes/Plane.js');
addJS('birds-war/game0/js/classes/Bullet.js');
addJS('birds-war/game0/js/classes/Scout.js');
addJS('birds-war/game0/js/classes/Sine.js');
addJS('birds-war/game0/js/classes/Bee.js');
addJS('birds-war/game0/js/classes/Snowy.js');
addJS('birds-war/game0/js/classes/BirdSpawner.js');
addJS('birds-war/game0/js/classes/AssaultRed.js');
addJS('birds-war/game0/js/classes/Dizzy.js');
addJS('birds-war/game0/js/classes/Coin.js');
addJS('birds-war/game0/js/classes/GUI.js');
addJS('birds-war/game0/js/classes/GameOver.js');
addJS('birds-war/game0/js/classes/Powerup.js');
addJS('birds-war/game0/js/classes/PU.js');