// GAME BASE SIZE
let baseWidth = 1024;
let baseHeight = 768;
// DO NOT MODIFY
let width = 0;
let height = 0;
// MAIN VARIABLES
let tapInfo = true;
let ctx = gameCanvas.getContext('2d');
let gameOver = false;
let gameState = "menu";
let gameStarted = false;
let waitForRestart = 30;
let localStoragePrefixName = "kick_the_soccer_ball";
let gameSounds = true;
let nameFont = "OtomanopeeOne"; // FONT NAME (check documentation, You can use system fonts like Tahoma etc.)
let gameSettings = {backgroundColor: false, fontColorLoading: "#FFFFFF", touchColor: "#FFF", fontColorLoadingError: "#ff0000", touchMeColor: "rgba(255,255,255,0.6)", fontColorMenu: "#000000", scoreColor: "rgba(255,255,255,0.6)", scoreBestColor: "rgba(255,255,255,1)"}; // FOR EXAMPLE CHANGE backgroundColor = false to backgroundColor = #000000; (check documentation)
let isMobile = false;
// TOUCHES
let userTouchedScreen = false;
let touches = [];
// GAME 
let bestScore = 0;
let score = 0;
// LANGAUGES
let langCur = "en";
let lang = {};
let langSelect = false;
let langInd = 0;
let langAvai = [];
// FPS LIMIT
let then = Date.now();
let maxFPS = 60;
let interval = 1000/maxFPS;
let fpsNoLimit = false;
// TITLE GAME FOR BROWSER TAB NAME
let gameTitle = "Kick the soccer ball".toUpperCase();
// LOADER
let loadedFiles = 0;
let allImages = assets["graphic"].length;
let loadWarrning = "";
let gameLoaded = false;
let snd = {};
let spr = {};
// MOUSE
let mouse = {x: 0, y: 0, width: 1, height: 1, dir: false};

