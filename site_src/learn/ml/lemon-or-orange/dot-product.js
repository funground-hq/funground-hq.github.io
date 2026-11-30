// Step 2 of "Lemon or orange?": turn two numbers into one score (the dot product).
// Two charts of the basket of twenty, a score line, and a small quiz. Needs lemon.js, loaded first.

(function () {
  "use strict";
  var el = Lemon.el, fmt = Lemon.fmt, css = Lemon.css, byId = Lemon.byId, FRUITS = Lemon.FRUITS;

  var chartA, chartB, ringA, ringB, arrow;
  var picked = FRUITS[11];   // the fruit the reader has picked

  // The key under the second chart also shows the arrow. The arrow's colour comes from lemon.css.
  byId("legendB").insertAdjacentHTML("beforeend",
    '<span><svg viewBox="0 0 16 16" aria-hidden="true"><path class="lm-swatch-arrow" d="M2 13L13 3M13 3H7.5M13 3V8.5"/></svg>Score grows this way</span>');

  // Draw both charts from nothing. The theme calls this again.
  function build() {
    chartA = Lemon.makeChart(byId("chartA"));
    chartB = Lemon.makeChart(byId("chartB"));
    ringA = addFruits(chartA);
    ringB = addFruits(chartB);
    arrow = el("path", { fill: "none", stroke: css("--lm-line"), "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }, chartB.line);
    update();
  }

  // Put the twenty fruits on a chart. Returns the ring that shows the picked fruit.
  function addFruits(chart) {
    FRUITS.forEach(function (f) { Lemon.fruitMark(chart.fruit, chart.sx(f.size), chart.sy(f.colour), f.k); });
    return el("circle", { r: 12, fill: "none", stroke: css("--lm-highlight"), "stroke-width": 2.2 }, chart.top);
  }

  // The score of every fruit on a number line: lemons on the upper row, oranges on the lower row.
  // A band shows the gap between the two kinds, or the overlap when they are mixed.
  function drawScoreLine(a, b) {
    var svg = byId("scoreline"), W = 400, H = 118, L = 14, R = 14;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = "";
    var scores = FRUITS.map(function (f) { return { f: f, s: a * f.size + b * f.colour }; });
    var all = scores.map(function (d) { return d.s; });
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    if (hi - lo < 1) { lo -= 1; hi += 1; }
    var pad = (hi - lo) * 0.08;
    lo -= pad; hi += pad;
    function x(s) { return L + (s - lo) / (hi - lo) * (W - L - R); }
    var lemons = scores.filter(function (d) { return d.f.k === "L"; }).map(function (d) { return d.s; });
    var oranges = scores.filter(function (d) { return d.f.k === "O"; }).map(function (d) { return d.s; });
    var maxL = Math.max.apply(null, lemons), minL = Math.min.apply(null, lemons);
    var maxO = Math.max.apply(null, oranges), minO = Math.min.apply(null, oranges);
    var state, bandA, bandB;
    if (maxL < minO) { state = "ok"; bandA = maxL; bandB = minO; }
    else if (maxO < minL) { state = "flip"; bandA = maxO; bandB = minL; }
    else { state = "mix"; bandA = Math.max(minL, minO); bandB = Math.min(maxL, maxO); }
    el("rect", { x: x(bandA), y: 10, width: Math.max(x(bandB) - x(bandA), 2), height: 66, rx: 4,
      fill: state === "mix" ? css("--lm-wrong") : css("--lm-line"), opacity: 0.3 }, svg);
    el("line", { x1: L, y1: 84, x2: W - R, y2: 84, stroke: css("--lm-axis"), "stroke-width": 1 }, svg);
    var span = hi - lo;
    var step = [0.5, 1, 2, 5, 10, 20].find(function (s) { return span / s <= 8; }) || 20;
    for (var t = Math.ceil(lo / step) * step; t <= hi; t += step) {
      el("line", { x1: x(t), y1: 84, x2: x(t), y2: 89, stroke: css("--lm-axis") }, svg);
      el("text", { x: x(t), y: 103, "text-anchor": "middle", "font-size": 12, fill: css("--lm-axis") }, svg).textContent = fmt(t, step < 1 ? 1 : 0);
    }
    el("text", { x: W - R, y: 116, "text-anchor": "end", "font-size": 11.5, fill: css("--lm-axis") }, svg).textContent = "score →";
    scores.forEach(function (d) { Lemon.fruitMark(svg, x(d.s), d.f.k === "L" ? 28 : 58, d.f.k, 6.5); });
    var mine = scores[picked.id];
    el("circle", { cx: x(mine.s), cy: picked.k === "L" ? 28 : 58, r: 11, fill: "none", stroke: css("--lm-highlight"), "stroke-width": 2.2 }, svg);
    return { state: state, maxL: maxL, minO: minO, bandA: bandA, bandB: bandB,
      inBand: scores.filter(function (d) { return d.s >= bandA - 1e-9 && d.s <= bandB + 1e-9; }).length };
  }

  // Show everything that depends on the sliders and the picked fruit.
  function update() {
    var a = +byId("sa").value, b = +byId("sb").value, f = picked;
    byId("oa").textContent = fmt(a);
    byId("ob").textContent = fmt(b);
    [[ringA, chartA], [ringB, chartB]].forEach(function (pair) {
      pair[0].setAttribute("cx", pair[1].sx(f.size));
      pair[0].setAttribute("cy", pair[1].sy(f.colour));
    });
    byId("pickA").innerHTML = "This is " + (f.k === "O" ? "an <b>orange</b>" : "a <b>lemon</b>") + ".<br>Size <b>" + fmt(f.size) +
      " cm</b><br>Colour score <b>" + fmt(f.colour) + "</b><br>Written as a list: <b>[" + fmt(f.size) + ", " + fmt(f.colour) + "]</b>";
    var s = a * f.size + b * f.colour;
    var sum = "(" + fmt(a) + " × " + fmt(f.size) + ") + (" + fmt(b) + " × " + fmt(f.colour) + ")";
    byId("calcB").innerHTML = '<span class="lm-small">' + (f.k === "O" ? "Orange" : "Lemon") + " [" + fmt(f.size) + ", " + fmt(f.colour) + "]</span>" +
      sum + "<br>= " + fmt(a * f.size, 2) + " + " + fmt(b * f.colour, 2) + " = <b>" + fmt(s, 2) + "</b>";
    byId("dotB").innerHTML = "[" + fmt(a) + ", " + fmt(b) + "] · [" + fmt(f.size) + ", " + fmt(f.colour) + "] = " + sum + " = <b>" + fmt(s, 2) + "</b>" +
      '<span class="lm-small">These are your importance numbers and the fruit you picked above.</span>';
    var n = Math.hypot(a, b);
    if (n < 1e-9) arrow.setAttribute("d", "");
    else {
      var ux = a / n, uy = b / n;
      var x0 = chartB.sx(5 - ux * 1.6), y0 = chartB.sy(5 - uy * 1.6), x1 = chartB.sx(5 + ux * 1.6), y1 = chartB.sy(5 + uy * 1.6);
      var dx = x1 - x0, dy = y1 - y0, m = Math.hypot(dx, dy), hx = dx / m, hy = dy / m;
      arrow.setAttribute("d", "M" + x0 + " " + y0 + "L" + x1 + " " + y1 +
        "M" + x1 + " " + y1 + "L" + (x1 - hx * 14 - hy * 8) + " " + (y1 - hy * 14 + hx * 8) +
        "M" + x1 + " " + y1 + "L" + (x1 - hx * 14 + hy * 8) + " " + (y1 - hy * 14 - hx * 8));
    }
    var r = drawScoreLine(a, b), status = byId("statusB");
    if (n < 1e-9) {
      status.className = "lm-status";
      status.innerHTML = "<b>Every fruit scores 0</b>Both importance numbers are zero, so nothing counts. Move a slider.";
    } else if (r.state === "ok") {
      status.className = "lm-status lm-status--ok";
      status.innerHTML = "<b>Sorted. Every lemon scores below every orange.</b>The highest lemon scores " + fmt(r.maxL, 2) +
        " and the lowest orange scores " + fmt(r.minO, 2) + ". The green band is the empty gap between them. A wider gap is a safer sort. Try other values that also work.";
    } else if (r.state === "flip") {
      status.className = "lm-status";
      status.innerHTML = "<b>Sorted, but upside down</b>Every orange now scores below every lemon. That also separates them. For the next step we want oranges to score high, so try positive importance numbers.";
    } else {
      status.className = "lm-status";
      status.innerHTML = "<b>Not sorted yet</b>Lemons and oranges overlap between " + fmt(r.bandA, 2) + " and " + fmt(r.bandB, 2) +
        " (the red band). " + r.inBand + " fruits sit in the overlap. Change the importance numbers until the band turns green.";
    }
  }

  function pick(chart, event) {
    var f = Lemon.nearestFruit(chart.at(event), 1.3);
    if (f) { picked = f; update(); }
  }
  function next() { picked = FRUITS[(picked.id + 7) % FRUITS.length]; update(); }
  function setWeights(sizeWeight, colourWeight) {
    byId("sa").value = sizeWeight;
    byId("sb").value = colourWeight;
    update();
  }

  byId("chartA").addEventListener("click", function (event) { pick(chartA, event); });
  byId("chartB").addEventListener("click", function (event) { pick(chartB, event); });
  byId("nextA").addEventListener("click", next);
  byId("nextB").addEventListener("click", next);
  byId("onlyW").addEventListener("click", function () { setWeights(1, 0); });
  byId("onlyC").addEventListener("click", function () { setWeights(0, 1); });
  byId("sa").addEventListener("input", update);
  byId("sb").addEventListener("input", update);

  // The quiz: [2, 1] · [3, 4] = 10.
  byId("quiz").addEventListener("submit", function (event) {
    event.preventDefault();
    var text = byId("qin").value.trim(), message = byId("qmsg");
    message.className = "lm-quizmsg lm-quizmsg--err";
    if (text === "") message.textContent = "Enter an answer first.";
    else if (isNaN(Number(text))) message.textContent = "Enter a number.";
    else if (Number(text) === 10) {
      message.className = "lm-quizmsg";
      message.textContent = "Correct. (2 × 3) + (1 × 4) = 6 + 4 = 10.";
    } else message.textContent = "Not yet. Multiply the first numbers, multiply the second numbers, then add the two results.";
  });
  byId("qin").addEventListener("input", function () { byId("qmsg").textContent = ""; });

  Lemon.onTheme(build);
  build();
})();
