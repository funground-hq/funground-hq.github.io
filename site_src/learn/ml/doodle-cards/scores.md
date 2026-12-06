---
title: "Step 2: Fifteen scores, one guess"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 2 of 4 · Doodle cards</p></div>

# Fifteen scores, *one guess*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>In step 1 the machine got 784 numbers. Now it must give an answer. It does this with **fifteen scores**,
one for each thing it knows. The scores add up to 1. The biggest score is the guess. That is the whole trick, and this
page lets you look at the real scores.</p>

## The scores of a real model

Pick a drawing below. The bars are the scores that the model gave it. **These are the real model's scores for these
drawings.** They were worked out with the same model as in the game, and saved in a file that this page reads.

<div class="lm-widget">
<p class="lm-label">Pick a drawing</p>
<div class="lm-examples" id="picker" role="group" aria-label="Pick a drawing to see the model's scores"></div>
<div class="lm-cols">
<div>
<div class="lm-demo-drawing" id="drawing" role="img" aria-label="The drawing you picked"></div>
<p class="lm-label lm-label--gap">What the machine said</p>
<div class="lm-status" id="says" aria-live="polite"></div>
</div>
<div>
<p class="lm-label">The fifteen scores</p>
<div class="lm-bars lm-bars--wide" id="bars" role="list" aria-label="The model's fifteen scores for this drawing"></div>
<p class="lm-calc" id="total" aria-live="polite"></p>
</div>
</div>
</div>

## What to notice

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Look</p><p class="lm-card__title">The ladder</p>
<p>A clear ladder gets almost all of the score. The machine is very sure. The other fourteen scores are close to 0.</p></div>
<div class="lm-card"><p class="lm-card__tag">Look</p><p class="lm-card__title">The plain circle</p>
<p>A circle could be a ball, a clock, a cookie or a wheel. The score is shared out, and the biggest is a small one. The machine guesses, but it is not sure.</p></div>
<div class="lm-card"><p class="lm-card__tag">Look</p><p class="lm-card__title">The cat</p>
<p>The machine does not know cats. It has only 15 things, so it picks the nearest one. It may even be quite sure. <b>A sure answer is not always a right answer.</b></p></div>
<div class="lm-card"><p class="lm-card__tag">Look</p><p class="lm-card__title">The scribble</p>
<p>A scribble is nothing the machine knows. It still says one of its 15 things, with a low score. A low score is a hint that the machine is lost.</p></div>
</div>

## Where it learnt

The machine learnt from **52,500 drawings** from Google's [Quick, Draw!](https://quickdraw.withgoogle.com/data) game:
3,500 drawings of each of the 15 things. Players made them in 20 seconds each, just like you. A computer showed the
network each drawing with its right answer. It changed itself a little each time, until it got most of them right.
That is **training**.

Then it was tested on drawings it had never seen. It was right on its first guess for **87 of 100** of them. It got the other 13 wrong. That is a good result for a model this small.
It is still wrong sometimes, and the game is fun because of that.

## Try your own

You can draw your own and read the real scores live. Open the gallery sketch
[Guess my doodle](../../../gallery/models/19_guess_my_doodle.md). Draw a ladder, then a thing that is not on the list.
Does the machine say a name for a drawing it cannot know?

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>A model gives scores, not words.</b> Fifteen scores come out, and they add up to 1.</span></li>
<li><span class="lm-mark">→</span><span><b>The guess is the biggest score.</b> A big gap means the machine is sure. A small gap means it is guessing.</span></li>
<li><span class="lm-mark">→</span><span><b>It can say only what it learnt.</b> Draw a cat and it still picks one of its 15 things.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

So far the machine names **one** drawing. A card such as "three small red apples" asks for more. In step 3 the network
does one small part, and ordinary code does the rest.

<a class="md-button md-button--primary" href="../words-the-pen-knows/">Go to step 3: words the pen knows →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/doodle-scores">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../doodle.js"></script>
<script src="../scores.js"></script>
