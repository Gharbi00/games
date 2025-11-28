var GameState = {
    create: function () {
        // Reset everything completely
        this.cleanup();
        
        game.speed = 5;
        game.currentSkin = game.storage.getItem('currentSkin', 'string');

        game.groups = {};
        ['bg', 'obstacles', 'coins', 'gui'].forEach(function (group) {
            game.groups[group] = game.add.group();
        });

        game.physics.startSystem(Phaser.Physics.BOX2D);
        game.physics.box2d.debugDraw.joints = true;
        game.physics.box2d.gravity.y = 1000;

        game.groups.bg.create(0, 0, 'atlas', 'game_bg');
        game.ground = new Ground();

        game.bird = new Bird();
        game.spawner = new Spawner();

        game.iconCoins = game.add.image(32, 32, 'atlas', 'coin_0');
        game.groups.gui.add(game.iconCoins);

        // Check revive mode
        if (localStorage.getItem('reviveMode') === 'true') {
            let savedScore = parseInt(localStorage.getItem('reviveScore') || "0", 10);
            game.bird.score = savedScore;
            game.textCoins = game.add.text(95, 31, savedScore);
            localStorage.setItem('reviveMode', 'false');
        } else {
            game.textCoins = game.add.text(95, 31, game.bird.score);
        }

        game.groups.gui.add(game.textCoins);
        game.textCoins.font = 'feast';
        game.textCoins.fontSize = 40;
        game.textCoins.fill = '#fff';
        game.textCoins.stroke = '#000';
        game.textCoins.strokeThickness = 6;

        // Initialize pipe spawning
        this.startPipeSpawning();

        new AudioSwitch({
            x: game.world.width - 40,
            y: 40,
            type: 'music',
            spriteOff: 'icon_music_off',
            spriteOn: 'icon_music_on',
            atlas: 'atlas',
            group: game.groups.gui
        });

        new AudioSwitch({
            x: game.world.width - 100,
            y: 40,
            type: 'sound',
            spriteOff: 'icon_sound_off',
            spriteOn: 'icon_sound_on',
            atlas: 'atlas',
            group: game.groups.gui
        });
    },

    cleanup: function() {
        // Clear all timers
        if (game.time && game.time.events) {
            game.time.events.removeAll();
        }
        
        // Clear all groups if they exist
        if (game.groups) {
            Object.keys(game.groups).forEach(function(key) {
                if (game.groups[key] && game.groups[key].removeAll) {
                    game.groups[key].removeAll(true);
                }
            });
        }
    },

    startPipeSpawning: function() {
        // Clear any existing spawn timers
        game.time.events.removeAll();
        
        // Start fresh pipe spawning
        game.time.events.add(2000, function() {
            new Pipe(1400);
            game.time.events.add(2000, this.startPipeSpawning, this);
        }, this);
    },

    render: function () {
        //game.debug.box2dWorld();
    },

    update: function () {
        // Debug: Log if too many obstacles appear
        if (game.groups.obstacles.children.length > 5) {
            console.warn('Too many obstacles:', game.groups.obstacles.children.length);
        }
    },
};