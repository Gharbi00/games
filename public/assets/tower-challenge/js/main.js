var Phaser = Phaser || {};
var gameWidth = 640;
var gameHeight = 960;

var game = new Phaser.Game(gameWidth, gameHeight, Phaser.CANVAS);
game.settings = {
    'lockOrientation': true, // should we prevent a player from playing using incorrect orientation?
    'displayOrientation': 'portrait', // portrait, landscape
    'storagePrefix': 'tc8_' // prefix for local storage items
}

game.state.add('BootState', BootState);
game.state.add('PreloadState', PreloadState);
game.state.add('MainMenuState', MainMenuState);
game.state.add('GameState', GameState);

game.state.start('BootState'); 

// inject js
addJS('assets/tower-challenge/js/classes/util/Orientation.js');
addJS('assets/tower-challenge/js/classes/util/Storage.js');
addJS('assets/tower-challenge/js/classes/util/AudioController.js');    

addJS('assets/tower-challenge/js/classes/BoxControl.js');    
addJS('assets/tower-challenge/js/classes/GUI.js');
addJS('assets/tower-challenge/js/classes/CloudController.js');
addJS('assets/tower-challenge/js/classes/SwitchSound.js');
addJS('assets/tower-challenge/js/classes/SwitchMusic.js');