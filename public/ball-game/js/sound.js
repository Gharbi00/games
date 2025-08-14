function Sound(){
	this.played = false;
	this.action = false;
	
	this.playLoop = function(){
		if(gameSounds){
			this.audio.play();
			this.played = true;
			this.audio.addEventListener('timeupdate', function(){
				var buffer = .44
				if(this.currentTime > this.duration - buffer){
					this.currentTime = 0
					this.play()
				}
			});
		}
	}
	
	this.play = function(){
		if(gameSounds){
			this.audio.currentTime = 0;
			var playPromise = this.audio.play();

			// In browsers that don’t yet support this functionality,
			// playPromise won’t be defined.
			if (playPromise !== undefined) {
			  playPromise.then(function() {
				// Automatic playback started!
			  }).catch(function(error) {
				// Automatic playback failed.
				// Show a UI element to let the user manually start playback.
			  });
			}
		}
	}
	
	this.stop = function(){
		this.audio.pause();
		this.audio.currentTime = 0;
		this.played = false;
	}
}