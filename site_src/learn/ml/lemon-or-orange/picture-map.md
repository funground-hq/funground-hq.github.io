---
title: "Step 9: A chart the machine draws itself (autoencoder)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 9 of 9 · Lemon or orange?</p></div>

# A chart the machine *draws itself*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>For every fruit, people chose the two numbers that describe it: size and colour. On this page the machine works with
pictures of handwritten digits, and **it chooses its own two numbers for each picture**. Those two numbers place every picture on a chart.
On that chart you can morph one digit into another, make new digits, and find digits that look alike.</p>

## A picture is a list of numbers

The examples on this page are small pictures of handwritten digits, 8 squares wide and 8 squares high. Each square holds one number:
how much ink is in it, from **0 (blank paper) to 16 (full ink)**. So one picture is a list of 64 numbers. In the words of step 2, it is a vector with 64 numbers in it.

Pick a digit to see one example as a picture and as its 64 numbers.

<div class="lm-widget">
<div class="lm-btns" id="pickA"></div>
<div class="lm-cols">
<div>
<p class="lm-label">The picture</p>
<canvas id="picA" width="8" height="8" class="lm-digit lm-digit--xl" role="img" aria-label="The chosen digit as an 8 by 8 picture"></canvas>
</div>
<div>
<p class="lm-label">The same picture as 64 numbers</p>
<div class="lm-numgrid" id="gridA"></div>
</div>
</div>
<p class="lm-hint">There are 1,797 such pictures in the collection, written by many different people. It is a standard teaching collection that comes with the Python library scikit-learn.</p>
</div>

## Squeeze the picture into two numbers, then rebuild it

A fruit needed two numbers. A picture needs 64. Could two numbers be enough to describe a picture as well?
For a fruit we knew which two to measure. For a picture nobody knows. So we let two networks work it out between them.

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Network 1</p><p class="lm-card__title">The encoder</p><p>Takes the 64 numbers of a picture and gives out <b>2 numbers</b>. It squeezes.</p></div>
<div class="lm-card"><p class="lm-card__tag">Network 2</p><p class="lm-card__title">The decoder</p><p>Takes those 2 numbers and gives out <b>64 numbers</b>, which is a picture again. It rebuilds.</p></div>
</div>

The two networks are trained together with gradient descent, as in steps 4 and 6. The error is the difference between the original picture and the rebuilt one.
Nobody tells the encoder what its two numbers should mean.
It has to find two numbers from which the decoder can rebuild the picture as well as possible.

<div class="lm-maths" role="note" aria-label="The maths, if you want it" markdown>
<p class="lm-maths__title">The maths, if you want it</p>

The error is worked out like this: for each of the 64 squares, take the miss and square it, then add them all up.
</div>

Pick a digit and compare the original with what comes back.

<div class="lm-widget">
<div class="lm-btns" id="pickB"></div>
<div class="lm-flow">
<div><p class="lm-label">Original</p><canvas id="origB" width="8" height="8" class="lm-digit lm-digit--lg" role="img" aria-label="The original picture"></canvas></div>
<div class="lm-arrow" aria-hidden="true">→</div>
<div class="lm-flow__mid"><p class="lm-label">Its 2 numbers</p><div class="lm-calc lm-calc--tight" id="zB"></div></div>
<div class="lm-arrow" aria-hidden="true">→</div>
<div><p class="lm-label">Rebuilt</p><canvas id="recB" width="8" height="8" class="lm-digit lm-digit--lg" role="img" aria-label="The picture rebuilt from its 2 numbers"></canvas></div>
</div>
<div class="lm-calc lm-gap" id="missB"></div>
</div>

The rebuilt picture is blurrier than the original, and small details are gone. Two numbers cannot hold everything that 64 numbers held.
What they do hold is the main idea of the picture: which digit it is, and roughly how it is written.

<div class="lm-maths" role="note" aria-label="The maths, if you want it" markdown>
<p class="lm-maths__title">The maths, if you want it</p>

