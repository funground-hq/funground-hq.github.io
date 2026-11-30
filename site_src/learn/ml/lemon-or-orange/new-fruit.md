---
title: "Step 7: Make new fruit (Gaussian mixture model)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 7 of 9 · Lemon or orange?</p></div>

# Make *new fruit* that was never in the basket

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>In steps 1 to 6 the machine looked at a fruit and gave an answer. On this page the machine does the opposite:
it **makes new fruits**. To do that it first learns where lemons and oranges tend to sit on the chart,
and then it draws new points from those places. This is the basic idea behind every AI system that generates things.</p>

## What "a new lemon" means

We use the first basket again: 10 lemons and 10 oranges. Each fruit is two numbers, its **size** in centimetres
and its **colour score** from 0 (pure yellow) to 10 (deep orange).

Since a fruit is just two numbers to the machine, making a new lemon means **producing two new numbers**.
They should not be a copy of a lemon we already have. But they should look as if they could have come from the same basket:
a small size and a low colour score, with the same kind of variation that the real lemons show.

So the machine needs a description of the lemons as a group. We will build that description from two things:
where the group is, and how widely it is scattered.

## Describe the cloud of lemons with four numbers

On the chart, the ten lemons form a loose cloud. We describe the cloud with an oval.

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Two numbers</p><p class="lm-card__title">The centre</p><p>The middle of the cloud: <b>one size</b> and <b>one colour score</b>.</p></div>
<div class="lm-card"><p class="lm-card__tag">Two numbers</p><p class="lm-card__title">The spread</p><p>How far the fruits typically lie from the centre: <b>one distance for size</b> and <b>one for colour</b>.</p></div>
</div>

Move the four sliders until the ovals sit well on the lemons. The inner oval reaches one spread from the centre.
The outer oval reaches two spreads. A good fit has nearly all lemons inside the outer oval, without much empty room.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="c1" class="lm-chart" role="img" aria-label="Chart of lemons with an adjustable oval describing their cloud"></svg>
<div class="lm-legend" id="leg1" data-kinds="LO"></div>
</div>
<div>
<div class="lm-knob"><label for="k1">Centre: size <output id="ok1"></output></label><input type="range" id="k1" min="0" max="10" step="0.1" value="6"></div>
<div class="lm-knob"><label for="k2">Centre: colour <output id="ok2"></output></label><input type="range" id="k2" min="0" max="10" step="0.1" value="5"></div>
<div class="lm-knob"><label for="k3">Spread: size <output id="ok3"></output></label><input type="range" id="k3" min="0.3" max="3" step="0.05" value="0.8"></div>
<div class="lm-knob"><label for="k4">Spread: colour <output id="ok4"></output></label><input type="range" id="k4" min="0.3" max="3" step="0.05" value="0.8"></div>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="fit">Work it out from the data</button></div>
<div class="lm-status" id="st1" aria-live="polite"></div>
</div>
</div>
<div class="lm-calc lm-calc--above" id="avg"></div>
</div>

The button works out the four numbers from the lemons for you. The **centre** is the average of the lemons.
The **spread** is a typical distance from that centre. Working these four numbers out from the examples is the "learning" on this page.

<div class="lm-maths" role="note" aria-label="The maths, if you want it" markdown>
<p class="lm-maths__title">The maths, if you want it</p>

The button uses two simple recipes. The **centre** is the average: add up the ten sizes and divide by ten, then do the same for colour.

The **spread** is a typical distance from that centre. Its exact recipe is: take each fruit's distance from the centre, square it,
average the squares, and take the square root.
</div>

## A random number that prefers the middle

To make a new lemon we will start at the centre and move away from it by a random amount. The random amount must behave like the real lemons do:
**usually small, sometimes medium, rarely large**. An ordinary random number does not do that. It lands anywhere with equal chance.

There is a simple way to get the behaviour we want. It makes a number that is usually close to 0 and can be positive or negative.
We call it a **bell number**.

