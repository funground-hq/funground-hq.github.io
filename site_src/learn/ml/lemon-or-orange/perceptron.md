---
title: "Step 3: Build a neuron by hand (perceptron)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 3 of 9 · Lemon or orange?</p></div>

# Build a *neuron* by hand

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>On this page you take the score from step 2 and add one more number, a **cutoff**.
A fruit that scores above the cutoff is called an orange. Any other fruit is called a lemon.
That small machine is an artificial neuron. You will tune its three knobs by hand until it sorts all twenty fruits.</p>

## Where we are

We have a basket of 10 lemons and 10 oranges. Each fruit is described by two numbers:
its **size** in centimetres, and a **colour score** from 0 (pure yellow) to 10 (deep orange).

In step 2 we mixed those two numbers into one score using two importance numbers:

<div class="lm-calc">score = (importance of size × size) + (importance of colour × colour score)</div>

From here on we use the name that machine learning people use for importance numbers:
**weights**. A weight says how much one input counts. So this page has a
**weight for size** and a **weight for colour**.

## Add a cutoff and you have a decision

A score alone does not answer "lemon or orange?". We need a rule that turns the score into an answer.
The simplest rule uses one more number, the cutoff:

<div class="lm-calc">If the score is above the cutoff, say <b>orange</b>. Otherwise say <b>lemon</b>.</div>

Below you have three knobs: two weights and the cutoff. The shaded part of the chart is where your
machine says "orange". Fruits it gets wrong have a red ring. **Your goal: 20 of 20 correct.**

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="chart" class="lm-chart" role="img" aria-label="Fruit chart with the neuron's dividing line and its orange side shaded"></svg>
<div class="lm-legend" id="legend" data-kinds="LO" data-extra="side"></div>
<p class="lm-hint">Tap a fruit to see how its answer is worked out. Tap an empty spot to place a new, unknown fruit there.</p>
</div>
<div>
<div class="lm-knob"><label for="s1">Weight for size <output id="o1"></output></label>
<input type="range" id="s1" min="-2" max="2" step="0.1" value="1"></div>
<div class="lm-knob"><label for="s2">Weight for colour <output id="o2"></output></label>
<input type="range" id="s2" min="-2" max="2" step="0.1" value="0"></div>
<div class="lm-knob"><label for="s3">Cutoff <output id="o3"></output></label>
<input type="range" id="s3" min="-10" max="30" step="0.5" value="5"></div>
<div class="lm-readout"><div><b id="rc"></b>correct out of 20</div><div><b id="rw"></b>wrong</div></div>
<div class="lm-status" id="status" aria-live="polite"></div>
</div>
</div>
<p class="lm-label">Inside the neuron, for the fruit you picked</p>
<svg id="neuron" class="lm-neuron" role="img" aria-label="Diagram: two inputs are multiplied by weights, added, and compared with the cutoff"></svg>
<div class="lm-calc" id="calc"></div>
</div>

## What the line on the chart is

The green line marks every point where the score is **exactly equal** to the cutoff.
On one side of the line the score is higher, so the machine says "orange". On the other side it says "lemon".

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Turn</p><p class="lm-card__title">The weights turn the line</p>
<p>Set the weight for colour to 0 and the line stands upright: only size matters.
Raise it and the line tilts, because colour now counts too.</p></div>
<div class="lm-card"><p class="lm-card__tag">Slide</p><p class="lm-card__title">The cutoff slides the line</p>
<p>A higher cutoff pushes the line away, so fewer fruits count as oranges.
The line keeps its tilt while it moves.</p></div>
</div>

One neuron can draw **one straight line** and nothing else. That is enough for this basket.
It is also the limit of a single neuron.

## The names for what you built

The machine you just tuned is called a **perceptron**. It is the simplest kind of
artificial neuron: it takes some inputs, multiplies each by a weight, adds them up, and compares the total with a cutoff.

Most books write the same rule in a slightly different way. They move the cutoff to the other side of the
comparison, and call the result the **bias**. The bias is simply the cutoff with its sign flipped.
Nothing about the machine changes. With your current knobs the two ways of writing it are:

<div class="lm-calc" id="forms"></div>

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>A neuron is a dot product plus a cutoff.</b> Multiply inputs by weights, add, compare.</span></li>
<li><span class="lm-mark">→</span><span><b>Its whole behaviour sits in three numbers.</b> Two weights and one cutoff decide every answer it gives.</span></li>
<li><span class="lm-mark">→</span><span><b>On a chart, a neuron is a straight line.</b> Weights turn the line. The cutoff slides it.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

You found three good numbers by trying. Large systems have millions of such knobs, far too many to turn by hand.
In step 4 the machine **finds its own knobs** from the examples.

<a class="md-button md-button--primary" href="../gradient-descent/">Go to step 4: let the machine learn →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-perceptron">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../perceptron.js"></script>
