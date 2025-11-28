var PreloadState = {
    preload: function () {
        game.preloadLogo = game.add.image(game.world.width - 300, game.world.height - 300, 'logo-gamebox');
        game.preloadLogo.anchor.setTo(1);
        game.preloadLogo.scale.setTo(0.7);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width / 2;
        game.load.setPreloadSprite(game.preloadBar);

        // load assets 
        game.load.atlasJSONHash(
            'atlas1',
            'assets/birds-war/game/assets/images/atlas1.png',
            'assets/birds-war/game/assets/images/atlas1.json'
        );

        game.load.image('gameover_bg', 'assets/birds-war/game/assets/images/gameover_bg.png');
        game.load.image('start_menu', 'assets/birds-war/game/assets/images/main_menu.png');
        game.load.image('main_menu_bg', 'assets/birds-war/game/assets/images/main_menu_bg.png');

        game.load.image('revive', 'assets/birds-war/game/assets/images/revive_button0.png');
        game.load.image('practice', 'assets/birds-war/game/assets/images/practice_button0.png');
        game.load.image('play', 'assets/birds-war/game/assets/images/play_button0.png');
        game.load.image('home', 'assets/birds-war/game/assets/images/home_button0.png');

        game.load.audio('sndFire', ['assets/birds-war/game/assets/audio/machinegun.mp3', 'assets/birds-war/game/assets/audio/machinegun.ogg']);
        game.load.audio('sndHit', ['assets/birds-war/game/assets/audio/hit.mp3', 'assets/birds-war/game/assets/audio/hit.ogg']);
        game.load.audio('sndExplosion', ['assets/birds-war/game/assets/audio/explosion.mp3', 'assets/birds-war/game/assets/audio/explosion.ogg']);
        game.load.audio('sndCoin', ['assets/birds-war/game/assets/audio/coin.mp3', 'assets/birds-war/game/assets/audio/coin.ogg']);
        game.load.audio('sndPowerup', ['assets/birds-war/game/assets/audio/powerup.mp3', 'assets/birds-war/game/assets/audio/powerup.ogg']);

        game.load.audio('musicOst', ['assets/birds-war/game/assets/audio/ost.mp3', 'assets/birds-war/game/assets/audio/ost.ogg']);
    },

    create: function () {
        game.audio.addSound('sndFire', true);
        game.audio.addSound('sndHit', true);
        game.audio.addSound('sndExplosion', true);
        game.audio.addSound('sndCoin', true);
        game.audio.addSound('sndPowerup', true);

        game.audio.addMusic('musicOst');
        game.audio.playMusic('musicOst');

        // start game
        game.state.start('MainMenuState');
    }
};