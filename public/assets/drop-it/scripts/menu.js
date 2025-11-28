var $jscomp = $jscomp || {};
$jscomp.scope = {};
$jscomp.ASSUME_ES5 = !1;
$jscomp.ASSUME_NO_NATIVE_MAP = !1;
$jscomp.ASSUME_NO_NATIVE_SET = !1;
$jscomp.SIMPLE_FROUND_POLYFILL = !1;
$jscomp.objectCreate =
  $jscomp.ASSUME_ES5 || "function" == typeof Object.create
    ? Object.create
    : function (a) {
      var b = function () { };
      b.prototype = a;
      return new b();
    };
$jscomp.underscoreProtoCanBeSet = function () {
  var a = { a: !0 },
    b = {};
  try {
    return (b.__proto__ = a), b.a;
  } catch (c) { }
  return !1;
};
$jscomp.setPrototypeOf =
  "function" == typeof Object.setPrototypeOf
    ? Object.setPrototypeOf
    : $jscomp.underscoreProtoCanBeSet()
      ? function (a, b) {
        a.__proto__ = b;
        if (a.__proto__ !== b) throw new TypeError(a + " is not extensible");
        return a;
      }
      : null;
$jscomp.inherits = function (a, b) {
  a.prototype = $jscomp.objectCreate(b.prototype);
  a.prototype.constructor = a;
  if ($jscomp.setPrototypeOf) {
    var c = $jscomp.setPrototypeOf;
    c(a, b);
  } else
    for (c in b)
      if ("prototype" != c)
        if (Object.defineProperties) {
          var e = Object.getOwnPropertyDescriptor(b, c);
          e && Object.defineProperty(a, c, e);
        } else a[c] = b[c];
  a.superClass_ = b.prototype;
};
var bestscore = 0,
  game_data = { sound: !0 };
load_data();
function load_data() {
  var a = localStorage.getItem("rf.drop_it");
  a && (bestscore = a);
}
var Menu = function () {
  return Phaser.Scene.call(this, "menu") || this;
};
$jscomp.inherits(Menu, Phaser.Scene);
Menu.prototype.create = function () {
  var a = this,
    b = this;

  // Background
  this.add.sprite(config.width / 2, config.height / 2, "bg_menu");

  // Title with tween
  var c = this.add.sprite(360, 392, "game_title");
  this.tweens.add({
    targets: c,
    y: c.y + 30,
    duration: 1300,
    ease: "Sine.easeInOut",
    yoyo: true,
    repeat: -1,
  });

  // Best score bar
  this.add.sprite(352, 800, "best_bar");
  this.add.text(395, 805, bestscore, {
    fontFamily: "norwester",
    fontSize: 43,
    align: "center",
    color: "#FFFFFF",
  }).setOrigin(0.5);

  // Play Button
  var b_play = draw_button(360, 960, "play", this);
  b_play.name = "play";
  b_play.button = true;
b_play.setScale(0.85);
  // Practice Button
/*   var b_practice = draw_button(550, 960, "practice", this);
  b_practice.name = "practice";
  b_practice.button = true;
  b_practice.setScale(0.40); */


  // Input listener for buttons
  this.input.on("gameobjectdown", function (pointer, obj) {
    if (obj.button) {
      play_sound("click", a);
      a.tweens.add({
        targets: obj,
        scaleX: 0.9,
        scaleY: 0.9,
        yoyo: true,
        ease: "Linear",
        duration: 100,
        onComplete: function () {
          if (obj.name === "play") {
            localStorage.setItem("mode", "play"); // set mode play
            b.scene.start("game");
          } else if (obj.name === "practice") {
            localStorage.setItem("mode", "practice"); // set mode practice
            b.scene.start("game");
          }
        },
      }, a);
    }
  }, this);

  // Developer text
  this.add.text(360, 1230, dev_str, {
    fontFamily: "norwester",
    fontSize: 26,
    align: "center",
    color: "#FFFFFF",
  }).setOrigin(0.5);
};

