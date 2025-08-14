var MainMenuState = {
    create: function () {
        // Background
        game.add.image(0, 0, 'mainMenuBackground');

        // ✅ 1. Create dummy required UI for showStartScreen()
        score = 0;

        score_text = game.add.bitmapText(game.world.width / 2, 100, 'roundsBlack28', 'Score: 0', 60);
        score_text.anchor.setTo(0.5);

        power = game.add.sprite(game.world.width / 2 - 150, 140, 'power');
        power.visible = false;

        power_background = game.add.sprite(game.world.width / 2, 155, 'power_background');
        power_background.anchor.setTo(0.5);

        // ✅ 2. Now safe to call
        showStartScreen();

        // Highscore setup
        if (localStorage.getItem("highscore") == null) {
            localStorage.setItem("highscore", 0);
        }
    }
};
