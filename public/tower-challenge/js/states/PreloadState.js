var PreloadState = {
    preload: function () {
        // show logo and progress bar
        game.preloadLogo = game.add.image(game.world.width / 2, game.world.height / 2 - 100, 'preload', 'logo');
        game.preloadLogo.anchor.setTo(0.5);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width / 2;
        game.load.setPreloadSprite(game.preloadBar);

        // load assets 
        game.load.atlasJSONHash('atlas', 'tower-challenge/assets/images/atlas.png', 'tower-challenge/assets/images/atlas.json');

        // load images
        game.load.image('playGreen', 'tower-challenge/assets/images/play_green.png');
        game.load.image('playGray', 'tower-challenge/assets/images/play_gray.png');
        game.load.image('practiceGreen', 'tower-challenge/assets/images/practice_green.png');
        game.load.image('practiceGray', 'tower-challenge/assets/images/practice_gray.png');
        game.load.image('reviveGreen', 'tower-challenge/assets/images/revive_green.png');
        game.load.image('reviveGray', 'tower-challenge/assets/images/revive_gray.png');
        game.load.image('replayGreen', 'tower-challenge/assets/images/replay_green.png');
        game.load.image('replayGray', 'tower-challenge/assets/images/replay_gray.png');



        // load audio
        game.load.audio('sndWoodenHit1', ['tower-challenge/assets/audio/wooden_hit_1.mp', 'tower-challenge/assets/audio/wooden_hit_1.ogg']);
        game.load.audio('sndWoodenHit2', ['tower-challenge/assets/audio/wooden_hit_2.mp', 'tower-challenge/assets/audio/wooden_hit_2.ogg']);
        game.load.audio('sndWoodenHit3', ['tower-challenge/assets/audio/wooden_hit_3.mp', 'tower-challenge/assets/audio/wooden_hit_3.ogg']);

        game.load.audio('sndOst', ['tower-challenge/assets/audio/ost.mp', 'tower-challenge/assets/audio/ost.ogg']);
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