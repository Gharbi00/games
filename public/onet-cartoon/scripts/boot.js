var devStr = '';
class Boot extends Phaser.Scene {
	constructor(){
		super('boot');
	}
	preload(){
		//load some initial sprites
		this.load.image('background', 'onet-cartoon/images/background.png');
		this.load.image('background-footer', 'onet-cartoon/images/background-footer.png');
		this.load.image('background-top', 'onet-cartoon/images/background-top.png');
		this.load.image('game-title', 'onet-cartoon/images/game-title.png');
		this.load.image('time-bar', 'onet-cartoon/images/time-bar.png');
		
	}
	create(){
		this.scale.stopListeners();
		this.scene.start('load');
	}
}