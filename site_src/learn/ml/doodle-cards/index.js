// The start page of "Doodle cards": pick a drawing and see what the machine gets and what it says. Needs doodle.js, loaded first.
// The scores are the real model's, worked out in advance and kept in scores.json (the same file step 2 shows).

(function () {
  "use strict";
  var byId = Doodle.byId;
  var SHOWN = ["ladder", "clock", "cat"];
  var data = null, chosen = SHOWN[0];

  function show() {
    var d = data.drawings.filter(function (x) { return x.id === chosen; })[0];
    var box = byId("drawing");
    box.innerHTML = "";
    box.appendChild(Doodle.thumb(d.strokes, 120, d.label));
    box.setAttribute("aria-label", d.label);
    Doodle.drawGrid(byId("grid"), Doodle.pictureOf(Doodle.scaleStrokes(d.strokes, 0, 0, Doodle.PAD)));
    var best = 0;
    d.scores.forEach(function (s, i) { if (s > d.scores[best]) best = i; });
    byId("says").innerHTML = "<b>" + data.things[best] + "</b> (score " + d.scores[best].toFixed(2) + ")";
    Array.prototype.forEach.call(byId("picker").children, function (button) {
      button.setAttribute("aria-pressed", button.dataset.id === chosen ? "true" : "false");
    });
  }

  function start(json) {
    data = json;
    var picker = byId("picker");
    SHOWN.forEach(function (id) {
      var d = data.drawings.filter(function (x) { return x.id === id; })[0];
      var button = document.createElement("button");
      button.type = "button";
      button.className = "md-button lm-example";
      button.dataset.id = id;
      button.appendChild(Doodle.thumb(d.strokes, 56, ""));
      button.appendChild(document.createTextNode(d.label));
      button.addEventListener("click", function () { chosen = id; show(); });
      picker.appendChild(button);
    });
    show();
  }

  Doodle.onTheme(function () { if (data) show(); });
  fetch("scores.json").then(function (r) { return r.json(); }).then(start).catch(function () {
    byId("says").textContent = "The example could not load. Try the game instead.";
  });
})();
