var PreloadState = {
    preload: function () {
        game.preloadLogo = game.add.image(game.world.width - 100, game.world.height - 600, 'logo-gamebox');
        game.preloadLogo.anchor.setTo(1);
        game.preloadLogo.scale.setTo(0.8);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width / 2;
        game.load.setPreloadSprite(game.preloadBar);

        // load assets 
        game.load.image('mainMenuBackground', 'assets/dungeon-escape/assets/images/main_menu/background.jpg');
        game.load.spritesheet('character', 'assets/dungeon-escape/assets/images/game/char_strip_70x93.png', 70, 93)
        game.load.image('block', 'assets/dungeon-escape/assets/images/game/block.png');
        game.load.image('wall', 'assets/dungeon-escape/assets/images/game/wall.png');
        //game.load.image('lava', 'assets/dungeon-escape/assets/images/game/lava.png');
        game.load.spritesheet('lava', 'assets/dungeon-escape/assets/images/game/lava2.png', 640, 300);
        game.load.image('power', 'assets/dungeon-escape/assets/images/game/power.png');
        game.load.image('power_background', 'assets/dungeon-escape/assets/images/game/power_background.png');
        game.load.image('acid', 'assets/dungeon-escape/assets/images/game/acid1.png');
        game.load.image('acid2', 'assets/dungeon-escape/assets/images/game/acid2.png');
        game.load.image('acid3', 'assets/dungeon-escape/assets/images/game/acid3.png');
        game.load.spritesheet('coin', 'assets/dungeon-escape/assets/images/game/coin_strip_64x64.png', 64, 64);
        game.load.image('background', 'assets/dungeon-escape/assets/images/game/background.png');
        game.load.image('gameover', 'assets/dungeon-escape/assets/images/game/gameover0.png');
        game.load.image('gameover-eng', 'assets/dungeon-escape/assets/images/game/gameover-eng.png');
        game.load.image('gameover-fr', 'assets/dungeon-escape/assets/images/game/gameover-fr.png');
        game.load.image('gameover-ar', 'assets/dungeon-escape/assets/images/game/gameover-ar.png');
        game.load.image('gamestart', 'assets/dungeon-escape/assets/images/game/game-start.png');

        // load fonts
        game.load.bitmapFont('roundsBlack28', 'assets/dungeon-escape/assets/fonts/rounds_black_28_0.png', 'assets/dungeon-escape/assets/fonts/rounds_black_28.xml');

        // load sound
        game.load.audio('sndCoin', ['assets/dungeon-escape/assets/audio/coin.mp3', 'assets/dungeon-escape/assets/audio/coin.ogg']);
        game.load.audio('sndJump', ['assets/dungeon-escape/assets/audio/jump.mp3', 'assets/dungeon-escape/assets/audio/jump.ogg']);
        game.load.audio('sndHit', ['assets/dungeon-escape/assets/audio/hit.mp3', 'assets/dungeon-escape/assets/audio/hit.ogg']);
    },

    create: function () {
        // start game
        game.state.start('MainMenuState');
    }
};