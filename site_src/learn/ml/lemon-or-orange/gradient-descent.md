---
title: "Step 4: Let the machine learn (gradient descent)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 4 of 9 · Lemon or orange?</p></div>

# Let the machine *find its own knobs*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>In step 3 you turned three knobs by hand until the neuron sorted the basket. On this page the machine
does that itself. It needs two things: **one number that says how wrong it is right now**, and
**a rule that says which way to turn each knob**. The rule is called gradient descent.</p>

## Where we are

We have 10 lemons and 10 oranges. Each fruit has a **size** in centimetres and a
**colour score** from 0 (pure yellow) to 10 (deep orange). The neuron from step 3 works like this:

<div class="lm-calc">score = (weight for size × size) + (weight for colour × colour score)<br>
If the score is above the cutoff, say <b>orange</b>. Otherwise say <b>lemon</b>.</div>

So the neuron has three knobs: two weights and one cutoff. The question for this page is:
how can the machine find good values for these knobs, using only the twenty examples?

## One number for how wrong the neuron is

The obvious measure is to count the wrong answers. That count has a problem. If you turn a knob a tiny bit,
the count usually stays the same. So the count cannot tell the machine whether that tiny turn helped or hurt.
We need a measure that changes smoothly when a knob moves.

The fix has two parts. **First**, instead of a hard "orange" or "lemon", the neuron says how sure it is.
It takes the distance between the score and the cutoff and squeezes it into a number between 0 and 1.
We call that number the **confidence** that the fruit is an orange. Move the slider to see the squeeze.

<div class="lm-widget">
<svg id="sig" class="lm-wide" role="img" aria-label="S-shaped curve that turns score minus cutoff into a confidence between 0 and 1"></svg>
<div class="lm-knob"><label for="sz">Score minus cutoff <output id="oz"></output></label>
<input type="range" id="sz" min="-6" max="6" step="0.1" value="1"></div>
<div class="lm-calc" id="sigcalc"></div>
<p class="lm-hint">This S-shaped squeeze is called the <b class="lm-term">sigmoid</b> function. Its formula is 1 ÷ (1 + e<sup>−x</sup>), where x is score minus cutoff.</p>
</div>

**Second**, we compare the confidence with the right answer. The right answer is 1 for an orange and 0 for a lemon.
The miss is the difference between the two. We square the miss, so it is never negative and big misses count much more than small ones.

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Example</p><p class="lm-card__title">A lemon, confidence 0.9</p>
<p>Right answer 0. Miss 0.9. <b>Squared: 0.81.</b> The neuron was nearly sure this lemon is an orange. That costs a lot.</p></div>
<div class="lm-card"><p class="lm-card__tag">Example</p><p class="lm-card__title">A lemon, confidence 0.1</p>
<p>Right answer 0. Miss 0.1. <b>Squared: 0.01.</b> The neuron was nearly sure it is a lemon. That costs almost nothing.</p></div>
</div>

Add the squared misses of all twenty fruits and you get the <b class="lm-term">total error</b>.
A total error near 0 means the neuron is right and sure about every fruit. The worst possible value is 20.

## One knob first: walk downhill

To keep things simple we freeze both weights at 1. Only the cutoff is unknown. The left chart shows the total error
for every possible cutoff. It looks like a valley. The best cutoff is at the bottom.

The machine cannot see this whole curve. It only knows where it stands, and how steep the ground is there.
The steepness is called the <b class="lm-term">slope</b>: how much the error changes when the cutoff grows by a tiny amount.

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>Slope is negative:</b> error falls when the cutoff grows. So make the cutoff bigger.</span></li>
<li><span class="lm-mark">→</span><span><b>Slope is positive:</b> error rises when the cutoff grows. So make the cutoff smaller.</span></li>
</ul>

Both cases fit in one rule. The **step size** is a number you choose. It decides how far each step goes.

<div class="lm-calc">new cutoff = old cutoff − (step size × slope)</div>

