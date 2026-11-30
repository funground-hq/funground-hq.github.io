// Step 4 of "Lemon or orange?": the machine finds its own knobs (gradient descent).
// Three pictures: the squeeze (sigmoid), one knob walking downhill, and all three knobs training.
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var el = Lemon.el, fmt = Lemon.fmt, css = Lemon.css, byId = Lemon.byId, FRUITS = Lemon.FRUITS;

  // ---- the maths shared by the pictures

  function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }

  // The total error: the squared miss of every fruit, added up.
  function totalError(w1, w2, cut) {
    var sum = 0;
    FRUITS.forEach(function (f) {
      var p = sigmoid(w1 * f.size + w2 * f.colour - cut);
      sum += (p - f.t) * (p - f.t);
    });
    return sum;
  }

  // The three slopes: how the total error changes when each knob grows a tiny bit.
  function slopes(w1, w2, cut) {
    var g1 = 0, g2 = 0, gc = 0;
    FRUITS.forEach(function (f) {
      var p = sigmoid(w1 * f.size + w2 * f.colour - cut), k = 2 * (p - f.t) * p * (1 - p);
      g1 += k * f.size;
      g2 += k * f.colour;
      gc -= k;
    });
    return [g1, g2, gc];
  }

  function countCorrect(w1, w2, cut) {
    return FRUITS.filter(function (f) { return ((w1 * f.size + w2 * f.colour > cut) ? 1 : 0) === f.t; }).length;
  }

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  // ---- drawing helpers

  // A text label for an axis, in the chart's axis colour.
  function label(parent, x, y, anchor, size, text, attrs) {
    var a = { x: x, y: y, "text-anchor": anchor, "font-size": size, fill: css("--lm-axis") };
    for (var name in attrs) a[name] = attrs[name];
    el("text", a, parent).textContent = text;
  }

  // The frame of a plain chart (not the fruit chart): the background and the box.
  function frame(svg, W, H, L, R, T, B) {
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = "";
    el("rect", { x: L, y: T, width: W - L - R, height: H - T - B, fill: css("--lm-chart-bg"), stroke: css("--lm-chart-frame"), "stroke-width": 2 }, svg);
  }

  // The fruit chart with the dividing line. Returns the chart, the shaded side and the line.
  function fruitChart(id) {
    var ch = Lemon.makeChart(byId(id));
    var shade = el("polygon", { fill: css("--lm-side"), opacity: 0.16 }, ch.back);
    var line = el("line", { stroke: css("--lm-line"), "stroke-width": 2.6, "stroke-linecap": "round" }, ch.line);
    FRUITS.forEach(function (f) { Lemon.fruitMark(ch.fruit, ch.sx(f.size), ch.sy(f.colour), f.k); });
    return { ch: ch, shade: shade, line: line };
  }

  // Put the dividing line a*size + b*colour = cut on a fruit chart.
  function setLine(fc, a, b, cut) {
    fc.shade.setAttribute("points", Lemon.sidePolygon(fc.ch, a, b, cut));
    var ends = Lemon.boundaryEnds(a, b, cut);
    if (!ends) { fc.line.style.display = "none"; return; }
    fc.line.style.display = "";
    fc.line.setAttribute("x1", fc.ch.sx(ends[0][0]));
    fc.line.setAttribute("y1", fc.ch.sy(ends[0][1]));
    fc.line.setAttribute("x2", fc.ch.sx(ends[1][0]));
    fc.line.setAttribute("y2", fc.ch.sy(ends[1][1]));
  }

  // ---- the squeeze (sigmoid)

  (function () {
    var svg = byId("sig"), W = 400, H = 150, L = 40, R = 12, T = 12, B = 30;
    var dot, drop;
    function x(z) { return L + (z + 6) / 12 * (W - L - R); }
    function y(p) { return H - B - p * (H - T - B); }

    function build() {
      frame(svg, W, H, L, R, T, B);
      [0, 0.5, 1].forEach(function (p) {
        el("line", { x1: L, y1: y(p), x2: W - R, y2: y(p), stroke: css("--lm-grid") }, svg);
        label(svg, L - 6, y(p) + 4, "end", 12, p);
      });
      [-6, -3, 0, 3, 6].forEach(function (z) { label(svg, x(z), H - B + 16, "middle", 12, fmt(z, 0)); });
      el("line", { x1: x(0), y1: T, x2: x(0), y2: H - B, stroke: css("--lm-grid") }, svg);
      var d = "";
      for (var z = -6; z <= 6.001; z += 0.2) d += (d ? "L" : "M") + x(z).toFixed(1) + " " + y(sigmoid(z)).toFixed(1);
      el("path", { d: d, fill: "none", stroke: css("--lm-line"), "stroke-width": 2.5 }, svg);
      drop = el("line", { stroke: css("--ink"), "stroke-width": 1.5, "stroke-dasharray": "4 3" }, svg);
      dot = el("circle", { r: 7, fill: css("--gold"), stroke: css("--ink"), "stroke-width": 1.8 }, svg);
      update();
    }

    function update() {
      var z = +byId("sz").value, p = sigmoid(z);
      byId("oz").textContent = fmt(z);
      dot.setAttribute("cx", x(z));
      dot.setAttribute("cy", y(p));
      drop.setAttribute("x1", x(z));
      drop.setAttribute("x2", x(z));
      drop.setAttribute("y1", y(p));
      drop.setAttribute("y2", H - B);
      var words = p > 0.9 ? "almost sure it is an orange" : p > 0.6 ? "leaning towards orange" : p >= 0.4 ? "not sure either way"
        : p >= 0.1 ? "leaning towards lemon" : "almost sure it is a lemon";
      byId("sigcalc").innerHTML = "Confidence that it is an orange: <b>" + fmt(p, 2) + '</b><span class="lm-small">The neuron is ' + words + ".</span>";
    }

    byId("sz").addEventListener("input", update);
    Lemon.onTheme(build);
    build();
  })();

  // ---- one knob: walk downhill

  (function () {
    var svg = byId("curve"), W = 400, H = 400, L = 48, R = 14, T = 14, B = 46, C0 = 2, C1 = 20, EMAX = 10;
    var START = 5;
    var cut = START, trail = [], n = 0, timer = null, note = null;
    var trailG, tangent, ball, fc;
    function x(c) { return L + (c - C0) / (C1 - C0) * (W - L - R); }
    function y(e) { return H - B - e / EMAX * (H - T - B); }

    function build() {
      frame(svg, W, H, L, R, T, B);
      for (var c = 4; c <= 20; c += 4) {
        el("line", { x1: x(c), y1: T, x2: x(c), y2: H - B, stroke: css("--lm-grid"), "stroke-width": 1 }, svg);
        label(svg, x(c), H - B + 18, "middle", 13, c);
      }
      for (var e = 0; e <= 10; e += 2) {
        el("line", { x1: L, y1: y(e), x2: W - R, y2: y(e), stroke: css("--lm-grid"), "stroke-width": e ? 1 : 0 }, svg);
        label(svg, L - 8, y(e) + 4, "end", 13, e);
      }
      label(svg, (L + W - R) / 2, H - 8, "middle", 14, "Cutoff", { "font-weight": 700 });
      label(svg, 14, (T + H - B) / 2, "middle", 14, "Total error", { "font-weight": 700, transform: "rotate(-90 14 " + (T + H - B) / 2 + ")" });
      var d = "";
      for (var k = C0; k <= C1 + 0.001; k += 0.1) d += (d ? "L" : "M") + x(k).toFixed(1) + " " + y(totalError(1, 1, k)).toFixed(1);
      el("path", { d: d, fill: "none", stroke: css("--lm-line"), "stroke-width": 2.5 }, svg);
      trailG = el("g", {}, svg);
      tangent = el("line", { stroke: css("--ink"), "stroke-width": 2, "stroke-linecap": "round" }, svg);
      ball = el("circle", { r: 9, fill: css("--gold"), stroke: css("--ink"), "stroke-width": 1.8 }, svg);
      fc = fruitChart("chartA");
      draw(note);
    }

    function draw(msg) {
      note = msg || null;
      var e = totalError(1, 1, cut), g = slopes(1, 1, cut)[2], lr = +byId("lrA").value;
      byId("olrA").textContent = fmt(lr);
      ball.setAttribute("cx", x(cut));
      ball.setAttribute("cy", y(e));
      var dx = 1.3, x0 = Math.max(C0, cut - dx), x1 = Math.min(C1, cut + dx);
      tangent.setAttribute("x1", x(x0));
      tangent.setAttribute("y1", y(e + g * (x0 - cut)));
      tangent.setAttribute("x2", x(x1));
      tangent.setAttribute("y2", y(e + g * (x1 - cut)));
      trailG.innerHTML = "";
      trail.forEach(function (c) {
        el("circle", { cx: x(c), cy: y(totalError(1, 1, c)), r: 3.5, fill: css("--gold"), stroke: css("--ink"), "stroke-width": 0.8, opacity: 0.8 }, trailG);
      });
      setLine(fc, 1, 1, cut);
      var dir = Math.abs(g) < 0.005 ? "almost flat: the ball is at the bottom" : g < 0 ? "negative, so the cutoff should grow" : "positive, so the cutoff should shrink";
      byId("calcA").innerHTML = '<span class="lm-small">Step ' + n + " · " + countCorrect(1, 1, cut) + " of 20 correct</span>" +
        "cutoff <b>" + fmt(cut, 2) + "</b> · total error <b>" + fmt(e, 2) + "</b><br>slope <b>" + fmt(g, 2) + "</b> (" + dir + ")<br>" +
        "next cutoff = " + fmt(cut, 2) + " − (" + fmt(lr) + " × " + fmt(g, 2) + ") = <b>" + fmt(clamp(cut - lr * g, C0, C1), 2) + "</b>";
      var status = byId("statusA");
      if (msg) { status.className = "lm-status lm-status--" + msg[0]; status.innerHTML = msg[1]; }
      else if (n === 0) {
        status.className = "lm-status";
        status.innerHTML = "<b>Ready</b>The ball starts at cutoff " + fmt(cut, 1) + '. The short dark line through the ball shows the slope there. Press "Take one step" or "Run".';
      } else {
        status.className = "lm-status";
        status.innerHTML = "<b>" + n + " step" + (n > 1 ? "s" : "") + " taken</b>The pale dots show where the ball has been.";
      }
    }

    function step() {
      var g = slopes(1, 1, cut)[2], lr = +byId("lrA").value;
      trail.push(cut);
      if (trail.length > 40) trail.shift();
      cut = clamp(cut - lr * g, C0, C1);
      n++;
      return Math.abs(lr * g);
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      byId("runA").textContent = "Run";
    }

    byId("stepA").addEventListener("click", function () { stop(); step(); draw(); });
    byId("runA").addEventListener("click", function () {
      if (timer) { stop(); draw(); return; }
      byId("runA").textContent = "Pause";
      var runSteps = 0;
      timer = setInterval(function () {
        var moved = step();
        runSteps++;
        if (moved < 0.004) {
          stop();
          draw(["ok", "<b>Settled after " + n + " steps.</b>The ball stopped near cutoff " + fmt(cut, 2) + ", the bottom of the valley. The slope there is almost zero, so the steps became tiny."]);
        } else if (runSteps >= 80) {
          stop();
          draw(["bad", "<b>Still moving after " + runSteps + " more steps</b>" + (+byId("lrA").value >= 4
            ? "The step size is too big. Each step jumps over the bottom of the valley and lands on the other side."
            : "The step size is small, so progress is slow. Press Run again to continue, or raise the step size.")]);
        } else draw();
      }, 140);
    });
    byId("resetA").addEventListener("click", function () { stop(); cut = START; trail = []; n = 0; draw(); });
    byId("lrA").addEventListener("input", function () { draw(); });
    svg.addEventListener("click", function (event) {
      var box = svg.getBoundingClientRect(), px = (event.clientX - box.left) / box.width * W;
      stop();
      cut = clamp(C0 + (px - L) / (W - L - R) * (C1 - C0), C0, C1);
      trail = [];
      n = 0;
      draw();
    });
    Lemon.onTheme(build);
    build();
  })();

  // ---- three knobs: train

  (function () {
    var hs = byId("hist"), W = 400, H = 120, L = 40, R = 12, T = 10, B = 24;
    var LRS = [0.002, 0.005, 0.02, 0.05, 0.5], MAXN = 30000;
    var w1, w2, cut, n, hist, raf = null, note = null;
    var fc, hpath;
    function lr() { return LRS[+byId("lrB").value]; }

    function init(a, b, c) { w1 = a; w2 = b; cut = c; n = 0; hist = [totalError(w1, w2, cut)]; }

    function one() {
      var g = slopes(w1, w2, cut), rate = lr();
      w1 -= rate * g[0];
      w2 -= rate * g[1];
      cut -= rate * g[2];
      n++;
      if (n % 10 === 0) hist.push(totalError(w1, w2, cut));
    }

    function build() {
      fc = fruitChart("chartB");
      frame(hs, W, H, L, R, T, B);
      [0, 5, 10].forEach(function (e) { label(hs, L - 6, H - B - e / 10 * (H - T - B) + 4, "end", 12, e); });
      label(hs, W - R, H - 6, "end", 11.5, "steps →");
      hpath = el("path", { fill: "none", stroke: css("--lm-line"), "stroke-width": 2.2, "stroke-linejoin": "round" }, hs);
      draw(note);
    }

    function draw(msg) {
      note = msg || null;
      var e = totalError(w1, w2, cut), ok = countCorrect(w1, w2, cut);
      byId("olrB").textContent = fmt(lr(), 3);
      byId("rw1").textContent = fmt(w1, 2);
      byId("rw2").textContent = fmt(w2, 2);
      byId("rcut").textContent = fmt(cut, 2);
      byId("rerr").textContent = fmt(e, 2);
      byId("rok").textContent = ok;
      byId("rn").textContent = n.toLocaleString("en-IN");
      setLine(fc, w1, w2, cut);
      var pts = hist.concat([e]), m = Math.max(pts.length - 1, 1), stride = Math.ceil(pts.length / 300), d = "";
      for (var i = 0; i < pts.length; i += stride) {
        d += (d ? "L" : "M") + (L + i / m * (W - L - R)).toFixed(1) + " " + (H - B - Math.min(pts[i], 10) / 10 * (H - T - B)).toFixed(1);
      }
      d += "L" + (W - R) + " " + (H - B - Math.min(e, 10) / 10 * (H - T - B)).toFixed(1);
      hpath.setAttribute("d", d);
      var status = byId("statusB");
      if (msg) { status.className = "lm-status lm-status--" + msg[0]; status.innerHTML = msg[1]; }
      else if (n === 0) { status.className = "lm-status"; status.innerHTML = "<b>Untrained</b>The knobs start at values that sort the basket badly. Press Train."; }
      else {
        status.className = "lm-status";
        status.innerHTML = "<b>" + (raf ? "Training…" : "Paused") + "</b>" + ok + " of 20 correct. The error keeps falling even after all 20 are correct, because the neuron is still becoming more sure.";
      }
    }

    function stop() {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      byId("runB").textContent = "Train";
    }
    function done() { return countCorrect(w1, w2, cut) === 20 && totalError(w1, w2, cut) < 0.4; }
    function stuck() {
      var g = slopes(w1, w2, cut);
      return !done() && Math.max(Math.abs(g[0]), Math.abs(g[1]), Math.abs(g[2])) < 1e-6;
    }
    var STUCK = ["bad", '<b>Stuck on flat ground</b>The step was so big that the knobs jumped far away from the valley. The neuron is now completely sure about every fruit, and wrong about half of them. All three slopes are zero there, so the downhill rule has nothing to follow. Press "New random start" and pick a smaller step size.'];

    function tick() {
      for (var i = 0; i < 40; i++) { one(); if (done()) break; }
      if (!isFinite(w1 + w2 + cut) || stuck()) { stop(); draw(STUCK); return; }
      if (done()) {
        stop();
        draw(["ok", "<b>Trained in " + n.toLocaleString("en-IN") + " steps.</b>All 20 fruits are correct and the total error is below 0.4. The machine found these three knob values by itself, using only the examples and the downhill rule."]);
        return;
      }
      if (n >= MAXN) {
        stop();
        draw(["bad", "<b>Stopped after " + n.toLocaleString("en-IN") + ' steps</b>The neuron has not settled. Press "New random start" and try a step size of 0.005.']);
        return;
      }
      raf = requestAnimationFrame(tick);
      draw();
    }

    byId("runB").addEventListener("click", function () {
      if (raf) { stop(); draw(); return; }
      if (stuck()) { draw(STUCK); return; }
      if (done()) { draw(["ok", '<b>Already trained</b>Press "New random start" to watch it learn again from different starting knobs.']); return; }
      byId("runB").textContent = "Pause";
      raf = requestAnimationFrame(tick);
    });
    byId("stepB").addEventListener("click", function () { stop(); one(); draw(stuck() ? STUCK : null); });
    byId("resetB").addEventListener("click", function () {
      stop();
      function between(a, b) { return a + Math.random() * (b - a); }
      init(between(-0.3, 0.3), between(-0.3, 0.3), between(-1, 1));
      draw();
    });
    byId("lrB").addEventListener("input", function () { draw(); });
    init(-0.4, 0.3, 1);
    Lemon.onTheme(build);
    build();
  })();
})();
