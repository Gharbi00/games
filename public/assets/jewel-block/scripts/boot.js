class Boot extends Phaser.Scene {
	constructor(){
		super('boot');
	}
	preload(){
		//load some initial sprites
		this.load.image('background','assets/jewel-block/img/background.png');
		this.load.image('game_title', 'assets/jewel-block/img/game_title.png');
	}
	create(){
		this.scale.stopListeners();
		this.scene.start('load');
	}
}