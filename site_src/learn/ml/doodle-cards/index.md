---
title: "Doodle cards: how a machine names your drawing"
---

<div class="fg-lemon"><p class="lm-eyebrow">Learn AI in small steps</p></div>

# Doodle cards: how a machine *names your drawing*

<div class="fg-lemon" markdown>


<p class="lm-lede" markdown>A card says "Draw a ladder." You have 20 seconds. You draw. A machine looks at your drawing and
says what it is. How does it do that? Here you find out in four small steps, with something to play with on every page.
A step takes about three to five minutes. The game comes first.</p>

## The problem we solve

A machine cannot look at a drawing the way you do. It gets a grid of numbers. From those numbers it has to say a word,
such as "ladder". It also has to be right when you draw a ladder in your own way: tall or small, neat or wobbly.

Pick a drawing. See what the machine gets, and what it says.

<div class="lm-widget">
<p class="lm-label">Pick a drawing</p>
<div class="lm-examples" id="picker" role="group" aria-label="Pick a drawing for the machine to name"></div>
<div class="lm-flow">
<div>
<p class="lm-label">1. The drawing</p>
<div class="lm-demo-drawing" id="drawing" role="img" aria-label="The drawing you picked"></div>
</div>
<span class="lm-arrow" aria-hidden="true">→</span>
<div>
<p class="lm-label">2. What the machine gets</p>
<canvas id="grid" class="lm-digit lm-digit--lg" role="img" aria-label="The drawing as a grid of 28 by 28 grey squares"></canvas>
</div>
<span class="lm-arrow" aria-hidden="true">→</span>
<div class="lm-flow__mid">
<p class="lm-label">3. What it says</p>
<div class="lm-status" id="says" aria-live="polite"></div>
</div>
</div>
<p class="lm-hint">The machine here is a real one. The numbers it gives are real too. Step 2 shows all of them.</p>
</div>

The machine is a small **neural network**. It learnt from 52,500 drawings from Google's
[Quick, Draw!](https://quickdraw.withgoogle.com/data) game, 3,500 of each of 15 things. Of 100 drawings it had never seen,
it names 87 right on its first guess. It is not perfect, and you will see where it goes wrong.

## The steps

Play the game first. Then do the steps in order. Each one explains one part of the game. The twists of the game, its
harder levels, come last.

<div class="lm-timeline" markdown>

<div class="lm-phase" markdown>
<p class="lm-when">Step 0 · Play first</p>

<p class="lm-phase__title"><a href="game/">Play the game</a></p>

Cards ask for a drawing and give you a few seconds. Win 3 cards of 5 and the next level opens. Level 1 has 15 things, level 2 has words such as "three small apples", and level 3 has shapes and rules.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 1 · The picture</p>

<p class="lm-phase__title"><a href="what-it-sees/">What the model sees</a></p>

Draw on a pad, and watch the 28 by 28 grid of squares that the machine would read. Small or big, in a corner or in the middle: it is the same picture. The machine gets 784 numbers and nothing else.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 2 · The answer</p>

<p class="lm-phase__title"><a href="scores/">Fifteen scores, one guess</a></p>

The machine gives each of its 15 things a score. The scores add up to 1, and the biggest one is the guess. See the real scores for six drawings, and what happens when you draw a thing it does not know.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 3 · Twist: words</p>

<p class="lm-phase__title"><a href="words-the-pen-knows/">Words the pen knows</a></p>

"Three small red apples" has four words that the network does not know. Plain code counts the drawings, measures them and checks the colour. A smart program is often a small network plus ordinary code. This is game level 2.
</div>

<div class="lm-phase" markdown>
<p class="lm-when">Step 4 · Twist: rules</p>

<p class="lm-phase__title"><a href="shapes-and-rules/">Shapes plus rules</a></p>

A second network names simple shapes. Rules written in plain code say what the shapes make together: a triangle above a square is a house. You place shapes and watch the rules, and then you write a rule of your own. This is game level 3.
</div>

</div>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Start here</p>

You need no maths and no programming. If you can draw a ladder, you can start. **Begin with the game.**

[Go to step 0: play the game →](game.md){ .md-button .md-button--primary }
</div>

The drawings on these pages are made for the pages. The things the machine knows are: apple, baseball bat, basketball,
clock, compass, cookie, donut, ladder, mountain, pizza, rabbit, soccer ball, spider, t-shirt and wheel.

</div>

<script src="doodle.js"></script>
<script src="index.js"></script>
