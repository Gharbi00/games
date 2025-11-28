var BootState = {
    init: function () {
        // Responsive scaling
        game.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;

        // Center the game
        game.scale.pageAlignHorizontally = true;
        game.scale.pageAlignVertically = true;
    },

    preload: function () {
        game.load.image('logo-gamebox', 'assets/crunchy-monsters/assets/images/preload/logo-square.png');

        game.load.atlasJSONHash(
            'preload',
            'assets/crunchy-monsters/assets/images/preload/preload_atlas.png',
            'assets/crunchy-monsters/assets/images/preload/preload_atlas.json'
        );
    },

    create: function () {
        game.stage.backgroundColor = '#fff';
        game.state.start('PreloadState');
    }
};