**About this model.** The encoder and decoder each have one hidden layer of 64 neurons, about 8,800 knobs in total.
It was trained before this page was made, with 500 passes through the 1,797 pictures. That took about six seconds on an ordinary computer.
The trained knobs are stored inside this page, so everything you do here runs on your own device.
</div>

## The machine's own chart

Two numbers can be drawn as a point on a chart, exactly like a fruit. The chart below places 600 of the pictures at the two numbers the encoder gave them.
Each one is shown as the digit it is, so you can see what landed where.

Look at how the digits are arranged. The 0s sit together. So do the 1s, the 6s, and most of the others. **The encoder was never told which digit a picture shows.**
It grouped them because pictures that look alike can be rebuilt from similar numbers.

Now drag your finger or mouse across the chart. The decoder turns the point under your finger into a picture, including in the empty places between the examples.

<div class="lm-widget">
<div class="lm-cols">
<div>
<canvas id="map" width="440" height="440" class="lm-map lm-map--live" role="img" aria-label="The machine's chart of 600 digit pictures. Drag across it to decode a point."></canvas>
<p class="lm-hint">Each small numeral is one example picture. The ring is the point being decoded.</p>
</div>
<div>
<p class="lm-label">The picture at this point</p>
<div class="lm-flow">
<canvas id="decC" width="8" height="8" class="lm-digit lm-digit--lg" role="img" aria-label="The picture decoded from the chosen point"></canvas>
<div class="lm-calc lm-calc--tight" id="zC"></div>
</div>
<p class="lm-label lm-gap">Morph one digit into another</p>
<div class="lm-flow lm-flow--small">
<label>From <select id="from" class="lm-sel"></select></label><label>to <select id="to" class="lm-sel"></select></label>
</div>
<div class="lm-knob"><label for="mix">How far along <output id="omix"></output></label><input type="range" id="mix" min="0" max="100" step="1" value="0"></div>
<div class="lm-status" id="stC" aria-live="polite"></div>
</div>
</div>
</div>

The morph slider moves the point in a straight line from the middle of one group to the middle of another.
Partway along, the picture is something in between: not quite either digit. Those in-between pictures were never in the collection. The decoder made them.

## Why the chart has no holes

There is one extra trick in the training, and it is the reason dragging across the chart gives smooth results.

If the two networks only had to rebuild each training picture, the encoder could scatter the pictures anywhere, with large gaps between them.
The decoder would then never have practised on the gaps, and a point in a gap would decode to rubbish.

So during training the point is **jiggled a little** before it goes to the decoder.
The decoder must still rebuild the right picture from the jiggled point. That forces nearby points to give similar pictures.
The training also pulls all points gently towards the middle of the chart.

<div class="lm-maths" role="note" aria-label="The maths, if you want it" markdown>
<p class="lm-maths__title">The maths, if you want it</p>

**The jiggle.** A small random amount is added to each of the two numbers, made with a bell number from step 7.

**The pull.** The training pulls all points gently towards the middle of the chart, so the groups stay close together and leave few gaps.
</div>

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Squeeze, then rebuild</p><p class="lm-card__title">Autoencoder</p><p>An encoder and a decoder trained together to reproduce their own input through a narrow middle.</p></div>
<div class="lm-card"><p class="lm-card__tag">With the jiggle</p><p class="lm-card__title">Variational autoencoder</p><p>An autoencoder trained with the jiggle and the pull to the middle. Often shortened to VAE. The model on this page is one.</p></div>
<div class="lm-card"><p class="lm-card__tag">The chart</p><p class="lm-card__title">Latent space</p><p>The space of the squeezed numbers. "Latent" means hidden: these numbers are not in the data. The machine made them up.</p></div>
<div class="lm-card"><p class="lm-card__tag">A point on the chart</p><p class="lm-card__title">Embedding</p><p>The squeezed numbers of one particular example. Each numeral on the chart sits at its picture's embedding.</p></div>
</div>

## Make new digits

