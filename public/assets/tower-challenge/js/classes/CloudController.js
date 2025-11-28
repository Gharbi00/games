var CloudController = function() {
    this.clouds = ['cloud_0', 'cloud_1', 'cloud_2'];

    for (var i = 0; i < irandom_range(4, 6); i++) {
        var cloud = game.add.image(irandom_range(0, game.world.width), irandom_range(game.world.height, game.world.height + 20), 'atlas', randomArrayItem(this.clouds));
        cloud.anchor.setTo(0.5);
        game.add.tween(cloud).to({x: String(game.world.width)}, irandom_range(30000, 40000), 'Linear', true).onComplete.add(function(){
            cloud.destroy();
        }, this);
        game.groups.ground.add(cloud);
    }

    game.time.events.add(irandom_range(1000, 6000), this.spawnCloud, this);
}

CloudController.prototype.spawnCloud = function() {
    var cloud = game.add.image(-100, irandom_range(game.world.height, game.world.height + 20), 'atlas', randomArrayItem(this.clouds));
    cloud.anchor.setTo(0.5);
    game.add.tween(cloud).to({x: String(game.world.width+300)}, irandom_range(30000, 40000), 'Linear', true).onComplete.add(function(){
        cloud.destroy();
    }, this);

    game.groups.ground.add(cloud);

    game.time.events.add(irandom_range(1000, 6000), this.spawnCloud, this);
}