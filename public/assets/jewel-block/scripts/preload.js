var dev_str = 'D\eve\lop\ed b\y G\imCr\aft\.co\m';
class Load extends Phaser.Scene {
	constructor(){
		super('load');
	}
	preload(){
		this.add.sprite(config.width/2, config.height/2, 'background');
		this.add.sprite(360, 250, 'game_title');
		let bar = this.add.rectangle(config.width/2, 900, 600, 20);
		bar.setStrokeStyle(4, 0xffffff);
		bar.alpha = 0.7;
		let progress = this.add.rectangle(config.width/2, 900, 590, 10, 0xffffff);
		progress.alpha = 0.8;
		this.load.on('progress', (value)=>{
			progress.width = 590*value;
		});
		this.load.on('complete', ()=>{
			bar.destroy();
			progress.destroy();
			this.scene.start('menu');
		}, this);
		//load all game assets
		this.load.image('board','assets/jewel-block/img/board.png');
		this.load.image('bar_score','assets/jewel-block/img/bar_score.png');
		this.load.image('bar_scoregameover','assets/jewel-block/img/bar_scoregameover.png');
		this.load.image('bar_highscore','assets/jewel-block/img/bar_highscore.png');
		this.load.image('bar_highscoremenu','assets/jewel-block/img/bar_highscoremenu.png');
		this.load.image('popup_gameover','assets/jewel-block/img/popup_gameover.png');
		this.load.image('popup_pause','assets/jewel-block/img/popup_pause.png');
		this.load.image('header','assets/jewel-block/img/header.png');
		this.load.image('btn_sound_off','assets/jewel-block/img/btn_sound_off.png');
		this.load.image('btn_sound_on','assets/jewel-block/img/btn_sound_on.png');
		this.load.image('btn_pause','assets/jewel-block/img/btn_pause.png');
		this.load.image('btn_menu','assets/jewel-block/img/btn_menu.png');
		this.load.image('btn_play','assets/jewel-block/img/btn_play.png');
		this.load.image('btn_practice','assets/jewel-block/img/btn_practice.png');
		this.load.image('btn_revive','assets/jewel-block/img/btn_revive.png');
		this.load.image('btn_restart','assets/jewel-block/img/btn_restart.png');
		this.load.image('btn_resume','assets/jewel-block/img/btn_resume.png');
		this.load.image('txt_gameover','assets/jewel-block/img/txt_gameover.png');
		this.load.image('txt_pause','assets/jewel-block/img/txt_pause.png');
		this.load.spritesheet('tile','assets/jewel-block/img/tile.png', {frameWidth: 64, frameHeight: 64});
		this.load.spritesheet('jewels','assets/jewel-block/img/jewels.png', {frameWidth: 64, frameHeight: 64});
		//Load all audio
		this.load.audio('click', 'assets/jewel-block/audio/click.mp3');
		this.load.audio('gameover', 'assets/jewel-block/audio/gameover.mp3');
		this.load.audio('placed', 'assets/jewel-block/audio/placed.mp3');
		this.load.audio('miss', 'assets/jewel-block/audio/miss.mp3');
		this.load.audio('bonus', 'assets/jewel-block/audio/bonus.mp3');
		this.load.audio('clear', 'assets/jewel-block/audio/clear.mp3');
		this.load.audio('spawn1', 'assets/jewel-block/audio/spawn1.mp3');
		this.load.audio('spawn2', 'assets/jewel-block/audio/spawn2.mp3');
		this.load.audio('spawn3', 'assets/jewel-block/audio/spawn3.mp3');
	}
}