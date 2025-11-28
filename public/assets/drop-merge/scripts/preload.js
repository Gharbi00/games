var dev_str = '';
class Load extends Phaser.Scene {
	constructor(){
		super('load');
	}
	preload(){
		this.add.sprite(config.width/2, config.height/2, 'bg_menu');
		this.add.sprite(360, 392, 'game_title');
		this.add.text(360, 1200, dev_str, {fontFamily: 'vanilla', fontSize: 18, align: 'center',color: '#FFFFFF'}).setOrigin(0.5);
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
			let b_start = draw_button(360, 900, 'start', this);
			this.tweens.add({
				targets: b_start,
				alpha: 0.5,
				yoyo: true,
				duration: 300,
				loop: -1,
			});
		}, this);
		this.input.on('gameobjectdown', ()=>{
			this.scene.start('menu');
		}, this);
		//
		//load all game assets assets/drop-merge/
		this.load.image('bg_game', 'assets/drop-merge/img/bg_game.png');
		this.load.image('board', 'assets/drop-merge/img/board.png');
		this.load.image('board_top', 'assets/drop-merge/img/board_top.png');
		this.load.image('next_tile_bar', 'assets/drop-merge/img/next_tile_bar.png');
		this.load.image('score_bar', 'assets/drop-merge/img/score_bar.png');
		this.load.image('best_bar', 'assets/drop-merge/img/best_bar.png');
		this.load.image('best_bar_large', 'assets/drop-merge/img/best_bar_large.png');
		this.load.image('blend', 'assets/drop-merge/img/blend.png');
		this.load.image('hand', 'assets/drop-merge/img/hand.png');
		this.load.image('popup_gameover', 'assets/drop-merge/img/popup_gameover.png');
		this.load.image('popup_pause', 'assets/drop-merge/img/popup_pause.png');
		this.load.image('txt_pause', 'assets/drop-merge/img/txt_pause.png');
		this.load.image('txt_gameover', 'assets/drop-merge/img/txt_gameover.png');
		this.load.image('btn_sound_on', 'assets/drop-merge/img/btn_sound_on.png');
		this.load.image('btn_sound_off', 'assets/drop-merge/img/btn_sound_off.png');
		this.load.image('btn_menu', 'assets/drop-merge/img/btn_menu.png');
		this.load.image('btn_resume', 'assets/drop-merge/img/btn_resume.png');
		this.load.image('btn_restart', 'assets/drop-merge/img/btn_restart.png');
		this.load.image('btn_pause', 'assets/drop-merge/img/btn_pause.png');
		this.load.image('btn_play', 'assets/drop-merge/img/btn_play.png');
		this.load.image('btn_back', 'assets/drop-merge/img/btn_back.png');
		this.load.image('btn_revive', 'assets/drop-merge/img/btn_revive.png');
		this.load.image('btn_close', 'assets/drop-merge/img/btn_close.png');
		this.load.spritesheet('tiles', 'assets/drop-merge/img/tiles.png', {frameWidth: 124, frameHeight: 124});
		//Load all audio
		this.load.audio('click', 'assets/drop-merge/audio/click.mp3');
		this.load.audio('gameover', 'assets/drop-merge/audio/gameover.mp3');
		this.load.audio('drop', 'assets/drop-merge/audio/drop.mp3');
		this.load.audio('combine', 'assets/drop-merge/audio/combine.mp3');
		this.load.audio('dragend', 'assets/drop-merge/audio/dragend.mp3');
	}
	create(){
		//this.scene.start('game');
	}
}