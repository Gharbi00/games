var Phaser = Phaser || {};
var gameWidth = 1280;
var gameHeight = 640;

var game = new Phaser.Game(gameWidth, gameHeight, Phaser.CANVAS);

game.state.add('BootState', BootState);
game.state.add('PreloadState', PreloadState);
game.state.add('MainMenuState', MainMenuState);
game.state.add('LevelSelectState', LevelSelectState);
game.state.add('GameState', GameState);

game.state.start('BootState'); 

