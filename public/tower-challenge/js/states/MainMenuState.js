var MainMenuState = {
    create: function () {
        
        game.add.image(0, 0, 'atlas', 'bg_menu');

var practice = game.add.button(
    game.world.width / 3.5,
    game.world.centerY - 100,
    'practiceGray',
    function () {
        game.storage.setItem("mode", "practice");
        game.mode = 'hard';
        game.state.start('GameState');
    },
    this
);
practice.anchor.setTo(0.5);
practice.scale.setTo(0.3); // Default gray size

practice.onInputOver.add(function () {
    practice.loadTexture('practiceGreen');
    practice.scale.setTo(0.5); // Bigger when green
}, this);

practice.onInputOut.add(function () {
    practice.loadTexture('practiceGray');
    practice.scale.setTo(0.3); // Smaller when gray
}, this);


        var play = game.add.button(
            game.world.width / 3.5 * 2.5,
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
