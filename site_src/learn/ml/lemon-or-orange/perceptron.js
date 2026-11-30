// Step 3 of "Lemon or orange?": build a neuron by hand.
// A chart with the neuron's line, three sliders, and a diagram of what happens inside for one fruit.
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var el = Lemon.el, fmt = Lemon.fmt, css = Lemon.css, byId = Lemon.byId, FRUITS = Lemon.FRUITS;

  var KIND = { L: "lemon", O: "orange" };
  var chart, shade, boundary, wrongMarks, unknownMark, ring;
  var diagram = {};                 // the parts of the neuron diagram that change with the fruit
  var picked = FRUITS[7];           // the fruit the reader has picked, or a spot for a new, unknown fruit

  // The key under the chart also shows the wrong-answer ring. Its colour comes from lemon.css.
  byId("legend").insertAdjacentHTML("beforeend",
    '<span><svg viewBox="0 0 16 16" aria-hidden="true"><circle class="lm-swatch-wrong" cx="8" cy="8" r="6"/></svg>Wrong answer</span>');

  // Draw the chart and the diagram from nothing. The theme calls this again.
  function build() {
    chart = Lemon.makeChart(byId("chart"));
    shade = el("polygon", { fill: css("--lm-side"), opacity: 0.16 }, chart.back);
    boundary = el("line", { stroke: css("--lm-line"), "stroke-width": 2.6, "stroke-linecap": "round" }, chart.line);
    FRUITS.forEach(function (f) { Lemon.fruitMark(chart.fruit, chart.sx(f.size), chart.sy(f.colour), f.k); });
    wrongMarks = el("g", {}, chart.top);
    unknownMark = el("g", {}, chart.top);
    ring = el("circle", { r: 13, fill: "none", stroke: css("--lm-highlight"), "stroke-width": 2.2, "stroke-dasharray": "4 3" }, chart.top);
    buildDiagram();
    update();
  }

  // The neuron diagram: two inputs, two weights, an adding circle, the cutoff test and the answer.
  // Its colours are classes (lm-nn__*) in lemon.css, so it follows the theme. The numbers are filled in by update().
  function buildDiagram() {
    var svg = byId("neuron");
    svg.setAttribute("viewBox", "0 0 400 206");
    svg.innerHTML = "";
    function box(x, y, w, h, cls) { return el("rect", { x: x, y: y, width: w, height: h, rx: 10, "class": cls }, svg); }
    function text(x, y, cls) { return el("text", { x: x, y: y, "text-anchor": "middle", "class": cls }, svg); }
    function line(d) { return el("path", { d: d, "class": "lm-nn__line" }, svg); }
    line("M112 43L168 72");
    line("M112 127L168 98");
    line("M245 85H276M270 80l6 5-6 5");
    line("M336 122V148M331 142l5 6 5-6");
    box(8, 20, 104, 46, "lm-nn__in");
    box(8, 104, 104, 46, "lm-nn__in");
    text(60, 38, "lm-nn__label").textContent = "Size";
    text(60, 122, "lm-nn__label").textContent = "Colour score";
    diagram.in1 = text(60, 57, "lm-nn__value");
    diagram.in2 = text(60, 141, "lm-nn__value");
    diagram.w1 = text(146, 46, "lm-nn__weight");
    diagram.w2 = text(146, 134, "lm-nn__weight");
    el("circle", { cx: 205, cy: 85, r: 40, "class": "lm-nn__calc" }, svg);
    text(205, 78, "lm-nn__label").textContent = "add up";
    diagram.sum = text(205, 98, "lm-nn__value");
    box(280, 50, 112, 72, "lm-nn__calc");
    text(336, 74, "lm-nn__label").textContent = "above cutoff";
    diagram.cut = text(336, 96, "lm-nn__value");
    diagram.answer = text(336, 112, "lm-nn__label");
    diagram.outBox = box(280, 150, 112, 46, "lm-nn__out");
    text(336, 167, "lm-nn__label").textContent = "machine says";
    diagram.out = text(336, 186, "lm-nn__value");
  }

  // Show everything that depends on the sliders and the picked fruit.
  function update() {
    var w1 = +byId("s1").value, w2 = +byId("s2").value, cut = +byId("s3").value;
    byId("o1").textContent = fmt(w1);
    byId("o2").textContent = fmt(w2);
    byId("o3").textContent = fmt(cut);
    shade.setAttribute("points", Lemon.sidePolygon(chart, w1, w2, cut));
    var ends = Lemon.boundaryEnds(w1, w2, cut);
    if (ends) {
      boundary.setAttribute("x1", chart.sx(ends[0][0])); boundary.setAttribute("y1", chart.sy(ends[0][1]));
      boundary.setAttribute("x2", chart.sx(ends[1][0])); boundary.setAttribute("y2", chart.sy(ends[1][1]));
      boundary.style.display = "";
    } else boundary.style.display = "none";

    wrongMarks.innerHTML = "";
    var right = 0;
    FRUITS.forEach(function (f) {
      var says = (w1 * f.size + w2 * f.colour > cut) ? 1 : 0;
      if (says === f.t) right++;
      else el("circle", { cx: chart.sx(f.size), cy: chart.sy(f.colour), r: 11.5, fill: "none", stroke: css("--lm-wrong"), "stroke-width": 2.6 }, wrongMarks);
    });
    byId("rc").textContent = right;
    byId("rw").textContent = FRUITS.length - right;
    var status = byId("status"), wrong = FRUITS.length - right;
    if (right === FRUITS.length) {
      status.className = "lm-status lm-status--ok";
      status.innerHTML = "<b>All 20 correct.</b>Your neuron sorts the whole basket. Many other settings also work. Try to find one where the line has plenty of empty space on both sides.";
    } else if (!ends) {
      status.className = "lm-status";
      status.innerHTML = "<b>Both weights are zero</b>Every fruit scores 0, so every fruit gets the same answer. Give at least one weight a value.";
    } else {
      status.className = "lm-status";
      status.innerHTML = "<b>" + wrong + " wrong so far</b>Look at the fruits with a red ring. Would turning the line or sliding it bring them to the right side?";
    }

    // the picked fruit
    unknownMark.innerHTML = "";
    var x = chart.sx(picked.size), y = chart.sy(picked.colour);
    if (!picked.k) {
      el("circle", { cx: x, cy: y, r: 8, fill: css("--lm-unknown"), stroke: css("--ink"), "stroke-width": 1.5 }, unknownMark);
      el("text", { x: x, y: y + 4.5, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: css("--ink") }, unknownMark).textContent = "?";
    }
    ring.setAttribute("cx", x);
    ring.setAttribute("cy", y);
    var score = w1 * picked.size + w2 * picked.colour, says = score > cut ? "orange" : "lemon";
    diagram.in1.textContent = fmt(picked.size) + " cm";
    diagram.in2.textContent = fmt(picked.colour);
    diagram.w1.textContent = "× " + fmt(w1);
    diagram.w2.textContent = "× " + fmt(w2);
    diagram.sum.textContent = fmt(score, 2);
    diagram.cut.textContent = fmt(cut) + " ?";
    diagram.answer.textContent = score > cut ? "yes" : "no";
    diagram.out.textContent = says;
    diagram.outBox.setAttribute("class", "lm-nn__out lm-nn__out--" + says);
    var name = picked.k ? (picked.k === "O" ? "Orange" : "Lemon") : "Unknown fruit";
    var verdict = "";
    if (picked.k) verdict = (says === KIND[picked.k]) ? " <b>Correct.</b>"
      : " <b>Wrong:</b> it is really " + (picked.k === "O" ? "an orange" : "a lemon") + ".";
    byId("calc").innerHTML = '<span class="lm-small">' + name + " [" + fmt(picked.size) + ", " + fmt(picked.colour) + "]</span>" +
      "score = (" + fmt(w1) + " × " + fmt(picked.size) + ") + (" + fmt(w2) + " × " + fmt(picked.colour) + ") = <b>" + fmt(score, 2) + "</b><br>" +
      fmt(score, 2) + " is " + (score > cut ? "above" : "not above") + " the cutoff " + fmt(cut) + ", so the machine says <b>" + says + "</b>." + verdict;
    var bias = -cut, terms = "(" + fmt(w1) + " × size) + (" + fmt(w2) + " × colour)";
    byId("forms").innerHTML = '<span class="lm-small">With a cutoff</span>' + terms + " &gt; " + fmt(cut) +
      '<span class="lm-small lm-small--gap">With a bias (bias = ' + fmt(bias) + ")</span>" + terms + " " +
      (bias < 0 ? "− " + fmt(-bias) : "+ " + fmt(bias)) + " &gt; 0";
  }

  function round(v) { return Math.min(10, Math.max(0, Math.round(v * 2) / 2)); }
  byId("chart").addEventListener("click", function (event) {
    var p = chart.at(event), f = Lemon.nearestFruit(p, 0.6);
    picked = f || { k: null, size: round(p.size), colour: round(p.colour) };
    update();
  });
  ["s1", "s2", "s3"].forEach(function (id) { byId(id).addEventListener("input", update); });

  Lemon.onTheme(build);
  build();
})();
