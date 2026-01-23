var musicOst;

var MainMenuState = {
    create: function () {
        
        game.add.image(0, 0, 'mainMenuBackground');

        // loop music
        musicOst = game.add.audio('musicOst');
        musicOst.loopFull();

        //game.state.start("LevelSelectState");
        game.input.onDown.addOnce(function () {
            game.state.start("LevelSelectState");
        });
    },
};