// MAIN GAME LOOP (self-executing loop/anonymous function)
(function mainLoop() {	
	let now = Date.now();
	let delta = now - then;
		
	if (delta > interval || fpsNoLimit) {
		then = now - (delta % interval);
		
		// CLEAR GAME (draw background or clear and use CSS background game_patch\css\main.css)
		if( gameSettings.backgroundColor){
			ctx.fillStyle = gameSettings.backgroundColor;
			ctx.fillRect(0,0,width,height);
		}else{
			ctx.clearRect(0,0,width,height);
		}
		
		// SET FONT SIZE AND TYPE
		ctx.font = "30px "+nameFont;
		
		// IF GAMES IS NOT LOADED (IMAGES, SOUNDS ETC.)
		if(!gameLoaded){ 
			// DISPLAY BAR LOADING
			var text = getLang("loading")+": "+Math.round(loadedFiles/allImages*100)+"%";
			var widthText = ctx.measureText(text).width;
			ctx.fillStyle = gameSettings.fontColorLoading;
			ctx.fillText(text, width/2-widthText/2, height/2+35/2);	

			if(loadWarrning){
				ctx.save();
				ctx.font = "14px "+nameFont;
				ctx.fillStyle = gameSettings.fontColorLoadingError;
				var widthText = ctx.measureText(loadWarrning).width;
				ctx.fillText(loadWarrning, width/2-widthText/2, height/2+45);	
				ctx.restore();
			}
		}else{
			// GAME IS NOW LOADED (ALL IMAGES, SOUNDS ETC.)
			// TIME FOR DRAW A GAME (UPDATE & RENDER) 
			
			/*!
			*
			* START UPDATE LOGIC
			*
			*/	
				// NOTHING HERE. MATTER.JS MOST OF WORK. CHECK FILE "js/physics.js" IF YOU WANT MODIFY GRAVITY, BALL FRICTION ETC.
				Engine.update(engine);
			/*!
			*
			* END UPDATE LOGIC 
			*
			*/
			
			///* ====================================== *///
			
			/*!
			*
			* START RENDER
			*
			*/
			
			if(gameStarted){
				// DRAW GAME		
				let scaleX = 0.5;
				let scaleY = 0.5;

				ctx.save();
				ctx.translate(playerBall.position.x, playerBall.position.y);
				ctx.rotate(playerBall.angle);
				ctx.drawImage(spr.ball.file.img, -(scaleY*(spr.ball.height/2)), -(scaleY*(spr.ball.height/2)), spr.ball.width/2, spr.ball.height/2);
				ctx.restore();

				// FLOOR AND WALLs
				let marginTop = 10; // I DRAW RECT (+LINE DASH), SO I NEED HIDE TOP
				ctx.strokeStyle  = "#FFF";
				ctx.setLineDash([6]);
				ctx.strokeRect(wallSize/2, -marginTop, width-wallSize, height-wallSize/2+marginTop);

				if(tapInfo){
					ctx.drawImage(spr.tap.file.img, playerBall.position.x, playerBall.position.y);
				}

				// CURRENT SCORE
				let text = getLang("score")+": "+score;
				let textWidth = ctx.measureText(text).width;
				ctx.fillStyle = "#FFF";

				ctx.fillText(text, width/2-textWidth/2, parseInt(ctx.font)+10);	

				// BEST SCORE
				let text2 = getLang("best_score")+": "+bestScore;
				let textWidth2 = ctx.measureText(text2).width;
				ctx.fillStyle = "#FFF";
				ctx.fillText(text2, width/2-textWidth2/2, parseInt(ctx.font)+40);
				
				// DEBUG TOUCHES DRAW
				/*ctx.save();
					ctx.strokeStyle  = gameSettings.touchColor;
					ctx.lineWidth = 10;
					let radius = 100;
					for(let e = 0; e<touches.length; e++){
						if(touches[e].touched){
							ctx.beginPath();
							ctx.arc(touches[e].x-radius/4, touches[e].y-radius/4, radius, 0, 2 * Math.PI);
							ctx.stroke();
							ctx.closePath();
							score = e+1;
						}
					}
				ctx.restore();*/
				
				// DEBUG MATTER.JS
				/*var bodies = Composite.allBodies(engine.world);
				
				//start drawing a objects
				ctx.beginPath();
				for (var i = 0; i < bodies.length; i += 1) {
					var vertices = bodies[i].vertices;
					ctx.moveTo(vertices[0].x, vertices[0].y);
					for (var j = 1; j < vertices.length; j += 1) {
						ctx.lineTo(vertices[j].x, vertices[j].y);
					}
					ctx.lineTo(vertices[0].x, vertices[0].y);
				}
				ctx.lineWidth = 1;
				ctx.strokeStyle = '#ff0000';
				ctx.stroke();
				ctx.fillStyle='rgba(255,0,0,0.35).5)';
				ctx.fill();*/
				
			/*!
			*
			* END RENDER 
			*
			*/
			}else{
				ctx.font = "50px "+nameFont;
				let text = gameTitle;
				let textWidth = ctx.measureText(text).width;
				ctx.fillStyle = "#FFF";
				
				ctx.fillText(text, width/2-textWidth/2, height/2-(parseInt(ctx.font)+50));	

				ctx.drawImage(spr.play.file.img, spr.play.x, spr.play.y);
			}
			
			// GUI				
			// BUTTONS 
			if(spr.fullscreen.visible){
				ctx.drawImage(spr.fullscreen.file.img, spr.fullscreen.x, spr.fullscreen.y);
			}			
			if(spr.sound_on.visible){
				ctx.drawImage(spr.sound_on.file.img, spr.sound_on.x, spr.sound_on.y);
			}			
			if(spr.language.visible){
				ctx.drawImage(spr.language.file.img, spr.language.x, spr.language.y);
				ctx.save();
				ctx.font = "28px "+nameFont;
				ctx.fillStyle = gameSettings.fontColorMenu;
				let textLang = langCur.toUpperCase();
				var widthText = ctx.measureText(textLang).width;
				ctx.fillText(textLang, spr.language.x+spr.language.width/2-widthText/2, spr.language.y+spr.language.height/2+ parseInt(ctx.font)/2.9);
				ctx.restore();
			}
		}
	}
	
	// LOOP ANIMATION (mainLoop)
	requestAnimationFrame( mainLoop );
})();