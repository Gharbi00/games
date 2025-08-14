var PreloadState = {
    preload: function() {
        // show logo and progress bar
        game.preloadLogo = game.add.image(game.world.width/2, game.world.height/2-100, 'preload', 'logo');
        game.preloadLogo.anchor.setTo(0.5);
        
        game.preloadBar = game.add.sprite(game.world.width/2, game.world.height/2+100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width/2;
        game.load.setPreloadSprite(game.preloadBar);
        
        // load assets 
        game.load.image('mainMenuBackground', 'dungeon-escape/assets/images/main_menu/background.jpg');
        game.load.spritesheet('character', 'dungeon-escape/assets/images/game/char_strip_70x93.png', 70, 93)
        game.load.image('block', 'dungeon-escape/assets/images/game/block.png');
        game.load.image('wall', 'dungeon-escape/assets/images/game/wall.png');
        //game.load.image('lava', 'dungeon-escape/assets/images/game/lava.png');
        game.load.spritesheet('lava', 'dungeon-escape/assets/images/game/lava2.png', 640, 300);
        game.load.image('power', 'dungeon-escape/assets/images/game/power.png');
        game.load.image('power_background', 'dungeon-escape/assets/images/game/power_background.png');
        game.load.image('acid', 'dungeon-escape/assets/images/game/acid1.png');
        game.load.image('acid2', 'dungeon-escape/assets/images/game/acid2.png');
        game.load.image('acid3', 'dungeon-escape/assets/images/game/acid3.png');        
        game.load.spritesheet('coin', 'dungeon-escape/assets/images/game/coin_strip_64x64.png', 64, 64);
        game.load.image('background', 'dungeon-escape/assets/images/game/background.png');
        game.load.image('gameover', 'dungeon-escape/assets/images/game/gameover0.png');
        game.load.image('gamestart', 'dungeon-escape/assets/images/game/game-start.png');
        
        // load fonts
        game.load.bitmapFont('roundsBlack28', 'dungeon-escape/assets/fonts/rounds_black_28_0.png', 'dungeon-escape/assets/fonts/rounds_black_28.xml');
        
        // load sound
        game.load.audio('sndCoin', ['dungeon-escape/assets/audio/coin.mp3', 'dungeon-escape/assets/audio/coin.ogg']);
        game.load.audio('sndJump', ['dungeon-escape/assets/audio/jump.mp3', 'dungeon-escape/assets/audio/jump.ogg']);
        game.load.audio('sndHit', ['dungeon-escape/assets/audio/hit.mp3', 'dungeon-escape/assets/audio/hit.ogg']);
    },
    
    create: function() {
        // start game
        game.state.start('MainMenuState');
    }
};