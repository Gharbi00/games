var MainMenuState = {
    create: function () {

        game.add.image(0, 0, 'atlas', 'bg_menu');


        var play = game.add.button(
            game.world.width / 3.5 * 1.75,
            game.world.centerY - 100,
            'playGray',
            function () {
                game.storage.setItem("mode", "play");
                game.mode = 'hard';
                game.state.start('GameState');
            },
            this
        );
        play.anchor.setTo(0.5);
        play.scale.setTo(0.5);
        play.onInputOver.add(function () {
            play.loadTexture('playGreen');
        }, this);
        play.onInputOut.add(function () {
            play.loadTexture('playGray');
        }, this);


        //game.state.start('GameState');
    },

};
