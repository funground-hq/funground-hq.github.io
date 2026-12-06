// What every "Doodle cards" page shares: the drawing pad, the picture a model reads, the plain-code rules that group a pen's strokes,
// the drawing grid, and the "Mark this step as done" button. A page loads this file first, then its own script:
//
//   <script src="../doodle.js"></script><script src="../what-it-sees.js"></script>
//
// - Everything is one global, Doodle. A page script takes what it needs: var el = Doodle.el;
// - The numbers and the steps of doodleTensor are those of funground's doodle model (funground-ml's _doodle.py ink_picture, and the
//   JavaScript twin in Play, models-glue.js). The sizes and the rules in groupStrokes, sizeWord and colourOf are those of gallery
//   sketch 21, "Three small apples". If one changes there, change it here.
// - The only colours written here are the four pen colours. They are dark, because the pad is always white paper (the model reads
//   dark ink on light paper), so they read in day and in night. Every other colour is a custom property of lemon.css (--lm-*, --ink,
//   --paper-code ...) read with css(), or a CSS class, so a page is right in both themes.
// - The "done" ticks are kept in the browser only, under the key "funground-progress", as lemon.js and progress.js do.
//   Nothing is sent anywhere.
// - Plain browser JavaScript: no modules, no build step.

var Doodle = (function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var PROGRESS_KEY = "funground-progress";

  // ---- the numbers of the game (sketch 21) and of the model (_doodle.py)

  var PAD = 560;        // the pad is 560 x 560 points, whatever size it has on the screen
  var PEN = 6;          // how wide the pen is
  var GAP = 28;         // strokes this close, in points, belong to the same drawing: 5 % of the pad
  var SIZE = 28;        // the model reads a drawing 28 x 28 squares
  var FIT = 24;         // the drawing's longer side takes this many of them
  var INK = 0.2;        // a square darker than this belongs to the drawing's box
  var PENS = { red: "#d23232", blue: "#285ac8", green: "#289646", black: "#1e1e1e" };

  // ---- small helpers

  function byId(id) { return document.getElementById(id); }

  // A new SVG element with its attributes, added to `parent` when there is one.
  function el(tag, attrs, parent) {
    var node = document.createElementNS(SVG_NS, tag);
    for (var name in attrs) node.setAttribute(name, attrs[name]);
    if (parent) parent.appendChild(node);
    return node;
  }

  // The value of a custom property. Material puts the colour scheme on <body>, so the value is read there.
  function css(name) { return getComputedStyle(document.body).getPropertyValue(name).trim(); }

  // Call fn each time the reader switches between day and night. Register the function that draws a widget again.
  var themeHandlers = [];
  var themeObserver = null;
  function onTheme(fn) {
    themeHandlers.push(fn);
    if (themeObserver) return;
    themeObserver = new MutationObserver(function () {
      themeHandlers.forEach(function (handler) { handler(); });
    });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
  }

  // "one", "two" ... "ten", then the digits.
  var NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  function numberWord(n) { return n < NUMBER_WORDS.length ? NUMBER_WORDS[n] : String(n); }

  // ---- strokes
  //
  // A stroke is { color: "red", points: [[x, y], ...] } in pad points (0 to PAD). The unit strokes of the examples are in a
  // 0 to 1 square: scaleStrokes puts them on the pad, in a box of `side` points whose top left is (left, top).

  function scaleStrokes(unit, left, top, side, color) {
    return unit.map(function (points) {
      return { color: color || "black", points: points.map(function (p) { return [left + p[0] * side, top + p[1] * side]; }) };
    });
  }

  function strokeLength(stroke) {
    var total = 0, p = stroke.points;
    for (var i = 1; i < p.length; i++) total += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    return total;
  }

  // Paint strokes on a 2D context scaled from pad points by `k`. `ink` is one colour for all, or null for each stroke's own pen.
  function paintStrokes(ctx, strokes, k, ink) {
    ctx.lineWidth = PEN * k;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    strokes.forEach(function (stroke) {
      ctx.strokeStyle = ink || PENS[stroke.color] || PENS.black;
      ctx.beginPath();
      stroke.points.forEach(function (p, i) { if (i) ctx.lineTo(p[0] * k, p[1] * k); else ctx.moveTo(p[0] * k, p[1] * k); });
      ctx.stroke();
    });
  }

  // ---- the picture the model reads (the steps of doodleTensor in Play's models-glue.js)

  var offscreen = null;

  // The strokes painted again all in black on white paper, as pixels: what the sketches hand to the model.
  function blackOnWhite(strokes) {
    if (!offscreen) {
      offscreen = document.createElement("canvas");
      offscreen.width = offscreen.height = PAD;
    }
    var ctx = offscreen.getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, PAD, PAD);
    paintStrokes(ctx, strokes, 1, "#1e1e1e");
    return ctx.getImageData(0, 0, PAD, PAD);
  }

  // The 28 x 28 drawing (a Float32Array, 0 paper to 1 ink) for pixels { data, width, height }, or null when nothing is drawn.
  //   1. Ink is how dark a pixel is. If more than half the picture is ink, it is light on dark: turn it round.
  //   2. The box is the smallest one holding every pixel with ink over INK.
  //   3. The box's longer side becomes FIT squares, and the box's middle the middle of the 28 x 28. A square is the most ink of the
  //      points of the picture it covers, so a thin line is kept whole.
  //   4. Each square becomes the larger of itself and half the mean of its four neighbours: a soft edge.
  // Returns also the box (left, top, right, bottom, in pixels) as the property `box` of the array.
  function doodleTensor(image, fit) {
    fit = fit || FIT;
    var data = image.data, width = image.width, height = image.height;
    var count = width * height, ink = new Float64Array(count), sum = 0, i, x, y;
    for (i = 0; i < count; i++) {
      ink[i] = 1 - (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255;
      sum += ink[i];
    }
    if (sum / count > 0.5) for (i = 0; i < count; i++) ink[i] = 1 - ink[i];
    var left = width, right = -1, top = height, bottom = -1;
    for (y = 0; y < height; y++) {
      for (x = 0; x < width; x++) {
        if (ink[y * width + x] > INK) {
          if (x < left) left = x;
          if (x > right) right = x;
          if (y < top) top = y;
          if (y > bottom) bottom = y;
        }
      }
    }
    if (right < 0) return null;
    right += 1;
    bottom += 1;
    var cell = Math.max(right - left, bottom - top) / fit, step = Math.max(1, Math.ceil(cell));
    var points = SIZE * step, middleX = (left + right) / 2, middleY = (top + bottom) / 2;
    var xs = new Int32Array(points), ys = new Int32Array(points);
    for (var j = 0; j < points; j++) {
      var offset = (j + 0.5) / step - SIZE / 2;
      xs[j] = Math.floor(middleX + offset * cell);
      ys[j] = Math.floor(middleY + offset * cell);
    }
    var most = new Float64Array(SIZE * SIZE);
    for (j = 0; j < points; j++) {
      y = ys[j];
      if (y < 0 || y >= height) continue;                 // a point outside the picture has no ink
      var row = Math.floor(j / step) * SIZE;
      for (i = 0; i < points; i++) {
        x = xs[i];
        if (x < 0 || x >= width) continue;
        var value = ink[y * width + x], at = row + Math.floor(i / step);
        if (value > most[at]) most[at] = value;
      }
    }
    function near(r, c) { return r < 0 || r >= SIZE || c < 0 || c >= SIZE ? 0 : most[r * SIZE + c]; }
    var drawing = new Float32Array(SIZE * SIZE);
    for (y = 0; y < SIZE; y++) {
      for (x = 0; x < SIZE; x++) {
        var around = (near(y - 1, x) + near(y + 1, x) + near(y, x - 1) + near(y, x + 1)) / 4;
        drawing[y * SIZE + x] = Math.max(most[y * SIZE + x], 0.5 * around);
      }
    }
    drawing.box = { left: left, top: top, right: right, bottom: bottom };
    return drawing;
  }

  // The 28 x 28 drawing for some strokes (null when there are none).
  function pictureOf(strokes) { return strokes.length ? doodleTensor(blackOnWhite(strokes)) : null; }

  // Draw a 28 x 28 drawing as a grid of grey squares on a canvas (made 28 x 28 squares of 10 points, with a thin gap). The ink is
  // the page's ink colour, so it is dark in day and light in night; a square with no ink shows the paper.
  function drawGrid(canvas, drawing) {
    var cell = 10;
    canvas.width = canvas.height = SIZE * cell;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = css("--lm-chart-bg");
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = css("--lm-grid");
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var k = 0; k <= SIZE; k++) {
      ctx.moveTo(k * cell + 0.5, 0); ctx.lineTo(k * cell + 0.5, SIZE * cell);
      ctx.moveTo(0, k * cell + 0.5); ctx.lineTo(SIZE * cell, k * cell + 0.5);
    }
    ctx.stroke();
    if (!drawing) return;
    ctx.fillStyle = css("--ink");
    for (var r = 0; r < SIZE; r++) {
      for (var c = 0; c < SIZE; c++) {
        var v = drawing[r * SIZE + c];
        if (v <= 0) continue;
        ctx.globalAlpha = Math.min(1, v);
        ctx.fillRect(c * cell + 1, r * cell + 1, cell - 1, cell - 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // A small picture of some strokes (unit coordinates) as an SVG element: for the buttons that pick an example.
  function thumb(unit, size, label) {
    var svg = el("svg", { viewBox: "0 0 100 100", width: size, height: size, role: "img", "aria-label": label });
    unit.forEach(function (points) {
      el("polyline", { points: points.map(function (p) { return (p[0] * 100).toFixed(1) + "," + (p[1] * 100).toFixed(1); }).join(" "),
        fill: "none", stroke: "currentColor", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
    });
    return svg;
  }

  // ---- the plain-code rules of sketch 21: how many, how big, what colour

  function boxOf(points) {
    var l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    points.forEach(function (p) { l = Math.min(l, p[0]); r = Math.max(r, p[0]); t = Math.min(t, p[1]); b = Math.max(b, p[1]); });
    return [l, t, r, b];
  }

  // Do two boxes touch? Box a is first made bigger by GAP on every side.
  function touch(a, b) {
    return a[0] - GAP <= b[2] && b[0] <= a[2] + GAP && a[1] - GAP <= b[3] && b[1] <= a[3] + GAP;
  }

  // Put the strokes into drawings. A stroke joins every group it touches, and those groups become one. Each group is
  // { strokes, box }, with its size word and colour as `size` and `color`.
  function groupStrokes(all) {
    var found = [];
    all.forEach(function (stroke) {
      var box = boxOf(stroke.points);
      var joined = { strokes: [stroke], box: box };
      found.slice().forEach(function (group) {
        if (touch(box, group.box)) {
          joined.strokes = joined.strokes.concat(group.strokes);
          joined.box = [Math.min(joined.box[0], group.box[0]), Math.min(joined.box[1], group.box[1]),
            Math.max(joined.box[2], group.box[2]), Math.max(joined.box[3], group.box[3])];
          found.splice(found.indexOf(group), 1);
        }
      });
      found.push(joined);
    });
    found.forEach(function (group) { group.size = sizeWord(group); group.color = colourOf(group); });
    return found;
  }

  // "small" under a quarter of the pad, "big" over a half, and "" in between.
  function sizeWord(group) {
    var side = Math.max(group.box[2] - group.box[0], group.box[3] - group.box[1]);
    if (side < PAD / 4) return "small";
    if (side > PAD / 2) return "big";
    return "";
  }

  // The colour with the most ink (the most pen line) in the drawing; the first one wins a tie.
  function colourOf(group) {
    var ink = {}, best = null;
    group.strokes.forEach(function (stroke) { ink[stroke.color] = (ink[stroke.color] || 0) + strokeLength(stroke); });
    for (var name in ink) if (best === null || ink[name] > ink[best]) best = name;
    return best;
  }

  // ---- the drawing pad

  // Make a <canvas> into a pad you draw on with a mouse, a pen or a finger. Options:
  //   onChange(strokes)  called when a stroke ends, or the pad is cleared or undone
  //   onLive(strokes)    called while a stroke grows (at most once for each frame)
  //   overlay(ctx, k)    draws on top of the strokes; k is the canvas pixels for each pad point
  //   pen()              the name of the pen colour now (default "black")
  // The pad is always white paper. Returns { strokes, clear, undo, set, redraw }.
  function makePad(canvas, options) {
    options = options || {};
    canvas.width = canvas.height = PAD;
    var ctx = canvas.getContext("2d");
    var pad = { strokes: [] };
    var current = null, queued = false;

    function redraw() {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, PAD, PAD);
      paintStrokes(ctx, pad.strokes, 1, null);
      if (options.overlay) options.overlay(ctx, 1);
    }

    function point(event) {
      var box = canvas.getBoundingClientRect();
      return [(event.clientX - box.left) / box.width * PAD, (event.clientY - box.top) / box.height * PAD];
    }

    function live() {
      if (queued || !options.onLive) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; options.onLive(pad.strokes); });
    }

    canvas.addEventListener("pointerdown", function (event) {
      if (event.button > 0) return;
      event.preventDefault();
      canvas.setPointerCapture(event.pointerId);
      current = { color: options.pen ? options.pen() : "black", points: [point(event)] };
      pad.strokes.push(current);
      redraw();
    });
    canvas.addEventListener("pointermove", function (event) {
      if (!current) return;
      current.points.push(point(event));
      redraw();
      live();
    });
    function finish() {
      if (!current) return;
      if (current.points.length < 2) pad.strokes.pop();       // a click that did not move is not a stroke
      current = null;
      redraw();
      if (options.onChange) options.onChange(pad.strokes);
    }
    canvas.addEventListener("pointerup", finish);
    canvas.addEventListener("pointercancel", finish);

    pad.redraw = redraw;
    pad.clear = function () { pad.strokes = []; current = null; redraw(); if (options.onChange) options.onChange(pad.strokes); };
    pad.undo = function () { pad.strokes.pop(); redraw(); if (options.onChange) options.onChange(pad.strokes); };
    pad.set = function (strokes) { pad.strokes = strokes; redraw(); if (options.onChange) options.onChange(pad.strokes); };
    redraw();
    return pad;
  }

  // ---- the "done" button

  function readProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; } catch (error) { return {}; }
  }

  // A <button data-done-step="ml/doodle-what-it-sees"> marks that step as done, and again to undo it.
  function setUpDoneButtons() {
    Array.prototype.forEach.call(document.querySelectorAll("button[data-done-step]"), function (button) {
      var step = button.dataset.doneStep;
      function show(done) {
        button.dataset.done = done ? "true" : "false";
        button.textContent = done ? "Done. Press to undo" : "Mark this step as done";
      }
      var here = !!readProgress()[step];
      show(here);
      button.addEventListener("click", function () {
        var all = readProgress();
        here = !here;
        if (here) all[step] = true; else delete all[step];
        try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(all)); } catch (error) { /* storage is off: the button still shows the change */ }
        show(here);
      });
    });
  }

  setUpDoneButtons();

  return {
    PAD: PAD, PEN: PEN, GAP: GAP, SIZE: SIZE, FIT: FIT, PENS: PENS,
    byId: byId, el: el, css: css, onTheme: onTheme, numberWord: numberWord,
    scaleStrokes: scaleStrokes, strokeLength: strokeLength, paintStrokes: paintStrokes,
    blackOnWhite: blackOnWhite, doodleTensor: doodleTensor, pictureOf: pictureOf, drawGrid: drawGrid, thumb: thumb,
    boxOf: boxOf, groupStrokes: groupStrokes, sizeWord: sizeWord, colourOf: colourOf,
    makePad: makePad
  };
})();
