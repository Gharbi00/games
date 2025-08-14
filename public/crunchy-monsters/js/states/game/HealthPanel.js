HealthPanel = function(game, x, y) {
    Phaser.Sprite.call(this, game, x, y, 'healthBG');
    
    game.add.existing(this);    
    
    this.obj = {
        'stars': [
            game.add.sprite(this.x + 62, this.y + 16, 'healthStarOn'),
            game.add.sprite(this.x + 90, this.y + 16, 'healthStarOn'),
            game.add.sprite(this.x + 118, this.y + 16, 'healthStarOn'),
        ]
    }
}

HealthPanel.prototype = Object.create(Phaser.Sprite.prototype);
HealthPanel.prototype.constructor = HealthPanel;


HealthPanel.prototype.updateHealth = function() {
    for (var i = 0; i < 3; i++) {
        this.obj.stars[i].loadTexture('healthStarOff');
    }
    
    for (var i = 0; i < crunchy.obj.health; i++) {
        this.obj.stars[i].loadTexture('healthStarOn');
    }
}

HealthPanel.prototype.remove = function() {
    for (var i = 0; i < this.obj.stars.length; i++) {
        this.obj.stars[i].destroy();
    }
    this.destroy();
}