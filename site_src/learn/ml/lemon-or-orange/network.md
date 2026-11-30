---
title: "Step 6: Many neurons working together (neural network)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 6 of 9 · Lemon or orange?</p></div>

# Many neurons *working together*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>One neuron draws one straight line. On this page you meet a basket that no straight line can sort.
You solve it with three neurons: **two helpers that each draw a line, and a third that combines their answers**.
That arrangement is a neural network.</p>

## A harder basket

A new basket arrives with four kinds of fruit in it. As before, each fruit has a **size** in centimetres
and a **colour score** from 0 (pure yellow) to 10 (deep orange).

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">14 fruits</p><p class="lm-card__title">Oranges</p><p>Medium to big, and orange-coloured. These are the ones we want to find.</p></div>
<div class="lm-card"><p class="lm-card__tag">7 fruits</p><p class="lm-card__title">Lemons</p><p>Small and yellow, as in the earlier steps.</p></div>
<div class="lm-card"><p class="lm-card__tag">9 fruits</p><p class="lm-card__title">Sweet limes (mosambi)</p><p>As big as oranges, but yellow-green. Their colour score is low.</p></div>
<div class="lm-card"><p class="lm-card__tag">8 fruits</p><p class="lm-card__title">Kumquats</p><p>A tiny citrus fruit, 2 to 4 cm wide, with deep orange skin. Their colour score is high.</p></div>
</div>

The question is now: **"Is this fruit an orange, or not?"** Below is the neuron from step 3,
with its two weights and its cutoff. Try to get all 38 fruits right.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="c1" class="lm-chart" role="img" aria-label="Chart of the new basket with one neuron's dividing line"></svg>
<div class="lm-legend" id="leg1" data-kinds="OLMK" data-extra="side"></div>
</div>
<div>
<div class="lm-knob"><label for="a1">Weight for size <output id="oa1"></output></label>
<input type="range" id="a1" min="-2" max="2" step="0.1" value="1"></div>
<div class="lm-knob"><label for="a2">Weight for colour <output id="oa2"></output></label>
<input type="range" id="a2" min="-2" max="2" step="0.1" value="0"></div>
<div class="lm-knob"><label for="a3">Cutoff <output id="oa3"></output></label>
<input type="range" id="a3" min="-10" max="30" step="0.5" value="4.5"></div>
<div class="lm-readout"><div><b id="r1c"></b>correct out of 38</div><div><b id="r1w"></b>wrong</div></div>
<div class="lm-status" id="st1" aria-live="polite"></div>
</div>
</div>
</div>

You cannot reach 38. The best any straight line can do here is 31. The reason is the shape of the problem.
The oranges sit in the top right corner of the chart. Fruits that are not oranges sit on **two different sides** of them:
kumquats to the left, sweet limes and lemons below. One straight line can cut off one side, but never both.

## Two helpers and a judge

Look at the problem as two simpler questions. An orange is **big enough** (that rules out kumquats and most lemons)
and it is **orange enough** (that rules out sweet limes and the remaining lemons). Each of those questions
is a straight line, so each one can be answered by a neuron.

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Neuron</p><p class="lm-card__title">Helper A</p><p>Asks: <b>is the size above a cutoff?</b> It answers 1 for yes and 0 for no. It ignores colour.</p></div>
<div class="lm-card"><p class="lm-card__tag">Neuron</p><p class="lm-card__title">Helper B</p><p>Asks: <b>is the colour score above a cutoff?</b> It answers 1 for yes and 0 for no. It ignores size.</p></div>
</div>

A third neuron, the **judge**, does not look at the fruit at all. Its two inputs are the answers of the helpers.
It adds them up and compares the total with its own cutoff. With a cutoff of 1.5 it says "orange" only when the total is 2,
which means both helpers said yes. With a cutoff of 0.5 one yes is enough.

Set the two helper cutoffs and choose the judge's rule. The shaded area is where the three neurons together say "orange".

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="c2" class="lm-chart" role="img" aria-label="Chart with helper A's upright line, helper B's level line, and the area judged to be orange"></svg>
<div class="lm-legend" id="leg2" data-kinds="OLMK" data-extra="side"></div>
<p class="lm-hint">Tap a fruit to follow it through the three neurons.</p>
</div>
<div>
<div class="lm-knob"><label for="b1">Helper A: size above <output id="ob1"></output></label>
<input type="range" id="b1" min="0" max="10" step="0.25" value="2"></div>
<div class="lm-knob"><label for="b2">Helper B: colour above <output id="ob2"></output></label>
<input type="range" id="b2" min="0" max="10" step="0.25" value="7"></div>
<p class="lm-label">Judge says orange when</p>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="ruleAnd" aria-pressed="true">Both say yes (cutoff 1.5)</button><button type="button" class="md-button" id="ruleOr" aria-pressed="false">At least one says yes (cutoff 0.5)</button></div>
<div class="lm-readout"><div><b id="r2c"></b>correct out of 38</div><div><b id="r2w"></b>wrong</div></div>
<div class="lm-status" id="st2" aria-live="polite"></div>
</div>
</div>
<p class="lm-label lm-label--gap">The fruit you picked, going through the three neurons</p>
<svg id="net" class="lm-net" role="img" aria-label="Diagram: size goes to helper A, colour goes to helper B, both answers go to the judge"></svg>
</div>

