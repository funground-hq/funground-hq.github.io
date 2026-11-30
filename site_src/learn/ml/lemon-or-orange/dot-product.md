---
title: "Step 2: One score from two numbers (dot product)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 2 of 9 · Lemon or orange?</p></div>

# Turn two numbers into *one score*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>In step 1 a machine sorted fruit by remembering every one of them. On this page you start on a machine that keeps only a few numbers. You describe each fruit with two numbers. Then you mix those two numbers into a
single score, so that lemons get low scores and oranges get high scores. The mixing rule is called the
**dot product**. It takes about three minutes.</p>

## A basket of twenty fruits

We have a basket with 10 lemons and 10 oranges. We want a machine to tell them apart.
A machine cannot look at a fruit the way you do. It only works with numbers. So we measured two things
about every fruit and wrote them down.

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">First number</p><p class="lm-card__title">Size</p>
<p>How wide the fruit is, <b>in centimetres</b>. A small lemon is about 3 cm across. A big orange is about 9 cm.</p></div>
<div class="lm-card"><p class="lm-card__tag">Second number</p><p class="lm-card__title">Colour score</p>
<p>How orange the skin is. <b>0 is pure yellow</b> and <b>10 is deep orange</b>.</p></div>
</div>

The chart below shows all twenty fruits. A fruit further to the right is bigger.
A fruit higher up is more orange. Tap any fruit to read its two numbers.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="chartA" class="lm-chart" role="img" aria-label="Chart of twenty fruits by size and colour score"></svg>
<div class="lm-legend" data-kinds="LO"></div>
</div>
<div>
<p class="lm-label">The fruit you picked</p>
<div class="lm-calc" id="pickA"></div>
<div class="lm-btns"><button type="button" class="md-button" id="nextA">Pick another fruit</button></div>
<p class="lm-hint">A list of numbers that describes one thing is called a <b>vector</b>.
Every fruit here is a vector with two numbers in it.</p>
</div>
</div>
</div>

Look at where the fruits sit. Lemons are mostly small and yellow, so they sit at the bottom left.
Oranges are mostly big and orange, so they sit at the top right. But there are awkward cases.
A few lemons are bigger than the smallest orange. One orange is paler than one of the lemons.
**Neither number alone can sort the basket.** We need to use both together.

## Mix the two numbers into one score

Here is the plan. You choose two **importance numbers**. The first says how much size should count.
The second says how much colour should count. For each fruit we then work out one score:

<div class="lm-calc">score = (importance of size × size) + (importance of colour × colour score)</div>

Your goal: find importance numbers that give **every lemon a lower score than every orange**.
Start with the two buttons. They show why one number alone fails. Then move the sliders to mix both.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="chartB" class="lm-chart" role="img" aria-label="Fruit chart with an arrow showing the direction in which the score grows"></svg>
<div class="lm-legend" id="legendB" data-kinds="LO"></div>
</div>
<div>
<div class="lm-knob"><label for="sa">Importance of size <output id="oa"></output></label>
<input type="range" id="sa" min="-2" max="2" step="0.5" value="1"></div>
<div class="lm-knob"><label for="sb">Importance of colour <output id="ob"></output></label>
<input type="range" id="sb" min="-2" max="2" step="0.5" value="0"></div>
<div class="lm-btns"><button type="button" class="md-button" id="onlyW">Size only</button><button type="button" class="md-button" id="onlyC">Colour only</button><button type="button" class="md-button" id="nextB">Pick another fruit</button></div>
<p class="lm-label">Score of the fruit you picked</p>
<div class="lm-calc" id="calcB"></div>
</div>
</div>
<p class="lm-label">All twenty scores on one line</p>
<svg id="scoreline" role="img" aria-label="All fruit scores on a number line. Lemons on the upper row, oranges on the lower row."></svg>
<div class="lm-status" id="statusB" aria-live="polite"></div>
</div>

## The name for what you just did

You had two lists of the same length. One list held your importance numbers. The other list was the fruit.
You multiplied the first numbers together, multiplied the second numbers together, and added the results.
That operation is called a **dot product**. It is written with a dot between the lists:

<div class="lm-calc" id="dotB"></div>

The dot product works for lists of any length. If we had measured three things about each fruit, there
would be three multiplications to add up instead of two.

What does the result mean? It is one number that says **how strongly this fruit matches what your
importance numbers are looking for**. With importance numbers that favour big, orange-coloured
fruit, a big score means "this looks like an orange".

<p class="lm-kicker">Check yourself</p>

Work out this dot product: **[2, 1] · [3, 4]**

<form class="lm-quiz" id="quiz"><label for="qin">Your answer</label>
<input type="text" id="qin" inputmode="decimal" autocomplete="off"><button class="md-button md-button--primary" type="submit">Check</button></form>
<p class="lm-quizmsg" id="qmsg" aria-live="polite"></p>

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>A vector is a list of numbers that describes one thing.</b> Each fruit was a vector: [size, colour score].</span></li>
<li><span class="lm-mark">→</span><span><b>A dot product turns two lists into one number.</b> Multiply the matching positions, then add.</span></li>
<li><span class="lm-mark">→</span><span><b>The importance numbers decide what the score looks for.</b> Change them and the same fruit gets a different score.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

A score is not yet a decision. In step 3 you add one more number, a cutoff, and build a small machine
that answers **"lemon" or "orange"** for any fruit.

<a class="md-button md-button--primary" href="../perceptron/">Go to step 3: build a neuron by hand →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-dot-product">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../dot-product.js"></script>
