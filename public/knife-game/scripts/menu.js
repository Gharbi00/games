class Menu extends Phaser.Scene {
	constructor() {
		super('menu');
	}
	create() {
		var self = this;

		if (localStorage.getItem('mode') === 'practice') {
			bgTexture = 'bg_wood'; 
		} else if (firstLoad) {
			bgTexture = 'bg_sky';
		} else {
			bgTexture = Phaser.Math.RND.pick(['bg_cloud', 'bg_rock', 'bg_sky']);
		}


		this.add.sprite(config.width / 2, config.height / 2, spriteKey(bgTexture));

		let title = this.add.sprite(360, 260, 'game_title');
		this.tweens.add({
			targets: title,
			y: title.y + 30,
			duration: 1300,
			ease: 'Sine.easeInOut',
			yoyo: true,
			repeat: -1,
		});

		this.add.sprite(config.width * 0.4, 550, 'icon_highscore');
		this.add.text(385, 550, bestscore, {
			fontFamily: 'vanilla',
			fontSize: 40,
			align: 'center',
			color: '#ffffff'
		}).setOrigin(0.5, 0.5);

		// Main Mode Button
		let btnPlay = createButton(config.width * 0.5, 800, 'play', self);

		// Practice Mode Button
		let btnPractice = createButton(config.width * 0.8, 900, 'play', self);
		btnPractice.setScale(0.6);
		btnPractice.setTint(0x00FF00);



		// Sound Button
		let btnSound = createButton(60, 60, 'sound_on', self);
		setSoundButton(btnSound);

		// ✅ Tooltip with rounded background
		let hoverBox = this.add.graphics().setDepth(999).setVisible(false);
		let hoverText = this.add.text(0, 0, '', {
			fontFamily: 'vanilla',
			fontSize: 22,
			color: '#ffff00',
			padding: { x: 12, y: 6 },
			align: 'center'
		}).setOrigin(0.5).setDepth(1000).setVisible(false);

		function showTooltip(text, x, y) {
			hoverText.setText(text).setPosition(x, y);
			const bounds = hoverText.getBounds();
			hoverBox.clear();
			hoverBox.fillStyle(0x000000, 0.8);
			hoverBox.fillRoundedRect(bounds.x - 10, bounds.y - 5, bounds.width + 20, bounds.height + 10, 12);
			hoverBox.setVisible(true);
			hoverText.setVisible(true);
		}

		function hideTooltip() {
			hoverBox.setVisible(false);
			hoverText.setVisible(false);
		}


		btnPlay.setInteractive()
			.on('pointerover', () => showTooltip('Main Mode', btnPlay.x, btnPlay.y - 120))
			.on('pointerout', hideTooltip);

		btnPractice.setInteractive()
			.on('pointerover', () => showTooltip('Practice Mode', btnPractice.x, btnPractice.y - 80))
			.on('pointerout', hideTooltip);

		// ✅ Input listener for button click
		this.input.on('gameobjectdown', (pointer, obj) => {
			if (obj.isButton) {
				this.tweens.add({
					targets: obj,
					scaleX: 0.9,
					scaleY: 0.9,
					yoyo: true,
					ease: 'Linear',
					duration: 100,
					onComplete: function () {
						if (obj.name === 'sound') {
							toggleSound(obj);
						} else if (obj.name === 'play') {
							// ✅ Set mode based on button position
							if (obj.x > config.width * 0.6) {
								localStorage.setItem('mode', 'practice');
							} else {
								localStorage.setItem('mode', 'main');
							}
							playSound('start', self);
							self.scene.start('game');
						}
					}
				}, this);
			}
		}, this);
	}

}