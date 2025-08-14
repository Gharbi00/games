var PreloadState = {
    preload: function () {
        // show logo and progress bar
        game.preloadLogo = game.add.image(game.world.width / 2, game.world.height / 2 - 100, 'preload', 'logo');
        game.preloadLogo.anchor.setTo(0.5);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width / 2;
        game.load.setPreloadSprite(game.preloadBar);

        // load assets 
        game.load.atlasJSONHash(
            'atlas1',
            'birds-war/game/assets/images/atlas1.png',
            'birds-war/game/assets/images/atlas1.json'
        );

        game.load.image('gameover_bg', 'birds-war/game/assets/images/gameover_bg.png');
        game.load.image('start_menu', 'birds-war/game/assets/images/main_menu.png');
        game.load.image('main_menu_bg', 'birds-war/game/assets/images/main_menu_bg.png');

        game.load.image('revive', 'birds-war/game/assets/images/revive_button0.png');
        game.load.image('practice', 'birds-war/game/assets/images/practice_button0.png');
        game.load.image('play', 'birds-war/game/assets/images/play_button0.png');
        game.load.image('home', 'birds-war/game/assets/images/home_button0.png');

        game.load.audio('sndFire', ['birds-war/game/assets/audio/machinegun.mp', 'birds-war/game/assets/audio/machinegun.og']);
        game.load.audio('sndHit', ['birds-war/game/assets/audio/hit.mp', 'birds-war/game/assets/audio/hit.og']);
        game.load.audio('sndExplosion', ['birds-war/game/assets/audio/explosion.mp', 'birds-war/game/assets/audio/explosion.og']);
        game.load.audio('sndCoin', ['birds-war/game/assets/audio/coin.mp', 'birds-war/game/assets/audio/coin.og']);
        game.load.audio('sndPowerup', ['birds-war/game/assets/audio/powerup.mp', 'birds-war/game/assets/audio/powerup.og']);

        game.load.audio('musicOst', ['birds-war/game/assets/audio/ost.mp', 'birds-war/game/assets/audio/ost.og']);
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