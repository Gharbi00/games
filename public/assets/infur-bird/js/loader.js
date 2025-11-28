var loadScriptsSync = function (scripts) {
    if (scripts.length === 0) return game.state.start('BootState'); ;
    var path = scripts.shift();
    var js = document.createElement('script');
    js.async = true;
    js.onload = function(){
        loadScriptsSync(scripts);
    }
    js.src = path;
    document.head.appendChild(js);
}
var scripts = [
    'assets/infur-bird/js/util.js',
    'assets/infur-bird/js/box2d-plugin-full.js',

    'assets/infur-bird/js/states/BootState.js',
    'assets/infur-bird/js/states/PreloadState.js',
    'assets/infur-bird/js/states/MainMenuState.js',
    'assets/infur-bird/js/states/GameState.js',
    'assets/infur-bird/js/main.js',

    'assets/infur-bird/js/classes/util/Orientation.js',
    'assets/infur-bird/js/classes/util/Storage.js',
    'assets/infur-bird/js/classes/util/AudioController.js',
    'assets/infur-bird/js/components/AudioSwitch.js',

    'assets/infur-bird/js/classes/Bird.js',
    'assets/infur-bird/js/classes/Coin.js',
    'assets/infur-bird/js/classes/Spawner.js',
    'assets/infur-bird/js/classes/GameOver.js',
    'assets/infur-bird/js/classes/obstacles/Ground.js',
    'assets/infur-bird/js/classes/obstacles/RotatingSpikes.js',
    'assets/infur-bird/js/classes/obstacles/Trap.js',
    'assets/infur-bird/js/classes/obstacles/Pipe.js',
    'assets/infur-bird/js/classes/obstacles/Bee.js',
    'assets/infur-bird/js/classes/obstacles/Bomb.js',
];

loadScriptsSync(scripts);