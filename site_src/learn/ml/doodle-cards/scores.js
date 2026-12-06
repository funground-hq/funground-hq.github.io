// Step 2, "Fifteen scores, one guess": the real model's 15 scores for six drawings, from scores.json.
// Needs doodle.js, loaded first.

(function () {
  "use strict";
  var byId = Doodle.byId;
  var data = null, chosen = "ladder";

  function show() {
    var d = data.drawings.filter(function (x) { return x.id === chosen; })[0];
    var box = byId("drawing");
    box.innerHTML = "";
    box.appendChild(Doodle.thumb(d.strokes, 120, d.label));
    box.setAttribute("aria-label", d.label);

    var best = 0, total = 0;
    d.scores.forEach(function (s, i) { total += s; if (s > d.scores[best]) best = i; });
    var second = -1;
    d.scores.forEach(function (s, i) { if (i !== best && (second < 0 || s > d.scores[second])) second = i; });
    byId("says").innerHTML = "<b>" + data.things[best] + "</b>Its score is " + d.scores[best].toFixed(2) + ". The next is " +
      data.things[second] + ", with " + d.scores[second].toFixed(2) + ".";

    var bars = byId("bars");
    bars.innerHTML = "";
    data.things.forEach(function (name, i) {
      var row = document.createElement("div");
      row.className = "lm-bar" + (i === best ? " lm-bar--pick" : "");
      row.setAttribute("role", "listitem");
      row.setAttribute("aria-label", name + ", " + d.scores[i].toFixed(2));
      row.innerHTML = '<span class="lm-bar__name">' + name + '</span><span class="lm-bar__track"><span class="lm-bar__fill" style="width:' +
        (d.scores[i] * 100).toFixed(1) + '%"></span></span><span class="lm-bar__n">' + d.scores[i].toFixed(2) + "</span>";
      bars.appendChild(row);
    });
    byId("total").textContent = "All fifteen scores together: " + total.toFixed(2);

    Array.prototype.forEach.call(byId("picker").children, function (button) {
      button.setAttribute("aria-pressed", button.dataset.id === chosen ? "true" : "false");
    });
  }

  function start(json) {
    data = json;
    var picker = byId("picker");
    data.drawings.forEach(function (d) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "md-button lm-example";
      button.dataset.id = d.id;
      button.appendChild(Doodle.thumb(d.strokes, 56, ""));
      button.appendChild(document.createTextNode(d.label));
      button.addEventListener("click", function () { chosen = d.id; show(); });
      picker.appendChild(button);
    });
    show();
  }

  fetch("../scores.json").then(function (r) { return r.json(); }).then(start).catch(function () {
    byId("says").textContent = "The scores could not load. Reload the page to try again.";
  });
})();
