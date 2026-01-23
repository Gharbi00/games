var $jscomp = $jscomp || {};
$jscomp.scope = {};
$jscomp.ASSUME_ES5 = !1;
$jscomp.ASSUME_NO_NATIVE_MAP = !1;
$jscomp.ASSUME_NO_NATIVE_SET = !1;
$jscomp.SIMPLE_FROUND_POLYFILL = !1;
$jscomp.objectCreate =
  $jscomp.ASSUME_ES5 || "function" == typeof Object.create
    ? Object.create
    : function (b) {
        var c = function () {};
        c.prototype = b;
        return new c();
      };
$jscomp.underscoreProtoCanBeSet = function () {
  var b = { a: !0 },
    c = {};
  try {
    return (c.__proto__ = b), c.a;
  } catch (d) {}
  return !1;
};
$jscomp.setPrototypeOf =
  "function" == typeof Object.setPrototypeOf
    ? Object.setPrototypeOf
    : $jscomp.underscoreProtoCanBeSet()
    ? function (b, c) {
        b.__proto__ = c;
        if (b.__proto__ !== c) throw new TypeError(b + " is not extensible");
        return b;
      }
    : null;
$jscomp.inherits = function (b, c) {
  b.prototype = $jscomp.objectCreate(c.prototype);
  b.prototype.constructor = b;
  if ($jscomp.setPrototypeOf) {
    var d = $jscomp.setPrototypeOf;
    d(b, c);
  } else
    for (d in c)
      if ("prototype" != d)
        if (Object.defineProperties) {
          var a = Object.getOwnPropertyDescriptor(c, d);
          a && Object.defineProperty(b, d, a);
        } else b[d] = c[d];
  b.superClass_ = c.prototype;
};
var dev_str = "",
  Load = function () {
    return Phaser.Scene.call(this, "load") || this;
  };
$jscomp.inherits(Load, Phaser.Scene);
Load.prototype.preload = function () {
  var b = this;
  this.add.sprite(config.width / 2, config.height / 2, "bg_menu");
  this.add.sprite(360, 392, "game_title");
  this.add
    .text(360, 1230, dev_str, {
      fontFamily: "norwester",
      fontSize: 26,
      align: "center",
      color: "#FFFFFF",
    })
    .setOrigin(0.5);
  var c = this.add.rectangle(config.width / 2, 900, 600, 20);
  c.setStrokeStyle(4, 16777215);
  c.alpha = 0.7;
  var d = this.add.rectangle(config.width / 2, 900, 590, 10, 16777215);
  d.alpha = 0.8;
  this.load.on("progress", function (a) {
    d.width = 590 * a;
  });
  this.load.on(
    "complete",
    function () {
      c.destroy();
      d.destroy();
      var a = draw_button(360, 900, "start", b);
      b.tweens.add({
        targets: a,
        alpha: 0.5,
        yoyo: !0,
        duration: 300,
        loop: -1,
      });
    },
    this
  );
  this.input.on(
    "gameobjectdown",
    function () {
      b.scene.start("menu");
    },
    this
  );
  this.load.image("background", "assets/drop-it/img/background.png");
  this.load.image("board", "assets/drop-it/img/board.png");
  this.load.image("header", "assets/drop-it/img/header.png");
  this.load.image("blend", "assets/drop-it/img/blend.png");
  this.load.image("best_bar", "assets/drop-it/img/best_bar.png");
  this.load.image("eye", "assets/drop-it/img/eye.png");
  this.load.image("popup_gameover", "assets/drop-it/img/popup_gameover.png");
  this.load.image("popup_pause", "assets/drop-it/img/popup_pause.png");
  this.load.image("txt_pause", "assets/drop-it/img/txt_pause.png");
  this.load.image("txt_gameover", "assets/drop-it/img/txt_gameover.png");
  this.load.image("btn_sound_on", "assets/drop-it/img/btn_sound_on.png");
  this.load.image("btn_sound_off", "assets/drop-it/img/btn_sound_off.png");
  this.load.image("btn_menu", "assets/drop-it/img/btn_menu.png");
  this.load.image("btn_resume", "assets/drop-it/img/btn_resume.png");
  this.load.image("btn_restart", "assets/drop-it/img/btn_restart.png");
  this.load.image("btn_pause", "assets/drop-it/img/btn_pause.png");
  this.load.image("btn_play", "assets/drop-it/img/btn_play.png");
  this.load.image("btn_revive", "assets/drop-it/img/btn_revive.png");
  this.load.image("btn_practice", "assets/drop-it/img/btn_practice.png");

  for (var a = 1; 4 >= a; a++) this.load.image("a" + a, "assets/drop-it/img/a" + a + ".png");
  for (a = 1; 4 >= a; a++) this.load.image("b" + a, "assets/drop-it/img/b" + a + ".png");
  for (a = 1; 4 >= a; a++) this.load.image("c" + a, "assets/drop-it/img/c" + a + ".png");
  for (a = 1; 4 >= a; a++) this.load.image("d" + a, "assets/drop-it/img/d" + a + ".png");
  this.load.audio("click", "assets/drop-it/audio/click.mp3");
  this.load.audio("gameover", "assets/drop-it/audio/gameover.mp3");
  this.load.audio("drop", "assets/drop-it/audio/drop.mp3");
  this.load.audio("drag", "assets/drop-it/audio/drag.mp3");
  this.load.audio("dragend", "assets/drop-it/audio/dragend.mp3");
  this.load.audio("push", "assets/drop-it/audio/push.mp3");
  this.load.audio("remove", "assets/drop-it/audio/remove.mp3");
};
Load.prototype.create = function () {};
