class Game extends Phaser.Scene {
	constructor() {
		super('game');
		this.target = null;
		this.knife = null;
		this.isKnifeFlying = false;
		this.stuckKnives = null;
		this.targetDiameter = 436;
		this.isGameover = false;
		this.targetBreak = false;
		this.rotBefore = 0;


		this.savedState = null;
		this.continueAvailable = false;
		this.reviveUsed = false;
		this.practiceMode = false;
		this.testMode = false;

	}

	update() {
		if (this.isGameover || this.targetBreak) return;
		let rot = this.target.rotation - this.rotBefore;
		this.rotBefore = this.target.rotation;
		if (this.stuckKnives != null) {
			Phaser.Actions.RotateAroundDistance(this.stuckKnives.getChildren(), { x: config.width / 2, y: 300 }, rot, this.targetDiameter / 2);
			let children = this.stuckKnives.getChildren();
			for (let knife of children) {
				let rotation = Phaser.Math.Angle.Between(knife.x, knife.y, this.target.x, this.target.y) + (Math.PI * 0.5);
				knife.rotation = rotation;
			}
		}

		if (this.bonusInGame.getLength() > 0) {
			Phaser.Actions.RotateAroundDistance(this.bonusInGame.getChildren(), { x: config.width / 2, y: 300 }, rot, this.targetDiameter * 0.55);
			let children = this.bonusInGame.getChildren();
			for (let bonus of children) {
				let rotation = Phaser.Math.Angle.Between(bonus.x, bonus.y, this.target.x, this.target.y) + (Math.PI * 1.75);
				bonus.rotation = rotation;
			}
		}
	}

