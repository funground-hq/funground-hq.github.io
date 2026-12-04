// "Suggest a change" (S-391): when the reader has selected some words on the page, the link's issue quotes them.
// The link works without this script (page address only). Nothing is sent from here: GitHub opens its own form.
(function () {
  function update(link) {
    var words = String(window.getSelection ? window.getSelection() : "").trim().slice(0, 1500);
    var body = "Page: " + link.dataset.page + "\n\n";
    if (words) body += "The words:\n> " + words.replace(/\n+/g, "\n> ") + "\n\n";
    body += "What should change:\n";
    link.href = "https://github.com/funground-hq/funground/issues/new?title=" +
      encodeURIComponent("Suggestion: " + link.dataset.title) + "&body=" + encodeURIComponent(body);
  }
  function setUp() {
    Array.prototype.forEach.call(document.querySelectorAll("a[data-suggest]"), function (link) {
      // pointerdown comes before the click clears the selection, on a phone as with a mouse
      link.addEventListener("pointerdown", function () { update(link); });
      link.addEventListener("focus", function () { update(link); });
    });
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(setUp);   // Material's page changes
  else document.addEventListener("DOMContentLoaded", setUp);
})();
