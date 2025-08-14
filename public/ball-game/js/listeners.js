/// LISTENERS
window.addEventListener("contextmenu", function(event){
	event.preventDefault();
});

// MOUSE  
window.addEventListener("mousemove", function(event){
	if(!isMobile) mouseMove(event);
});

window.addEventListener("mouseup", function(event){	
	if(!isMobile) mouseControl(); // JS->FUCNTIONS.JS
});

// TOUCH CONTROLS 
window.addEventListener("touchmove", function(){
	mouseMove(event);
});

window.addEventListener("touchstart", function(event){
	mouseMove(event); // JS->FUCNTIONS.JS
	
	if(snd.ball) snd.ball.play();
	
	userTouchedScreen = true;
});

window.addEventListener("touchend", function(event){
	mouseMove(event), mouseControl(); // JS->FUCNTIONS.JS
			
	// remove touches
	for(let e = 0; e<touches.length; e++){
		if(touches[e].touched){
			touches[e].touched = false;
		}
	}
	
	userTouchedScreen = false;
});

// RESIZE GAME (SCALE ETC.)
window.addEventListener('resize', resizeHandler);

// STOP MUSIC
window.addEventListener("visibilitychange", function() {
	if(document.visibilityState=="hidden"){
		if(typeof snd.mainMusic!="undefined") snd.mainMusic.stop();
	}else if(document.visibilityState=="visible"){
		if(typeof snd.mainMusic!="undefined") snd.mainMusic.play();
	}
}, false);

// LOAD GAME IF PAGE/DOCUMENT IS READY 
window.addEventListener('load', (event) => {
	loadLanguageFiles();
	setLanguageGame();
	document.title = gameTitle;
	resizeHandler();
	loaderFiles();
	console.log('Page is fully loaded');
});	