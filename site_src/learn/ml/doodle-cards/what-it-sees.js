// Step 1, "What the model sees": a pad, and beside it the 28 x 28 grid the doodle model would read, made again as you draw.
// Needs doodle.js, loaded first.

(function () {
  "use strict";
  var byId = Doodle.byId;

  // A ladder in a 0 to 1 square, for the buttons that draw for you.
  var LADDER = [[[0.36, 0.05], [0.34, 0.95]], [[0.66, 0.05], [0.68, 0.95]],
    [[0.35, 0.2], [0.67, 0.2]], [[0.35, 0.4], [0.67, 0.4]], [[0.35, 0.6], [0.67, 0.6]], [[0.35, 0.8], [0.67, 0.8]]];

  var picture = null;
  var pad;

  // The box round the ink, as dashes on the pad: the strokes' own box and half a pen on each side.
  function overlay(ctx) {
    if (!pad || !pad.strokes.length) return;
    var all = [];
    pad.strokes.forEach(function (s) { all = all.concat(s.points); });
    var b = Doodle.boxOf(all), half = Doodle.PEN / 2;
    ctx.save();
    ctx.strokeStyle = Doodle.css("--lm-line");
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.strokeRect(b[0] - half, b[1] - half, b[2] - b[0] + 2 * half, b[3] - b[1] + 2 * half);
    ctx.restore();
  }

  function update() {
    picture = Doodle.pictureOf(pad.strokes);
    Doodle.drawGrid(byId("grid"), picture);
    var text;
    if (!picture) {
      text = "<b>Nothing drawn yet.</b>All 784 squares are 0.";
    } else {
      var inked = 0, darkest = 0;
      for (var i = 0; i < picture.length; i++) { if (picture[i] > 0) inked++; if (picture[i] > darkest) darkest = picture[i]; }
      text = "<b>" + inked + " of 784 squares have some ink.</b>The other " + (784 - inked) + " are 0. The darkest square is " + darkest.toFixed(2) + ".";
    }
    byId("readout").innerHTML = text;
  }

  function read(event) {
    var canvas = byId("grid"), box = canvas.getBoundingClientRect();
    var c = Math.floor((event.clientX - box.left) / box.width * Doodle.SIZE);
    var r = Math.floor((event.clientY - box.top) / box.height * Doodle.SIZE);
    if (c < 0 || r < 0 || c >= Doodle.SIZE || r >= Doodle.SIZE) return;
    var value = picture ? picture[r * Doodle.SIZE + c] : 0;
    byId("square").textContent = "Square in row " + (r + 1) + ", column " + (c + 1) + ": " + value.toFixed(2);
  }

  pad = Doodle.makePad(byId("pad"), { overlay: overlay, onLive: update, onChange: update });
  byId("clear").addEventListener("click", pad.clear);
  byId("undo").addEventListener("click", pad.undo);
  byId("small-ladder").addEventListener("click", function () { pad.set(Doodle.scaleStrokes(LADDER, 30, 30, 90)); });
  byId("big-ladder").addEventListener("click", function () { pad.set(Doodle.scaleStrokes(LADDER, 90, 90, 400)); });
  byId("grid").addEventListener("pointermove", read);
  byId("grid").addEventListener("click", read);
  Doodle.onTheme(function () { update(); pad.redraw(); });
  update();
})();
