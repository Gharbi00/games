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
		this.load.image('a_knife', 'knife-game/img/a_knife.png');
		this.load.image('b_knife', 'knife-game/img/b_knife.png');
		this.load.image('c_knife', 'knife-game/img/c_knife.png');
		this.load.image('bar_best', 'knife-game/img/bar_best.png');
		this.load.image('bar_score', 'knife-game/img/bar_score.png');
		this.load.image('btn_restart', 'knife-game/img/btn_restart.png');
		this.load.image('btn_menu', 'knife-game/img/btn_menu.png');
		this.load.image('popup', 'knife-game/img/popup.png');
		this.load.image('txt_gameover', 'knife-game/img/txt_gameover.png');
		this.load.image('txt_boss', 'knife-game/img/txt_boss.png');
		this.load.image('bg_sky', 'knife-game/img/bg_sky.png');
		this.load.image('bg_cloud', 'knife-game/img/bg_cloud.png');
		this.load.image('bg_rock', 'knife-game/img/bg_rock.png');
		this.load.image('bg_wood', 'knife-game/img/bg_wood.png');
		this.load.image('btn_play', 'knife-game/img/btn_play.png');
		this.load.image('btn_sound_off', 'knife-game/img/btn_sound_off.png');
		this.load.image('btn_sound_on', 'knife-game/img/btn_sound_on.png');
		this.load.image('half_circle', 'knife-game/img/half_circle.png');
		this.load.image('quarter_circle', 'knife-game/img/quarter_circle.png');
		this.load.image('icon_highscore', 'knife-game/img/icon_highscore.png');
		this.load.image('icon_score', 'knife-game/img/icon_score.png');
		this.load.image('target_1', 'knife-game/img/target_1.png');
		this.load.image('target_2', 'knife-game/img/target_2.png');
		this.load.image('target_3', 'knife-game/img/target_3.png');
		this.load.image('target_4', 'knife-game/img/target_4.png');
		this.load.image('target_5', 'knife-game/img/target_5.png');
		this.load.image('target_6', 'knife-game/img/target_6.png');
		this.load.image('knife_1', 'knife-game/img/knife_1.png');
		this.load.image('knife_2', 'knife-game/img/knife_2.png');
		this.load.image('knife_3', 'knife-game/img/knife_3.png');
		this.load.image('knife_4', 'knife-game/img/knife_4.png');
		this.load.image('knife_5', 'knife-game/img/knife_5.png');
		this.load.image('knife_6', 'knife-game/img/knife_6.png');
		this.load.image('knife_7', 'knife-game/img/knife_7.png');
		this.load.image('knife_8', 'knife-game/img/knife_8.png');
		this.load.image('knife_9', 'knife-game/img/knife_9.png');
		this.load.image('knife_10', 'knife-game/img/knife_10.png');
		this.load.image('knife_11', 'knife-game/img/knife_11.png');
		this.load.image('watermelon', 'knife-game/img/watermelon.png');

		//Load all audio
		this.load.audio('hit_fruit', 'knife-game/audio/hit_fruit.mp3');
		this.load.audio('hit_knife', 'knife-game/audio/hit_knife.mp3');
		this.load.audio('hit_last', 'knife-game/audio/hit_last.mp3');
		this.load.audio('hit_target', 'knife-game/audio/hit_target.mp3');
		this.load.audio('level_fail', 'knife-game/audio/level_fail.mp3');
		this.load.audio('restart', 'knife-game/audio/restart.mp3');
		this.load.audio('start', 'knife-game/audio/start.mp3');
		this.load.audio('target_shown', 'knife-game/audio/target_shown.mp3');
		this.load.audio('whoose', 'knife-game/audio/whoose.mp3');
		
	}
}
