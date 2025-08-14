var BoxControl = function() {
    Phaser.Sprite.call(this, game, game.world.centerX, 120, 'atlas', '');
    this.textures = ['box_0', 'box_1', 'box_2', 'box_3'];
    this.loadTexture('atlas', randomArrayItem(this.textures));
    this.anchor.setTo(0.5);
    game.groups.crates.add(this);

    this.hsp = 15;
    this.direction = 'left';
}

BoxControl.prototype = Object.create(Phaser.Sprite.prototype);
BoxControl.prototype.constructor = BoxControl;

BoxControl.prototype.update = function() {
    if (this.direction === 'left') {
        if (this.x < this.width/2) this.direction = 'right';
    } else {
        if (this.x > game.world.width - this.width/2) this.direction = 'left';
    }

    this.x = (this.direction === 'left') ? this.x - this.hsp : this.x + this.hsp;

}

BoxControl.prototype.hide = function() {
    this.alpha = 0;
}

BoxControl.prototype.show = function() {
    this.loadTexture('atlas', randomArrayItem(this.textures));
    this.alpha = 1;
}