// The start page of "Lemon or orange?": the chart of the twenty fruits. Tap a fruit to read its two numbers.
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var el = Lemon.el, fmt = Lemon.fmt, css = Lemon.css, byId = Lemon.byId, FRUITS = Lemon.FRUITS;

  var svg = byId("chart");
  var chart, ring;
  var selected = FRUITS[9];   // the fruit whose numbers are shown

  function show() {
    ring.setAttribute("cx", chart.sx(selected.size));
    ring.setAttribute("cy", chart.sy(selected.colour));
    byId("pick").innerHTML = (selected.k === "O" ? "An <b>orange</b>" : "A <b>lemon</b>") +
      ": size <b>" + fmt(selected.size) + " cm</b>, colour score <b>" + fmt(selected.colour) + "</b>";
  }

  // Draw the chart. It is drawn again, with the same selection, when the theme changes.
  function draw() {
    chart = Lemon.makeChart(svg);
    FRUITS.forEach(function (f) { Lemon.fruitMark(chart.fruit, chart.sx(f.size), chart.sy(f.colour), f.k); });
    ring = el("circle", { r: 12, fill: "none", stroke: css("--lm-highlight"), "stroke-width": 2.5 }, chart.top);
    show();
  }

  svg.addEventListener("click", function (event) {
    var f = Lemon.nearestFruit(chart.at(event), 1.3);
    if (f) { selected = f; show(); }
  });
  Lemon.onTheme(draw);
  draw();
})();
