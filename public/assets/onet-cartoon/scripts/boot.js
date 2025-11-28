var devStr = '';
class Boot extends Phaser.Scene {
	constructor(){
		super('boot');
	}
	preload(){
		//load some initial sprites
		this.load.image('background', 'assets/onet-cartoon/images/background.png');
		this.load.image('background-footer', 'assets/onet-cartoon/images/background-footer.png');
		this.load.image('background-top', 'assets/onet-cartoon/images/background-top.png');
		this.load.image('game-title', 'assets/onet-cartoon/images/game-title.png');
		this.load.image('time-bar', 'assets/onet-cartoon/images/time-bar.png');
		
	}
	create(){
		this.scale.stopListeners();
		this.scene.start('load');
	}
}