<div class="lm-maths" role="note" aria-label="The maths, if you want it" markdown>
<p class="lm-maths__title">The maths, if you want it</p>

Here is how a bell number is made. Take twelve ordinary random numbers, each between 0 and 1, and add them up.
The total could be anything from 0 to 12, but it is nearly always close to 6, for the same reason that the total of many dice is rarely very low or very high.
Subtract 6 and you have a bell number.
</div>

Press the buttons and watch where the bell numbers land.

<div class="lm-widget">
<svg id="bell" class="lm-bell" role="img" aria-label="Bar chart of bell numbers piling up in a bell shape around zero"></svg>
<div class="lm-btns lm-btns--above"><button type="button" class="md-button" id="b1">Make 1 bell number</button><button type="button" class="md-button md-button--primary" id="b200">Make 200</button><button type="button" class="md-button" id="b0">Clear</button></div>
<div class="lm-calc" id="bellcalc"></div>
</div>

After a few hundred, the bars form the shape of a bell. That shape is called a <span class="lm-term">bell curve</span>.
Its other names are the <span class="lm-term">normal distribution</span> and the <span class="lm-term">Gaussian</span>, after the mathematician Gauss.
Many measured things in nature are scattered this way, which is why it is a reasonable guess for fruit sizes.

## Make new fruit

