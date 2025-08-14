var MainMenuState = {
  create: function () {
    game.stage.backgroundColor = "#fff";
    game.storage.initItem("highscore", 0, "int");
    game.groups = { gui: game.add.group() };

    new MainMenuScreen(); // ✅ Must be called here
  },
};
