// What every "Lemon or orange?" page shares: the fruit baskets, the size / colour chart, a few helpers,
// the legend and the "Mark this step as done" button. A page loads this file first, then its own script:
//
//   <script src="../lemon.js"></script><script src="../nearest-neighbour.js"></script>
//
// - Everything is one global, Lemon. A page script takes what it needs: var el = Lemon.el;
// - No colour is written here. Colours are custom properties (--lm-*, set in stylesheets/lemon.css for day and
//   night) that css() reads from the page, or CSS classes. So a chart drawn by a page is right in both themes.
// - When the reader switches between day and night, onTheme() calls each registered function. A widget
//   registers the function that draws it again, so the chart is recoloured without a reload.
// - The "done" ticks are kept in the browser only, under the key "funground-progress", as progress.js does.
//   Nothing is sent anywhere.
// - Plain browser JavaScript: no modules, no build step.

var Lemon = (function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var PROGRESS_KEY = "funground-progress";

  // ---- the baskets

  // The basket of twenty fruits. Each: size = width in cm, colour = colour score (0 yellow .. 10 deep orange),
  // k = kind (L lemon, O orange), t = 1 for an orange (the answer a machine should give).
  var FRUITS = [
    [2.5, 2, "L"], [3, 3.5, "L"], [3.5, 1.5, "L"], [4, 3, "L"], [4.5, 2.5, "L"], [5, 4, "L"], [6, 1.5, "L"], [6.5, 3, "L"], [3, 5.5, "L"], [7, 2, "L"],
    [6, 7, "O"], [7, 8, "O"], [7.5, 6.5, "O"], [8, 7.5, "O"], [8.5, 9, "O"], [6.5, 8.5, "O"], [9, 6, "O"], [5, 8.5, "O"], [8.5, 4.5, "O"], [7, 6, "O"]
  ].map(function (f, i) {
    return { id: i, size: f[0], colour: f[1], k: f[2], t: f[2] === "O" ? 1 : 0 };
  });

  // The harder basket (step 6): O orange, L lemon, M sweet lime, K kumquat. t = 1 for an orange.
  var HARD = [];
  function addHard(points, kind, t) {
    points.forEach(function (p) { HARD.push({ size: p[0], colour: p[1], k: kind, t: t }); });
  }
  addHard([[5, 5], [5.5, 6], [6, 5], [5, 7], [7, 5], [6.5, 6.5], [5, 8.5], [5.5, 9.5], [8.5, 5], [9.5, 5.5], [7.5, 8], [8.5, 7], [6.5, 8.5], [8, 9]], "O", 1);
  addHard([[2.5, 2], [3, 3.5], [4, 3], [3.5, 1.5], [4, 4], [3, 5], [5, 3.5]], "L", 0);
  addHard([[7, 2], [8, 3], [9, 2.5], [8.5, 1.5], [9.5, 4], [9, 4], [8, 4], [6.5, 3.5], [9.5, 3]], "M", 0);
  addHard([[2, 9], [3, 8.5], [2.5, 9.5], [4, 9.5], [4, 8.5], [3.5, 7], [4, 6.5], [3, 6.5]], "K", 0);

  // What each kind is called.
  var NAMES_OF = { L: "lemon", O: "orange", M: "sweet lime", K: "kumquat" };

  // ---- small helpers

  function byId(id) { return document.getElementById(id); }

  // A new SVG element with its attributes, added to `parent` when there is one.
  function el(tag, attrs, parent) {
    var node = document.createElementNS(SVG_NS, tag);
    for (var name in attrs) node.setAttribute(name, attrs[name]);
    if (parent) parent.appendChild(node);
    return node;
  }

  // A tidy number: fixed decimals, a proper minus sign, no "-0".
  function fmt(value, digits) {
    var text = (+value).toFixed(digits === undefined ? 1 : digits);
    return (parseFloat(text) === 0 ? text.replace("-", "") : text).replace("-", "−");
  }

  // The value of a custom property. Material puts the colour scheme on <body>, so the value is read there.
  function css(name) { return getComputedStyle(document.body).getPropertyValue(name).trim(); }

  // ---- day and night

  var themeHandlers = [];
  var themeObserver = null;

  // Call fn each time the reader switches between day and night. Register the function that draws a widget.
  function onTheme(fn) {
    themeHandlers.push(fn);
    if (themeObserver) return;
    themeObserver = new MutationObserver(function () {
      themeHandlers.forEach(function (handler) { handler(); });
    });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
  }

  // ---- the fruit and the chart

  // A fruit marker. Lemons are circles, oranges are diamonds, so shape tells them apart as well as colour.
  function fruitMark(parent, x, y, kind, r) {
    r = r || 7;
    var line = { "stroke-width": 1.2 };
    var attrs;
    if (kind === "L") {
      attrs = { cx: x, cy: y, r: r, fill: css("--lm-lemon"), stroke: css("--lm-lemon-edge") };
      return el("circle", Object.assign(attrs, line), parent);
    }
    if (kind === "M") {
      attrs = { cx: x, cy: y, r: r, fill: css("--lm-lime"), stroke: css("--lm-lime-edge") };
      return el("circle", Object.assign(attrs, line), parent);
    }
    if (kind === "K") {
      attrs = { cx: x, cy: y, r: r * 0.7, fill: css("--lm-kumquat"), stroke: css("--lm-kumquat-edge") };
      return el("circle", Object.assign(attrs, line), parent);
    }
    attrs = { x: x - r * 0.88, y: y - r * 0.88, width: r * 1.76, height: r * 1.76, rx: 1.5,
      fill: css("--lm-orange"), stroke: css("--lm-orange-edge"), transform: "rotate(45 " + x + " " + y + ")" };
    return el("rect", Object.assign(attrs, line), parent);
  }

  // The size / colour chart, drawn into `svg` (it is emptied first). Returns the helpers and the layers to draw in:
  // sx, sy turn a value into a pixel; at(event) turns a pointer event into {size, colour};
  // back (clipped, under everything), line (clipped), fruit and top are empty groups, in that order.
  function makeChart(svg) {
    var W = 400, H = 400, L = 48, R = 14, T = 14, B = 46;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = "";
    function sx(v) { return L + v / 10 * (W - L - R); }
    function sy(v) { return H - B - v / 10 * (H - T - B); }
    function ix(px) { return (px - L) / (W - L - R) * 10; }
    function iy(py) { return (H - B - py) / (H - T - B) * 10; }
    var clipId = "clip" + Math.random().toString(36).slice(2, 8);
    var defs = el("defs", {}, svg);
    el("rect", { x: L, y: T, width: W - L - R, height: H - T - B }, el("clipPath", { id: clipId }, defs));
    el("rect", { x: L, y: T, width: W - L - R, height: H - T - B, fill: css("--lm-chart-bg"), stroke: css("--lm-chart-frame"), "stroke-width": 2 }, svg);
    var back = el("g", { "clip-path": "url(#" + clipId + ")" }, svg);
    var grid = el("g", {}, svg);
    for (var v = 0; v <= 10; v += 2) {
      el("line", { x1: sx(v), y1: T, x2: sx(v), y2: H - B, stroke: css("--lm-grid"), "stroke-width": v ? 1 : 0 }, grid);
      el("line", { x1: L, y1: sy(v), x2: W - R, y2: sy(v), stroke: css("--lm-grid"), "stroke-width": v ? 1 : 0 }, grid);
      el("text", { x: sx(v), y: H - B + 18, "text-anchor": "middle", "font-size": 13, fill: css("--lm-axis") }, grid).textContent = v;
      el("text", { x: L - 8, y: sy(v) + 4, "text-anchor": "end", "font-size": 13, fill: css("--lm-axis") }, grid).textContent = v;
    }
    el("text", { x: (L + W - R) / 2, y: H - 8, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: css("--lm-axis") }, grid).textContent = "Size (cm)";
    el("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: css("--lm-axis"),
      transform: "rotate(-90 14 " + (T + H - B) / 2 + ")" }, grid).textContent = "Colour score";
    var line = el("g", { "clip-path": "url(#" + clipId + ")" }, svg);
    var fruit = el("g", {}, svg);
    var top = el("g", {}, svg);
    function at(event) {
      var box = svg.getBoundingClientRect();
      return { size: ix((event.clientX - box.left) / box.width * W), colour: iy((event.clientY - box.top) / box.height * H) };
    }
    return { sx: sx, sy: sy, at: at, back: back, line: line, fruit: fruit, top: top, W: W, H: H, L: L, R: R, T: T, B: B };
  }

  // The fruit of the basket nearest to the point p (size, colour), or null if none is within maxDist.
  function nearestFruit(p, maxDist) {
    var best = null, bestDist = maxDist;
    FRUITS.forEach(function (f) {
      var d = Math.hypot(f.size - p.size, f.colour - p.colour);
      if (d < bestDist) { bestDist = d; best = f; }
    });
    return best;
  }

  // The part of the 0..10 square where a*size + b*colour > cut, as polygon points in pixels (for shading).
  function sidePolygon(chart, a, b, cut) {
    var square = [[0, 0], [10, 0], [10, 10], [0, 10]], out = [];
    function value(p) { return a * p[0] + b * p[1] - cut; }
    for (var i = 0; i < 4; i++) {
      var p = square[i], q = square[(i + 1) % 4], vp = value(p), vq = value(q);
      if (vp > 0) out.push(p);
      if ((vp > 0) !== (vq > 0)) {
        var t = vp / (vp - vq);
        out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
    }
    return out.map(function (p) { return chart.sx(p[0]) + "," + chart.sy(p[1]); }).join(" ");
  }

  // End points of the line a*size + b*colour = cut, long enough to cross the chart (the chart clips it).
  function boundaryEnds(a, b, cut) {
    var n = Math.hypot(a, b);
    if (n < 1e-9) return null;
    var px = a * cut / (n * n), py = b * cut / (n * n), dx = -b / n, dy = a / n, far = 40;
    return [[px - dx * far, py - dy * far], [px + dx * far, py + dy * far]];
  }

  // ---- the legend

  // The small picture for each kind, as markup. Its colours come from the classes in lemon.css, so it follows the theme.
  function swatch(shape) { return '<svg viewBox="0 0 16 16" aria-hidden="true">' + shape + "</svg>"; }
  var SWATCH = {
    O: swatch('<rect class="lm-fill-orange" x="3.2" y="3.2" width="9.6" height="9.6" rx="1.5" transform="rotate(45 8 8)"/>') + "Orange",
    L: swatch('<circle class="lm-fill-lemon" cx="8" cy="8" r="6"/>') + "Lemon",
    M: swatch('<circle class="lm-fill-lime" cx="8" cy="8" r="6"/>') + "Sweet lime",
    K: swatch('<circle class="lm-fill-kumquat" cx="8" cy="8" r="4.2"/>') + "Kumquat",
    side: swatch('<rect class="lm-swatch-side" x="1" y="3" width="14" height="10" rx="2"/>') + 'Says "orange" here',
    unknown: swatch('<circle class="lm-swatch-unknown" cx="8" cy="8" r="6"/>') + "Your unknown fruit"
  };

  // Fill a legend. The kinds are letters ("LO"), then the extra entries by name ("side", "unknown").
  function fillLegend(node, kinds, extras) {
    var keys = kinds.split("").concat(extras ? extras.split(" ") : []);
    node.innerHTML = keys.map(function (key) { return "<span>" + SWATCH[key] + "</span>"; }).join("");
  }

  // Every <div class="lm-legend" data-kinds="LO" data-extra="side unknown"> on the page.
  function fillLegends() {
    Array.prototype.forEach.call(document.querySelectorAll(".lm-legend[data-kinds]"), function (node) {
      fillLegend(node, node.dataset.kinds, node.dataset.extra);
    });
  }

  // ---- the "done" button

  function readProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; } catch (error) { return {}; }
  }

  // A <button data-done-step="ml/lemon-nearest-neighbour"> marks that step as done, and again to undo it.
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

  fillLegends();
  setUpDoneButtons();

  return {
    FRUITS: FRUITS, HARD: HARD, NAMES_OF: NAMES_OF,
    byId: byId, el: el, fmt: fmt, css: css, onTheme: onTheme,
    fruitMark: fruitMark, makeChart: makeChart, nearestFruit: nearestFruit, sidePolygon: sidePolygon, boundaryEnds: boundaryEnds,
    fillLegend: fillLegend
  };
})();
