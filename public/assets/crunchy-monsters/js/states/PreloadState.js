var PreloadState = {
    preload: function () {
        game.preloadLogo = game.add.image(game.world.width - 400, game.world.height - 250, 'logo-gamebox');
        game.preloadLogo.anchor.setTo(1);
        game.preloadLogo.scale.setTo(0.8);
        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width / 2;
        game.load.setPreloadSprite(game.preloadBar);

        // load assets 
        game.load.image('mainMenuBackground', 'assets/crunchy-monsters/assets/images/main_menu/background.jpg');
        game.load.image('playBtn', 'assets/buttons/d3.png');
        game.load.image('practiceBtn', 'assets/buttons/b3.png');
        game.load.image('reviveBtn', 'assets/buttons/c3.png');

        game.load.image('levelSelectBg', 'assets/crunchy-monsters/assets/images/level_select/level_select_bg.png');
        game.load.image('buttonLevelLocked', 'assets/crunchy-monsters/assets/images/level_select/button_level_locked.png')
        game.load.image('buttonLevelUnlocked', 'assets/crunchy-monsters/assets/images/level_select/button_level_unlocked.png')
        game.load.image('levelSelectStar', 'assets/crunchy-monsters/assets/images/level_select/level_select_star.png');
        game.load.image('abstractBg', 'assets/crunchy-monsters/assets/images/level_select/bg_abstract.jpg');

        game.load.image('bgLevel1', 'assets/crunchy-monsters/assets/images/game/bg_level_1.jpg');
        game.load.image('bgLevel2', 'assets/crunchy-monsters/assets/images/game/bg_level_2.jpg');
        game.load.image('bgLevel3', 'assets/crunchy-monsters/assets/images/game/bg_level_3.jpg');
        game.load.image('bgLevel4', 'assets/crunchy-monsters/assets/images/game/bg_level_4.jpg');
        game.load.image('bgLevel5', 'assets/crunchy-monsters/assets/images/game/bg_level_5.jpg');

        game.load.spritesheet('crunchy', 'assets/crunchy-monsters/assets/images/game/crunchy.png', 87, 80, 14);
        game.load.image('arrow', 'assets/crunchy-monsters/assets/images/game/arrow.png');
        game.load.image('cannonball', 'assets/crunchy-monsters/assets/images/game/cannonball.png');
        game.load.image('powerBG', 'assets/crunchy-monsters/assets/images/game/power_bg.png');
        game.load.image('powerBar', 'assets/crunchy-monsters/assets/images/game/power_bar.png');
        game.load.image('ground', 'assets/crunchy-monsters/assets/images/game/ground.png');
        game.load.image('healthBG', 'assets/crunchy-monsters/assets/images/game/health_bg.png');
        game.load.image('healthStarOn', 'assets/crunchy-monsters/assets/images/game/health_star_on.png');
        game.load.image('healthStarOff', 'assets/crunchy-monsters/assets/images/game/health_star_off.png');
        game.load.image('levelCompleteBG', 'assets/crunchy-monsters/assets/images/game/level_complete_bg.png');
        game.load.image('levelCompleteStar', 'assets/crunchy-monsters/assets/images/game/level_complete_star.png');
        game.load.image('buttonNextLevel', 'assets/crunchy-monsters/assets/images/game/button_next_level.png');
        game.load.image('buttonLevels', 'assets/crunchy-monsters/assets/images/game/button_levels.png');
        game.load.image('buttonReplay', 'assets/crunchy-monsters/assets/images/game/button_replay.png');
        game.load.image('gameOverBG', 'assets/crunchy-monsters/assets/images/game/game_over_bg.png');
        game.load.image('game-over-ar', 'assets/crunchy-monsters/assets/images/game/GAME-OVER-AR.png');
        game.load.image('game-over-eng', 'assets/crunchy-monsters/assets/images/game/GAME-OVER-ENG.png');
        game.load.image('game-over-fr', 'assets/crunchy-monsters/assets/images/game/GAME-OVER-FR.png');
        game.load.image('dust', 'assets/crunchy-monsters/assets/images/game/dust.png');
        game.load.image('buttonSound', 'assets/crunchy-monsters/assets/images/game/button_sound.png');
        game.load.image('buttonMusic', 'assets/crunchy-monsters/assets/images/game/button_music.png');
        game.load.image('buttonRestart', 'assets/crunchy-monsters/assets/images/game/button_restart.png');
        game.load.image('buttonLevelsSm', 'assets/crunchy-monsters/assets/images/game/button_levels_sm.png');


        game.load.spritesheet('monsterGreen', 'assets/crunchy-monsters/assets/images/game/monster_green.png', 76, 80);
        game.load.spritesheet('monsterBrownSlime', 'assets/crunchy-monsters/assets/images/game/monster_brown_slime.png', 124, 90);
        game.load.spritesheet('monsterYellowFlyer', 'assets/crunchy-monsters/assets/images/game/monster_yellow_flyer.png', 99, 80);
        game.load.spritesheet('monsterYellowJumpy', 'assets/crunchy-monsters/assets/images/game/monster_yellow_jumpy.png', 108, 80);
        game.load.spritesheet('monsterGreenDragon', 'assets/crunchy-monsters/assets/images/game/monster_green_dragon.png', 90, 65);
        game.load.spritesheet('monsterOrange', 'assets/crunchy-monsters/assets/images/game/monster_orange.png', 96, 90);
        game.load.spritesheet('monsterWorm', 'assets/crunchy-monsters/assets/images/game/monster_worm.png', 90, 88);
        game.load.spritesheet('monsterSkull', 'assets/crunchy-monsters/assets/images/game/monster_skull.png', 90, 97);

        // load json
        game.load.json('wavesData', 'assets/crunchy-monsters/assets/data/spawner-test.json');
        game.load.json('monsterData', 'assets/crunchy-monsters/assets/data/monsters.json');

        // load audio
        game.load.audio('sndHit', ['assets/crunchy-monsters/assets/sounds/hit.mp3', 'assets/crunchy-monsters/assets/sounds/hit.ogg']);
        game.load.audio('sndShot', ['assets/crunchy-monsters/assets/sounds/shot.mp3', 'assets/crunchy-monsters/assets/sounds/shot.ogg']);
        game.load.audio('sndPop', ['assets/crunchy-monsters/assets/sounds/pop.mp3', 'assets/crunchy-monsters/assets/sounds/pop.ogg']);

        game.load.audio('musicOst', ['assets/crunchy-monsters/assets/music/ost.mp3', 'assets/crunchy-monsters/assets/music/ost.ogg']);
    },

    create: function () {
        // start game
        game.state.start('MainMenuState');
    }
};