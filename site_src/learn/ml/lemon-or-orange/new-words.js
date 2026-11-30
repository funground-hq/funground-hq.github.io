// Step 8 of "Lemon or orange?": make new words, one letter at a time (a counting table of which letter follows which).
// No chart here: the bars and the names are plain HTML styled by lemon.css, so they follow day and night by themselves.
// Needs lemon.js, loaded first.

(function () {
  "use strict";
  var byId = Lemon.byId;

  var NAMES = ("ahmedabad surat vadodara rajkot bhavnagar jamnagar junagadh gandhinagar anand nadiad morbi mehsana bharuch navsari valsad vapi porbandar godhra " +
    "palanpur patan bhuj veraval surendranagar gandhidham dahod botad amreli deesa jetpur gondal kalol dholka khambhat mahuva keshod wadhwan ankleshwar savarkundla " +
    "kadi visnagar upleta una sidhpur unjha mangrol viramgam modasa palitana petlad kapadvanj sihor wankaner limbdi mandvi vyara padra lunawada rajpipla umreth dabhoi " +
    "halol dhoraji bilimora borsad dwarka himmatnagar idar karjan dhrangadhra dhandhuka bardoli songadh tharad radhanpur mundra anjar bhachau rapar okha khambhalia " +
    "salaya jasdan vijapur mansa dehgam bavla sanand kheda mahemdavad balasinor santrampur zalod rajula talaja gariadhar lathi bagasara dhari kodinar talala manavadar " +
    "vanthali bantva kutiyana ranavav bhanvad kalavad dhrol jodiya halvad chotila sayla lakhtar patdi dasada harij chanasma kheralu vadnagar bhiloda prantij talod bayad " +
    "dhansura thasra dakor sojitra tarapur savli waghodia sinor jambusar amod hansot olpad kamrej chikhli gandevi dharampur pardi umbergaon ahwa").split(" ");
  var REAL = {};
  NAMES.forEach(function (n) { REAL[n] = true; });
  byId("ncount").textContent = NAMES.length;
  byId("names").textContent = NAMES.join(" · ");

  var START = "^", END = "$";   // marks for "the name has not started" and "the name has ended"

  // The table for a given memory: for each context (the last k letters), how often each next letter followed.
  function buildTable(k) {
    var table = {};
    NAMES.forEach(function (name) {
      var s = new Array(k + 1).join(START) + name + END;
      for (var i = k; i < s.length; i++) {
        var context = s.slice(i - k, i);
        table[context] = table[context] || {};
        table[context][s[i]] = (table[context][s[i]] || 0) + 1;
      }
    });
    return table;
  }
  var TABLES = { 1: buildTable(1), 2: buildTable(2), 3: buildTable(3) };

  // The row of the table for a context: [letter, count] pairs, most common first (ties in alphabetical order).
  function rowOf(k, context) {
    var row = TABLES[k][context] || {};
    return Object.keys(row).map(function (ch) { return [ch, row[ch]]; })
      .sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); });
  }
  function show(ch) { return ch === END ? "end of name" : ch; }
  function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
  function plural(n, word) { return n + " " + word + (n > 1 ? "s" : ""); }

  // The bars of one row: a label, a bar as long as the count, the count. Clickable ones are buttons.
  function barsHTML(row, picked, clickable) {
    var max = row.length ? row[0][1] : 1;
    return row.map(function (entry) {
      var ch = entry[0], count = entry[1];
      var inner = '<span class="lm-bar__name' + (ch === END ? " lm-bar__name--end" : "") + '">' + show(ch) + "</span>" +
        '<span class="lm-bar__track"><span class="lm-bar__fill" style="width:' + (count / max * 100) + '%"></span></span>' +
        '<span class="lm-bar__n">' + count + "</span>";
      var cls = "lm-bar" + (picked === ch ? " lm-bar--picked" : "");
      return clickable ? '<button type="button" class="' + cls + '" data-next="' + ch + '">' + inner + "</button>"
        : '<div class="' + cls + '">' + inner + "</div>";
    }).join("");
  }

  // Draw one slip from a row, in proportion to the counts. Returns the letter and which slip number it was.
  function drawSlip(row) {
    var total = row.reduce(function (sum, e) { return sum + e[1]; }, 0);
    var slip = 1 + Math.floor(Math.random() * total), upto = 0;
    for (var i = 0; i < row.length; i++) {
      upto += row[i][1];
      if (slip <= upto) return { ch: row[i][0], slip: slip, total: total, count: row[i][1] };
    }
  }

  // ---- 2: look at the table
  (function () {
    var firsts = [START].concat(Object.keys(TABLES[1]).filter(function (c) { return c !== START; }).sort());
    var context = "a", picked = null;
    var letters = byId("letters");
    letters.innerHTML = firsts.map(function (c) {
      return '<button type="button" class="md-button lm-letter" data-ctx="' + c + '">' + (c === START ? "start of name" : c) + "</button>";
    }).join("");

    function update() {
      Array.prototype.forEach.call(letters.querySelectorAll("button"), function (b) {
        var on = b.dataset.ctx === context;
        b.className = "md-button lm-letter" + (on ? " md-button--primary" : "");
        b.setAttribute("aria-pressed", on);
      });
      var row = rowOf(1, context), total = row.reduce(function (sum, e) { return sum + e[1]; }, 0);
      if (!picked || !row.some(function (e) { return e[0] === picked; })) picked = row[0][0];
      byId("rowtitle").textContent = context === START ? "Letters that start a name (" + total + " names)"
        : 'What follows "' + context + '" (' + total + " times in all)";
      byId("bars").innerHTML = barsHTML(row, picked, true);
      var hits = NAMES.filter(function (n) {
        return context === START ? n[0] === picked : (picked === END ? n.endsWith(context) : n.includes(context + picked));
      });
      function mark(n) {
        if (context === START) return "<b>" + n[0] + "</b>" + n.slice(1);
        if (picked === END) return n.slice(0, -1) + "<b>" + n.slice(-1) + "</b>";
        return n.split(context + picked).join("<b>" + context + picked + "</b>");
      }
      var count = row.filter(function (e) { return e[0] === picked; })[0][1];
      var what = context === START ? 'A name starts with "' + picked + '"'
        : (picked === END ? '"' + context + '" is the last letter of a name' : '"' + context + '" is followed by "' + picked + '"');
      byId("where").innerHTML = '<span class="lm-small">' + what + " " + plural(count, "time") + ", in " + plural(hits.length, "name") +
        (count > hits.length ? ". Some names contain the pair more than once." : ".") + "</span>" + hits.map(mark).join(" · ");
    }
    letters.addEventListener("click", function (event) {
      var b = event.target.closest("button");
      if (b) { context = b.dataset.ctx; picked = null; update(); }
    });
    byId("bars").addEventListener("click", function (event) {
      var b = event.target.closest("button");
      if (b) { picked = b.dataset.next; update(); }
    });
    update();
  })();

  // ---- 3: one letter at a time
  (function () {
    var name = "", done = false, last = null;
    function update() {
      var context = name ? name.slice(-1) : START, row = rowOf(1, context);
      byId("sofar").innerHTML = (name ? cap(name) : "") + (done ? "" : '<span class="lm-cursor">_</span>');
      byId("bagtitle").textContent = done ? "The bag is not needed: the name is finished"
        : (name ? 'The bag for what follows "' + context + '"' : "The bag for the first letter");
      byId("bag").innerHTML = done ? "" : barsHTML(row, null, false);
      byId("drawn").innerHTML = last
        ? "Looked at " + (last.ctx === START ? "the start of the name" : "the letter <code>" + last.ctx + "</code>") + ". The bag held " + last.total +
          " slips. Drew slip number " + last.slip + ", which was one of the " + last.count + " marked " +
          (last.ch === END ? '"end of name"' : "<code>" + last.ch + "</code>") + "."
        : "Nothing drawn yet. The name is empty, so the machine will look at the bag for first letters.";
      var status = byId("st3");
      if (done) {
        var copy = REAL[name];
        status.className = "lm-status" + (copy ? "" : " lm-status--ok");
        status.innerHTML = "<b>Finished: " + cap(name) + "</b>" + (copy ? "This happens to be a real name from the list. With a one-letter memory that is rare."
          : "This name is not in the list. The machine made it up.") + ' Press "Start a new name".';
      } else {
        status.className = "lm-status";
        status.innerHTML = "<b>" + (name ? plural(name.length, "letter") + " so far" : "Ready") + "</b>Each press draws one slip from the bag on the left.";
      }
    }
    function step() {
      if (done) return;
      var context = name ? name.slice(-1) : START, d = drawSlip(rowOf(1, context));
      last = { ctx: context, ch: d.ch, slip: d.slip, total: d.total, count: d.count };
      if (d.ch === END || name.length >= 14) done = true; else name += d.ch;
    }
    byId("next").onclick = function () { step(); update(); };
    byId("finish").onclick = function () { while (!done) step(); update(); };
    byId("fresh").onclick = function () { name = ""; done = false; last = null; update(); };
    update();
  })();

  // ---- 4: a longer memory
  (function () {
    function make(k, greedy) {
      var s = new Array(k + 1).join(START), out = "";
      while (out.length < 14) {
        var row = rowOf(k, s.slice(-k));
        var ch = greedy ? row[0][0] : drawSlip(row).ch;
        if (ch === END) break;
        out += ch; s += ch;
      }
      return out;
    }
    function info() {
      var k = +byId("mem").value;
      byId("omem").textContent = k;
      byId("rows").textContent = Object.keys(TABLES[k]).length;
    }
    byId("mem").oninput = info;
    byId("make10").onclick = function () {
      var k = +byId("mem").value, greedy = byId("greedy").checked, list = [];
      for (var i = 0; i < 10; i++) list.push(make(k, greedy));
      var copies = list.filter(function (n) { return REAL[n]; }).length;
      var same = list.every(function (n) { return n === list[0]; });
      byId("copies").textContent = copies + " of 10";
      byId("batch").innerHTML = list.map(function (n) {
        return '<span class="lm-batch__row"><b>' + cap(n) + '</b><span class="lm-small lm-batch__tag' + (REAL[n] ? " lm-batch__tag--copy" : "") + '">' +
          (REAL[n] ? "copy of a real name" : "new") + "</span></span>";
      }).join("");
      var status = byId("st4");
      if (greedy && same) {
        status.className = "lm-status";
        status.innerHTML = "<b>The same name ten times</b>With no random draw there is only one path through the table, so the machine cannot vary." +
          (REAL[list[0]] ? " Here that path leads to a real town." : "");
      } else if (copies >= 3) {
        status.className = "lm-status";
        status.innerHTML = "<b>" + copies + " of 10 are copies</b>The machine is repeating names it has seen. Its memory is long compared with the small number of examples.";
      } else {
        status.className = "lm-status lm-status--ok";
        status.innerHTML = "<b>" + (10 - copies) + " of 10 are new</b>" + (k === 1 ? "They are new, but most do not sound like places. One letter of memory is too little."
          : "Read them aloud. Do they sound like places you might find on a map of Gujarat?");
      }
    };
    info();
    byId("st4").className = "lm-status";
    byId("st4").innerHTML = '<b>Ready</b>Choose a memory and press "Make 10 names".';
  })();
})();
