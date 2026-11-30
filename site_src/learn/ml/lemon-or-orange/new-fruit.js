// Step 7 of "Lemon or orange?": make new fruit (a Gaussian mixture model).
// Four widgets: fit an oval to the lemons, bell numbers piling up, make new fruit from two ovals,
// and find the two clouds without being told which fruit is which (expectation-maximisation).
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var el = Lemon.el, fmt = Lemon.fmt, css = Lemon.css, byId = Lemon.byId;

  var FRUITS = Lemon.FRUITS;
  var LEM = FRUITS.filter(function (f) { return f.k === "L"; });
  var ORA = FRUITS.filter(function (f) { return f.k === "O"; });

  // ---- legends: lemon.js fills the fruits; each chart adds its own entries here ----

  function addLegend(id, shape, text) {
    byId(id).insertAdjacentHTML("beforeend", '<span><svg viewBox="0 0 16 16" aria-hidden="true">' + shape + "</svg>" + text + "</span>");
  }
  addLegend("leg1", '<ellipse class="lm-swatch-oval" cx="8" cy="8" rx="7" ry="4.5"/>', "Your oval");
  addLegend("leg3", '<circle class="lm-swatch-ghost-lemon" cx="8" cy="8" r="5.5"/>', "New lemon");
  addLegend("leg3", '<rect class="lm-swatch-ghost-orange" x="3.4" y="3.4" width="9.2" height="9.2" rx="1.5" transform="rotate(45 8 8)"/>', "New orange");
  addLegend("leg3", '<circle class="lm-fill-lemon lm-swatch-faint" cx="8" cy="8" r="3.5"/>', "Real fruit");
  addLegend("leg3", '<ellipse class="lm-swatch-oval lm-swatch-oval--dashed" cx="8" cy="8" rx="7" ry="4.5"/>', "Learned oval (two spreads)");
  addLegend("leg4", '<circle class="lm-swatch-a" cx="8" cy="8" r="6"/>', "Belongs to oval A");
  addLegend("leg4", '<circle class="lm-swatch-b" cx="8" cy="8" r="6"/>', "Belongs to oval B");
  addLegend("leg4", '<circle class="lm-swatch-none" cx="8" cy="8" r="6"/>', "Not shared out yet");

  // ---- the maths shared by the widgets ----

  // The centre (mx, my) and the spread (sx, sy) of a list of fruits.
  function stats(list) {
    function mean(key) { return list.reduce(function (s, f) { return s + f[key]; }, 0) / list.length; }
    function spread(key, mu) { return Math.sqrt(list.reduce(function (s, f) { return s + (f[key] - mu) * (f[key] - mu); }, 0) / list.length); }
    var mx = mean("size"), my = mean("colour");
    return { mx: mx, my: my, sx: spread("size", mx), sy: spread("colour", my) };
  }
  var CL = stats(LEM), CO = stats(ORA);

  // A bell number: twelve ordinary random numbers added up, minus 6.
  function bell() {
    var s = 0;
    for (var i = 0; i < 12; i++) s += Math.random();
    return s - 6;
  }

  // An oval on the chart. oval.place(c, k) puts it on centre c, k spreads wide.
  function oval(ch, parent, stroke, dash) {
    var attrs = { fill: "none", stroke: stroke, "stroke-width": 1.8 };
    if (dash) attrs["stroke-dasharray"] = dash;
    var o = el("ellipse", attrs, parent);
    o.place = function (c, k) {
      o.setAttribute("cx", ch.sx(c.mx)); o.setAttribute("cy", ch.sy(c.my));
      o.setAttribute("rx", (ch.sx(1) - ch.sx(0)) * c.sx * k); o.setAttribute("ry", (ch.sy(0) - ch.sy(1)) * c.sy * k);
    };
    return o;
  }

  function inside(f, c, k) {
    return Math.pow((f.size - c.mx) / c.sx, 2) + Math.pow((f.colour - c.my) / c.sy, 2) <= k * k;
  }

  function setStatus(node, kind, html) {
    node.className = "lm-status" + (kind ? " lm-status--" + kind : "");
    node.innerHTML = html;
  }

  // ---- 1: fit one cloud ----

  function fitOneCloud() {
    var ch, o1, o2, dot;
    function build() {
      ch = Lemon.makeChart(byId("c1"));
      ORA.forEach(function (f) { Lemon.fruitMark(ch.fruit, ch.sx(f.size), ch.sy(f.colour), "O", 5).setAttribute("opacity", 0.22); });
      LEM.forEach(function (f) { Lemon.fruitMark(ch.fruit, ch.sx(f.size), ch.sy(f.colour), "L"); });
      o1 = oval(ch, ch.line, css("--lm-line"));
      o2 = oval(ch, ch.line, css("--lm-line"), "6 4");
      dot = el("circle", { r: 4, fill: css("--lm-line") }, ch.line);
      update();
    }
    function update() {
      var c = { mx: +byId("k1").value, my: +byId("k2").value, sx: +byId("k3").value, sy: +byId("k4").value };
      byId("ok1").textContent = fmt(c.mx) + " cm"; byId("ok2").textContent = fmt(c.my);
      byId("ok3").textContent = fmt(c.sx, 2); byId("ok4").textContent = fmt(c.sy, 2);
      o1.place(c, 1); o2.place(c, 2);
      dot.setAttribute("cx", ch.sx(c.mx)); dot.setAttribute("cy", ch.sy(c.my));
      var n = LEM.filter(function (f) { return inside(f, c, 2); }).length;
      var near = Math.abs(c.mx - CL.mx) < 0.35 && Math.abs(c.my - CL.my) < 0.35 && Math.abs(c.sx - CL.sx) < 0.3 && Math.abs(c.sy - CL.sy) < 0.3;
      if (near) {
        setStatus(byId("st1"), "ok", "<b>" + n + " of 10 lemons inside the outer oval.</b>Your four numbers are close to what the data gives: centre [" +
          fmt(CL.mx) + ", " + fmt(CL.my, 2) + "], spreads " + fmt(CL.sx, 2) + " and " + fmt(CL.sy, 2) + ".");
      } else {
        setStatus(byId("st1"), "", "<b>" + n + " of 10 lemons inside the outer oval</b>Put the dot in the middle of the lemons first. Then widen or narrow the oval in each direction.");
      }
    }
    ["k1", "k2", "k3", "k4"].forEach(function (id) { byId(id).addEventListener("input", update); });
    byId("fit").addEventListener("click", function () {
      byId("k1").value = CL.mx; byId("k2").value = CL.my; byId("k3").value = CL.sx; byId("k4").value = CL.sy;
      update();
    });
    byId("avg").innerHTML = '<span class="lm-small">The average size of the ten lemons, worked out in full</span>(' +
      LEM.map(function (f) { return fmt(f.size); }).join(" + ") + ") ÷ 10 = <b>" + fmt(CL.mx) + " cm</b>" +
      '<span class="lm-small lm-small--gap">The same recipe gives the average colour score: ' + fmt(CL.my, 2) +
      ". The spreads come out as " + fmt(CL.sx, 2) + " for size and " + fmt(CL.sy, 2) + " for colour.</span>";
    Lemon.onTheme(build);
    build();
  }

  // ---- 2: bell numbers ----

  function bellNumbers() {
    var svg = byId("bell"), W = 400, H = 170, L = 14, R = 14, T = 10, B = 28, LO = -4, HI = 4, BW = 0.5, NB = (HI - LO) / BW;
    var bars, mark;
    var counts = new Array(NB).fill(0), total = 0, nearCount = 0, last = null;

    function x(v) { return L + (v - LO) / (HI - LO) * (W - L - R); }

    function build() {
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      svg.innerHTML = "";
      el("line", { x1: L, y1: H - B, x2: W - R, y2: H - B, stroke: css("--lm-axis") }, svg);
      for (var v = LO; v <= HI; v++) {
        el("line", { x1: x(v), y1: H - B, x2: x(v), y2: H - B + 4, stroke: css("--lm-axis") }, svg);
        el("text", { x: x(v), y: H - B + 18, "text-anchor": "middle", "font-size": 13, fill: css("--lm-axis") }, svg).textContent = fmt(v, 0);
      }
      bars = [];
      for (var i = 0; i < NB; i++) {
        bars.push(el("rect", { x: x(LO + i * BW) + 1, width: x(BW) - x(0) - 2, y: H - B, height: 0, rx: 2, fill: css("--lm-line"), opacity: 0.8 }, svg));
      }
      mark = el("path", { fill: css("--gold"), stroke: css("--ink"), "stroke-width": 1 }, svg);
      draw();
    }

    function add(n) {
      for (var i = 0; i < n; i++) {
        var v = bell();
        last = v; total++;
        if (Math.abs(v) < 1) nearCount++;
        var bin = Math.floor((v - LO) / BW);
        if (bin >= 0 && bin < NB) counts[bin]++;
      }
      draw();
    }

    function draw() {
      var m = Math.max(8, Math.max.apply(null, counts));
      counts.forEach(function (c, i) {
        var h = c / m * (H - T - B);
        bars[i].setAttribute("y", H - B - h); bars[i].setAttribute("height", h);
      });
      if (last === null) { mark.setAttribute("d", ""); byId("bellcalc").innerHTML = "No bell numbers yet."; return; }
      var mx = x(Math.max(LO, Math.min(HI, last)));
      mark.setAttribute("d", "M" + mx + " " + (H - B + 1) + "l-6 -10h12z");
      byId("bellcalc").innerHTML = "Latest bell number: <b>" + fmt(last, 2) + "</b> (the triangle) · made so far: <b>" + total + "</b>" +
        '<span class="lm-small">' + nearCount + " of " + total + " landed between −1 and 1. That is " + Math.round(nearCount / total * 100) +
        "%. With many bell numbers this settles near 68%.</span>";
    }

    byId("b1").addEventListener("click", function () { add(1); });
    byId("b200").addEventListener("click", function () { add(200); });
    byId("b0").addEventListener("click", function () {
      counts = new Array(NB).fill(0); total = 0; nearCount = 0; last = null;
      draw();
    });
    Lemon.onTheme(build);
    build();
  }

  // ---- 3: make new fruit ----

  // A new fruit is drawn as an outline, so it stands apart from the real fruit.
  function ghost(parent, x, y, kind) {
    if (kind === "L") return el("circle", { cx: x, cy: y, r: 6.5, fill: css("--paper-raised"), stroke: css("--lm-lemon-edge"), "stroke-width": 2.2 }, parent);
    return el("rect", { x: x - 5.6, y: y - 5.6, width: 11.2, height: 11.2, rx: 1.5, fill: css("--paper-raised"), stroke: css("--lm-orange"),
      "stroke-width": 2.2, transform: "rotate(45 " + x + " " + y + ")" }, parent);
  }

  function makeNewFruit() {
    var ch, madeLayer, ring;
    var made = [];                    // the new fruits so far: { kind, size, colour }
    var latest = null;                // the last one, which gets the ring
    var nl = 0, no = 0;

    function build() {
      ch = Lemon.makeChart(byId("c3"));
      FRUITS.forEach(function (f) { Lemon.fruitMark(ch.fruit, ch.sx(f.size), ch.sy(f.colour), f.k, 4.5).setAttribute("opacity", 0.45); });
      oval(ch, ch.line, css("--lm-lemon-edge"), "6 4").place(CL, 2);
      oval(ch, ch.line, css("--lm-orange-edge"), "6 4").place(CO, 2);
      madeLayer = el("g", {}, ch.top);
      ring = el("circle", { r: 12, fill: "none", stroke: css("--lm-highlight"), "stroke-width": 2, display: "none" }, ch.top);
      made.forEach(function (m) { ghost(madeLayer, ch.sx(clip(m.size)), ch.sy(clip(m.colour)), m.kind); });
      placeRing();
    }

    function clip(v) { return Math.max(0, Math.min(10, v)); }

    function placeRing() {
      if (!latest) { ring.setAttribute("display", "none"); return; }
      ring.setAttribute("cx", ch.sx(clip(latest.size))); ring.setAttribute("cy", ch.sy(clip(latest.colour))); ring.setAttribute("display", "");
    }

    // Make one fruit. `show` also explains it in the box and rings it.
    function one(show) {
      var share = +byId("mix").value / 100, kind = Math.random() < share ? "O" : "L", c = kind === "O" ? CO : CL;
      var z1 = bell(), z2 = bell(), size = c.mx + c.sx * z1, colour = c.my + c.sy * z2;
      var fruit = { kind: kind, size: size, colour: colour };
      made.push(fruit);
      ghost(madeLayer, ch.sx(clip(size)), ch.sy(clip(colour)), kind);
      if (kind === "O") no++; else nl++;
      if (show) {
        latest = fruit;
        placeRing();
        var odd = !inside({ size: size, colour: colour }, c, 2), name = kind === "O" ? "orange" : "lemon";
        byId("made").innerHTML = '<span class="lm-small">1. Kind chosen at random: ' + name + "</span>" +
          "2. size = " + fmt(c.mx) + " + (" + fmt(c.sx, 2) + " × " + fmt(z1, 2) + ") = <b>" + fmt(size) + " cm</b><br>" +
          "3. colour = " + fmt(c.my, 2) + " + (" + fmt(c.sy, 2) + " × " + fmt(z2, 2) + ") = <b>" + fmt(colour) + "</b>" +
          '<span class="lm-small lm-small--gap">' +
          (odd ? "This one landed outside the oval. It is an unusual " + name + ", but the description allows it." : "This one landed inside the oval, like most do.") +
          ((size < 0 || size > 10 || colour < 0 || colour > 10) ? " It falls off the chart, so it is drawn at the edge." : "") + "</span>";
      }
      byId("nl").textContent = nl; byId("no").textContent = no;
    }

    byId("mix").addEventListener("input", function () { byId("omix").textContent = byId("mix").value + "%"; });
    byId("omix").textContent = "50%";
    byId("m1").addEventListener("click", function () { one(true); });
    byId("m20").addEventListener("click", function () {
      for (var i = 0; i < 19; i++) one(false);
      one(true);
    });
    byId("m0").addEventListener("click", function () {
      made = []; latest = null; nl = 0; no = 0;
      madeLayer.innerHTML = "";
      byId("nl").textContent = 0; byId("no").textContent = 0;
      placeRing();
      byId("made").textContent = 'Nothing made yet. Press "Make one fruit".';
    });
    Lemon.onTheme(build);
    build();
  }

  // ---- 4: find the clouds without labels ----

  function findTheClouds() {
    var ch, ovalA, ovalB, dots, real;
    var A, B, resp = null, rounds = 0, timer = null, settled = false;

    function build() {
      ch = Lemon.makeChart(byId("c4"));
      ovalA = oval(ch, ch.line, css("--lm-cloud-a"));
      ovalB = oval(ch, ch.line, css("--lm-cloud-b"));
      dots = FRUITS.map(function (f) {
        return el("circle", { cx: ch.sx(f.size), cy: ch.sy(f.colour), r: 7, stroke: css("--ink-muted"), "stroke-width": 1 }, ch.fruit);
      });
      real = el("g", { display: byId("reveal").checked ? "" : "none" }, ch.top);
      FRUITS.forEach(function (f) { Lemon.fruitMark(real, ch.sx(f.size), ch.sy(f.colour), f.k, 4); });
      draw();
    }

    // How well a fruit fits a cloud, with the cloud's share counted in.
    function dens(c, f) {
      return c.share * Math.exp(-0.5 * (Math.pow((f.size - c.mx) / c.sx, 2) + Math.pow((f.colour - c.my) / c.sy, 2))) / (c.sx * c.sy);
    }

    // Two ovals, each on a different fruit picked at random.
    function start() {
      var i = Math.floor(Math.random() * 20), j;
      do { j = Math.floor(Math.random() * 20); } while (j === i);
      A = { mx: FRUITS[i].size, my: FRUITS[i].colour, sx: 1.5, sy: 1.5, share: 0.5 };
      B = { mx: FRUITS[j].size, my: FRUITS[j].colour, sx: 1.5, sy: 1.5, share: 0.5 };
      resp = null; rounds = 0; settled = false;
    }

    // Move an oval onto the fruits that belong to it (w is how much each belongs). Returns how far it moved.
    function move(c, w) {
      var W = w.reduce(function (s, v) { return s + v; }, 0);
      var mx = FRUITS.reduce(function (s, f, k) { return s + w[k] * f.size; }, 0) / W;
      var my = FRUITS.reduce(function (s, f, k) { return s + w[k] * f.colour; }, 0) / W;
      var sx = Math.max(0.4, Math.sqrt(FRUITS.reduce(function (s, f, k) { return s + w[k] * Math.pow(f.size - mx, 2); }, 0) / W));
      var sy = Math.max(0.4, Math.sqrt(FRUITS.reduce(function (s, f, k) { return s + w[k] * Math.pow(f.colour - my, 2); }, 0) / W));
      var d = Math.abs(mx - c.mx) + Math.abs(my - c.my);
      c.mx = mx; c.my = my; c.sx = sx; c.sy = sy; c.share = W / FRUITS.length;
      return d;
    }

    // One round: move A shares out the fruits, move B moves the ovals.
    function round() {
      resp = FRUITS.map(function (f) { var a = dens(A, f), b = dens(B, f); return a / (a + b); });
      var moved = move(A, resp) + move(B, resp.map(function (v) { return 1 - v; }));
      rounds++;
      if (moved < 0.005) settled = true;
    }

    function draw() {
      ovalA.place(A, 2); ovalB.place(B, 2);
      dots.forEach(function (d, k) {
        // A fruit is a mix of the two cloud colours, by how much it belongs to each.
        d.style.fill = resp ? "color-mix(in srgb, var(--lm-cloud-a) " + Math.round(resp[k] * 100) + "%, var(--lm-cloud-b))" : "var(--lm-cloud-none)";
      });
      byId("er").textContent = rounds;
      var match = "–";
      if (resp) {
        var agree = FRUITS.filter(function (f, k) { return (resp[k] > 0.5 ? 0 : 1) === f.t; }).length;
        match = Math.max(agree, 20 - agree) + " of 20";
      }
      byId("em").textContent = match;
      var st = byId("st4");
      if (!resp) setStatus(st, "", '<b>Two ovals on two random fruits</b>Nothing is shared out yet. Press "One round" to do move A and move B once.');
      else if (settled) setStatus(st, "ok", "<b>Settled after " + rounds + ' rounds.</b>The ovals have stopped moving. The machine found two groups without being told the kinds. Tick "Show the real kinds" to compare.');
      else setStatus(st, "", "<b>" + rounds + " round" + (rounds > 1 ? "s" : "") + " done</b>The ovals are still moving. Keep going.");
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      byId("erun").textContent = "Run";
    }

    byId("e1").addEventListener("click", function () { stop(); if (!settled) round(); draw(); });
    byId("erun").addEventListener("click", function () {
      if (timer) { stop(); return; }
      if (settled) { draw(); return; }
      byId("erun").textContent = "Pause";
      timer = setInterval(function () {
        round();
        if (settled || rounds >= 60) { settled = true; stop(); }
        draw();
      }, 450);
    });
    byId("enew").addEventListener("click", function () { stop(); start(); draw(); });
    byId("reveal").addEventListener("change", function () { real.setAttribute("display", byId("reveal").checked ? "" : "none"); });
    Lemon.onTheme(build);
    start();
    build();
  }

  fitOneCloud();
  bellNumbers();
  makeNewFruit();
  findTheClouds();
})();
