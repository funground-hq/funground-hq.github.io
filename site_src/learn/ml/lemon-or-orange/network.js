// Step 6 of "Lemon or orange?": many neurons working together (a small neural network).
// Four widgets on the harder basket: one neuron that cannot sort it, two helpers and a judge set by hand,
// a network that trains itself (nine knobs), and the blame diagram (backpropagation) for one fruit.
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var el = Lemon.el, fmt = Lemon.fmt, css = Lemon.css, byId = Lemon.byId, NAMES_OF = Lemon.NAMES_OF;

  // The harder basket, each fruit with an id. (Lemon.HARD is shared by the pages, so it is copied, not changed.)
  var B5 = Lemon.HARD.map(function (f, i) { return { id: i, size: f.size, colour: f.colour, k: f.k, t: f.t }; });

  // ---- legends: lemon.js fills the fruits; each chart adds its own extra entry here ----

  function addLegend(id, shape, text) {
    byId(id).insertAdjacentHTML("beforeend", '<span><svg viewBox="0 0 16 16" aria-hidden="true">' + shape + "</svg>" + text + "</span>");
  }
  var WRONG_SHAPE = '<circle class="lm-swatch-wrong" cx="8" cy="8" r="6"/>';
  addLegend("leg1", WRONG_SHAPE, "Wrong answer");
  addLegend("leg2", WRONG_SHAPE, "Wrong answer");
  addLegend("leg3", '<path class="lm-swatch-line" d="M1 12L15 4"/>', "A helper's line");

  // ---- small helpers for the charts ----

  function plot5(ch) {
    B5.forEach(function (f) { Lemon.fruitMark(ch.fruit, ch.sx(f.size), ch.sy(f.colour), f.k); });
  }

  // Circle every fruit that saysFn gets wrong. Returns how many it gets right.
  function rings(g, ch, saysFn) {
    g.innerHTML = "";
    var ok = 0;
    B5.forEach(function (f) {
      if ((saysFn(f) ? 1 : 0) === f.t) ok++;
      else el("circle", { cx: ch.sx(f.size), cy: ch.sy(f.colour), r: 11.5, fill: "none", stroke: css("--lm-wrong"), "stroke-width": 2.6 }, g);
    });
    return ok;
  }

  // The fruit nearest to p, if it is closer than d.
  function near5(p, d) {
    var best = null, bd = d;
    B5.forEach(function (f) {
      var q = Math.hypot(f.size - p.size, f.colour - p.colour);
      if (q < bd) { bd = q; best = f; }
    });
    return best;
  }

  // Put a line element on the two end points e (or hide it when there are none).
  function setSeg(line, ch, e) {
    if (!e) { line.style.display = "none"; return; }
    line.style.display = "";
    line.setAttribute("x1", ch.sx(e[0][0])); line.setAttribute("y1", ch.sy(e[0][1]));
    line.setAttribute("x2", ch.sx(e[1][0])); line.setAttribute("y2", ch.sy(e[1][1]));
  }

  function setStatus(node, kind, html) {
    node.className = "lm-status" + (kind ? " lm-status--" + kind : "");
    node.innerHTML = html;
  }

  // A line, a box and a piece of text for the two network diagrams. Colours come from the lm-net classes in lemon.css.
  function wire(svg, x1, y1, x2, y2) { return el("line", { x1: x1, y1: y1, x2: x2, y2: y2, class: "lm-net__wire" }, svg); }
  function box(svg, x, y, w, h, cls) { return el("rect", { x: x, y: y, width: w, height: h, rx: 10, class: cls }, svg); }
  function text(svg, x, y, size, weight, cls, anchor) {
    return el("text", { x: x, y: y, "font-size": size, "font-weight": weight, class: cls, "text-anchor": anchor || "middle" }, svg);
  }

  // ---- 1: one neuron cannot do it ----

  function oneNeuron() {
    var ch, shade, line, wrong;
    function build() {
      ch = Lemon.makeChart(byId("c1"));
      shade = el("polygon", { fill: css("--lm-side"), opacity: 0.16 }, ch.back);
      line = el("line", { stroke: css("--lm-line"), "stroke-width": 2.6, "stroke-linecap": "round" }, ch.line);
      plot5(ch);
      wrong = el("g", {}, ch.top);
      update();
    }
    function update() {
      var w1 = +byId("a1").value, w2 = +byId("a2").value, cut = +byId("a3").value;
      byId("oa1").textContent = fmt(w1); byId("oa2").textContent = fmt(w2); byId("oa3").textContent = fmt(cut);
      shade.setAttribute("points", Lemon.sidePolygon(ch, w1, w2, cut));
      setSeg(line, ch, Lemon.boundaryEnds(w1, w2, cut));
      var ok = rings(wrong, ch, function (f) { return w1 * f.size + w2 * f.colour > cut; });
      byId("r1c").textContent = ok; byId("r1w").textContent = 38 - ok;
      if (ok >= 31) {
        setStatus(byId("st1"), "ok", "<b>" + ok + " of 38. That is the best one line can do.</b>Look at the fruits that are still wrong. Any move of the line that fixes them breaks others.");
      } else {
        setStatus(byId("st1"), "", "<b>" + (38 - ok) + " wrong</b>Turn and slide the line. See how high you can get the count.");
      }
    }
    ["a1", "a2", "a3"].forEach(function (id) { byId(id).addEventListener("input", update); });
    Lemon.onTheme(build);
    build();
  }

  // ---- 2: two helpers and a judge, set by hand ----

  function helpersAndJudge() {
    var ch, shade, lineA, lineB, wrong, labelA, labelB, ring;
    var net = byId("net");
    var d = {};                       // the changing texts and the answer box of the diagram
    var rule = "and";                 // the judge's rule: "and" (cutoff 1.5) or "or" (cutoff 0.5)
    var sel = B5[22];                 // the fruit followed through the three neurons

    function arrow(path) { return el("path", { d: path, class: "lm-net__arrow" }, net); }

    function build() {
      ch = Lemon.makeChart(byId("c2"));
      shade = el("polygon", { fill: css("--lm-side"), opacity: 0.16 }, ch.back);
      var lineAttrs = { stroke: css("--lm-line"), "stroke-width": 2.6, "stroke-linecap": "round" };
      lineA = el("line", lineAttrs, ch.line);
      lineB = el("line", lineAttrs, ch.line);
      plot5(ch);
      wrong = el("g", {}, ch.top);
      labelA = text(ch.top, 0, 0, 12, 700, "lm-net__label");
      labelA.textContent = "A";
      labelB = text(ch.top, 0, 0, 12, 700, "lm-net__label", "start");
      labelB.textContent = "B";
      ring = el("circle", { r: 13, fill: "none", stroke: css("--lm-highlight"), "stroke-width": 2.2, "stroke-dasharray": "4 3" }, ch.top);

      // the diagram: size and colour go to the helpers, the helpers go to the judge
      net.setAttribute("viewBox", "0 0 400 200");
      net.innerHTML = "";
      arrow("M96 46H134M128 41l6 5-6 5"); arrow("M96 154H134M128 149l6 5-6 5");
      arrow("M244 46L282 64M274 65l8-1-5-7"); arrow("M244 154L282 100M282 109v-9l-8 4");
      arrow("M340 118V140M335 134l5 6 5-6");
      box(net, 6, 24, 90, 44, "lm-net__in"); box(net, 6, 132, 90, 44, "lm-net__in");
      text(net, 51, 41, 11.5, 700, "lm-net__soft").textContent = "Size";
      text(net, 51, 149, 11.5, 700, "lm-net__soft").textContent = "Colour score";
      d.i1 = text(net, 51, 59, 15, 700, "lm-net__t"); d.i2 = text(net, 51, 167, 15, 700, "lm-net__t");
      box(net, 138, 14, 106, 64, "lm-net__neuron"); box(net, 138, 122, 106, 64, "lm-net__neuron");
      text(net, 191, 31, 11.5, 700, "lm-net__t").textContent = "Helper A";
      text(net, 191, 139, 11.5, 700, "lm-net__t").textContent = "Helper B";
      d.qa = text(net, 191, 49, 13, 400, "lm-net__t"); d.ra = text(net, 191, 68, 14, 700, "lm-net__t");
      d.qb = text(net, 191, 157, 13, 400, "lm-net__t"); d.rb = text(net, 191, 176, 14, 700, "lm-net__t");
      box(net, 286, 42, 108, 76, "lm-net__neuron");
      text(net, 340, 59, 11.5, 700, "lm-net__t").textContent = "Judge";
      d.js = text(net, 340, 78, 14, 700, "lm-net__t"); d.jq = text(net, 340, 96, 12.5, 400, "lm-net__t"); d.jr = text(net, 340, 111, 12.5, 700, "lm-net__t");
      d.out = box(net, 286, 144, 108, 44, "lm-net__out");
      text(net, 340, 160, 11.5, 400, "lm-net__soft").textContent = "network says";
      d.ot = text(net, 340, 178, 14, 700, "lm-net__t");
      update();
    }

    function update() {
      var ca = +byId("b1").value, cb = +byId("b2").value, jc = rule === "and" ? 1.5 : 0.5;
      byId("ob1").textContent = fmt(ca, 2); byId("ob2").textContent = fmt(cb, 2);
      byId("ruleAnd").className = "md-button" + (rule === "and" ? " md-button--primary" : "");
      byId("ruleOr").className = "md-button" + (rule === "or" ? " md-button--primary" : "");
      byId("ruleAnd").setAttribute("aria-pressed", rule === "and");
      byId("ruleOr").setAttribute("aria-pressed", rule === "or");
      var corners = rule === "and" ? [[ca, cb], [10, cb], [10, 10], [ca, 10]] : [[ca, 0], [10, 0], [10, 10], [0, 10], [0, cb], [ca, cb]];
      shade.setAttribute("points", corners.map(function (p) { return ch.sx(p[0]) + "," + ch.sy(p[1]); }).join(" "));
      setSeg(lineA, ch, [[ca, -1], [ca, 11]]);
      setSeg(lineB, ch, [[-1, cb], [11, cb]]);
      labelA.setAttribute("x", Math.min(ch.sx(10) - 8, Math.max(ch.sx(0) + 8, ch.sx(ca) + 10))); labelA.setAttribute("y", ch.sy(10) + 14);
      labelB.setAttribute("x", ch.sx(10) - 14); labelB.setAttribute("y", Math.max(ch.sy(10) + 26, ch.sy(cb) - 6));
      var ok = rings(wrong, ch, function (f) { return (f.size > ca ? 1 : 0) + (f.colour > cb ? 1 : 0) > jc; });
      byId("r2c").textContent = ok; byId("r2w").textContent = 38 - ok;
      var st = byId("st2");
      if (ok === 38) {
        setStatus(st, "ok", "<b>All 38 correct.</b>Two straight lines and one combining rule sorted a basket that no single line could.");
      } else if (rule === "or") {
        setStatus(st, "", "<b>" + (38 - ok) + ' wrong</b>With "at least one says yes", a fruit that is only big, or only orange-coloured, also counts as an orange. Is that what we want?');
      } else {
        setStatus(st, "", "<b>" + (38 - ok) + " wrong</b>Move line A until it separates the kumquats from the oranges. Move line B until it separates the sweet limes from the oranges.");
      }
      ring.setAttribute("cx", ch.sx(sel.size)); ring.setAttribute("cy", ch.sy(sel.colour));
      var a = sel.size > ca ? 1 : 0, b = sel.colour > cb ? 1 : 0, yes = (a + b) > jc;
      d.i1.textContent = fmt(sel.size) + " cm"; d.i2.textContent = fmt(sel.colour);
      d.qa.textContent = fmt(sel.size) + " > " + fmt(ca, 2) + " ?"; d.ra.textContent = (a ? "yes" : "no") + " → " + a;
      d.qb.textContent = fmt(sel.colour) + " > " + fmt(cb, 2) + " ?"; d.rb.textContent = (b ? "yes" : "no") + " → " + b;
      d.js.textContent = a + " + " + b + " = " + (a + b); d.jq.textContent = "above " + fmt(jc) + " ?"; d.jr.textContent = yes ? "yes" : "no";
      d.ot.textContent = yes ? "orange" : "not an orange";
      d.out.setAttribute("class", yes ? "lm-net__out lm-net__out--yes" : "lm-net__out");
    }

    byId("b1").addEventListener("input", update);
    byId("b2").addEventListener("input", update);
    byId("ruleAnd").addEventListener("click", function () { rule = "and"; update(); });
    byId("ruleOr").addEventListener("click", function () { rule = "or"; update(); });
    byId("c2").addEventListener("click", function (event) {
      var f = near5(ch.at(event), 1.2);
      if (f) { sel = f; update(); }
    });
    Lemon.onTheme(build);
    build();
  }

  // ---- 3 and 4: the network trains itself, and the blame for one fruit ----

  function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }

  // The nine knobs:
  // P = [A size, A colour, A cutoff, B size, B colour, B cutoff, judge weight for A, judge weight for B, judge cutoff]
  var P = null;

  // The confidences of helper A, helper B and the judge for a fruit at (x, y).
  function forward(x, y) {
    var hA = sigmoid(P[0] * x + P[1] * y - P[2]), hB = sigmoid(P[3] * x + P[4] * y - P[5]);
    return [hA, hB, sigmoid(P[6] * hA + P[7] * hB - P[8])];
  }

  // The blame at each neuron for one fruit, passed backwards from the judge.
  function blameOf(f) {
    var r = forward(f.size, f.colour), out = 2 * (r[2] - f.t) * r[2] * (1 - r[2]);
    return { hA: r[0], hB: r[1], p: r[2], out: out, bA: out * P[6] * r[0] * (1 - r[0]), bB: out * P[7] * r[1] * (1 - r[1]) };
  }

  function netError() {
    var e = 0;
    B5.forEach(function (f) { var p = forward(f.size, f.colour)[2]; e += (p - f.t) * (p - f.t); });
    return e;
  }

  // Backpropagation: all nine slopes from one forward and one backward pass per fruit.
  function netSlopes() {
    var g = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    B5.forEach(function (f) {
      var b = blameOf(f);
      g[6] += b.out * b.hA; g[7] += b.out * b.hB; g[8] -= b.out;
      g[0] += b.bA * f.size; g[1] += b.bA * f.colour; g[2] -= b.bA;
      g[3] += b.bB * f.size; g[4] += b.bB * f.colour; g[5] -= b.bB;
    });
    return g;
  }

  function trainingWidget() {
    var N = 25;                       // the haze is a 25 x 25 grid of small squares
    var LR = 0.02, MAXN = 20000;      // the step size, and the most steps before we call it stuck
    var ch, cells, lineA, lineB, wrong;
    var n = 0, raf = null;            // steps taken, and the animation frame while training

    function random(a, b) { return a + Math.random() * (b - a); }

    function init(fixed) {
      if (fixed) {
        P = [0.5, 0.1, 3.4, -0.1, 0.6, 2.2, 1, 1, 1];
      } else {
        var a1 = random(0.3, 0.8), b1 = random(-0.2, 0.2), a2 = random(-0.2, 0.2), b2 = random(0.3, 0.8);
        P = [a1, b1, 5 * (a1 + b1) + random(-0.5, 0.5), a2, b2, 5 * (a2 + b2) + random(-0.5, 0.5), random(0.5, 1.5), random(0.5, 1.5), random(0.5, 1.5)];
      }
      n = 0;
    }

    function count() {
      return B5.filter(function (f) { return ((forward(f.size, f.colour)[2] > 0.5) ? 1 : 0) === f.t; }).length;
    }
    function trained() { return count() === 38 && netError() < 1; }

    function buildChart() {
      ch = Lemon.makeChart(byId("c3"));
      cells = [];
      for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
          var x0 = i * 10 / N, y0 = j * 10 / N;
          cells.push({ x: x0 + 5 / N, y: y0 + 5 / N, r: el("rect", {
            x: ch.sx(x0), y: ch.sy(y0 + 10 / N), width: ch.sx(10 / N) - ch.sx(0) + 0.5, height: ch.sy(0) - ch.sy(10 / N) + 0.5,
            fill: css("--lm-side"), opacity: 0 }, ch.back) });
        }
      }
      var dashed = { stroke: css("--lm-line"), "stroke-width": 2.2, "stroke-dasharray": "6 4" };
      lineA = el("line", dashed, ch.line);
      lineB = el("line", dashed, ch.line);
      plot5(ch);
      wrong = el("g", {}, ch.top);
    }

    function draw(msg) {
      cells.forEach(function (c) { c.r.setAttribute("opacity", (forward(c.x, c.y)[2] * 0.5).toFixed(3)); });
      setSeg(lineA, ch, Lemon.boundaryEnds(P[0], P[1], P[2]));
      setSeg(lineB, ch, Lemon.boundaryEnds(P[3], P[4], P[5]));
      var ok = rings(wrong, ch, function (f) { return forward(f.size, f.colour)[2] > 0.5; }), e = netError();
      byId("r3c").textContent = ok; byId("r3e").textContent = fmt(e, 2); byId("r3n").textContent = n.toLocaleString("en-IN");
      byId("knobs").innerHTML = '<span class="lm-small">The nine knobs right now</span>' +
        "Helper A: " + fmt(P[0], 2) + ", " + fmt(P[1], 2) + ", cutoff " + fmt(P[2], 2) + "<br>Helper B: " + fmt(P[3], 2) + ", " + fmt(P[4], 2) + ", cutoff " + fmt(P[5], 2) +
        "<br>Judge: " + fmt(P[6], 2) + ", " + fmt(P[7], 2) + ", cutoff " + fmt(P[8], 2);
      var st = byId("st3");
      if (msg) setStatus(st, msg[0], msg[1]);
      else if (n === 0) setStatus(st, "", "<b>Untrained</b>The two dashed lines are where the helpers start. The orange haze shows how sure the network is, and it is not sure of much. Press Train.");
      else setStatus(st, "", "<b>" + (raf ? "Training…" : "Paused") + "</b>Watch the two dashed lines. Each helper is choosing its own question.");
      updateBlame();
    }

    function stop() {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      byId("train").textContent = "Train";
    }

    function frame() {
      for (var i = 0; i < 8; i++) {
        var g = netSlopes();
        for (var k = 0; k < 9; k++) P[k] -= LR * g[k];
        n++;
      }
      if (trained()) {
        stop();
        draw(["ok", "<b>Trained in " + n.toLocaleString("en-IN") + " steps. All 38 correct.</b>Look at the two dashed lines. One helper now asks mostly about size and the other mostly about colour. Nobody set those lines. The downhill rule moved them there because that brought the error down."]);
        return;
      }
      if (n >= MAXN || !P.every(isFinite)) {
        stop();
        draw(["bad", "<b>Stuck after " + n.toLocaleString("en-IN") + ' steps</b>This start led the helpers to a setting they cannot improve by small steps. It happens now and then with a network this small. Press "New random start".']);
        return;
      }
      raf = requestAnimationFrame(frame);
      draw();
    }

    byId("train").addEventListener("click", function () {
      if (raf) { stop(); draw(); return; }
      if (trained()) { draw(["ok", '<b>Already trained</b>Press "New random start" to watch it learn again from different starting knobs.']); return; }
      if (n >= MAXN) { draw(["bad", '<b>Stuck</b>Press "New random start".']); return; }
      byId("train").textContent = "Pause";
      raf = requestAnimationFrame(frame);
    });
    byId("again").addEventListener("click", function () { stop(); init(false); draw(); });

    // ---- the blame diagram ----

    var bv = byId("blame");
    var sel = B5[0];                  // the fruit shown
    var b = {};                       // the changing parts of the diagram

    function buildBlame() {
      bv.setAttribute("viewBox", "0 0 400 222");
      bv.innerHTML = "";
      wire(bv, 92, 50, 146, 50); wire(bv, 92, 164, 146, 164); wire(bv, 92, 58, 146, 150); wire(bv, 92, 156, 146, 64);
      b.wA = el("line", { x1: 250, y1: 50, x2: 292, y2: 92, stroke: css("--lm-line") }, bv);
      b.wB = el("line", { x1: 250, y1: 164, x2: 292, y2: 122, stroke: css("--lm-line") }, bv);
      box(bv, 6, 30, 86, 40, "lm-net__in"); box(bv, 6, 144, 86, 40, "lm-net__in");
      b.i1 = text(bv, 49, 55, 13, 700, "lm-net__t"); b.i2 = text(bv, 49, 169, 13, 700, "lm-net__t");
      box(bv, 146, 14, 104, 72, "lm-net__neuron"); box(bv, 146, 128, 104, 72, "lm-net__neuron"); box(bv, 292, 70, 102, 74, "lm-net__neuron");
      text(bv, 198, 31, 11.5, 700, "lm-net__t").textContent = "Helper A";
      text(bv, 198, 145, 11.5, 700, "lm-net__t").textContent = "Helper B";
      text(bv, 343, 87, 11.5, 700, "lm-net__t").textContent = "Judge";
      b.fA = text(bv, 198, 51, 13, 700, "lm-net__t"); b.fB = text(bv, 198, 165, 13, 700, "lm-net__t"); b.fO = text(bv, 343, 107, 13, 700, "lm-net__t");
      b.kA = text(bv, 198, 72, 13, 700, "lm-net__blame"); b.kB = text(bv, 198, 186, 13, 700, "lm-net__blame"); b.kO = text(bv, 343, 128, 13, 700, "lm-net__blame");
      b.tA = text(bv, 276, 60, 11.5, 700, "lm-net__soft", "start"); b.tB = text(bv, 276, 160, 11.5, 700, "lm-net__soft", "start");
      text(bv, 343, 190, 11.5, 400, "lm-net__soft").textContent = "→ confidence";
      text(bv, 343, 206, 11.5, 700, "lm-net__blame").textContent = "← blame";
    }

    function updateBlame() {
      var m = blameOf(sel);
      b.i1.textContent = fmt(sel.size) + " cm"; b.i2.textContent = "colour " + fmt(sel.colour);
      b.fA.textContent = "→ " + fmt(m.hA, 2); b.fB.textContent = "→ " + fmt(m.hB, 2); b.fO.textContent = "→ " + fmt(m.p, 2);
      b.kA.textContent = "← " + fmt(m.bA, 3); b.kB.textContent = "← " + fmt(m.bB, 3); b.kO.textContent = "← " + fmt(m.out, 3);
      b.tA.textContent = "× " + fmt(P[6], 2); b.tB.textContent = "× " + fmt(P[7], 2);
      b.wA.setAttribute("stroke-width", Math.min(7, 0.8 + Math.abs(P[6]) * 0.7));
      b.wB.setAttribute("stroke-width", Math.min(7, 0.8 + Math.abs(P[7]) * 0.7));
      var right = sel.t === 1 ? "It is an orange, so the right answer is 1." : "It is not an orange, so the right answer is 0.";
      byId("blamecalc").innerHTML = '<span class="lm-small">' + NAMES_OF[sel.k] + " [" + fmt(sel.size) + ", " + fmt(sel.colour) + "] · network trained for " + n.toLocaleString("en-IN") + " steps</span>" +
        "The network's confidence that this is an orange: <b>" + fmt(m.p, 2) + "</b>. " + right + " Miss: <b>" + fmt(m.p - sel.t, 2) + "</b>.<br>" +
        "Blame at the judge <b>" + fmt(m.out, 3) + "</b> · passed back to helper A <b>" + fmt(m.bA, 3) + "</b> · to helper B <b>" + fmt(m.bB, 3) + "</b>";
    }

    byId("pick").addEventListener("click", function () { sel = B5[(sel.id + 5) % B5.length]; updateBlame(); });

    // The theme redraws each picture from nothing, then fills it again from the knobs.
    Lemon.onTheme(function () { buildChart(); buildBlame(); draw(); });
    init(true);
    buildChart();
    buildBlame();
    draw();
  }

  oneNeuron();
  helpersAndJudge();
  trainingWidget();
})();
