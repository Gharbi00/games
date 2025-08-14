Monster = function(game, type) {
    var monsterData = game.cache.getJSON('monsterData')[type];
    
    var xx = 1380;
    if (monsterData.flying) {
        yy = game.rnd.integerInRange(350, 500);
    } else {
        yy = ground.y - 90;
    }
    
    Phaser.Sprite.call(this, game, xx, yy, monsterData.sprite);
    
    this.anims = {
        'walk': this.animations.add('walk')
    };
    
    this.obj = {
        'alive': true,
        'speed': monsterData.speed,
        'health': monsterData.health,
        'flying': monsterData.flying,
        'jumping': monsterData.jumping,
        'waving': monsterData.waving,
        'worm': monsterData.worm,
        'teleport': monsterData.teleport
    };
    
    if (this.obj.waving) {
        this.obj.baseY = this.y;
        this.obj.waveDir = -1;   
    }

    if (this.obj.worm) {
        game.time.events.add(4000, this.burrow, this);
    }
    
    if (this.obj.teleport) {
        game.time.events.add(3000, this.teleport, this);
    }    
    
    this.anchor.setTo(0.5);
    this.anims.walk.play(10, true);
    game.add.existing(this);
    
    monsters.add(this);
    this.body.allowGravity = (monsterData.flying) ? false : true;    
    this.body.mass = 1000;
}

Monster.prototype = Object.create(Phaser.Sprite.prototype);
Monster.prototype.constructor = Monster;

Monster.prototype.update = function () {
    // move monster
    
    this.x -= this.obj.speed;
    
    game.physics.arcade.collide(ground, monsters);

    if (this.obj.jumping && this.obj.alive) {
        if (this.body.touching.down) {
            this.body.velocity.x = -150;
            this.body.velocity.y = -300;
        }
    }  
    
    if (this.obj.waving) {
        this.y += this.obj.waveDir;
        if (Math.abs(this.y - this.obj.baseY) > 100) this.obj.waveDir *= -1;
    }
    
    // destroy if out of bounds
    if (!this.obj.alive && this.y > game.world.height + this.height) {
        spawner.decreaseAliveCount();
        this.destroy();
    }
    
    // damage crunchy :'(
    if ((this.obj.alive) && (this.x < -this.width)) {
        if (crunchy.obj.health > 0) {
            crunchy.damage();
            spawner.decreaseAliveCount();
            
        }
        this.destroy();
    }
}

Monster.prototype.getHit = function (damage) {
    if (this.obj.alive) {
        this.obj.health -= damage;
        if (this.obj.health <= 0) {
            this.obj.alive = false;
            this.body.immovable = true;
            this.body.velocity.y = - 200;
            this.angle = 180;
            this.body.allowGravity = true;
            this.body.velocity.x = 0;
        }
        emitter.x = this.x;
        emitter.y = this.y;
        emitter.start(true, 2000, null, 10);
        
        sndHit.play();
    }
}

Monster.prototype.burrow = function() {
    if (this.obj.alive) {
        this.x -= game.rnd.integerInRange(240, 320);
        game.time.events.add(4000, this.burrow, this);
    }
}

Monster.prototype.teleport = function() {
    if (this.obj.alive) {
        this.x -= game.rnd.integerInRange(180, 260);
        this.y += game.rnd.integerInRange(-150, 150);
        this.y = Phaser.Math.clamp(this.y, 100, game.world.height - 150);
        game.time.events.add(3000, this.teleport, this);
    }
}