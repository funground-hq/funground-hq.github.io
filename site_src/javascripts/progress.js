// Progress on the learning paths (the pages under learn/).
//
// A path page lists its steps as links, each with a name: [The sketch](../guide/02_the_sketch.md){ data-step="creative/02" }.
// This script puts a tick box in front of every such link, remembers the ticks in this browser, and fills the
// line that says how far the learner has come, with a button that goes to the first step without a tick.
//
// - The ticks are kept in the browser's storage only, under one key, "funground-progress": {"creative/02": true}.
//   Nothing is sent anywhere, there is no account, and another browser or device starts empty.
// - The "Lemon or orange?" pages write the same key from their own "Mark this step as done" button
//   (tools/import_lemon.py), so a step finished there shows as done here.
// - Storage can be missing or blocked (a private window): the page then works as a plain list and forgets its ticks.
// - Without JavaScript the page is the same list of links, with no tick boxes.

(function () {
  "use strict";

  var KEY = "funground-progress";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (error) { return {}; }
  }

  function write(done) {
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (error) { /* storage is off: the ticks last until the page closes */ }
  }

  function start() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".md-content a[data-step]"));
    if (!links.length) return;
    var done = read();
    var bars = document.querySelectorAll("[data-pathbar]");

    function show() {
      var finished = links.filter(function (link) { return done[link.dataset.step]; }).length;
      var next = links.filter(function (link) { return !done[link.dataset.step]; })[0];
      Array.prototype.forEach.call(bars, function (bar) {
        bar.textContent = "";
        var count = document.createElement("span");
        count.className = "fg-pathbar__count";
        count.textContent = finished + " of " + links.length + " steps done";
        bar.appendChild(count);
        var go = document.createElement("a");
        go.className = "fg-btn fg-btn--small fg-btn--primary";
        if (next) {
          go.href = next.href;
          go.textContent = (finished ? "Continue: " : "Start: ") + next.textContent;
        } else {
          go.href = "#";
          go.textContent = "All steps done";
          go.setAttribute("aria-disabled", "true");
        }
        bar.appendChild(go);
      });
    }

    links.forEach(function (link) {
      var box = document.createElement("input");
      box.type = "checkbox";
      box.className = "fg-tick";
      box.checked = !!done[link.dataset.step];
      box.setAttribute("aria-label", "Done: " + link.textContent);
      box.addEventListener("change", function () {
        done = read();   // another tab, or a "Lemon or orange?" page, may have written since this page opened
        if (box.checked) done[link.dataset.step] = true; else delete done[link.dataset.step];
        write(done);
        show();
      });
      link.parentNode.insertBefore(box, link);
      link.parentNode.classList.add("fg-step");
    });
    show();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
