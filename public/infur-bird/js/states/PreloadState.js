var PreloadState = {
    preload: function () {
        // Show logo and progress bar
        game.preloadLogo = game.add.image(game.world.width / 2, game.world.height / 2 - 100, 'preload', 'logo');
        game.preloadLogo.anchor.setTo(0.5);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.anchor.setTo(0.5, 0); // Center horizontally
        game.load.setPreloadSprite(game.preloadBar);

        // Load assets
        game.load.atlasJSONHash('atlas', 'infur-bird/assets/images/atlas.png', 'infur-bird/assets/images/atlas.json');
        game.load.atlasJSONHash('menu', 'infur-bird/assets/images/menu.png', 'infur-bird/assets/images/menu.json');
        game.load.image('revive', 'infur-bird/assets/images/revive.png');
        game.load.image('practice', 'infur-bird/assets/images/practice.png');

        // Audio
        game.load.audio('sndWings', ['infur-bird/assets/audio/wings.mp3', 'infur-bird/assets/audio/wings.ogg']);
        game.load.audio('sndBam', ['infur-bird/assets/audio/bam.mp3', 'infur-bird/assets/audio/bam.ogg']);
        game.load.audio('sndCoin', ['infur-bird/assets/audio/coin.mp3', 'infur-bird/assets/audio/coin.ogg']);
        game.load.audio('musicOst', ['infur-bird/assets/audio/ost.mp3', 'infur-bird/assets/audio/ost.ogg']);
    },

    create: function () {
        game.audio.addSound('sndWings');
        game.audio.addSound('sndBam');
        game.audio.addSound('sndCoin');
        game.audio.addMusic('musicOst');
        game.audio.playMusic('musicOst');

        // Move to main menu
        game.state.start('MainMenuState');
    }
};