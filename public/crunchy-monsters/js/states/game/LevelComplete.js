LevelComplete = function(game, health) {
    Phaser.Sprite.call(this, game, game.world.centerX, game.world.height + 320, 'levelCompleteBG');
    this.anchor.setTo(0.5);
    game.add.existing(this);
    
    game.add.tween(this).to({y: game.world.centerY}, 1500, Phaser.Easing.Bounce.Out, true).onComplete.add(this.showStars, this);
    
    this.obj = {
        'currentStar': 1,
        'health': health
    }
    
    this.updateLevelRecord();
}

LevelComplete.prototype = Object.create(Phaser.Sprite.prototype);
LevelComplete.prototype.constructor = LevelComplete;

LevelComplete.prototype.showStars = function() {
    if (this.obj.currentStar <= this.obj.health) {
        if (this.obj.currentStar == 1) {
            var xx = this.x - 97;
            var yy = this.y + 12;
            var scale = 1;
        } else if (this.obj.currentStar == 2) {
            var xx = this.x + 98;
            var yy = this.y + 12;
            var scale = 1;
        } else {
            var xx = this.x+1;
            var yy = this.y - 16;
            var scale = 1.175;
        }
        
        var star = game.add.sprite(xx, yy, 'levelCompleteStar');
        star.anchor.setTo(0.5);
        star.scale.setTo(0);
        this.obj.currentStar += 1;
        
        game.add.tween(star.scale).to({x: scale, y: scale}, 500, Phaser.Easing.Bounce.Out, true).onComplete.add(this.showStars, this);;
    } else {
        this.showButtons();
    }
}

LevelComplete.prototype.showButtons = function() {
    game.add.button(this.x - 90, this.y + 151, 'buttonReplay', this.onReplay, this).anchor.setTo(0.5);
    game.add.button(this.x, this.y + 151, 'buttonLevels', this.onSelectLevel).anchor.setTo(0.5);
    if (spawner.obj.level < 18) {
        game.add.button(this.x + 90, this.y + 151, 'buttonNextLevel', this.onNextLevel).anchor.setTo(0.5);
    }
}

LevelComplete.prototype.onReplay = function() {
    game.state.start("GameState", true, false, spawner.obj.level);
}

LevelComplete.prototype.onSelectLevel = function() {
    game.state.start('LevelSelectState');
}

LevelComplete.prototype.onNextLevel = function() {
    var levels = JSON.parse(localStorage.getItem('levels'));
    if (spawner.obj.level < levels.length) {
        game.state.start("GameState", true, false, spawner.obj.level + 1); 
    }
}

LevelComplete.prototype.updateLevelRecord = function() {
    var levels = JSON.parse(localStorage.getItem('levels'));
    levels[spawner.obj.level - 1].stars = Math.max(this.obj.health, levels[spawner.obj.level - 1].stars);
    if (spawner.obj.level < levels.length) {
        levels[spawner.obj.level].unlocked = true;
    }
    localStorage.setItem('levels', JSON.stringify(levels));
}