Now the pieces fit together. The machine has one oval for the lemons and one for the oranges, each worked out from the data as in the section [Describe the cloud of lemons with four numbers](#describe-the-cloud-of-lemons-with-four-numbers).
To make one new fruit it does three things:

<ul class="lm-rules">
<li><span class="lm-mark">1</span><span><b>Choose a kind.</b> It picks "lemon" or "orange" at random. The slider sets how often it picks orange. In the basket, half the fruits are oranges, so 50% copies the basket.</span></li>
<li><span class="lm-mark">2</span><span><b>Make the size.</b> It starts at the centre size and moves away by a random amount. The amount is usually small.</span></li>
<li><span class="lm-mark">3</span><span><b>Make the colour.</b> It does the same for the colour score, with a new random amount.</span></li>
</ul>

<div class="lm-maths" role="note" aria-label="The maths, if you want it" markdown>
<p class="lm-maths__title">The maths, if you want it</p>

Each new number is made like this:

- size = centre size + (spread of size × a bell number)
- colour = centre colour + (spread of colour × another bell number)

A wide spread makes a big move, and a narrow spread makes a small one. The bell number decides how far and in which direction.
</div>

The real fruits are shown small and pale. The fruits the machine makes are drawn as outlines.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="c3" class="lm-chart" role="img" aria-label="Chart with the two learned ovals and the newly made fruits"></svg>
<div class="lm-legend" id="leg3"></div>
</div>
<div>
<div class="lm-knob"><label for="mix">Share of oranges <output id="omix"></output></label><input type="range" id="mix" min="0" max="100" step="5" value="50"></div>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="m1">Make one fruit</button><button type="button" class="md-button" id="m20">Make 20</button><button type="button" class="md-button" id="m0">Clear</button></div>
<div class="lm-readout"><div><b id="nl">0</b>new lemons</div><div><b id="no">0</b>new oranges</div></div>
<p class="lm-label">How the last fruit was made</p>
<div class="lm-calc" id="made">Nothing made yet. Press "Make one fruit".</div>
</div>
</div>
</div>

Three things to notice. **First**, none of the new fruits is a copy. Each is a fresh pair of numbers.
**Second**, they still look like they belong: new lemons fall mostly inside the lemon oval.
**Third**, now and then the machine makes an unlikely fruit, such as a lemon that is larger than most oranges.
The machine does not know what a lemon is. It only knows the oval. Anything the oval allows, it will sometimes produce.

## Find the clouds without being told which fruit is which

So far we told the machine which fruits were lemons and which were oranges. Suppose we do not. All it gets is twenty unlabelled points.
Can it still find two clouds? It can, by repeating two moves. It starts with two ovals placed on two fruits picked at random.

<ul class="lm-rules">
<li><span class="lm-mark">A</span><span><b>Share out the fruits.</b> A fruit close to A's centre belongs mostly to A. A fruit halfway belongs partly to both.</span></li>
<li><span class="lm-mark">B</span><span><b>Move the ovals.</b> Each oval moves to sit better on the fruits that belong to it.</span></li>
</ul>

<div class="lm-maths" role="note" aria-label="The maths, if you want it" markdown>
<p class="lm-maths__title">The maths, if you want it</p>

**Move A, in detail.** For each fruit, ask how well it fits oval A and how well it fits oval B. A fruit close to A's centre belongs mostly to A. A fruit halfway belongs partly to both.

**Move B, in detail.** Each oval works out a new centre and spread from the fruits that belong to it, counting each fruit by how much it belongs.
</div>

One round is move A followed by move B. Each fruit's colour shows how it is shared: blue-green for oval A, purple for oval B, and in-between shades when it is split.

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="c4" class="lm-chart" role="img" aria-label="Chart of unlabelled fruits and two ovals that move to find the two clouds"></svg>
<div class="lm-legend" id="leg4"></div>
</div>
<div>
<div class="lm-btns"><button type="button" class="md-button" id="e1">One round</button><button type="button" class="md-button md-button--primary" id="erun">Run</button><button type="button" class="md-button" id="enew">New random start</button></div>
<div class="lm-readout"><div><b id="er">0</b>rounds done</div><div><b id="em"></b>fruits matching the real kinds</div></div>
<div class="lm-status" id="st4" aria-live="polite"></div>
<label class="lm-check lm-check--above"><input type="checkbox" id="reveal"> Show the real kinds</label>
</div>
</div>
</div>

<p class="lm-note" markdown>Try several random starts. Most of them end with one oval on the lemons and one on the oranges.
Some starts end differently, with a fruit or two in the wrong cloud, or occasionally with a poor split. The result depends on where the ovals begin.</p>

## The names for what you built

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Where the data tends to be</p><p class="lm-card__title">Distribution</p><p>A description of which values are common and which are rare. Each oval, with its bell-shaped scatter, is one.</p></div>
<div class="lm-card"><p class="lm-card__tag">Drawing a new example</p><p class="lm-card__title">Sampling</p><p>Producing a new value from a distribution. Each press of "Make one fruit" was one sample.</p></div>
<div class="lm-card"><p class="lm-card__tag">Several clouds together</p><p class="lm-card__title">Gaussian mixture model</p><p>A few bell-shaped clouds plus the share of each. Often shortened to GMM. This is the model you used in the two sections before this one.</p></div>
<div class="lm-card"><p class="lm-card__tag">Share out, then move</p><p class="lm-card__title">Expectation–maximisation</p><p>The two repeated moves from the section <a href="#find-the-clouds-without-being-told-which-fruit-is-which">Find the clouds without being told which fruit is which</a>. Often shortened to EM. It fits a mixture when nobody says which point belongs to which cloud.</p></div>
</div>

<p class="lm-note" markdown>One simplification on this page: our ovals always stand upright or lie flat. A full Gaussian mixture model can also tilt its ovals,
which needs one more number per cloud.</p>

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>Generating has two parts.</b> First learn a description of where the examples tend to be. Then sample new points from it.</span></li>
<li><span class="lm-mark">→</span><span><b>The new things are not copies.</b> They are fresh values that fit the learned description.</span></li>
<li><span class="lm-mark">→</span><span><b>The machine only knows its description.</b> If the description allows something odd, the machine will sometimes make it.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

A fruit was made in one go: two numbers at once. Words are different, because a word is built letter after letter.
In step 8 the machine **makes new town names one letter at a time**, the same way a chatbot produces text.

<a class="md-button md-button--primary" href="../new-words/">Go to step 8: make new words →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-new-fruit">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../new-fruit.js"></script>
