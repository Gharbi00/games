Arrow = function(game, x, y) {
    Phaser.Sprite.call(this, game, x, y, 'arrow');
    this.anchor.y = 0.5;
    
    this.obj = {
        'active': true,
        'direction': -1,
        'speed': 1,
        'angleMin': -80,
        'angleMax': 0
    }
    
    this.angle = -this.obj.speed;
    
    game.add.existing(this);
}

Arrow.prototype = Object.create(Phaser.Sprite.prototype);
Arrow.prototype.constructor = Arrow;

Arrow.prototype.update = function() {
    if (this.obj.active) {
        if (this.obj.direction == -1) {
            if (this.angle <= this.obj.angleMin) {
                this.obj.direction = 1;
            }
        } else {
            if (this.angle >= this.obj.angleMax) {
                this.obj.direction = -1;
            }
        }
        this.angle += this.obj.speed * this.obj.direction;
    }
}

Arrow.prototype.stop = function() {
    this.obj.active = false;
}

Arrow.prototype.start = function() {
    this.obj.active = true;
}