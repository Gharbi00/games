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
    'infur-bird/js/util.js',
    'infur-bird/js/box2d-plugin-full.js',

    'infur-bird/js/states/BootState.js',
    'infur-bird/js/states/PreloadState.js',
    'infur-bird/js/states/MainMenuState.js',
    'infur-bird/js/states/GameState.js',
    'infur-bird/js/main.js',

    'infur-bird/js/classes/util/Orientation.js',
    'infur-bird/js/classes/util/Storage.js',
    'infur-bird/js/classes/util/AudioController.js',
    'infur-bird/js/components/AudioSwitch.js',

    'infur-bird/js/classes/Bird.js',
    'infur-bird/js/classes/Coin.js',
    'infur-bird/js/classes/Spawner.js',
    'infur-bird/js/classes/GameOver.js',
    'infur-bird/js/classes/obstacles/Ground.js',
    'infur-bird/js/classes/obstacles/RotatingSpikes.js',
    'infur-bird/js/classes/obstacles/Trap.js',
    'infur-bird/js/classes/obstacles/Pipe.js',
    'infur-bird/js/classes/obstacles/Bee.js',
    'infur-bird/js/classes/obstacles/Bomb.js',
];

loadScriptsSync(scripts);