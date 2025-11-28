class Boot extends Phaser.Scene {
	constructor(){
		super('boot');
	}
	preload(){
		//load some initial sprites
		this.load.image('bg_menu', 'assets/drop-merge/img/bg_menu.png');
		this.load.image('game_title', 'assets/drop-merge/img/game_title.png');
		this.load.image('btn_start', 'assets/drop-merge/img/btn_start.png');
		this.load.image('btn_practice', 'assets/drop-merge/img/btn_start.png');
	}
	create(){
		this.scale.stopListeners();
		this.scene.start('load');
	}
}