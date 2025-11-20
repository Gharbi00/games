var PreloadState = {
    preload: function () {
        // show logo and progress bar
        game.preloadLogo = game.add.image(game.world.width / 2, game.world.height / 2 - 100, 'preload', 'logo');
        game.preloadLogo.anchor.setTo(0.5);

        game.preloadBar = game.add.sprite(game.world.width / 2, game.world.height / 2 + 100, 'preload', 'progress');
        game.preloadBar.x -= game.preloadBar.width / 2;
        game.load.setPreloadSprite(game.preloadBar);

        // load assets 
        game.load.image('mainMenuBackground', 'crunchy-monsters/assets/images/main_menu/background.jpg');
        game.load.image('playBtn', 'buttons/d3.png');
        game.load.image('practiceBtn', 'buttons/b3.png');
        game.load.image('reviveBtn', 'buttons/c3.png');

        game.load.image('levelSelectBg', 'crunchy-monsters/assets/images/level_select/level_select_bg.png');
        game.load.image('buttonLevelLocked', 'crunchy-monsters/assets/images/level_select/button_level_locked.png')
        game.load.image('buttonLevelUnlocked', 'crunchy-monsters/assets/images/level_select/button_level_unlocked.png')
        game.load.image('levelSelectStar', 'crunchy-monsters/assets/images/level_select/level_select_star.png');
        game.load.image('abstractBg', 'crunchy-monsters/assets/images/level_select/bg_abstract.jpg');

        game.load.image('bgLevel1', 'crunchy-monsters/assets/images/game/bg_level_1.jpg');
        game.load.image('bgLevel2', 'crunchy-monsters/assets/images/game/bg_level_2.jpg');
        game.load.image('bgLevel3', 'crunchy-monsters/assets/images/game/bg_level_3.jpg');
        game.load.image('bgLevel4', 'crunchy-monsters/assets/images/game/bg_level_4.jpg');
        game.load.image('bgLevel5', 'crunchy-monsters/assets/images/game/bg_level_5.jpg');

        game.load.spritesheet('crunchy', 'crunchy-monsters/assets/images/game/crunchy.png', 87, 80, 14);
        game.load.image('arrow', 'crunchy-monsters/assets/images/game/arrow.png');
        game.load.image('cannonball', 'crunchy-monsters/assets/images/game/cannonball.png');
        game.load.image('powerBG', 'crunchy-monsters/assets/images/game/power_bg.png');
        game.load.image('powerBar', 'crunchy-monsters/assets/images/game/power_bar.png');
        game.load.image('ground', 'crunchy-monsters/assets/images/game/ground.png');
        game.load.image('healthBG', 'crunchy-monsters/assets/images/game/health_bg.png');
        game.load.image('healthStarOn', 'crunchy-monsters/assets/images/game/health_star_on.png');
        game.load.image('healthStarOff', 'crunchy-monsters/assets/images/game/health_star_off.png');
        game.load.image('levelCompleteBG', 'crunchy-monsters/assets/images/game/level_complete_bg.png');
        game.load.image('levelCompleteStar', 'crunchy-monsters/assets/images/game/level_complete_star.png');
        game.load.image('buttonNextLevel', 'crunchy-monsters/assets/images/game/button_next_level.png');
        game.load.image('buttonLevels', 'crunchy-monsters/assets/images/game/button_levels.png');
        game.load.image('buttonReplay', 'crunchy-monsters/assets/images/game/button_replay.png');
        game.load.image('gameOverBG', 'crunchy-monsters/assets/images/game/game_over_bg.png');
        game.load.image('dust', 'crunchy-monsters/assets/images/game/dust.png');
        game.load.image('buttonSound', 'crunchy-monsters/assets/images/game/button_sound.png');
        game.load.image('buttonMusic', 'crunchy-monsters/assets/images/game/button_music.png');
        game.load.image('buttonRestart', 'crunchy-monsters/assets/images/game/button_restart.png');
        game.load.image('buttonLevelsSm', 'crunchy-monsters/assets/images/game/button_levels_sm.png');


        game.load.spritesheet('monsterGreen', 'crunchy-monsters/assets/images/game/monster_green.png', 76, 80);
        game.load.spritesheet('monsterBrownSlime', 'crunchy-monsters/assets/images/game/monster_brown_slime.png', 124, 90);
        game.load.spritesheet('monsterYellowFlyer', 'crunchy-monsters/assets/images/game/monster_yellow_flyer.png', 99, 80);
        game.load.spritesheet('monsterYellowJumpy', 'crunchy-monsters/assets/images/game/monster_yellow_jumpy.png', 108, 80);
        game.load.spritesheet('monsterGreenDragon', 'crunchy-monsters/assets/images/game/monster_green_dragon.png', 90, 65);
        game.load.spritesheet('monsterOrange', 'crunchy-monsters/assets/images/game/monster_orange.png', 96, 90);
        game.load.spritesheet('monsterWorm', 'crunchy-monsters/assets/images/game/monster_worm.png', 90, 88);
        game.load.spritesheet('monsterSkull', 'crunchy-monsters/assets/images/game/monster_skull.png', 90, 97);

        // load json
        game.load.json('wavesData', 'crunchy-monsters/assets/data/spawner-test.json');
        game.load.json('monsterData', 'crunchy-monsters/assets/data/monsters.json');

        // load audio
        game.load.audio('sndHit', ['crunchy-monsters/assets/sounds/hit.mp3', 'crunchy-monsters/assets/sounds/hit.ogg']);
        game.load.audio('sndShot', ['crunchy-monsters/assets/sounds/shot.mp3', 'crunchy-monsters/assets/sounds/shot.ogg']);
        game.load.audio('sndPop', ['crunchy-monsters/assets/sounds/pop.mp3', 'crunchy-monsters/assets/sounds/pop.ogg']);

        game.load.audio('musicOst', ['crunchy-monsters/assets/music/ost.mp3', 'crunchy-monsters/assets/music/ost.ogg']);
    },

    create: function () {
        // start game
        game.state.start('MainMenuState');
    }
};