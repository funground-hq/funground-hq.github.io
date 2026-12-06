// Step 4, "Shapes plus rules": place shapes on a pad and let the rules of gallery sketch 22 say what they make together.
// The names come from the buttons here; in the game a second network names each shape you draw. The rules and the words they use
// (made_of, the, every, above, below, beside, inside, whole_name) are the sketch's, ported line by line. A part is
// { name, box: [left, top, right, bottom] }. Needs doodle.js, loaded first.

(function () {
  "use strict";
  var el = Doodle.el, byId = Doodle.byId;
  var W = 400;                       // the pad is 400 x 400 points
  var NAMES = ["circle", "square", "triangle", "rectangle", "line"];
  var SPOTS = [[200, 110], [200, 290], [110, 200], [290, 200], [200, 200]];   // where the next shape lands

  // ---- the words the rules use (sketch 22)

  function madeOf(parts) {
    var names = Array.prototype.slice.call(arguments, 1);
    return parts.map(function (p) { return p.name; }).sort().join() === names.slice().sort().join();
  }
  function every(parts, name) { return parts.filter(function (p) { return p.name === name; }); }
  function the(parts, name) { return every(parts, name)[0]; }
  function middle(part) { return [(part.box[0] + part.box[2]) / 2, (part.box[1] + part.box[3]) / 2]; }
  function fromTheTop(parts) { return parts.slice().sort(function (a, b) { return middle(a)[1] - middle(b)[1]; }); }
  function overlapSideways(a, b) { return Math.min(a.box[2], b.box[2]) >= Math.max(a.box[0], b.box[0]); }
  function overlapUpAndDown(a, b) { return Math.min(a.box[3], b.box[3]) >= Math.max(a.box[1], b.box[1]); }
  function above(a, b) { return middle(a)[1] < middle(b)[1] && overlapSideways(a, b); }
  function below(a, b) { return above(b, a); }
  function beside(a, b) { return !overlapSideways(a, b) && overlapUpAndDown(a, b); }
  function inside(a, b) { return b.box[0] <= a.box[0] && b.box[1] <= a.box[1] && a.box[2] <= b.box[2] && a.box[3] <= b.box[3]; }

  // ---- the rules: each looks at the parts and says true or false

  function house(parts) { return madeOf(parts, "triangle", "square") && above(the(parts, "triangle"), the(parts, "square")); }
  function tree(parts) { return madeOf(parts, "triangle", "rectangle") && above(the(parts, "triangle"), the(parts, "rectangle")); }
  function snowman(parts) {
    if (!(madeOf(parts, "circle", "circle") || madeOf(parts, "circle", "circle", "circle"))) return false;
    var balls = fromTheTop(parts);
    return balls.slice(1).every(function (b, i) { return above(balls[i], b); });
  }
  function car(parts) {
    if (!madeOf(parts, "rectangle", "circle", "circle")) return false;
    return every(parts, "circle").every(function (wheel) { return above(the(parts, "rectangle"), wheel); });
  }
  function lollipop(parts) { return madeOf(parts, "circle", "line") && above(the(parts, "circle"), the(parts, "line")); }
  function iceCream(parts) { return madeOf(parts, "circle", "triangle") && above(the(parts, "circle"), the(parts, "triangle")); }

  // Each rule: the name the game gives the whole thing, and what it says in words.
  var RULES = [
    { fn: house, name: "house", words: "a triangle above a square" },
    { fn: tree, name: "tree", words: "a triangle above a rectangle (the trunk)" },
    { fn: snowman, name: "snowman", words: "two or three circles, each one above the next" },
    { fn: car, name: "car", words: "a rectangle above two circles (the wheels)" },
    { fn: lollipop, name: "lollipop", words: "a circle above a line (the stick)" }
  ];
  var MINE = { fn: iceCream, name: "ice cream", words: "a circle above a triangle (the cone)" };

  // The name of the first rule that holds, or null when none fits.
  function wholeName(parts, rules) {
    if (!parts.length) return null;
    for (var i = 0; i < rules.length; i++) if (rules[i].fn(parts)) return rules[i];
    return null;
  }

  function a(word) { return (/^[aeiou]/.test(word) ? "an " : "a ") + word; }
  function cap(text) { return text.charAt(0).toUpperCase() + text.slice(1); }
  function listOf(words) {
    words = words.map(a);
    return words.length === 1 ? words[0] : words.slice(0, -1).join(", ") + " and " + words[words.length - 1];
  }

  // ---- the shapes on the pad

  var pad = byId("pad");
  var shapes = [], picked = null, nextId = 1;

  // The size of a shape is its longer side. A rectangle is wider than tall; a line is a stroke with no width.
  function measure(shape) {
    var s = shape.size;
    if (shape.name === "rectangle") return shape.turned ? [s * 0.6, s] : [s, s * 0.6];
    if (shape.name === "line") return shape.turned ? [s, 0] : [0, s];
    return [s, s];
  }
  function partOf(shape) {
    var wh = measure(shape);
    return { name: shape.name, box: [shape.x - wh[0] / 2, shape.y - wh[1] / 2, shape.x + wh[0] / 2, shape.y + wh[1] / 2] };
  }

  // Draw the inside of a shape's group again (its outline, its hit area, its name).
  function paint(shape) {
    var wh = measure(shape), w = wh[0], h = wh[1], g = shape.node;
    g.innerHTML = "";
    g.setAttribute("transform", "translate(" + shape.x + " " + shape.y + ")");
    el("rect", { x: -w / 2 - 12, y: -h / 2 - 12, width: w + 24, height: h + 24, fill: "transparent" }, g);   // a fat target to grab
    el("rect", { x: -w / 2 - 6, y: -h / 2 - 6, width: w + 12, height: h + 12, class: "lm-shape__ring" }, g);
    var body;
    if (shape.name === "circle") body = el("ellipse", { rx: w / 2, ry: h / 2 }, g);
    else if (shape.name === "triangle") body = el("polygon", { points: "0," + (-h / 2) + " " + (w / 2) + "," + (h / 2) + " " + (-w / 2) + "," + (h / 2) }, g);
    else if (shape.name === "line") body = el("line", { x1: -w / 2, y1: -h / 2, x2: w / 2, y2: h / 2 }, g);
    else body = el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 3 }, g);
    body.setAttribute("class", "lm-shape__body" + (shape.name === "line" ? " lm-shape__body--line" : ""));
    el("text", { x: 0, y: h / 2 + 28, class: "lm-shape__name" }, g).textContent = shape.name;
    g.setAttribute("aria-label", shape.name + ", size " + shape.size + ", at " + Math.round(shape.x) + " across and " + Math.round(shape.y) + " down");
    g.classList.toggle("lm-shape--on", shape === picked);
  }

  function pick(shape) {
    picked = shape;
    shapes.forEach(paint);
    byId("size").disabled = !shape;
    byId("remove").disabled = !shape;
    byId("turn").disabled = !shape || (shape.name !== "rectangle" && shape.name !== "line");
    if (shape) byId("size").value = shape.size;
    byId("size-out").textContent = shape ? shape.size : "";
  }

  function judge() {
    var rules = byId("mine").checked ? RULES.concat([MINE]) : RULES;
    var parts = shapes.map(partOf), fits = wholeName(parts, rules), verdict = byId("verdict");
    verdict.classList.toggle("lm-status--ok", !!fits);
    if (!parts.length) verdict.innerHTML = "<b>No shapes yet.</b>Add some shapes with the buttons.";
    else if (fits) verdict.innerHTML = "<b>That is " + a(fits.name) + "!</b>The rule fits: " + fits.words + ".";
    else verdict.innerHTML = "<b>No rule fits.</b>I see " + listOf(parts.map(function (p) { return p.name; })) + ", but no rule fits them.";
    byId("rules").innerHTML = rules.map(function (r) {
      var fit = r === fits;
      return '<li data-fits="' + fit + '"><span class="lm-mark">' + (fit ? "✓" : "→") + "</span><span><b>" + cap(a(r.name)) + ":</b> " + r.words + (fit ? " (this one fits)" : "") + "</span></li>";
    }).join("");
  }

  function changed() { shapes.forEach(paint); judge(); }

  function add(name) {
    var spot = SPOTS[shapes.length % SPOTS.length];
    var shape = { id: nextId++, name: name, x: spot[0], y: spot[1], size: 90, turned: false, node: el("g", { class: "lm-shape", tabindex: 0, role: "img" }, pad) };
    shapes.push(shape);
    listen(shape);
    pick(shape);
    judge();
  }

  function remove(shape) {
    pad.removeChild(shape.node);
    shapes.splice(shapes.indexOf(shape), 1);
    pick(null);
    judge();
  }

  function clamp(v, low, high) { return Math.max(low, Math.min(high, v)); }

  // Dragging with a mouse, a pen or a finger; moving and resizing with the keys.
  function listen(shape) {
    var g = shape.node, grab = null;
    g.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      g.focus();
      g.setPointerCapture(event.pointerId);
      var box = pad.getBoundingClientRect(), k = W / box.width;
      grab = { dx: shape.x - (event.clientX - box.left) * k, dy: shape.y - (event.clientY - box.top) * k };
      pick(shape);
    });
    g.addEventListener("pointermove", function (event) {
      if (!grab) return;
      var box = pad.getBoundingClientRect(), k = W / box.width;
      shape.x = clamp((event.clientX - box.left) * k + grab.dx, 0, W);
      shape.y = clamp((event.clientY - box.top) * k + grab.dy, 0, W);
      changed();
    });
    function drop() { grab = null; }
    g.addEventListener("pointerup", drop);
    g.addEventListener("pointercancel", drop);
    g.addEventListener("focus", function () { if (picked !== shape) pick(shape); });
    g.addEventListener("keydown", function (event) {
      var step = event.shiftKey ? 25 : 10, handled = true;
      if (event.key === "ArrowLeft") shape.x = clamp(shape.x - step, 0, W);
      else if (event.key === "ArrowRight") shape.x = clamp(shape.x + step, 0, W);
      else if (event.key === "ArrowUp") shape.y = clamp(shape.y - step, 0, W);
      else if (event.key === "ArrowDown") shape.y = clamp(shape.y + step, 0, W);
      else if (event.key === "+" || event.key === "=") shape.size = clamp(shape.size + 10, 30, 240);
      else if (event.key === "-") shape.size = clamp(shape.size - 10, 30, 240);
      else if (event.key === "Delete" || event.key === "Backspace") { remove(shape); return event.preventDefault(); }
      else handled = false;
      if (!handled) return;
      event.preventDefault();
      byId("size").value = shape.size;
      byId("size-out").textContent = shape.size;
      changed();
    });
  }

  // ---- the controls

  NAMES.forEach(function (name) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "md-button";
    button.textContent = name.charAt(0).toUpperCase() + name.slice(1);
    button.addEventListener("click", function () { add(name); });
    byId("adders").appendChild(button);
  });
  byId("size").addEventListener("input", function () {
    if (!picked) return;
    picked.size = +byId("size").value;
    byId("size-out").textContent = picked.size;
    changed();
  });
  byId("turn").addEventListener("click", function () { if (picked) { picked.turned = !picked.turned; changed(); } });
  byId("remove").addEventListener("click", function () { if (picked) remove(picked); });
  byId("clear").addEventListener("click", function () {
    shapes.forEach(function (s) { pad.removeChild(s.node); });
    shapes = [];
    pick(null);
    judge();
  });
  byId("mine").addEventListener("change", judge);

  pick(null);
  judge();
})();
