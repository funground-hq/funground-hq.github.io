// One count of the path pages' opens (the pages under learn/): S-379.
//
// - What is sent: the name of the path, such as "learn/ml", to a funground Worker on Cloudflare. Nothing else is in
//   the request: no cookie, no page address, no referrer, nothing the page knows about the learner.
// - What is not sent: nothing at all when the browser asks not to be tracked (Global Privacy Control or Do Not Track),
//   on any other page, or anywhere but the live site. The Worker keeps only the day, the path and a number.
// - It never slows the page: it runs after the page has loaded, does not wait for an answer, and ignores a failure.
//   With the Worker down, or JavaScript off, the page is the same.
// - The About page says, in its section "What this site counts", what is counted.

(function () {
  "use strict";

  var ENDPOINT = "https://funground-count.samir-01a.workers.dev/open";
  var NAMES = { "learn": 1, "learn/code": 1, "learn/creative": 1, "learn/ml": 1, "learn/make": 1 };

  function nameOfPage() {
    var path = location.pathname.replace(/^\/+/, "").replace(/index\.html$/, "").replace(/\/+$/, "");
    return Object.prototype.hasOwnProperty.call(NAMES, path) ? path : null;
  }

  function send() {
    try {
      if (location.hostname !== "funground-hq.github.io") return;
      var name = nameOfPage();
      if (!name) return;
      if (navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") return;
      if (typeof fetch !== "function") return;
      fetch(ENDPOINT, {
        method: "POST", body: name, headers: { "Content-Type": "text/plain" }, mode: "no-cors",
        credentials: "omit", referrerPolicy: "no-referrer", keepalive: true, cache: "no-store"
      }).catch(function () {});
    } catch (error) { /* a count is never worth a broken page */ }
  }

  if (document.readyState === "complete") send();
  else window.addEventListener("load", send);
})();
