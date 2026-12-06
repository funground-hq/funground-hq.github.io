// Step 3, "Words the pen knows": plain code that counts the drawings on a pad and says how big and what colour each is.
// There is no network here: the noun shows as "?". The rules are those of gallery sketch 21 (in doodle.js).
// Needs doodle.js, loaded first.

(function () {
  "use strict";
  var byId = Doodle.byId;
  var pen = "black", pad, groups = [];

  // A circle of 36 points as a stroke in `color`, in pad points.
  function ring(cx, cy, r, color) {
    var points = [];
    for (var i = 0; i <= 36; i++) points.push([cx + r * Math.cos(i / 36 * 2 * Math.PI), cy + r * Math.sin(i / 36 * 2 * Math.PI)]);
    return { color: color, points: points };
  }

  // The boxes of the drawings, numbered, over the strokes.
  function overlay(ctx) {
    if (!pad) return;
    ctx.save();
    ctx.strokeStyle = Doodle.css("--lm-line");
    ctx.fillStyle = Doodle.css("--lm-line");
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.font = "700 28px sans-serif";
    groups.forEach(function (g, i) {
      ctx.strokeRect(g.box[0] - 3, g.box[1] - 3, g.box[2] - g.box[0] + 6, g.box[3] - g.box[1] + 6);
      ctx.fillText(String(i + 1), Math.max(2, g.box[0]), Math.max(26, g.box[1] - 8));
    });
    ctx.restore();
  }

  // "one small red, one big black": the drawings in words, the same ones together ("three small black").
  function describe(list) {
    var order = [], count = {};
    list.forEach(function (g) {
      var key = (g.size || "medium") + " " + g.color;
      if (!(key in count)) { count[key] = 0; order.push(key); }
      count[key]++;
    });
    return order.map(function (key) { return Doodle.numberWord(count[key]) + " " + key; }).join(", ");
  }

  function update() {
    groups = Doodle.groupStrokes(pad.strokes);
    pad.redraw();
    var summary = byId("summary"), list = byId("list");
    if (!groups.length) {
      summary.innerHTML = "<b>No drawings yet.</b>Draw something on the pad.";
      list.textContent = "";
      return;
    }
    summary.innerHTML = "<b>" + groups.length + (groups.length === 1 ? " drawing" : " drawings") + ": " + describe(groups) + "</b>" +
      "The network would name each one.";
    list.innerHTML = groups.map(function (g, i) {
      return "Drawing " + (i + 1) + ": <b>?</b> · " + (g.size || "medium") + " · " + g.color;
    }).join("<br>");
  }

  // The pen buttons: a dot of the pen's colour and its name, so the colour is not the only sign.
  var pens = byId("pens");
  Object.keys(Doodle.PENS).forEach(function (name) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "md-button lm-pen";
    button.dataset.pen = name;
    button.innerHTML = '<span class="lm-pen__dot"></span>' + name;
    button.firstChild.style.background = Doodle.PENS[name];
    button.addEventListener("click", function () { pen = name; mark(); });
    pens.appendChild(button);
  });
  function mark() {
    Array.prototype.forEach.call(pens.children, function (b) { b.setAttribute("aria-pressed", b.dataset.pen === pen ? "true" : "false"); });
  }

  pad = Doodle.makePad(byId("pad"), { pen: function () { return pen; }, overlay: overlay, onChange: update, onLive: update });
  byId("clear").addEventListener("click", pad.clear);
  byId("undo").addEventListener("click", pad.undo);
  byId("three").addEventListener("click", function () {
    pad.set([ring(110, 280, 50, "black"), ring(280, 280, 50, "black"), ring(450, 280, 50, "black")]);
  });
  byId("touching").addEventListener("click", function () {
    pad.set([ring(150, 280, 60, "black"), ring(262, 280, 60, "black")]);
  });
  byId("mixed").addEventListener("click", function () {
    pad.set([ring(100, 120, 40, "red"), ring(330, 360, 150, "black")]);
  });
  Doodle.onTheme(function () { pad.redraw(); });
  mark();
  update();
})();