<div class="lm-widget">
<div class="lm-cols">
<div>
<p class="lm-label">Total error for each cutoff</p>
<svg id="curve" class="lm-chart" role="img" aria-label="Valley-shaped curve of total error against cutoff, with a ball at the current cutoff"></svg>
<p class="lm-hint">Tap anywhere on this chart to drop the ball at that cutoff.</p>
</div>
<div>
<p class="lm-label">What that cutoff does to the basket</p>
<svg id="chartA" class="lm-chart" role="img" aria-label="Fruit chart with the dividing line for the current cutoff"></svg>
<div class="lm-legend" data-kinds="LO" data-extra="side"></div>
</div>
</div>
<div class="lm-cols">
<div>
<div class="lm-knob"><label for="lrA">Step size <output id="olrA"></output></label>
<input type="range" id="lrA" min="0.1" max="8" step="0.1" value="0.5"></div>
<div class="lm-btns"><button type="button" class="md-button" id="stepA">Take one step</button><button type="button" class="md-button md-button--primary" id="runA">Run</button><button type="button" class="md-button" id="resetA">Start again</button></div>
</div>
<div>
<div class="lm-calc" id="calcA"></div>
</div>
</div>
<div class="lm-status" id="statusA" aria-live="polite"></div>
</div>

Try three step sizes, pressing "Start again" and then "Run" each time: **0.2** (many small, safe steps),
**2** (few big steps), and **7** (the ball jumps across the valley and never settles).

## Now all three knobs at once

Now the weights are free too. Each knob has its own slope: how much the total error changes when that one knob
grows a tiny bit. In every step the machine works out all three slopes, and then moves all three knobs
using the same rule as before.

<div class="lm-calc">new knob = old knob − (step size × slope of that knob)</div>

We cannot draw the valley any more, because three knobs would need a chart with four directions.
The rule does not care. Press **Train** and watch the line find its place.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="chartB" class="lm-chart" role="img" aria-label="Fruit chart with the dividing line moving as the neuron trains"></svg>
<div class="lm-legend" data-kinds="LO" data-extra="side"></div>
</div>
<div>
<div class="lm-readout">
<div><b id="rw1"></b>weight for size</div><div><b id="rw2"></b>weight for colour</div>
<div><b id="rcut"></b>cutoff</div><div><b id="rerr"></b>total error</div>
<div><b id="rok"></b>correct out of 20</div><div><b id="rn"></b>steps taken</div>
</div>
<div class="lm-knob"><label for="lrB">Step size <output id="olrB"></output></label>
<input type="range" id="lrB" min="0" max="4" step="1" value="1"></div>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="runB">Train</button><button type="button" class="md-button" id="stepB">One step</button><button type="button" class="md-button" id="resetB">New random start</button></div>
</div>
</div>
<p class="lm-label">Total error while training</p>
<svg id="hist" class="lm-wide" role="img" aria-label="Line chart of total error falling as training steps are taken"></svg>
<div class="lm-status" id="statusB" aria-live="polite"></div>
</div>

The step sizes here are much smaller than in the one-knob chart. The reason: the slopes of the two weights are
large, because each fruit's miss gets multiplied by its size or colour score, and those go up to 10.
To see what a big step does, press "New random start", set the step size to **0.5**, and press "One step".

## The names for what you just watched

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">The list of slopes</p><p class="lm-card__title">Gradient</p>
<p>One slope per knob, written as a list. It is a vector, like the fruit in step 2. Here it has three numbers.</p></div>
<div class="lm-card"><p class="lm-card__tag">The step size</p><p class="lm-card__title">Learning rate</p>
<p>How far the knobs move in each step. Too small is slow. Too big jumps over the valley.</p></div>
<div class="lm-card"><p class="lm-card__tag">The rule</p><p class="lm-card__title">Gradient descent</p>
<p>Work out the gradient, step the other way, repeat. "Descent" means going downhill on the error.</p></div>
<div class="lm-card"><p class="lm-card__tag">The whole process</p><p class="lm-card__title">Training</p>
<p>Finding good knob values from examples. When people say a machine "learns", this is what happens.</p></div>
</div>

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>Learning needs a number for "how wrong".</b> Here it was the total error: the squared misses of all fruits, added up.</span></li>
<li><span class="lm-mark">→</span><span><b>The slope tells each knob which way to turn.</b> Step against the slope and the error goes down.</span></li>
<li><span class="lm-mark">→</span><span><b>Nothing here needed a new idea per knob.</b> Three knobs or three million, the rule is the same.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

A dot product gave a score. A cutoff turned the score into a decision. Gradient descent found the knobs.
Those three small ideas together are a machine that learns from examples. In step 5 you
**write that machine as a short Python program** and run it.

[Go to step 5: write it in Python →](python.md){ .md-button .md-button--primary }
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-gradient-descent">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../gradient-descent.js"></script>
