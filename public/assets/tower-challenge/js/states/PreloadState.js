var PreloadState = {
    preload: function () {
        game.preloadLogo = game.add.image(game.world.width - 100, game.world.height - 400, 'logo-gamebox');
        game.preloadLogo.anchor.setTo(1);
        game.preloadLogo.scale.setTo(0.8);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width / 2;
        game.load.setPreloadSprite(game.preloadBar);

        // load assets 
        game.load.atlasJSONHash('atlas', 'assets/tower-challenge/assets/images/atlas.png', 'assets/tower-challenge/assets/images/atlas.json');

        // load images
        game.load.image('playGreen', 'assets/tower-challenge/assets/images/play_green.png');
        game.load.image('playGray', 'assets/tower-challenge/assets/images/play_gray.png');
        game.load.image('practiceGreen', 'assets/tower-challenge/assets/images/practice_green.png');
        game.load.image('practiceGray', 'assets/tower-challenge/assets/images/practice_gray.png');
        game.load.image('reviveGreen', 'assets/tower-challenge/assets/images/revive_green.png');
        game.load.image('reviveGray', 'assets/tower-challenge/assets/images/revive_gray.png');
        game.load.image('replayGreen', 'assets/tower-challenge/assets/images/replay_green.png');
        game.load.image('replayGray', 'assets/tower-challenge/assets/images/replay_gray.png');



        // load audio
        game.load.audio('sndWoodenHit1', ['assets/tower-challenge/assets/audio/wooden_hit_1.mp', 'assets/tower-challenge/assets/audio/wooden_hit_1.ogg']);
        game.load.audio('sndWoodenHit2', ['assets/tower-challenge/assets/audio/wooden_hit_2.mp', 'assets/tower-challenge/assets/audio/wooden_hit_2.ogg']);
        game.load.audio('sndWoodenHit3', ['assets/tower-challenge/assets/audio/wooden_hit_3.mp', 'assets/tower-challenge/assets/audio/wooden_hit_3.ogg']);

        game.load.audio('sndOst', ['assets/tower-challenge/assets/audio/ost.mp', 'assets/tower-challenge/assets/audio/ost.ogg']);
    },

    create: function () {
        game.audio.addSound('sndWoodenHit1');
        game.audio.addSound('sndWoodenHit2');
        game.audio.addSound('sndWoodenHit3');

        game.audio.addMusic('sndOst');
        game.audio.playMusic('sndOst');

        // start game
        game.state.start('MainMenuState');
    }
};