---
title: "Step 1: Sort by remembering (nearest neighbour)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 1 of 9 · Lemon or orange?</p></div>

# Sort by *remembering* the examples

<div class="fg-lemon" markdown>


<p class="lm-lede" markdown>This page shows a way to sort with **no knobs and no training**.
The machine keeps every example. When a new fruit arrives, it finds the examples
that are closest to it and lets them vote. The method is called nearest neighbour.
You may have tried it already in [Teach by example](../meet-a-model.md#5-teach-by-example). Here you see how it works inside.</p>

## Where we are

We have a basket of fruit: 10 lemons and 10 oranges, each described by its **size** in centimetres and its
**colour score** from 0 (pure yellow) to 10 (deep orange). Every fruit is a point on the chart.

Think about how you would sort an unknown fruit without any machine. You would probably say: "it looks most like *that* one, and that one is a lemon."
Nearest neighbour does exactly this. For that it needs one thing we have not used so far: a way to say how far apart two fruits are.

## How far apart are two fruits?

Take two fruits from the basket. Fruit A has size 5.0 and colour 8.5. Fruit B has size 6.0 and colour 7.0.
On the chart, the distance between them is the length of the straight line from A to B.

You can work it out with the rule for right-angled triangles (Pythagoras). Go from A to B in two moves:
first along the size direction, then along the colour direction. Square each move, add the squares, and take the square root.

<div class="lm-widget">
<svg class="lm-tri" viewBox="0 0 400 190" role="img" aria-label="Right-angled triangle between fruit A and fruit B: 1.0 along size, 1.5 along colour, 1.80 straight across">
<g transform="translate(46 6)">
<line class="lm-tri__guide" x1="70" y1="40" x2="70" y2="150"/>
<line class="lm-tri__guide" x1="70" y1="150" x2="250" y2="150"/>
<line class="lm-tri__hyp" x1="70" y1="40" x2="250" y2="150"/>
<rect class="lm-fill-orange" x="63" y="33" width="14" height="14" rx="1.5" transform="rotate(45 70 40)"/>
<rect class="lm-fill-orange" x="243" y="143" width="14" height="14" rx="1.5" transform="rotate(45 250 150)"/>
<text class="lm-tri__name" x="86" y="32">A [5.0, 8.5]</text>
<text class="lm-tri__name" x="268" y="155">B [6.0, 7.0]</text>
<text class="lm-tri__side" x="58" y="100" text-anchor="end">colour: 1.5</text>
<text class="lm-tri__side" x="160" y="170" text-anchor="middle">size: 1.0</text>
<text class="lm-tri__name" x="176" y="92">distance 1.80</text>
</g>
</svg>
<div class="lm-calc">distance = √( 1.0² + 1.5² ) = √( 1.00 + 2.25 ) = √3.25 = <b>1.80</b></div>
</div>

A small distance means the two fruits are alike in both size and colour. A large distance means they differ.
Distance is a way to compare two fruits, each written as a list of numbers. It asks a simple question: how far apart are they?

## The rule: ask the closest examples

Here is the whole method. To sort an unknown fruit:

<ul class="lm-rules">
<li><span class="lm-mark">1</span><span><b>Measure</b> its distance to every fruit in the basket.</span></li>
<li><span class="lm-mark">2</span><span><b>Pick</b> the closest ones. How many is your choice. That number is called <b>k</b>.</span></li>
<li><span class="lm-mark">3</span><span><b>Vote.</b> If most of the picked fruits are oranges, say orange. Otherwise say lemon.</span></li>
</ul>

Tap anywhere on the chart to place an unknown fruit. The lines show which examples get to vote. Start with k = 1, then try 3 and 5.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="a_chart" class="lm-chart" role="img" aria-label="Fruit chart with an unknown fruit and lines to its nearest neighbours"></svg>
<div class="lm-legend" data-kinds="LO" data-extra="side unknown"></div>
</div>
<div>
<div class="lm-knob"><label for="a_k">k: how many neighbours vote <output id="a_ok"></output></label>
<input type="range" id="a_k" min="1" max="9" step="2" value="1"></div>
<label class="lm-check"><input type="checkbox" id="a_all"> Show the answer for every spot on the chart</label>
<label class="lm-check"><input type="checkbox" id="a_sticker"> Put a wrong sticker on one orange, so it is labelled "lemon"</label>
<p class="lm-label">The vote for your fruit</p>
<div class="lm-calc" id="a_calc"></div>
<div class="lm-status" id="a_st" aria-live="polite"></div>
</div>
</div>
</div>

Tick "Show the answer for every spot". The shaded area is where the method says orange. Notice that
**the border is not a straight line**. It bends around the examples. Nobody drew it. It is simply where the vote changes.

## Why several neighbours are safer than one

Real data contains mistakes. Go back to the chart above, keep "Show the answer for every spot" ticked, and tick **"Put a wrong sticker on one orange"**.
One orange in the middle of the orange group is now labelled as a lemon.

<ul class="lm-traps">
<li><b>With k = 1</b>A patch of "lemon" appears around the wrongly labelled fruit, in the middle of the oranges. Any new fruit landing there is called a lemon.
One bad example fully decides the answer for its surroundings.</li>
<li><b>With k = 3 or more</b>The patch disappears. The wrongly labelled fruit still votes, but its real orange neighbours outvote it.</li>
</ul>

A larger k smooths over single mistakes. It has a cost too: with a very large k, far-away fruits get a vote on matters they know little about.
Choosing k is a judgement, and people usually try a few values.

## The harder basket, without a network

Later, in step 6, you meet a harder basket. It holds oranges, lemons, sweet limes and kumquats. A single neuron cannot sort it, because one straight line is not enough.
The best a neuron can do is 31 of 38. It takes a network of three neurons.

Nearest neighbour has no line to begin with, so the shape of the problem does not trouble it. The question is the one from step 6: "Is this fruit an orange, or not?"

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="b_chart" class="lm-chart" role="img" aria-label="Chart of the harder basket with the nearest neighbour answer for every spot"></svg>
<div class="lm-legend" data-kinds="OLMK" data-extra="side unknown"></div>
</div>
<div>
<div class="lm-knob"><label for="b_k">k: how many neighbours vote <output id="b_ok"></output></label>
<input type="range" id="b_k" min="1" max="9" step="2" value="3"></div>
<label class="lm-check"><input type="checkbox" id="b_all" checked> Show the answer for every spot on the chart</label>
<div class="lm-readout"><div><b id="b_loo"></b>correct in the fair test</div><div><b>31 of 38</b>best for one straight line</div></div>
<p class="lm-label">The vote for your fruit</p>
<div class="lm-calc" id="b_calc"></div>
</div>
</div>
</div>

**What the "fair test" is.** We cannot score this method by asking it about fruits that are already in the basket.
Each fruit would find itself at distance zero and always be right. So we do this instead: take one fruit out, ask the remaining 37 what it is, and check the answer.
Then put it back and repeat for every fruit. The score is how many of the 38 were answered correctly while they were hidden.

The score is good but not perfect. The fruits it gets wrong sit right at the border, where most of their closest neighbours are of the other kind.

## Neuron or neighbours?

Both methods learn from examples. They keep very different things.

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">This step</p><p class="lm-card__title">Nearest neighbour</p>
<p><b>Keeps every example.</b> There is no training at all. But each answer needs a distance to every stored example, so a million examples means a million distances per answer.</p></div>
<div class="lm-card"><p class="lm-card__tag">Coming in steps 2 to 6</p><p class="lm-card__title">Neuron and network</p>
<p><b>Keeps a few numbers.</b> Three for a neuron, nine for our small network. Training takes many steps. After that the examples can be thrown away, and each answer needs only a few multiplications.</p></div>
</div>

<p class="lm-kicker">Watch for this</p>

<ul class="lm-traps">
<li><b>Distance depends on the units</b>Here size runs from about 2 to 10 and colour from 0 to 10, so both count about equally. If size were written in millimetres,
its numbers would be ten times larger, and size alone would decide every distance. Before using nearest neighbour, people bring all measurements to a similar range.</li>
</ul>

## The names for what you used

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">The method</p><p class="lm-card__title">k-nearest neighbours</p><p>Find the k closest examples and take their vote. Often shortened to kNN.</p></div>
<div class="lm-card"><p class="lm-card__tag">The straight-line distance</p><p class="lm-card__title">Euclidean distance</p><p>The Pythagoras recipe from the section <a href="#how-far-apart-are-two-fruits">How far apart are two fruits?</a> It works the same way for lists of any length.</p></div>
<div class="lm-card"><p class="lm-card__tag">The stored examples</p><p class="lm-card__title">Training set</p><p>The examples a method learns from. For nearest neighbour, the training set is the whole model.</p></div>
<div class="lm-card"><p class="lm-card__tag">The fair test</p><p class="lm-card__title">Leave-one-out test</p><p>Hide one example, ask the rest, check, and repeat for every example.</p></div>
</div>

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>Distance says how alike two things are.</b> Small distance, similar fruit.</span></li>
<li><span class="lm-mark">→</span><span><b>You can sort without training.</b> Keep the examples, find the closest, and vote.</span></li>
<li><span class="lm-mark">→</span><span><b>A method must be tested on examples it has not seen.</b> Otherwise the score says nothing.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

Remembering works, but the machine must keep every fruit it has ever seen. Next, in step 2, you build a machine that keeps only a few numbers.
It starts with one score made from two numbers.

<a class="md-button md-button--primary" href="../dot-product/">Go to step 2: one score from two numbers →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-nearest-neighbour">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../nearest-neighbour.js"></script>
