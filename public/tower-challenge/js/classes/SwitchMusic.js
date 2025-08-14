var SwitchMusic = function(x, y) {
    var _icon = game.audio.getVolumeMusic() === 0 ? 'icon_music_off' : 'icon_music_on';

    Phaser.Sprite.call(this, game, x, y, 'atlas', _icon);
    this.anchor.setTo(0.5);
    game.add.existing(this);

    this.inputEnabled = true;
    this.input.useHandCursor = true;
    this.events.onInputDown.add(this.switch, this);
}

SwitchMusic.prototype = Object.create(Phaser.Sprite.prototype);
SwitchMusic.prototype.constructor = SwitchMusic;

SwitchMusic.prototype.switch = function() {
    game.audio.switchVolumeMusic();
    var _icon = game.audio.getVolumeMusic() === 0 ? 'icon_music_off' : 'icon_music_on';
    this.loadTexture('atlas', _icon);
}
