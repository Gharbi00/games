class Load extends Phaser.Scene {
	constructor() {
		super('load');
	}
	preload() {
		this.add.sprite(0, 0, 'background').setOrigin(0);
		this.add.sprite(0, 0, 'background-top').setOrigin(0);
		this.add.sprite(0, config.height, 'background-footer').setOrigin(0, 1);
		this.add.sprite(360, 380, 'game-title');
		let bar = this.add.rectangle(config.width / 2, 600, 600, 20);
		bar.setStrokeStyle(4, 0xffffff);
		bar.alpha = 0.7;
		let progress = this.add.rectangle(config.width / 2, 600, 590, 10, 0xffffff);
		progress.alpha = 0.8;
		this.load.on('progress', (value) => {
			progress.width = 590 * value;
		});
		this.load.on('complete', () => {
			this.scene.start('home');
		}, this);

		//
		//load all game assets

		this.load.image('shadow', 'assets/onet-cartoon/images/shadow.png');
		this.load.image('sign', 'assets/onet-cartoon/images/sign.png');
		this.load.image('header', 'assets/onet-cartoon/images/header.png');
		this.load.image('footer', 'assets/onet-cartoon/images/footer.png');
		this.load.image('btn-clean', 'assets/onet-cartoon/images/btn-clean.png');
		this.load.image('btn-shuffle', 'assets/onet-cartoon/images/btn-shuffle.png');
		this.load.image('btn-hint', 'assets/onet-cartoon/images/btn-hint.png');
		this.load.image('btn-time', 'assets/onet-cartoon/images/btn-time.png');
		
		var language = localStorage.getItem('lang') || 'eng';

		this.load.image('btn-play', 'assets/onet-cartoon/images/btn-play-' + language + '.png');
		this.load.image('btn-new', 'assets/onet-cartoon/images/btn-new-' + language + '.png');
		this.load.image('btn-practice', 'assets/onet-cartoon/images/btn-practice.png');
		this.load.image('btn-revive', 'assets/onet-cartoon/images/btn-revive.png');
		this.load.image('btn-play-popup', 'assets/onet-cartoon/images/btn-play-popup.png');

		this.load.image('btn-sound-on', 'assets/onet-cartoon/images/btn-sound-on.png');
		this.load.image('btn-sound-off', 'assets/onet-cartoon/images/btn-sound-off.png');
		this.load.image('btn-pause', 'assets/onet-cartoon/images/btn-pause.png');
		this.load.image('btn-home', 'assets/onet-cartoon/images/btn-home.png');

		//panel
		this.load.image('panel-pause', 'assets/onet-cartoon/images/panel-pause.png');
		this.load.image('panel-gameover', 'assets/onet-cartoon/images/panel-gameover.png');
		this.load.image('panel-result', 'assets/onet-cartoon/images/panel-result.png');
		this.load.image('container-score', 'assets/onet-cartoon/images/container-score.png');
		this.load.image('container-highscore', 'assets/onet-cartoon/images/container-highscore.png');
		//
		this.load.image('icon-crown', 'assets/onet-cartoon/images/icon-crown.png');
		this.load.image('circle', 'assets/onet-cartoon/images/circle.png');
		this.load.image('arrow', 'assets/onet-cartoon/images/arrow.png');

		this.load.image('shuffle-icon', 'assets/onet-cartoon/images/shuffle-icon.png');
		this.load.image('hint-icon', 'assets/onet-cartoon/images/hint-icon.png');
		this.load.image('time-icon', 'assets/onet-cartoon/images/time-icon.png');

		this.load.spritesheet('lines', 'assets/onet-cartoon/images/lines.png', { frameWidth: 90, frameHeight: 90 });
		this.load.spritesheet('object', 'assets/onet-cartoon/images/object.png', { frameWidth: 80, frameHeight: 80 });

		//Load all audio
		this.load.audio('click', 'assets/onet-cartoon/audio/click.mp3');
		this.load.audio('connected', 'assets/onet-cartoon/audio/connected.mp3');
		this.load.audio('itemclick', 'assets/onet-cartoon/audio/itemclick.mp3');
		this.load.audio('gameover', 'assets/onet-cartoon/audio/gameover.mp3');
		this.load.audio('nomatch', 'assets/onet-cartoon/audio/nomatch.mp3');
		this.load.audio('completed', 'assets/onet-cartoon/audio/completed.mp3');
		this.load.audio('hint', 'assets/onet-cartoon/audio/hint.mp3');
		this.load.audio('shuffle', 'assets/onet-cartoon/audio/shuffle.mp3');
	}
	create() {
		//this.scene.start('menu');
	}
}