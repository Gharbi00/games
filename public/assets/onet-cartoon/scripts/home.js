class Home extends Phaser.Scene {
	constructor() {
		super('home');
	}
	create() {
		var self = this;
		this.add.sprite(0, 0, 'background').setOrigin(0);
		this.add.sprite(0, 0, 'background-top').setOrigin(0);
		this.add.sprite(0, config.height, 'background-footer').setOrigin(0, 1);
		let title = this.add.sprite(360, 320, 'game-title');
		this.tweens.add({
			targets: title,
			y: title.y + 30,
			duration: 1300,
			ease: 'Sine.easeInOut',
			yoyo: true,
			repeat: -1,
		});
		this.add.sprite(360, 550, 'icon-crown');
		var language = localStorage.getItem('lang') || 'eng';
		var bestScoreText;

		if (language === 'fr') {
			bestScoreText = 'MEILLEUR SCORE:';
		} else if (language === 'ar') {
			bestScoreText = ': أفضل نتيجة';
		} else {
			bestScoreText = 'BEST SCORE:';
		}

		this.add.text(360, 630, bestScoreText, {
			fontFamily: 'arco',
			fontSize: 35,
			align: 'center',
			color: '#FFD700'
		}).setOrigin(0.5); this.add.text(360, 670, String(best_score), { fontFamily: 'arco', fontSize: 30, align: 'center', color: '#FFFFFF' }).setOrigin(0.5);
		let btnPlay = createButton(360, 840, 'new', this);
		btnPlay.setScale(0.5);				/* 		let btnNew = createButton(360, 1100, 'new', this);
				if(!last_array){
					btnNew.alpha = 0.5;
				} */
		this.input.on('gameobjectdown', (pointer, obj) => {

			if (obj.isButton && obj.alpha === 1) {
				playSound('click', this);
				this.tweens.add({
					targets: obj,
					scaleX: 0.9,
					scaleY: 0.9,
					yoyo: true,
					ease: 'Linear',
					duration: 100,
					onComplete: function () {
						if (obj.name === 'new') {
							//playerData.drop_mode = 0;
							//playerData.score = 0;
							//localStorage.setItem("mode", "play");
							self.scene.start('game');
						} /* else if(obj.name === 'new'){
							clearData();
							self.scene.start('game');
							localStorage.setItem("mode", "play");
						} */
						else if (obj.name === 'practice') {
							//localStorage.setItem("mode", "practice");
							self.scene.start('game');
						}
					}
				}, this);
			}
		}, this);
		this.add.text(config.width / 2, config.height - 40, devStr, { fontFamily: 'arco', fontSize: 18, align: 'center', color: '#fff' }).setOrigin(0.5);
	}
}