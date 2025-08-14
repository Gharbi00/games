PowerBar = function(game, x, y) {
    Phaser.Sprite.call(this, game, x, y, 'powerBG');
    
    game.add.existing(this);    
    
    this.obj = {
        'bar': game.add.sprite(this.x + 63, this.y + 17, 'powerBar'),
        'active': false
    }
    
    this.reset();
}

PowerBar.prototype = Object.create(Phaser.Sprite.prototype);
PowerBar.prototype.constructor = PowerBar;

PowerBar.prototype.update = function() {
    if (this.obj.active) {
        this.obj.bar.scale.x = crunchy.obj.power / crunchy.obj.powerMax;
    }
}

PowerBar.prototype.activate = function() {
    this.obj.active = true;
}

PowerBar.prototype.reset = function() {
    this.obj.active = false;
    this.obj.bar.scale.x = 0;
}

PowerBar.prototype.remove = function() {
    this.obj.bar.destroy();
    this.destroy();
}