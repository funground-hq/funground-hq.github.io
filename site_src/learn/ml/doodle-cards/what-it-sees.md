---
title: "Step 1: What the model sees"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 1 of 4 · Doodle cards</p></div>

# What the model *sees*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>You see a ladder. The machine sees a grid of 28 by 28 grey squares: **784 numbers**. That is
all it gets. On this page you draw, and you watch the grid change as you do. The grid is made in the same way as in the game.</p>

## Draw, and watch the grid

Draw on the white pad with the mouse or your finger. The dashed box is the smallest box that holds your ink.
The grid on the right is the picture the machine would read. A dark square has a lot of ink. A pale one has none.

<div class="lm-widget">
<div class="lm-cols">
<div>
<p class="lm-label">Your pad</p>
<canvas id="pad" class="lm-pad lm-pad--wide" role="img" aria-label="A white drawing pad. Draw on it with the mouse or your finger."></canvas>
<div class="lm-btns lm-btns--above">
<button type="button" class="md-button" id="clear">Clear</button>
<button type="button" class="md-button" id="undo">Undo</button>
</div>
<p class="lm-label">No mouse? Let the page draw</p>
<div class="lm-btns">
<button type="button" class="md-button" id="small-ladder">A small ladder in the corner</button>
<button type="button" class="md-button" id="big-ladder">A big ladder in the middle</button>
</div>
</div>
<div>
<p class="lm-label">What the machine reads</p>
<canvas id="grid" class="lm-digit lm-digit--fill lm-doodle-grid" role="img" aria-label="Your drawing as a grid of 28 by 28 grey squares"></canvas>
<div class="lm-status" id="readout" aria-live="polite"></div>
<p class="lm-hint">Move the pointer over a square to read its number. 0 is no ink and 1 is full ink.</p>
<p class="lm-calc" id="square" aria-live="polite">Square: none picked.</p>
</div>
</div>
</div>

## How the picture is made

The pad is big, and the machine's picture is tiny. Four steps turn one into the other. These are the same four steps that
the game uses.

<ul class="lm-rules">
<li><span class="lm-mark">1</span><span><b>Find the ink.</b> A dark pixel of the pad has ink. A white one has none. Each pixel gets a number from 0 to 1.</span></li>
<li><span class="lm-mark">2</span><span><b>Box the drawing.</b> The smallest box that holds all of the ink. This is the dashed box.</span></li>
<li><span class="lm-mark">3</span><span><b>Fit it.</b> The longer side of the box is made 24 squares long, and the box goes in the middle of the 28 by 28 grid. Each square keeps the darkest ink of the part of the pad it covers.</span></li>
<li><span class="lm-mark">4</span><span><b>Soften it.</b> Each square gets a little of the ink of its four neighbours. The line becomes soft at the edges, like the drawings the machine learnt from.</span></li>
</ul>

## Try this

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Try</p><p class="lm-card__title">Small, then big</p>
<p>Draw a ladder small, in a corner. Press Clear. Draw it big, in the middle. The two grids look almost the same.
The machine does not know how big you drew. The line is a little fatter in the small one, because your pen is the same size for both.</p></div>
<div class="lm-card"><p class="lm-card__tag">Try</p><p class="lm-card__title">Change the pen colour</p>
<p>The machine gets no colour. In the game you can draw with a red pen at level 2. The grid shows the same dark squares for every pen colour.</p></div>
<div class="lm-card"><p class="lm-card__tag">Try</p><p class="lm-card__title">Draw the same thing in another order</p>
<p>Draw a circle clockwise, then Clear and draw it the other way. The grid does not change. The machine gets no order of strokes and no speed.</p></div>
<div class="lm-card"><p class="lm-card__tag">Try</p><p class="lm-card__title">Draw two things</p>
<p>Draw a ball in one corner and a ladder in the other. The grid shows one odd drawing, and the machine must name that. This is why step 3 needs a way to split a pad into drawings.</p></div>
</div>

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>The machine reads numbers, not a picture.</b> A grid of 28 by 28 is 784 numbers.</span></li>
<li><span class="lm-mark">→</span><span><b>Where and how big do not matter.</b> The drawing is boxed, fitted and put in the middle first.</span></li>
<li><span class="lm-mark">→</span><span><b>A lot is thrown away.</b> Colour, the order of the strokes and the speed never reach the machine.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

You have 784 numbers. How does a machine turn them into a word? In step 2 it gives **fifteen scores**, and the biggest one wins.

<a class="md-button md-button--primary" href="../scores/">Go to step 2: fifteen scores, one guess →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/doodle-what-it-sees">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../doodle.js"></script>
<script src="../what-it-sees.js"></script>
