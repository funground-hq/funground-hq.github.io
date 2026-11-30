// Step 1 of "Lemon or orange?": sort by remembering the examples (k nearest neighbours).
// Two charts: the basket of twenty fruits ("a", with the wrong-sticker switch) and the harder basket ("b").
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var el = Lemon.el, fmt = Lemon.fmt, css = Lemon.css, byId = Lemon.byId, NAMES_OF = Lemon.NAMES_OF;

  // The k nearest examples to the point p, closest first. `skip` leaves one example out (for the fair test).
  function nearest(data, p, k, skip) {
    return data
      .filter(function (f) { return f !== skip; })
      .map(function (f) { return { f: f, d: Math.hypot(f.size - p.size, f.colour - p.colour) }; })
      .sort(function (a, b) { return a.d - b.d; })
      .slice(0, k);
  }

  // The vote of the neighbours: true when most of them are oranges.
  function saysOrange(neighbours) {
    return neighbours.filter(function (n) { return n.f.t === 1; }).length * 2 > neighbours.length;
  }

  var GRID = 40;           // the "answer for every spot" is a 40 x 40 grid of small squares
  var WRONG_STICKER = 12;  // the orange (in the basket of twenty) that the sticker turns into a "lemon"

  // One chart with its controls. `id` is "a" or "b": the ids of the parts are id + "_chart", "_k", "_all" and so on.
  // `other` is what the other vote is called. `start` is where the unknown fruit begins.
  function knnWidget(id, base, other, start) {
    var svg = byId(id + "_chart");
    var chart, cells, links, marks, top;
    var q = start;       // the unknown fruit
    var data = base;     // the examples, with the wrong sticker on one when it is ticked

    // Draw the chart from nothing, then fill it from the controls and q. The theme calls this again.
    function build() {
      chart = Lemon.makeChart(svg);
      cells = [];
      var step = 10 / GRID;
      for (var i = 0; i < GRID; i++) {
        for (var j = 0; j < GRID; j++) {
          var x0 = i * step, y0 = j * step;
          cells.push({ size: x0 + step / 2, colour: y0 + step / 2, rect: el("rect", {
            x: chart.sx(x0), y: chart.sy(y0 + step), width: chart.sx(step) - chart.sx(0) + 0.5, height: chart.sy(0) - chart.sy(step) + 0.5,
            fill: css("--lm-side"), opacity: 0 }, chart.back) });
        }
      }
      links = el("g", {}, chart.line);
      marks = el("g", {}, chart.fruit);
      top = el("g", {}, chart.top);
      update(true);
    }

    // Show the vote for q. `redrawAll` also redraws the fruit, the shading and the fair-test score:
    // it is needed when k or a tick box changes, not when only the unknown fruit moves.
    function update(redrawAll) {
      var k = +byId(id + "_k").value;
      byId(id + "_ok").textContent = k;
      if (redrawAll) {
        var sticker = byId(id + "_sticker") && byId(id + "_sticker").checked;
        data = sticker ? base.map(function (f, i) {
          return i === WRONG_STICKER ? { size: f.size, colour: f.colour, k: "L", t: 0, wrong: true } : f;
        }) : base;
        marks.innerHTML = "";
        data.forEach(function (f) {
          Lemon.fruitMark(marks, chart.sx(f.size), chart.sy(f.colour), f.k);
          if (f.wrong) el("circle", { cx: chart.sx(f.size), cy: chart.sy(f.colour), r: 12, fill: "none", stroke: css("--lm-wrong"),
            "stroke-width": 2.4, "stroke-dasharray": "4 3" }, marks);
        });
        var all = byId(id + "_all").checked;
        cells.forEach(function (c) { c.rect.setAttribute("opacity", all && saysOrange(nearest(data, c, k)) ? 0.2 : 0); });
        if (byId(id + "_loo")) {
          var right = data.filter(function (f) { return (saysOrange(nearest(data, f, k, f)) ? 1 : 0) === f.t; }).length;
          byId(id + "_loo").textContent = right + " of " + data.length;
        }
      }
      links.innerHTML = "";
      top.innerHTML = "";
      var neighbours = nearest(data, q, k), x = chart.sx(q.size), y = chart.sy(q.colour);
      neighbours.forEach(function (n) {
        el("line", { x1: x, y1: y, x2: chart.sx(n.f.size), y2: chart.sy(n.f.colour), stroke: css("--lm-line"), "stroke-width": 2 }, links);
        el("circle", { cx: chart.sx(n.f.size), cy: chart.sy(n.f.colour), r: 11, fill: "none", stroke: css("--lm-line"), "stroke-width": 2.2 }, top);
      });
      el("circle", { cx: x, cy: y, r: 8, fill: css("--lm-unknown"), stroke: css("--ink"), "stroke-width": 1.8 }, top);
      el("text", { x: x, y: y + 4.5, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: css("--ink") }, top).textContent = "?";
      var yes = neighbours.filter(function (n) { return n.f.t === 1; }).length, no = neighbours.length - yes, isOrange = yes > no;
      var first = neighbours[0], ds = q.size - first.f.size, dc = q.colour - first.f.colour;
      byId(id + "_calc").innerHTML = '<span class="lm-small">Unknown fruit [' + fmt(q.size) + ", " + fmt(q.colour) + "] · closest example: " +
        NAMES_OF[first.f.k] + " [" + fmt(first.f.size) + ", " + fmt(first.f.colour) + "]</span>" +
        "distance to it = √( " + fmt(Math.abs(ds)) + "² + " + fmt(Math.abs(dc)) + "² ) = <b>" + fmt(first.d, 2) + "</b>" +
        '<span class="lm-small lm-small--gap">The ' + k + " closest: " +
        neighbours.map(function (n) { return NAMES_OF[n.f.k] + " " + fmt(n.d, 2); }).join(" · ") + "</span>" +
        "Vote: " + yes + " for orange, " + no + " for " + other + " → <b>" + (isOrange ? "orange" : other) + "</b>";
      var status = byId(id + "_st");
      if (status) {
        var wrong = neighbours.some(function (n) { return n.f.wrong; });
        if (wrong && k === 1) {
          status.className = "lm-status lm-status--bad";
          status.innerHTML = '<b>Decided by the wrong sticker</b>The single closest example is the wrongly labelled fruit, so the answer here is "lemon". Raise k and look again.';
        } else if (wrong) {
          status.className = "lm-status lm-status--ok";
          status.innerHTML = "<b>The wrong sticker is outvoted</b>It is among the " + k + " closest, but the others disagree with it.";
        } else {
          status.className = "lm-status";
          status.innerHTML = "<b>k = " + k + "</b>" + (k === 1 ? "One example decides. Tap near the border between the two groups and watch the answer flip."
            : "The majority of " + k + " examples decides.");
        }
      }
    }

    function round(v) { return Math.min(10, Math.max(0, Math.round(v * 10) / 10)); }
    svg.addEventListener("click", function (event) {
      var p = chart.at(event);
      q = { size: round(p.size), colour: round(p.colour) };
      update(false);
    });
    byId(id + "_k").addEventListener("input", function () { update(true); });
    byId(id + "_all").addEventListener("change", function () { update(true); });
    if (byId(id + "_sticker")) byId(id + "_sticker").addEventListener("change", function () { update(true); });
    Lemon.onTheme(build);
    build();
  }

  knnWidget("a", Lemon.FRUITS, "lemon", { size: 5.6, colour: 5.2 });
  knnWidget("b", Lemon.HARD, "not an orange", { size: 4.6, colour: 5.6 });
})();
