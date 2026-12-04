---
title: Lemon or orange? Build a learning machine in small steps
---

<div class="fg-lemon"><p class="lm-eyebrow">Learn AI in small steps</p></div>

# Lemon or orange? Build a machine that *learns*

<div class="fg-lemon" markdown>


<p class="lm-lede" markdown>Machine learning looks hard because maths, programming and big systems usually arrive together.
Here they come **one small idea at a time**. Each step is one page with something to play with,
and takes about three minutes. Steps 1 to 7 use a basket of fruit. Step 8 uses town names and step 9 uses handwritten digits.</p>

## The problem we solve

We have a basket with 10 lemons and 10 oranges. For every fruit we wrote down two numbers:
its **size** in centimetres, and a **colour score** from 0 (pure yellow) to 10 (deep orange).
We want a machine that reads those two numbers and says "lemon" or "orange".

<div class="lm-widget">
<div class="lm-cols">
<div>
<svg id="chart" class="lm-chart" role="img" aria-label="Chart of twenty fruits by size and colour score"></svg>
<div class="lm-legend" data-kinds="LO"></div>
</div>
<div>
<p class="lm-label">Why it is not trivial</p>
<p>Lemons are mostly small and yellow. Oranges are mostly big and orange. But a few lemons are bigger than the smallest orange, and one orange is paler than one of the lemons.</p>
<p>So no single number sorts the basket. The machine has to combine both numbers, and it has to work out how to combine them.</p>
<div class="lm-calc" id="pick"></div>
<p class="lm-hint">Tap a fruit on the chart to read its numbers.</p>
</div>
</div>
</div>

## The steps

Start with the game, then do the steps in order. Each one adds a single idea to what you already know. Steps 1 to 6 build machines that **sort**.
Steps 7 to 9 build machines that **make** new things.

<div class="lm-timeline" markdown>

<div class="lm-phase" markdown>
<p class="lm-when">Step 0 · Play first</p>

<p class="lm-phase__title"><a href="game/">You against two machines</a></p>

A game. A mystery fruit appears, and you and two machines say lemon or orange. Both machines start knowing nothing. Watch who gets better, and how fast. The steps below then show how each machine works. Best on a computer.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 1 · Remembering</p>

<p class="lm-phase__title" markdown>[Sort by remembering the examples](nearest-neighbour.md)</p>

No knobs and no training. The machine keeps every example, finds the ones closest to a new fruit, and lets them vote. You may have tried this already in “Teach by example”. This is nearest neighbour. It also introduces distance and the idea of a fair test.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 2 · Maths</p>

<p class="lm-phase__title"><a href="dot-product/">One score from two numbers</a></p>

Mix size and colour into a single score that puts lemons low and oranges high. You meet the vector and the dot product. This starts a machine that keeps only a few numbers.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 3 · Neuron</p>

<p class="lm-phase__title"><a href="perceptron/">Build a neuron by hand</a></p>

Add a cutoff to the score and you have a machine that gives an answer. You turn its three knobs yourself until it sorts all twenty fruits. This machine is called a perceptron.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 4 · Learning</p>

<p class="lm-phase__title"><a href="gradient-descent/">Let the machine find its own knobs</a></p>

Measure how wrong the neuron is, then step downhill on that error. You watch the neuron train itself. This rule is called gradient descent.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 5 · Programming</p>

<p class="lm-phase__title"><a href="python/">Write the same neuron in Python</a></p>

The neuron and its training loop as a short program. You read it piece by piece, run it in Play, and change it to see what happens.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 6 · Network</p>

<p class="lm-phase__title"><a href="network/">Many neurons working together</a></p>

A harder basket that no straight line can sort. Two helper neurons and a third that combines their answers solve it. This is a neural network, trained with backpropagation.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 7 · Making</p>

<p class="lm-phase__title"><a href="new-fruit/">Make new fruit</a></p>

The machine learns where lemons and oranges sit on the chart, then produces new fruits that were never in the basket. This is a Gaussian mixture model. You look and play. The maths is in boxes for whoever wants it.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 8 · Making</p>

<p class="lm-phase__title"><a href="new-words/">Make new words, one letter at a time</a></p>

The machine counts which letter follows which in a list of Gujarat town names, then invents new names letter by letter. A chatbot writes its answers the same way, with a far better way of choosing the next piece.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 9 · Making</p>

<p class="lm-phase__title"><a href="picture-map/">A chart the machine draws itself</a></p>

Two networks squeeze pictures of handwritten digits into two numbers each and rebuild them. On the resulting chart you morph digits, make new ones, and draw your own to find its nearest neighbours. This is a variational autoencoder. You look and play. The maths is in boxes for whoever wants it.
</div>

</div>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Start here</p>

You need adding, multiplying and one square root, and no programming experience. **Begin with step 1.**

[Go to step 1: sort by remembering →](nearest-neighbour.md){ .md-button .md-button--primary }
</div>

The twenty fruits are made-up example data.

</div>

<script src="lemon.js"></script>
<script src="index.js"></script>
