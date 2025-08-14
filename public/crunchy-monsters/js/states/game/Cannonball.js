Cannonball = function(game, x, y) {
    Phaser.Sprite.call(this, game, x, y, 'cannonball');
    
    this.anchor.setTo(0.5);
    game.physics.arcade.enable(this);
    this.body.setCircle(this.width / 2);
    
    this.obj = {
        'velocityMax': 1200,
        'damage': 1
    }
    
    game.add.existing(this);
    balls.add(this);
};

Cannonball.prototype = Object.create(Phaser.Sprite.prototype);
Cannonball.prototype.constructor = Cannonball;

Cannonball.prototype.update = function() {
    // destroy if out of bounds
    if ((this.x > game.world.width + this.width / 2) || (this.y > game.world.height + this.height / 2)) {
        this.destroy();
    }
    
    // roll the ball
    this.angle += 20;
    
    // collide with ground
    game.physics.arcade.collide(ground, balls, onBallHitGround);
    
    // collide with monster
    game.physics.arcade.collide(monsters, balls, onBallHitMonster);
}

// when ball hits ground
function onBallHitGround(ground, ball) {
    emitterDust.x = ball.x;
    emitterDust.y = ball.y;
    emitterDust.start(true, 2000, null, 10);
    
    sndPop.play();
    
    balls.remove(ball);
    ball.kill();
}

// when ball hits monster
function onBallHitMonster(monster, ball) {
    balls.remove(ball);
    ball.kill();
    monster.getHit(ball.obj.damage);
}