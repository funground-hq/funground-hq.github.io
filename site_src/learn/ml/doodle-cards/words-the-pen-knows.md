---
title: "Step 3: Words the pen knows"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 3 of 4 · Doodle cards · game level 2</p></div>

# Words the *pen knows*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>At level 2 a card says "three small red apples". That is five words, and the network knows only one of them:
**apples**. The rest, how many, how big and what colour, come from ordinary code that reads the path of your pen.
**This part is not a network.** It is a few small rules. A smart program is often a small network plus ordinary code.</p>

## Who does what

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">The network</p><p class="lm-card__title">The noun</p>
<p>It looks at <b>one</b> drawing and names it, as in step 2. It knows nothing about numbers, sizes or colours.</p></div>
<div class="lm-card"><p class="lm-card__tag">Plain code</p><p class="lm-card__title">How many, how big, what colour</p>
<p>The game keeps your pen path as a list of strokes. Each stroke has a colour and a list of points. A few lines of code work out the rest.</p></div>
</div>

## Three small rules

<ul class="lm-rules">
<li><span class="lm-mark">1</span><span><b>How many.</b> Strokes go into the same drawing when their boxes touch, after each box is made a little bigger. The gap is 5 % of the pad. The number of groups is how many drawings you made. Three apples with gaps between them are three groups. Two apples that touch are one.</span></li>
<li><span class="lm-mark">2</span><span><b>How big.</b> Measure the longer side of a drawing's box. Under a quarter of the pad's side is "small". Over a half is "big". In between, there is no size word, and the card takes any size.</span></li>
<li><span class="lm-mark">3</span><span><b>What colour.</b> Add up the length of pen line of each colour in the drawing. The colour with the most ink wins.</span></li>
</ul>

## Try it

Pick a pen and draw. The page cuts your strokes into drawings and says what it sees. The network is not here: the noun
shows as "?".

<div class="lm-widget">
<div class="lm-cols">
<div>
<p class="lm-label">Your pad</p>
<canvas id="pad" class="lm-pad lm-pad--wide" role="img" aria-label="A white drawing pad. Draw on it with the mouse or your finger. The boxes round your drawings are shown."></canvas>
<div class="lm-pens" id="pens" role="group" aria-label="Pen colour"></div>
<div class="lm-btns lm-btns--above">
<button type="button" class="md-button" id="clear">Clear</button>
<button type="button" class="md-button" id="undo">Undo</button>
</div>
<p class="lm-label">No mouse? Let the page draw</p>
<div class="lm-btns">
<button type="button" class="md-button" id="three">Three separate circles</button>
<button type="button" class="md-button" id="touching">Two circles that touch</button>
<button type="button" class="md-button" id="mixed">A small red and a big black</button>
</div>
</div>
<div>
<p class="lm-label">What the code sees</p>
<div class="lm-status" id="summary" aria-live="polite"></div>
<div class="lm-calc" id="list" aria-live="polite"></div>
<p class="lm-hint">The network names each one: try it in Play. Here the noun is "?".</p>
</div>
</div>
</div>

## Things to try

- Draw three small circles with a gap between them. You get **3 drawings**. Now draw two of them so that they touch. You
  get **2**. Close the gap, and the number changes: the rule is only about the gap.
- Draw one big shape in red and put one short black stroke in it. Its colour is red, because red has more ink.
- Draw a shape smaller than a quarter of the pad, and then one bigger than half of it. Watch "small" and "big".
- The code is not clever. Draw something in two pieces with a wide gap between them. It counts as two drawings,
  and the network would be asked about each piece.

## Play it, then read it

The sketch for level 2 is in the gallery: [Three small apples](../../../gallery/models/21_three_small_apples.md). It has
the three rules above, a few lines each, in plain Python. In it you can change the gap from 28 to 5 and see what goes
wrong, or add a pen colour.

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>A network does one job.</b> Here it names a drawing, and that is all.</span></li>
<li><span class="lm-mark">→</span><span><b>Plain code does the rest.</b> Counting, measuring and colour are small rules. Nobody trained them.</span></li>
<li><span class="lm-mark">→</span><span><b>Rules need numbers.</b> A gap of 5 %, a quarter, a half. Change a number and the game changes.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

Plain code worked with a network that names things. In step 4 a **second** network names simple shapes. Rules then
say what the shapes make together.

<a class="md-button md-button--primary" href="../shapes-and-rules/">Go to step 4: shapes plus rules →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/doodle-words">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../doodle.js"></script>
<script src="../words-the-pen-knows.js"></script>
