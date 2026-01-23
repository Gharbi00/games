var PreloadState = {
    preload: function () {
        game.preloadLogo = game.add.image(game.world.width - 420, game.world.height - 300, 'logo-gamebox');
        game.preloadLogo.anchor.setTo(1);
        game.preloadLogo.scale.setTo(0.8);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.anchor.setTo(0.5, 0); // Center horizontally
        game.load.setPreloadSprite(game.preloadBar);

        // Load assets
        var language = localStorage.getItem('lang') || 'eng';

        // Load main atlas based on language
        game.load.atlasJSONHash('atlas',
            'assets/infur-bird/assets/images/atlas-' + language + '.png',
            'assets/infur-bird/assets/images/atlas.json');

        // Load menu atlas based on language
        game.load.atlasJSONHash('menu',
            'assets/infur-bird/assets/images/menu-' + language + '.png',
            'assets/infur-bird/assets/images/menu.json');
        game.load.image('revive', 'assets/infur-bird/assets/images/revive.png');
        game.load.image('practice', 'assets/infur-bird/assets/images/practice.png');

        // Audio
        game.load.audio('sndWings', ['assets/infur-bird/assets/audio/wings.mp3', 'assets/infur-bird/assets/audio/wings.ogg']);
        game.load.audio('sndBam', ['assets/infur-bird/assets/audio/bam.mp3', 'assets/infur-bird/assets/audio/bam.ogg']);
        game.load.audio('sndCoin', ['assets/infur-bird/assets/audio/coin.mp3', 'assets/infur-bird/assets/audio/coin.ogg']);
        game.load.audio('musicOst', ['assets/infur-bird/assets/audio/ost.mp3', 'assets/infur-bird/assets/audio/ost.ogg']);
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