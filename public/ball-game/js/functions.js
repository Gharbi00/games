/// CUSTOM FUCNTIONS
function collisionAABB(rect1, rect2){
	if (rect1.x < rect2.x + rect2.width &&
	   rect1.x + rect1.width > rect2.x &&
	   rect1.y < rect2.y + rect2.height &&
	   rect1.y + rect1.height > rect2.y) {
		return true;
	}else{
		return false;
	}
}

function initGame(){	
	isMobile = mobileAndTabletCheck();
	
	let checkMainMusic = new Audio;

	checkMainMusic.addEventListener('canplaythrough', (event) => {
		initStartGame();
	});
	
	checkMainMusic.addEventListener('error', function failed(e){
		console.log("COULD NOT LOAD AUDIO, FORCE START");
		// FORCE GAME 
		initStartGame();
	});
	  
	checkMainMusic.src = "music/mainMusic.mp3";

	checkMainMusic.load(); 
}

function initStartGame(){
	snd.mainMusic.playLoop();
	
	gameLoaded = true;

	loadGame();
	
	assetsCor();

	gameState = "menu";	
}

function startGame(){
	if(!gameStarted){
		if(!snd.mainMusic.playing) snd.mainMusic.playLoop();
		if(snd.button) snd.button.play();
		gameStarted = true;
		spr.play.visible = false;
	}
}


function saveGame(){
	localStorage[localStoragePrefixName+"_bestScore"] = bestScore;
}

function loadGame(){
	if(typeof localStorage[localStoragePrefixName+"_bestScore"]!="undefined"){
		bestScore = localStorage[localStoragePrefixName+"_bestScore"];
	}
}

function assetsCor(){
	// SET OBJECTS POSITION X/Y 
	if(gameStarted) gameStarted = false, spr.play.visible = true;
	
	if(gameLoaded){	
		spr.play.x = width/2-spr.play.width/2;
		spr.play.y = height/2-spr.play.height/2+20;
		
		spr.fullscreen.x = width - spr.fullscreen.width - 40;
		spr.fullscreen.y = 15;	

		spr.sound_on.x = spr.fullscreen.x - spr.sound_on.width + 5;
		spr.sound_on.y = 15;	

		spr.language.x = spr.sound_on.x - spr.language.width + 5;
		spr.language.y = 15;
		
		if(playerBall) Composite.remove(engine.world, playerBall);
		if(ground) Composite.remove(engine.world, ground);
		if(leftWall) Composite.remove(engine.world, leftWall);
		if(rightWall) Composite.remove(engine.world, rightWall);
	
		leftWall = Bodies.rectangle(0, height, wallSize, height * 4, { isStatic: true, label: 'leftWall' });
		rightWall = Bodies.rectangle(width, height, wallSize, height * 4, { isStatic: true, label: 'rightWall' });
		ground = Bodies.rectangle(width/2, height+(wallSize*10)/2-wallSize/2, width, wallSize*10, { isStatic: true, label: "ground"});
		
		playerBall = Bodies.circle(width/2, height/2-100, 56, {
			friction: 0.5,
			restitution: 0.8,
			isStatic: true,
			label: "ball",
			render: {
				sprite: {
					texture: "ball-game/img/ball.png",
					xScale: 0.5, 
					yScale: 0.5
				}
			}
		});
		
		Composite.add(engine.world, [playerBall, ground, rightWall, leftWall]);
	}
}

