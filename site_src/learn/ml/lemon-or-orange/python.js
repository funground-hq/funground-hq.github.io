// Step 5 of "Lemon or orange?": the neuron written in Python.
// The program is the seven code blocks of the page, joined. Python runs in Play, funground's editor, not on this page:
// "Run in Play" opens Play with the program in the link, the way Play's own Share button does.
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var byId = Lemon.byId;

  // The whole program: the seven pieces in order, with a blank line between them.
  var pieces = Array.prototype.map.call(document.querySelectorAll(".fg-lemon .highlight code"), function (code) {
    return code.textContent.replace(/\n+$/, "");
  });
  var START_CODE = pieces.join("\n\n") + "\n";

  var editor = byId("code");
  editor.value = START_CODE;

  function setStatus(kind, html) {
    var status = byId("status");
    status.className = "lm-status" + (kind ? " lm-status--" + kind : "");
    status.innerHTML = html;
  }
  setStatus("", "<b>Ready</b>Press Run in Play to open the program in Play.");

  // The same packing as Play's links (play.js, encodeCode): deflate-raw, then base64 that is safe in a link.
  async function packed(text) {
    var stream = new Blob([new TextEncoder().encode(text)]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    var bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    var binary = "";
    bytes.forEach(function (b) { binary += String.fromCharCode(b); });
    return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  }

  // This page is learn/ml/lemon-or-orange/python/, so Play is four levels up.
  var PLAY = new URL("../../../../play/", location.href);

  byId("run").addEventListener("click", async function () {
    var link = new URL(PLAY);
    link.hash = new URLSearchParams({ code: await packed(editor.value) }).toString();
    var tab = window.open(link.href, "_blank");   // noopener would make it return null even when the tab opens
    if (tab === null) { location.href = link.href; return; }   // no new tab allowed: open Play here instead
    tab.opener = null;
    setStatus("", "<b>Opened in Play</b>Press Run there. This tab keeps your program.");
  });

  byId("reset").addEventListener("click", function () {
    editor.value = START_CODE;
    setStatus("", "<b>Original program restored</b>Press Run in Play to try it.");
  });

  byId("copy").addEventListener("click", function () {
    function copied() { setStatus("ok", "<b>Copied</b>Paste it into Play, or into any Python with funground installed."); }
    function manual() {
      editor.focus();
      editor.select();
      setStatus("", "<b>Select and copy</b>The program is selected. Use your device's copy command.");
    }
    try { navigator.clipboard.writeText(editor.value).then(copied, manual); } catch (error) { manual(); }
  });
})();
