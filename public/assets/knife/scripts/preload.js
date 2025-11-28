var dev_str = 'D\eve\lop\ed b\y G\imCr\aft\.co\m';
class Load extends Phaser.Scene {
	constructor(){
		super('load');
	}
	preload(){
		this.add.sprite(config.width / 2, config.height / 2, 'bg_menu');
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
		this.load.image('a_knife', 'assets/knife/img/a_knife.png');
		this.load.image('b_knife', 'assets/knife/img/b_knife.png');
		this.load.image('c_knife', 'assets/knife/img/c_knife.png');
		this.load.image('bar_best', 'assets/knife/img/bar_best.png');
		this.load.image('bar_score', 'assets/knife/img/bar_score.png');
		this.load.image('btn_restart', 'assets/knife/img/btn_restart.png');
		this.load.image('btn_menu', 'assets/knife/img/btn_menu.png');
		this.load.image('popup', 'assets/knife/img/popup.png');
		this.load.image('txt_gameover', 'assets/knife/img/txt_gameover.png');
		this.load.image('txt_boss', 'assets/knife/img/txt_boss.png');
		this.load.image('bg_sky', 'assets/knife/img/bg_sky.png');
		this.load.image('bg_cloud', 'assets/knife/img/bg_cloud.png');
		this.load.image('bg_rock', 'assets/knife/img/bg_rock.png');
		this.load.image('bg_wood', 'assets/knife/img/bg_wood.png');
		this.load.image('btn_play', 'assets/knife/img/btn_play.png');
		this.load.image('btn_sound_off', 'assets/knife/img/btn_sound_off.png');
		this.load.image('btn_sound_on', 'assets/knife/img/btn_sound_on.png');
		this.load.image('half_circle', 'assets/knife/img/half_circle.png');
		this.load.image('quarter_circle', 'assets/knife/img/quarter_circle.png');
		this.load.image('icon_highscore', 'assets/knife/img/icon_highscore.png');
		this.load.image('icon_score', 'assets/knife/img/icon_score.png');
		this.load.image('target_1', 'assets/knife/img/target_1.png');
		this.load.image('target_2', 'assets/knife/img/target_2.png');
		this.load.image('target_3', 'assets/knife/img/target_3.png');
		this.load.image('target_4', 'assets/knife/img/target_4.png');
		this.load.image('target_5', 'assets/knife/img/target_5.png');
		this.load.image('target_6', 'assets/knife/img/target_6.png');
		this.load.image('knife_1', 'assets/knife/img/knife_1.png');
		this.load.image('knife_2', 'assets/knife/img/knife_2.png');
		this.load.image('knife_3', 'assets/knife/img/knife_3.png');
		this.load.image('knife_4', 'assets/knife/img/knife_4.png');
		this.load.image('knife_5', 'assets/knife/img/knife_5.png');
		this.load.image('knife_6', 'assets/knife/img/knife_6.png');
		this.load.image('knife_7', 'assets/knife/img/knife_7.png');
		this.load.image('knife_8', 'assets/knife/img/knife_8.png');
		this.load.image('knife_9', 'assets/knife/img/knife_9.png');
		this.load.image('knife_10', 'assets/knife/img/knife_10.png');
		this.load.image('knife_11', 'assets/knife/img/knife_11.png');
		this.load.image('watermelon', 'assets/knife/img/watermelon.png');

		//Load all audio
		this.load.audio('hit_fruit', 'assets/knife/audio/hit_fruit.mp3');
		this.load.audio('hit_knife', 'assets/knife/audio/hit_knife.mp3');
		this.load.audio('hit_last', 'assets/knife/audio/hit_last.mp3');
		this.load.audio('hit_target', 'assets/knife/audio/hit_target.mp3');
		this.load.audio('level_fail', 'assets/knife/audio/level_fail.mp3');
		this.load.audio('restart', 'assets/knife/audio/restart.mp3');
		this.load.audio('start', 'assets/knife/audio/start.mp3');
		this.load.audio('target_shown', 'assets/knife/audio/target_shown.mp3');
		this.load.audio('whoose', 'assets/knife/audio/whoose.mp3');
		
	}
}