function mt_rand(minimum, maximum) {
	minimum = parseInt(minimum, 10);
	maximum = parseInt(maximum, 10);
 
	return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function resizeHandler() {
	// SCALE GAME FOR ALL RESOLUTIONS
	var w = window.innerWidth; //window.screen.availWidth; //window.innerWidth;
	var h = window.innerHeight; //window.screen.availHeight; //window.innerHeight;
	var scale = Math.min(w / baseWidth, h / baseHeight);
	
	gameCanvas.setAttribute('style',
		'transform: scale(' + scale + ');' +
		'transform-origin: top left; border:0px red solid;'
	);
	
	width = w / scale;
	height = h / scale;
	
	gameCanvas.width = width;
	gameCanvas.height = height;

	assetsCor();
}

function loaderFiles(){
	for(let a = 0; a<assets["graphic"].length; a++){
		loadImg({ src : assets["graphic"][a].url, maxSeconds : 10 }, function(status) {
			
		if(status.err) {
				// HANDLE ERROR
				loadWarrning = status.err+": "+status.img.src;
				return;
			}
	
			spr[assets["graphic"][a].name] = new Sprite();
				spr[assets["graphic"][a].name].width = status.img.width; 
				spr[assets["graphic"][a].name].height = status.img.height; 
				spr[assets["graphic"][a].name].x = assets["graphic"][a].x || 0;
				spr[assets["graphic"][a].name].y = assets["graphic"][a].y || 0;
				spr[assets["graphic"][a].name].clickable = assets["graphic"][a].clickable || false;
				spr[assets["graphic"][a].name].file = status; 
				spr[assets["graphic"][a].name].name = assets["graphic"][a].name; 
				spr[assets["graphic"][a].name].type = assets["graphic"][a].type; 
				spr[assets["graphic"][a].name].visible = assets["graphic"][a].visible; 
				
			loadedFiles++;
			
			if(loadedFiles>=allImages){
			
				setTimeout(function(){
					for(let a = 0; a<assets["audio"].length; a++){
						snd[assets["audio"][a].name] = new Sound();
						snd[assets["audio"][a].name].audio = new Audio;
						snd[assets["audio"][a].name].audio.src = assets["audio"][a].url;
					}
					
					initGame();
					
				},1000);
			}
		}); 
	}
}

function toggleSounds(){
	gameSounds = !gameSounds;
	
	if(!gameSounds){
		spr.sound_on.file.img.src="ball-game/img/sound_off.png";
		snd.mainMusic.stop();
	}else{
		spr.sound_on.file.img.src="ball-game/img/sound_on.png";
		snd.mainMusic.play();
		if(snd.button) snd.button.play();
	}
}

function shareButton(text){
	window.open("https://twitter.com/intent/tweet?text="+text, "_blank");
}

function loadImg(options, callback) {
	let seconds = 0,
		maxSeconds = 10,
		complete = false,
		done = false;

	if (options.maxSeconds) {
		maxSeconds = options.maxSeconds;
	}

	function tryImage() {
		if (done) { return; }
			if (seconds >= maxSeconds) {
				callback({ err: 'timeout' });
				done = true;
				return;
			}
		if (complete && img.complete) {
			if (img.width && img.height) {
				callback({ img: img });
				done = true;
				return;
			}
			callback({ img: img, err: 'File not found'});
			done = true;
			return;
		} else if (img.complete) {
			complete = true;
		}
		seconds++;
		
		callback.tryImage = setTimeout(tryImage, 1000); 
	}
	let img = new Image();
		img.onload = tryImage();
		img.src = options.src;
		tryImage();
}

function getFirstBrowserLanguage() {
    var nav = window.navigator,
    browserLanguagePropertyKeys = ['language', 'browserLanguage', 'systemLanguage', 'userLanguage'],
    i,
    language;
	
    // GET LANGAUGES
    if (Array.isArray(nav.languages)) {
		
      for (i = 0; i < nav.languages.length; i++) {
        language = nav.languages[i];

        if (language && language.length) {
			if(language=="pt-BR" || language=="pt-PT" || language=="zh-CN"){
				return language.toLowerCase().replace("-", "_");
			}else{
				// DZIWNE ale gdy uruchamiam crhome bez cross origin to mam pl-PL a normalna przegladarka ma samo "pl"
				if(language.length>2){
					return language.slice(0,-3);
				}else{
					return language;
				}
			}
        }
      }
    }

    for (i = 0; i < browserLanguagePropertyKeys.length; i++) {
      language = nav[browserLanguagePropertyKeys[i]];
      if (language && language.length) {
        return language.slice(0,-3);
      }
    }
	// DEFAULT RETURN ENGLISH (EN)
    return "en";
};

// TRANSLATION 
function getLang(text){
	let getLangSub = langCur;
	if(typeof lang[getLangSub]!="undefined"){
		if(typeof lang[getLangSub][text] != "undefined"){
			return lang[getLangSub][text];
		}else{
			return "Error translate: "+text;
		}
	}else{
		return "Error translate not found: "+text;
	}
}

// CHANGE LANGUAGE
function changeLanguage(){
	langInd++;

	if(langInd>langAvai.length-1){
		langInd = 0;
	}

	langCur = langAvai[langInd];

	localStorage[localStoragePrefixName+"_langCur"] = langCur;
}

function loadLanguageFiles(){
	for(let x in lang){
		langAvai.push(x);
	}
	
	langAvai.sort();
}

function Sprite(){
	this.x = 0;
	this.y = 0;
	this.width = 0;
	this.height = 0;
	this.name = null;
	this.file = null;
	this.type = null;
	this.frame = 0;
	this.frameMaxTime = 59;
	this.frameTime = 0;
	this.rotation = 0;
	this.angle = 0;
	this.centerX = 0;
	this.centerY = 0;
	this.shadowOffsetX = 0;
	this.shadowOffsetY = 0;
	
	this.render = function(){
		
	};
	
	this.update = function(){

	};
}
  
function setLanguageGame(){
	let getLang = getFirstBrowserLanguage();
	
	if( localStorage[localStoragePrefixName+"_langCur"] ){
		langCur = localStorage[localStoragePrefixName+"_langCur"];
	}else if(typeof lang[getLang]!="undefined"){
		langCur = getLang;
	}
	
	langInd = langAvai.indexOf(langCur);
}

function toggleFullScreen() {
  if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}

window.mobileAndTabletCheck = function() {
	let check = false;
	(function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
	return check;
};

function mouseControl(){
	// Check for some other devices like Microsoft surface, Nexus hub (max) etc. (Force detect 100%)
	// TODO: in next updates I will move this function to window.mobileAndTabletCheck and rename to window.touchDevicesCheck 
	if(!isMobile){
		if(checkTouchDevice()){
			isMobile = true;
		}
	}
	
	for(let x in spr){
		if(spr[x].clickable){
			if(collisionAABB(mouse, spr[x]) && spr[x].visible){
				if(snd.button) snd.button.play();
				
				switch(x){
					case ('play'):
						startGame();
					break;
					
					case ('share'):
						shareButton( score+" - "+getLang("share")+" "+gameTitle);
					break;
					
					case ('fullscreen'):
						toggleFullScreen();
					break;
					
					case ('sound_on'):
						toggleSounds();
					break;
					
					case ('language'):
						changeLanguage();
					break;
					
					case ('left_control'):
						mouse.dir="left";
						player.speedX = -player.maxSpeed, player.dir="left";
					break;
					
					case ('right_control'):
						mouse.dir="right";
						player.speedX = player.maxSpeed, player.dir="right";
					break;
				}
			}
		}
	}
}

function mouseMove(event){
	let rect = gameCanvas.getBoundingClientRect(), // size of element
		scaleX = width / rect.width,    // relationship bitmap element for X
		scaleY = height / rect.height;  // relationship bitmap element for Y

	let getClient = {x:0, y: 0};
	
	if(event.type=="mousemove"){
		mouse.x = (event.clientX - rect.left) * scaleX;   // scale mouse coordinates after they have
		mouse.y = (event.clientY - rect.top) * scaleY;     // been adjusted to be relative to element
		
		mouse.pageX = event.pageX;
		mouse.pageY = event.pageY;
	}

	// TOUCH 
	if(event.type=="touchmove" || event.type=="touchstart" || event.type=="touchend"){
		if(gameLoaded){
			for(let c = 0; c<event.touches.length; c++){
				if(typeof event.touches[c] !="undefined"){
					getClient.x = event.touches[c].pageX;
					getClient.y = event.touches[c].pageY;
					
					// SIMULATE THE MOUSE (I don't need to duplicate the code for touch and mouse controls)
					mouse.x = (getClient.x - rect.left) * scaleX;
					mouse.y = (getClient.y - rect.top) * scaleY; 
					
					touches[c] = {
						x : (getClient.x - rect.left) * scaleX,
						y : (getClient.y - rect.top) * scaleY,
						
					};

					if(!touches[c].touched){
						touches[c].startX = touches[c].x;
						touches[c].startY = touches[c].y;
						touches[c].touched = true;
					}
				}
			}
		}
	}
}

function checkTouchDevice() {
	return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0));
}