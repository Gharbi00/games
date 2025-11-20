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
		this.load.image('board','jewel-block/img/board.png');
		this.load.image('bar_score','jewel-block/img/bar_score.png');
		this.load.image('bar_scoregameover','jewel-block/img/bar_scoregameover.png');
		this.load.image('bar_highscore','jewel-block/img/bar_highscore.png');
		this.load.image('bar_highscoremenu','jewel-block/img/bar_highscoremenu.png');
		this.load.image('popup_gameover','jewel-block/img/popup_gameover.png');
		this.load.image('popup_pause','jewel-block/img/popup_pause.png');
		this.load.image('header','jewel-block/img/header.png');
		this.load.image('btn_sound_off','jewel-block/img/btn_sound_off.png');
		this.load.image('btn_sound_on','jewel-block/img/btn_sound_on.png');
		this.load.image('btn_pause','jewel-block/img/btn_pause.png');
		this.load.image('btn_menu','jewel-block/img/btn_menu.png');
		this.load.image('btn_play','jewel-block/img/btn_play.png');
		this.load.image('btn_practice','jewel-block/img/btn_practice.png');
		this.load.image('btn_revive','jewel-block/img/btn_revive.png');
		this.load.image('btn_restart','jewel-block/img/btn_restart.png');
		this.load.image('btn_resume','jewel-block/img/btn_resume.png');
		this.load.image('txt_gameover','jewel-block/img/txt_gameover.png');
		this.load.image('txt_pause','jewel-block/img/txt_pause.png');
		this.load.spritesheet('tile','jewel-block/img/tile.png', {frameWidth: 64, frameHeight: 64});
		this.load.spritesheet('jewels','jewel-block/img/jewels.png', {frameWidth: 64, frameHeight: 64});
		//Load all audio
		this.load.audio('click', 'jewel-block/audio/click.mp3');
		this.load.audio('gameover', 'jewel-block/audio/gameover.mp3');
		this.load.audio('placed', 'jewel-block/audio/placed.mp3');
		this.load.audio('miss', 'jewel-block/audio/miss.mp3');
		this.load.audio('bonus', 'jewel-block/audio/bonus.mp3');
		this.load.audio('clear', 'jewel-block/audio/clear.mp3');
		this.load.audio('spawn1', 'jewel-block/audio/spawn1.mp3');
		this.load.audio('spawn2', 'jewel-block/audio/spawn2.mp3');
		this.load.audio('spawn3', 'jewel-block/audio/spawn3.mp3');
	}
}