// MATTER.JS VARIABLES
let Engine = Matter.Engine,
    Render = Matter.Render,
    World = Matter.World,
    Bodies = Matter.Bodies;
	MouseConstraint = Matter.MouseConstraint,
	Mouse = Matter.Mouse;
	Body = Matter.Body;
	Events = Matter.Events;
	Runner = Matter.Runner;
	Composite = Matter.Composite;
// MATTER ENGINE
let engine = Engine.create();
	engine.world.gravity.y = 5.7;

// MATTER RENDER (need for mouse/touch)
let render = Render.create({
    element: document.body,
    canvas: gameCanvas,
    engine: engine,
    options: {
        width: baseWidth,
        height: baseHeight,
        wireframes: false,
        background: 'transparent'
    }
});	

// OBJECTS
let wallSize = 80; // 80
let ground = false;
let leftWall = false;
let rightWall = false;
let playerBall = false;

var mouseMATTER = Mouse.create(render.canvas);
	mouseConstraint = MouseConstraint.create(engine, {mouse: mouseMATTER});

Events.on(mouseConstraint, "mousedown", function(event) {
	// TAP THE BALL
	let rect = gameCanvas.getBoundingClientRect(), 
		scaleX = width / rect.width,    
		scaleY = height / rect.height;  
	
	mouseMATTER.scale.x = scaleX;
	mouseMATTER.scale.y = scaleY;

	let x, y, ball = mouseConstraint.body;
	
	// IF THE GAME HAS STARTED DETECT A COLLISION AFTER CLICK/TAP (MOUSE CURSOR/TOUCH AND BALL)
	if(gameStarted){	
		//if (typeof ball == 'undefined' || ball == null) return;
		//if (ball.label == 'Rectangle Body') return;
		
		if( !(typeof ball == "undefined" || ball == null) ){
			if (ball.label == 'ball'){
				if(tapInfo) tapInfo = false;
				
				if(snd.ball) snd.ball.play();
				
				score++;
				
				Body.setStatic(ball, false);

				Body.setVelocity(ball, {x: ball.velocity.x, y: 0});

				x = (ball.position.x - event.mouse.mousedownPosition.x) / 50

				Body.applyForce(ball, {x: ball.position.x, y: ball.position.y}, {x, y: -1});
				Body.setAngularVelocity(ball, x / 35);
			}
		}
	}
});

Events.on(engine, 'collisionStart', function(event) {	
	// IF THE GAME HAS STARTED DETECT A COLLISION WITH FLOOR 
	if(gameStarted){
		for(let b = 0; b<event.pairs.length; b++){
			let pair = event.pairs[b];
			
			// CHECK IF THE BALL HITS THE GROUND
			if ( pair.bodyA.label == 'ball' && pair.bodyB.label == 'ground' || pair.bodyA.label == 'ground' && pair.bodyB.label == 'ball') {

				// PLAY SOUND
				if(snd.ball) snd.ball.play();
				
				// CHECK BEST SCORE
				if(score>bestScore){
					// SAVE RESULT 
					bestScore = score;
					saveGame();
				}
				// AND RESET A "GAME"
				score = 0;
			}
		}
	}
});

// Gravity calculation
//Runner.run(engine);