	create() {
		playSound('target_shown', this);
		const self = this;
		let isKnifeFlying = false;
		const minSpeed = 0.007;
		const maxSpeed = 0.01;
		this.add.sprite(0, 0, spriteKey(bgTexture)).setOrigin(0);
		if (firstLoad) firstLoad = false;

		let defaultTargetKnives = 5;
		let targetKnives = defaultTargetKnives;
		let currentLevel = 0;
		let score = 0;

		this.isGameover = false;
		this.state = 'wait';
		let isBoss = false;

		let bgKnives = this.add.group();
		let knives = this.add.group();
		this.stuckKnives = this.physics.add.group();
		this.bonusInGame = this.physics.add.group();
		let randompickTarget = Phaser.Math.RND.pick(['target_1', 'target_2', 'target_3', 'target_5', 'target_6']);//remove target_4, for make as boss

		let stringKnifeTexture = Phaser.Math.RND.pick(['knife_1', 'knife_2', 'knife_3', 'knife_4', 'knife_5', 'knife_6', 'knife_7', 'knife_8', 'knife_9', 'knife_10', 'knife_11']);
		this.target = this.physics.add.sprite(config.width / 2, 300, spriteKey(randompickTarget));
		this.target.setDepth(1);
		this.target.setScale(0);
		this.target.setCircle(this.targetDiameter / 2);
		this.target.body.allowGravity = false;
		//'Quad.easeIn'
		//let random = Phaser.Math.RND.pick(['Sine', 'Sine.easeIn', 'Sine.easeOut', 'Sine.easeInOut', 'Quad', 'Cubic', 'Linear', 'Quart']);
		// let targetTween = this.tweens.add({
		// 	targets: this.target,
		// 	rotation: Math.PI * 2.5,
		// 	duration: 4000,
		// 	yoyo: true,
		// 	repeat: -1,
		// 	ease: random
		// });
		let targetTween = null;
		let targetRotation = [];

		let emitter = self.add.particles('particle_grey', {
			lifespan: 800,
			speed: { min: 100, max: 220 },
			scale: { start: 0.4, end: 0 },
			gravityY: 600,
			emitting: false,
			frequency: -1,
		});

		//first spawn
		this.tweens.add({
			targets: this.target,
			scale: 1,
			duration: 300,
			ease: 'Sine.easeOut',
			onComplete: () => {
				//tween random
				targetTween = self.tweens.add({
					targets: self.target,
					rotation: Math.PI * 2,
					duration: 2000,
					//yoyo: true,
					repeat: -1,
					ease: 'Linear'//random
				});
				self.state = 'play';
			}
		});

		//ui score
		this.add.sprite(50, 50, 'icon_score');
		let scoreText = this.add.text(100, 20, score, { fontSize: 40, align: 'left', fontFamily: 'vanilla' });

		//for testing best rotation theme
		//this.add.text(config.width * 0.5, 600, random, { fontSize: 50, align: 'center', fontFamily: 'vanilla' }).setOrigin(0.5);


		let knife = self.physics.add.sprite(config.width / 2, 940, spriteKey(stringKnifeTexture));
		knife.body.setSize(30, 30);
		knife.body.allowGravity = false;
		// Store collision handlers so we can remove them later
		this.knifeTargetCollider = this.physics.add.overlap(knife, this.target, knifeCollision, null, this);
		this.knifeStuckCollider = this.physics.add.overlap(knife, this.stuckKnives, stuckKnifeCollision, null, this);
		this.knifeBonusCollider = this.physics.add.overlap(knife, this.bonusInGame, bonusCollision, null, this);
		this.input.on('pointerdown', throwKnife, this);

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
						if (obj.name === 'menu') {
							localStorage.setItem('mode', 'main');
							self.scene.start('menu');
						} else if (obj.name === 'restart') {
							localStorage.removeItem('levelStartScore');
							localStorage.setItem('mode', 'main');
							bgTexture = Phaser.Math.RND.pick(['bg_cloud', 'bg_rock', 'bg_sky', 'bg_wood']);
							self.scene.restart();
						} else if (obj.name === 'revive') {
							localStorage.setItem('mode', 'main');
							bgTexture = Phaser.Math.RND.pick(['bg_cloud', 'bg_rock', 'bg_sky', 'bg_wood']);
							reviveGame();
						} else if (obj.name === 'practice') {
							localStorage.setItem('mode', 'practice');
							localStorage.removeItem('levelStartScore');
							self.practiceMode = true;
							bgTexture = Phaser.Math.RND.pick(['bg_cloud', 'bg_rock', 'bg_sky', 'bg_wood']);
							self.scene.restart();
						} else if (obj.name === 'test') {
							localStorage.setItem('mode', 'practice'); // or 'test' if different
							startTestMode();
						}
					}
				});
			}
		});


		//changeRotationSpeed();
		spawnKnifeTargets();
		function spawnKnifeTargets() {
			let children = knives.getChildren();
			let childrenBG = bgKnives.getChildren();
			for (let i = 0; i < targetKnives; i++) {
				if (children.length > i) {
					children[i].setPosition(50, 960 - i * 50);
					children[i].setTexture('a_knife');
					children[i].angle = 0;
					childrenBG[i].angle = 0;
				}
				else {
					bgKnives.get(50, 960 - i * 50, spriteKey('c_knife'));
					knives.get(50, 960 - i * 50, spriteKey('a_knife'));
				}
			}
		}
		//after level 1
		function recreateLevel() {
			resetKnife();
			localStorage.setItem('levelStartScore', score.toString());
			self.tweens.killAll();
			let _randompickTarget = Phaser.Math.RND.pick(['target_1', 'target_2', 'target_3', 'target_5', 'target_6']);//remove target_4, for make as boss
			stringKnifeTexture = Phaser.Math.RND.pick(['knife_1', 'knife_2', 'knife_3', 'knife_4', 'knife_5', 'knife_6', 'knife_7', 'knife_8', 'knife_9', 'knife_10', 'knife_11']);
			if (isBoss) _randompickTarget = 'target_4';
			self.target.setTexture(spriteKey(_randompickTarget));
			randompickTarget = _randompickTarget;
			self.target.setScale(1);
			//knife.setVisible(true);
			knife.y = 940;
			knife.setTexture(spriteKey(stringKnifeTexture));

			currentLevel += 1;
			targetKnives = defaultTargetKnives + currentLevel;
			if (targetKnives > 9) targetKnives = 9;
			//targetKnifes = 6;
			self.targetBreak = false;
			spawnKnifeTargets();

			let pickTween = Phaser.Math.RND.pick(['Sine', 'Linear']);
			let defaultTimeDuration = 2000; //1800 //1300
			let rotationDuration = 0;
			if (pickTween == 'Sine') {
				rotationDuration = defaultTimeDuration;
				targetRotation.push(Math.PI * 2.25);
				targetRotation.push(-Math.PI * 2.5);
			}
			else { //Linear
				rotationDuration = Phaser.Math.RND.between(15, 20) * 100;
				targetRotation.push(Math.PI * 2);
			}

			// LET'S ROTATE THE TARGET
			// let random = Phaser.Math.RND.pick(['Sine', 'Sine.easeIn', 'Sine.easeOut', 'Sine.easeInOut', 'Quad', 'Cubic', 'Linear', 'Quart']);
			// let arrayPick = [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
			// let randomInt = Phaser.Math.RND.between(0, arrayPick.length - 1);
			// targetRotation.push(arrayPick[randomInt]);
			// arrayPick.splice(randomInt, 1);
			// randomInt = Phaser.Math.RND.between(0, arrayPick.length - 1);
			// targetRotation.push(arrayPick[randomInt]);
			// targetRotation = randomPick;
			targetTween = self.tweens.add({
				targets: self.target,
				rotation: targetRotation[0],
				duration: rotationDuration,
				//yoyo: true,
				//repeat: -1,
				onComplete: () => {
					retweenTarget(pickTween, rotationDuration, targetRotation[0], targetRotation);
				},
				ease: pickTween//random
			});


			self.stuckKnives.clear(true, true);
			self.bonusInGame.clear(true, true);
			self.physics.world.gravity = { x: 0, y: 0 };

			//random obstacle
			let min = currentLevel - 1 < 0 ? 0 : currentLevel - 1;
			let obstacle = Phaser.Math.RND.between(min, currentLevel + 1);
			let randPick = [0, Math.PI * 0.125, Math.PI * 0.25, Math.PI, Math.PI * 0.5, Math.PI * 0.75, Math.PI * 0.625, Math.PI * 0.875, Math.PI * 1.125, Math.PI * 1.25, Math.PI * 1.5, Math.PI * 1.625, Math.PI * 1.75, Math.PI * 1.875, Math.PI * 2];
			for (let i = 0; i < obstacle; i++) {
				//let radianOnTarget = Phaser.Math.FloatBetween(0, Math.PI * 2);
				let pick = Phaser.Math.RND.between(0, randPick.length - 1);
				let radianOnTarget = randPick[pick];
				randPick.splice(pick, 1);
				let _x = Math.cos(radianOnTarget) * self.targetDiameter * 0.5;
				let _y = Math.sin(radianOnTarget) * self.targetDiameter * 0.5;
				let stuckKnife = self.physics.add.sprite(self.target.x + _x, self.target.y + _y, 'knife_1');
				stuckKnife.body.setSize(30, 30);
				stuckKnife.radianOnTarget = radianOnTarget;
				//console.log(_x, _y, radianOnTarget);
				self.stuckKnives.add(stuckKnife);
			}

			//random bonus
			let possibleFruitShow = Math.random() * 100 > 75 ? true : false;
			if (possibleFruitShow) {
				let pick = Phaser.Math.RND.between(0, randPick.length - 1);
				let radianOnTarget = randPick[pick];
				randPick.splice(pick, 1);
				let _x = Math.cos(radianOnTarget) * self.targetDiameter * 0.5;
				let _y = Math.sin(radianOnTarget) * self.targetDiameter * 0.5;
				let watermelon = self.physics.add.sprite(self.target.x + _x, self.target.y + _y, 'watermelon');
				watermelon.body.setSize(48, 48);
				watermelon.radianOnTarget = radianOnTarget;
				self.bonusInGame.add(watermelon);
			}

		}
		function showBossMode() {
			let txtBoss = self.add.sprite(config.width / 2, -180, 'txt_boss');
			self.tweens.add({
				targets: txtBoss,
				y: 220,
				duration: 400,
				onComplete: () => {
					self.tweens.add({
						targets: txtBoss,
						delay: 600,
						alpha: 0,
						onComplete: () => {
							recreateLevel();
						}
					});
				}
			});
			isBoss = true;
		}

		function retweenTarget(_ease, _duration, _currentRotation, _arrayTargetRotation) {
			let tRotation = 0;
			if (_ease != 'Linear') {
				tRotation = _currentRotation == _arrayTargetRotation[0] ? _arrayTargetRotation[1] : _arrayTargetRotation[0];
			}
			else {
				tRotation = _currentRotation;
			}
			targetTween = self.tweens.add({
				targets: self.target,
				rotation: tRotation,
				duration: _duration,
				//yoyo: true,
				//repeat: -1,
				onComplete: () => {
					retweenTarget(_ease, _duration, tRotation, _arrayTargetRotation);
				},
				ease: _ease//random
			});
		}
		function resetKnife() {
			knife.setVelocityY(0);
			knife.setPosition(config.width / 2, 940);
			isKnifeFlying = false;
		}
		function spawnStuckKnife() {
			let stuckKnife = self.physics.add.sprite(self.target.x, self.target.y + self.targetDiameter / 2, spriteKey(stringKnifeTexture));
			stuckKnife.body.setSize(30, 30);
			stuckKnife.radianOnTarget = self.target.rotation;
			self.stuckKnives.add(stuckKnife);
			//self.target.rotation += 0.15;
			//emitter.particleTint = particleTint
			emitter.emitParticleAt(self.target.x, self.target.y + self.targetDiameter / 2, 8);

		}
		function knifeCollision(knife, target) {
			if (self.isGameover) return;

			playSound('hit_target', self);
			spawnStuckKnife();
			resetKnife();
			shakeCamera();
			targetKnives--;
			score++;
			scoreText.text = score;
			// let knivesChildren = knives.getChildren();
			// knivesChildren[targetKnives].setTexture('b_knife');
			checkSaveScore();
			if (targetKnives <= 0) {
				targetTween.stop();
				self.targetBreak = true;
				self.target.setScale(0);
				breakTarget(randompickTarget, 720, 600, 0);
				breakTarget(randompickTarget, 0, 600, 90);
				breakTarget(randompickTarget, 0, 20, 180);
				breakTarget(randompickTarget, 720, 20, 270);
				self.physics.world.gravity = { x: 0, y: 300 };
				for (let sKnife of self.stuckKnives.getChildren()) {
					sKnife.body.velocity.y = 100 + Math.random() * 300;
					self.tweens.add({
						targets: sKnife,
						angle: (Math.random() >= 0.5) ? 360 : -360,
						duration: Phaser.Math.Between(2000, 4000),
						repeat: -1,
						ease: 'Sine.easeIn'
					})
				}
				// for (let sKnife of self.stuckKnives.getChildren()) {
				// 	sKnife.body.velocity.y = 100 + Math.random() * 300;
				// 	self.tweens.add({
				// 		targets: sKnife,
				// 		//rotation: (Math.random() >= 0.5) ? Math.PI * 2 : -Math.PI * 2,
				// 		angle: (Math.random() >= 0.5) ? 360 : -360,
				// 		duration: Phaser.Math.Between(1000, 2000),
				// 		repeat: -1,
				// 		ease: 'Sine.easeIn'
				// 	})
				// }
				knife.y = -1000;

				self.time.addEvent({
					delay: 1500,
					callback: () => {
						if (currentLevel % 2 == 0 && currentLevel > 0) {
							showBossMode();
						}
						else {
							recreateLevel();
							isBoss = false;
							//bossMode()
						}
					}
				})
			}
		}
		function stuckKnifeCollision(knife, stuckKnife) {
			// In test mode, just bounce the knife back instead of game over
			if (self.testMode) {
				playSound('hit_knife', self);
				// Bounce knife back to original position
				knife.setVelocity(0, 0);
				knife.setPosition(config.width / 2, 940);
				isKnifeFlying = false;
				return;
			}

			// Normal game over logic
			if (!self.isGameover) {
				playSound('hit_knife', self);
				self.isGameover = true;
				self.physics.world.gravity = { x: 0, y: 300 };
				for (let sKnife of self.stuckKnives.getChildren()) {
					sKnife.body.velocity.y = 100 + Math.random() * 300;
					self.tweens.add({
						targets: sKnife,
						angle: (Math.random() >= 0.5) ? 360 : -360,
						duration: Phaser.Math.Between(2000, 4000),
						repeat: -1,
						ease: 'Sine.easeIn'
					})
				}
				knife.setVisible(false);

				self.time.delayedCall(500, gameOver);
			}
		}
		function bonusCollision(knife, bonus) {
			bonus.destroy();
			score += 5;
			scoreText.text = score;
			checkSaveScore();
		}
		function throwKnife() {
			if (this.state == 'wait' || this.isGameover) return;
			if (!isKnifeFlying) {
				isKnifeFlying = true;
				knife.setVelocityY(-2200);
				let animsKnives = targetKnives - 1;
				if (animsKnives >= 0) {
					let childrenBG = bgKnives.getChildren();
					let childrenKnives = knives.getChildren();
					self.tweens.add({
						targets: [childrenBG[animsKnives], childrenKnives[animsKnives]],
						angle: 180,
						duration: 100,
						onComplete: function (tween, objs) {
							let obj = objs[1];
							obj.setTexture('b_knife');
						}
					})
				}
			}
		}
		function shakeCamera() {
			self.cameras.main.shake(100, 0.01);
		}
		function breakTarget(currentKey, targetMoveX, targetMoveY, angle) {
			playSound('hit_last', self);
			let sprite = self.physics.add.sprite(config.width / 2, 300, spriteKey(currentKey));
			let spriteMask = self.physics.add.sprite(config.width / 2, 300, 'half_circle').setOrigin(0).setVisible(false).setAngle(angle);
			let mask = spriteMask.createBitmapMask();
			sprite.setMask(mask);
			self.tweens.add({
				targets: [sprite, spriteMask],
				//x: targetMoveX,
				//y: targetMoveY,
				angle: Math.random() > 0.5 ? 180 : -180,
				duration: 1200,
				alpha: 0,
				onComplete: function (tween, objs) {
					objs.forEach(obj => {
						obj.destroy();
					})
				}
				//repeat: -1
			});
			spriteMask.body.setEnable(true);
			sprite.body.setEnable(true);
			let velX = Phaser.Math.Between(-5, 5) * 100;
			let velY = Phaser.Math.Between(8, 20) * -10;
			spriteMask.setVelocity(velX, velY);
			sprite.setVelocity(velX, velY);
		}
		function checkSaveScore() {
			if (score > bestscore) {
				bestscore = score;
			}
			if (score >= bestscore) {
				saveData(storageKey, bestscore);
			}
		}
		function gameOver() {
			playSound('level_fail', self);
			self.target.setDepth(0);


			let knivesThrownInLevel = (defaultTargetKnives + currentLevel) - targetKnives;

			self.savedState = {
				score: score - knivesThrownInLevel,
				currentLevel: currentLevel,
				targetKnives: defaultTargetKnives + currentLevel,
				isBoss: isBoss,
				stringKnifeTexture: stringKnifeTexture,
				randompickTarget: randompickTarget,
				knivesThrownInLevel: knivesThrownInLevel,
				scoreAtLevelStart: score - knivesThrownInLevel
			};

			self.continueAvailable = true;




			// ⬇️ Create the array to track popup UI
			self.gameOverElements = [];

			let dark = self.add.rectangle(0, 0, config.width, config.height, 0x000000).setOrigin(0).setInteractive();
			dark.alpha = 0;
			self.tweens.add({
				targets: dark,
				alpha: 0.5,
				duration: 500
			});
			self.gameOverElements.push(dark);

			// Add all other UI elements and push them into the tracking array
			self.gameOverElements.push(self.add.sprite(config.width / 2, config.height / 2, 'popup'));
			self.gameOverElements.push(self.add.sprite(config.width / 2, 390, 'txt_gameover'));
			self.gameOverElements.push(self.add.sprite(config.width / 2, 490, 'bar_score'));
			self.gameOverElements.push(self.add.sprite(config.width / 2, 560, 'bar_best'));

			let scoreTextObj = self.add.text(config.width / 2 + 110, 490, score, {
				fontFamily: 'vanilla',
				fontSize: 28,
				align: 'right',
				color: '#FFFFFF'
			}).setOrigin(1, 0.5).setDepth(1);
			self.gameOverElements.push(scoreTextObj);

			let bestTextObj = self.add.text(config.width / 2 + 110, 560, bestscore, {
				fontFamily: 'vanilla',
				fontSize: 28,
				align: 'right',
				color: '#FFFFFF'
			}).setOrigin(1, 0.5).setDepth(1);
			self.gameOverElements.push(bestTextObj);

			// Create menu and restart buttons and track them
			// Add all buttons
			let menuBtn = createButton(config.width * 0.5 - 100, 620, 'menu', self);
			menuBtn.setScale(0.8);

			let restartBtn = createButton(config.width * 0.5 + 100, 620, 'restart', self);
			restartBtn.setScale(0.8);

			self.gameOverElements.push(menuBtn, restartBtn);

			// Practice button (orange)
			let practiceBtn = self.add.sprite(config.width * 0.5 - 100, 700, 'btn_restart').setInteractive();
			practiceBtn.isButton = true;
			practiceBtn.name = 'practice';
			practiceBtn.setTint(0xFF6600); // Orange
			practiceBtn.setScale(0.8, 1);
			self.gameOverElements.push(practiceBtn);

			// Revive button (gold)
			let continueBtn;
			if (
				self.continueAvailable &&
				localStorage.getItem('mode') === 'main'
			) {
				continueBtn = self.add.sprite(config.width * 0.5 + 100, 700, 'btn_restart').setInteractive();
				continueBtn.isButton = true;
				continueBtn.name = 'revive';
				continueBtn.setScale(0.8, 1);
				continueBtn.setTint(0xFFD700); // Gold
				self.gameOverElements.push(continueBtn);
			}


			let hoverBox = self.add.graphics().setDepth(999).setVisible(false);
			let hoverText = self.add.text(0, 0, '', {
				fontFamily: 'vanilla',
				fontSize: 22,
				color: '#ffff00',
				padding: { x: 10, y: 5 },
				align: 'center'
			}).setOrigin(0.5).setDepth(1000).setVisible(false);

			// Show tooltip with background box
			function showTooltip(text, x, y) {
				hoverText.setText(text).setPosition(x, y);
				const bounds = hoverText.getBounds();
				hoverBox.clear();
				hoverBox.fillStyle(0x000000, 0.8);
				hoverBox.fillRoundedRect(bounds.x - 10, bounds.y - 5, bounds.width + 20, bounds.height + 10, 10);
				hoverBox.setVisible(true);
				hoverText.setVisible(true);
			}

			// Hide tooltip
			function hideTooltip() {
				hoverBox.setVisible(false);
				hoverText.setVisible(false);
			}

			// Helper to get tooltip text based on button
			function getTooltipText(btn) {
				switch (btn) {
					case menuBtn: return 'Back to Menu';
					case restartBtn: return 'Restart Level';
					case practiceBtn: return 'Practice Mode';
					case continueBtn: return 'Revive & Retry';
					default: return '';
				}
			}

			// Setup buttons with tooltip handlers
			[menuBtn, restartBtn, practiceBtn].forEach(btn => {
				btn.setInteractive()
					.on('pointerover', () => showTooltip(getTooltipText(btn), btn.x, btn.y - 50))
					.on('pointerout', hideTooltip)
					.on('pointerdown', hideTooltip); // Hide on click too
			});

			if (continueBtn) {
				continueBtn.setInteractive()
					.on('pointerover', () => showTooltip('Revive & Retry', continueBtn.x, continueBtn.y - 50))
					.on('pointerout', hideTooltip)
					.on('pointerdown', hideTooltip);
			}

			// Also hide tooltip on any pointer down anywhere (optional but good UX)
			self.input.on('pointerdown', () => {
				hideTooltip();
			});


		}

		function startTestMode() {
			// Set test mode flag
			self.testMode = true;

			// Clear game over elements
			if (self.gameOverElements) {
				self.gameOverElements.forEach(el => el.destroy());
				self.gameOverElements = [];
			}

			// Reset game state for test mode
			self.isGameover = false;
			self.targetBreak = false;
			self.state = 'play';

			// Test mode features: unlimited knives, no game over
			targetKnives = 999; // Unlimited knives
			score = 0;
			scoreText.text = score;

			// Reset physics
			self.physics.world.gravity = { x: 0, y: 0 };
			self.tweens.killAll();

			// Clear existing objects
			self.stuckKnives.clear(true, true);
			self.bonusInGame.clear(true, true);

			// Reset target
			self.target.setVisible(true);
			self.target.setScale(1);
			self.target.setRotation(0);

			// Reset knife
			resetKnife();

			// Start rotation
			spawnKnifeTargets();

			// Show test mode indicator
			let testModeText = self.add.text(config.width * 0.5, 50, 'TEST MODE', {
				fontSize: '32px',
				fontFamily: 'vanilla',
				color: '#FF6600',
				stroke: '#000000',
				strokeThickness: 4
			}).setOrigin(0.5);
			testModeText.setDepth(10);

			// Auto-destroy test mode text after 3 seconds
			self.time.delayedCall(3000, () => {
				if (testModeText) testModeText.destroy();
			});
		}

		function reviveGame() {
			if (!self.savedState) return;


			// Clear existing game objects
			self.stuckKnives.clear(true, true);
			self.bonusInGame.clear(true, true);
			self.tweens.killAll();
			self.physics.world.gravity = { x: 0, y: 0 };

			// Reset knife state FIRST
			isKnifeFlying = false;  // Add this crucial line
			resetKnife();

			// Restore state including knives thrown in level
			score = self.savedState.score; // ✅ Remove extra addition
			currentLevel = self.savedState.currentLevel;
			isBoss = self.savedState.isBoss;
			stringKnifeTexture = self.savedState.stringKnifeTexture;
			randompickTarget = self.savedState.randompickTarget;
			targetKnives = self.savedState.targetKnives - self.savedState.knivesThrownInLevel;

			// Reset UI and game state
			scoreText.text = score;
			spawnKnifeTargets();
			self.isGameover = false;
			self.targetBreak = false;
			self.state = 'play';
			self.rotBefore = 0;

			// Properly reset target
			self.target.setTexture(spriteKey(randompickTarget));
			self.target.setScale(1);
			self.target.setRotation(0);
			self.target.setCircle(self.targetDiameter / 2);
			self.target.setVisible(true);
			self.target.setDepth(1);

			// Reset player knife
			knife.setTexture(spriteKey(stringKnifeTexture));
			knife.setVisible(true);
			knife.body.setSize(30, 30);
			knife.setDepth(3);

			// Remove existing collision handlers first to prevent duplicates
			if (self.knifeTargetCollider) {
				self.knifeTargetCollider.destroy();
			}
			if (self.knifeStuckCollider) {
				self.knifeStuckCollider.destroy();
			}
			if (self.knifeBonusCollider) {
				self.knifeBonusCollider.destroy();
			}

			// Re-establish collision handlers
			self.knifeTargetCollider = self.physics.add.overlap(knife, self.target, knifeCollision, null, self);
			self.knifeStuckCollider = self.physics.add.overlap(knife, self.stuckKnives, stuckKnifeCollision, null, self);
			self.knifeBonusCollider = self.physics.add.overlap(knife, self.bonusInGame, bonusCollision, null, self);

			score = parseInt(localStorage.getItem('levelStartScore')) || 0;
			scoreText.text = score;

			currentLevel = self.savedState.currentLevel - 1; // ✅ Because recreateLevel does currentLevel++

			stringKnifeTexture = self.savedState.stringKnifeTexture;
			randompickTarget = self.savedState.randompickTarget;
			isBoss = self.savedState.isBoss;

			recreateLevel();

			// Clean up game over UI
			if (self.gameOverElements) {
				self.gameOverElements.forEach(el => el.destroy());
				self.gameOverElements = [];
			}

			self.savedState = null;
			self.continueAvailable = false;
		}



	}
}
localStorage.removeItem('levelStartScore');
var config = {
	type: Phaser.AUTO,
	width: 720,
	height: 1080,
	backgroundColor: '#000000',
	scale: {
		mode: Phaser.Scale.FIT,
		parent: 'game_content',
		autoCenter: Phaser.Scale.CENTER_BOTH,
	},
	physics: {
		default: 'arcade',
		arcade: {
			debug: false,
		}
	},
	scene: [Boot, Load, Menu, Game],
}
var game = new Phaser.Game(config);