## The names for what you built

Neurons connected so that the answers of some become the inputs of others form a
<span class="lm-term">neural network</span>. The neurons are arranged in <span class="lm-term">layers</span>.
Here there are two layers: the two helpers, and then the judge.

The helpers form what is called a <span class="lm-term">hidden layer</span>. "Hidden" because nobody tells the helpers what to answer.
The basket only says "orange" or "not an orange" for each fruit. The questions "big enough?" and "orange enough?"
are in-between steps that the network uses to get there.

In the widget above, you chose those in-between questions yourself. The next section removes that help.

## Let the network find its own helpers

Now the machine trains all three neurons with gradient descent, exactly as in step 4. Two things change so that slopes exist everywhere:

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>Every neuron gives a confidence from 0 to 1</b> through the squeeze from step 4, instead of a hard yes or no.</span></li>
<li><span class="lm-mark">→</span><span><b>Each helper may use both inputs.</b> So each helper has two weights and a cutoff, and its line can tilt.</span></li>
</ul>

That makes **nine knobs**: three for helper A, three for helper B, and three for the judge.
Nobody tells the helpers where to put their lines. Press Train and watch which two lines they settle on.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="c3" class="lm-chart" role="img" aria-label="Chart showing the two helper lines moving and the orange area forming as the network trains"></svg>
<div class="lm-legend" id="leg3" data-kinds="OLMK"></div>
</div>
<div>
<div class="lm-readout">
<div><b id="r3c"></b>correct out of 38</div><div><b id="r3e"></b>total error</div>
<div><b id="r3n"></b>steps taken</div><div><b>0.02</b>step size</div>
</div>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="train">Train</button><button type="button" class="md-button" id="again">New random start</button></div>
<div class="lm-status" id="st3" aria-live="polite"></div>
<div class="lm-calc lm-calc--above" id="knobs"></div>
</div>
</div>
</div>

<p class="lm-note" markdown>A note on the starting point. Helper A starts out looking mostly at size and helper B mostly at colour, each by a random amount.
From a completely random start, a network this small got stuck in about one of every ten runs in our tests: both helpers end up drawing nearly the same line.
Larger networks have spare helpers, so this happens to them far less.</p>

## Nine slopes at once: passing the blame backwards

In step 5 the program found each slope by nudging one knob and working out the total error again.
With nine knobs that still works. With millions of knobs it would mean millions of full error calculations for a single step.
Networks use a faster method. It gets every slope from one pass forwards and one pass backwards.

<ul class="lm-rules">
<li><span class="lm-mark">1</span><span><b>Forwards.</b> The fruit's two numbers go in. Each helper works out its confidence. The judge uses those to work out the final confidence.</span></li>
<li><span class="lm-mark">2</span><span><b>Compare.</b> At the judge, the final confidence is compared with the right answer. The difference is the miss.</span></li>
<li><span class="lm-mark">3</span><span><b>Backwards.</b> The miss is passed back along the wires as blame. A helper connected to the judge by a heavy weight receives a large share. A helper whose weight is near zero receives almost none.</span></li>
<li><span class="lm-mark">4</span><span><b>Adjust.</b> Each neuron uses its own share of the blame to get the slopes of its own three knobs, the same way the single neuron did.</span></li>
</ul>

This method is called <span class="lm-term">backpropagation</span>: the blame is propagated backwards through the network.
The diagram shows both passes for one fruit, using the network from the section [Let the network find its own helpers](#let-the-network-find-its-own-helpers) as it is right now.
Train the network there, then come back and compare the blame before and after.

<div class="lm-widget">
<svg id="blame" class="lm-net" role="img" aria-label="Network diagram with each neuron's confidence going forwards and its blame coming backwards"></svg>
<div class="lm-btns lm-btns--above"><button type="button" class="md-button" id="pick">Pick another fruit</button></div>
<div class="lm-calc" id="blamecalc"></div>
<p class="lm-hint">Blame near zero means that neuron needs no change for this fruit. A positive blame means its confidence should come down. A negative blame means it should go up.</p>
</div>

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>One neuron is one straight line.</b> Some problems need more than that.</span></li>
<li><span class="lm-mark">→</span><span><b>A network splits a hard question into simpler ones.</b> Helper neurons answer the simple questions. A later neuron combines their answers.</span></li>
<li><span class="lm-mark">→</span><span><b>The network finds the simpler questions itself.</b> Training is still gradient descent. Backpropagation is the fast way to get the slopes.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

Dot product, neuron, gradient descent, a program, a network. Large AI systems are built from these same parts.
Training a network took thousands of steps. That finishes the machines that sort a fruit.
Next, in step 7, the machine does the opposite: it **makes new fruit**.

[Go to step 7: make new fruit →](new-fruit.md){ .md-button .md-button--primary }
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-network">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../network.js"></script>