In step 7 the machine made a new fruit by drawing a random point from a bell-shaped cloud. We can do the same here.
Because of the pull to the middle, the points on this chart form roughly one bell-shaped cloud around the centre.
So: make two bell numbers, use them as a point on the chart, and let the decoder turn that point into a picture.

<div class="lm-widget">
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="gen">Make 8 new digits</button></div>
<div class="lm-gallery" id="gallery"></div>
<p class="lm-hint">Under each picture are the two numbers it was made from.</p>
</div>

Some of the results are clear digits. Some are blends that fall between two groups. As in step 7, the machine does not know what a digit is.
It only knows its chart, and every point on the chart gives some picture.

## Draw your own digit and find its neighbours

Draw one digit in the box, large, with your finger or mouse. The page shrinks your drawing to 8 by 8 squares and gives it to the encoder.
Your digit then gets a point on the chart like any other picture.

Once it is a point, we can use the method from step 1: find the stored examples that are **closest to it on the chart**.
Those are the pictures the machine considers most similar to yours. Their vote is the machine's guess at what you wrote.

<div class="lm-widget">
<div class="lm-cols">
<div>
<p class="lm-label">Draw here</p>
<canvas id="pad" width="240" height="240" class="lm-pad" role="img" aria-label="A box to draw a digit in with your finger or mouse"></canvas>
<div class="lm-btns lm-gap"><button type="button" class="md-button" id="clear">Clear</button></div>
<div class="lm-flow">
<div><p class="lm-label">What the machine sees</p><canvas id="seen" width="8" height="8" class="lm-digit lm-digit--sm" role="img" aria-label="Your drawing shrunk to 8 by 8 squares"></canvas></div>
<div><p class="lm-label">Rebuilt from 2 numbers</p><canvas id="seenRec" width="8" height="8" class="lm-digit lm-digit--sm" role="img" aria-label="Your drawing rebuilt from 2 numbers"></canvas></div>
</div>
</div>
<div>
<p class="lm-label">Where your digit lands</p>
<canvas id="map2" width="440" height="440" class="lm-map lm-map--small" role="img" aria-label="The chart with your digit and its 5 nearest neighbours marked"></canvas>
<p class="lm-label lm-gap">Its 5 nearest neighbours on the chart</p>
<div class="lm-nbrs" id="nbrs"></div>
<div class="lm-status" id="stD" aria-live="polite"></div>
</div>
</div>
</div>

This guess is right less often than you might expect, and it helps to know why. Two numbers are a tight squeeze, so some groups overlap on the chart, especially 5, 8 and 7 near the middle.
Tested on the collection itself with the fair test from step 1, the vote of 5 neighbours is right for about 9 pictures in 10. Your drawing is also not made the same way as the examples, which were scanned from paper.
If it lands in the wrong group, look at "What the machine sees" to find out what it was given.

Finding the nearest neighbours of an embedding is how "find similar" works in many systems: similar pictures, similar songs, similar documents.
Those systems use far more than two numbers per item, but the lookup is the one you just used.

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>A network can invent its own description of the data.</b> The encoder chose two numbers per picture without being told what they should mean.</span></li>
<li><span class="lm-mark">→</span><span><b>Similar things end up close together.</b> That makes the machine's chart useful for morphing, for making new examples, and for finding similar ones.</span></li>
<li><span class="lm-mark">→</span><span><b>Squeezing loses detail.</b> Fewer numbers in the middle means blurrier pictures and more overlap between groups.</span></li>
</ul>

Many image generators contain an autoencoder like this as one of their parts, with a far larger middle and far more pictures.
They do their main work on the squeezed numbers, and a decoder turns the result into the final picture.

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">The end of this series</p>

You built machines that sort and machines that make. All of them learned from examples, and none of them needed more than
**multiplying, adding, counting, measuring distance and a little randomness**.

<a class="md-button md-button--primary" href="../">Back to the start page →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-picture-map">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../picture-map.js"></script>
