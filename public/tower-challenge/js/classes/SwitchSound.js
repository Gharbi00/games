var SwitchSound = function(x, y) {
    var _icon = game.audio.getVolumeSounds() === 0 ? 'icon_sound_off' : 'icon_sound_on';

    Phaser.Sprite.call(this, game, x, y, 'atlas', _icon);
    this.anchor.setTo(0.5);
    game.add.existing(this);

    this.inputEnabled = true;
    this.input.useHandCursor = true;
    this.events.onInputDown.add(this.switch, this);
}

SwitchSound.prototype = Object.create(Phaser.Sprite.prototype);
SwitchSound.prototype.constructor = SwitchSound;

SwitchSound.prototype.switch = function() {
    game.audio.switchVolumeSounds();
    var _icon = game.audio.getVolumeSounds() === 0 ? 'icon_sound_off' : 'icon_sound_on';
    this.loadTexture('atlas', _icon);
}
