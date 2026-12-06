---
title: "Step 4: Shapes plus rules"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 4 of 4 · Doodle cards · game level 3</p></div>

# Shapes *plus rules*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>At level 3 a card says "Draw a house." The machine has never been taught a house. It is taught
**simple shapes** instead. A second network names each shape you draw: circle, square, triangle and more. Then
**rules** written in plain code say what the shapes make together. A triangle above a square is a house.</p>

## Two jobs, again

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">The network</p><p class="lm-card__title">One shape at a time</p>
<p>It names each shape: circle, square, triangle, line, rectangle, and four more (star, diamond, zigzag, squiggle). It knows nothing about houses or cars.</p></div>
<div class="lm-card"><p class="lm-card__tag">Plain code</p><p class="lm-card__title">Where the shapes are</p>
<p>Small rules look at the shapes and ask: is this one above that one? Beside it? Inside it? The first rule that holds gives the whole thing its name.</p></div>
</div>

In the game, **draw each shape in one go**, without lifting the pen. One stroke is one shape. A square drawn side
after side is four strokes, so it is four shapes, and no rule will fit it.

## Try the rules

Here you place the shapes yourself, so you can try the rules without drawing. In the game, the network would name each shape
from your drawing.

Press the buttons to add shapes. **Drag** a shape to move it. Use the size slider to make it bigger or smaller. With
the keyboard, pick a shape with Tab, then use the arrow keys to move it and **+** and **-** to change its size.

<div class="lm-widget">
<div class="lm-cols">
<div>
<p class="lm-label">Your pad</p>
<svg id="pad" class="lm-shapes" viewBox="0 0 400 400" role="group" aria-label="A pad to place shapes on. Each shape can be moved with the pointer or the arrow keys."></svg>
<p class="lm-label lm-label--gap">Add a shape</p>
<div class="lm-btns" id="adders" role="group" aria-label="Add a shape"></div>
<div class="lm-knob"><label for="size">Size of the picked shape <output id="size-out"></output></label>
<input type="range" id="size" min="30" max="240" step="5" value="90" disabled></div>
<div class="lm-btns">
<button type="button" class="md-button" id="turn" disabled>Turn it</button>
<button type="button" class="md-button" id="remove" disabled>Remove it</button>
<button type="button" class="md-button" id="clear">Clear all</button>
</div>
</div>
<div>
<p class="lm-label">What the rules say</p>
<div class="lm-status" id="verdict" aria-live="polite"></div>
<p class="lm-label lm-label--gap">The rules, in order</p>
<ul class="lm-rules lm-rule-list" id="rules"></ul>
<label class="lm-check lm-check--above"><input type="checkbox" id="mine"><span>Add my own rule: an ice cream is a circle above a triangle</span></label>
</div>
</div>
</div>

## Things to try

- Add a triangle, then a square. The triangle lands above the square: **a house**. Now drag the triangle below the square.
  The rule no longer fits.
- Put the triangle beside the square. Both shapes are still there, but the roof is not on the house.
- Make a snowman: three circles, one above the next. Make the middle one bigger.
- Press **Turn it** on a rectangle. A long rectangle above two circles is a car. A tall one under a triangle is a tree.
- Tick the ice cream box. Now a circle above a triangle is an ice cream.

## How a rule is written

A rule is a small function in Python. It looks at the shapes and answers True or False. This is the house rule from
the gallery sketch:

```python
def house(parts):
    """A triangle above a square."""
    return made_of(parts, "triangle", "square") and above(the(parts, "triangle"), the(parts, "square"))
```

`made_of` asks: are the shapes exactly these, in any order? `above` asks if one shape is higher than another and not off to
the side. The sketch also has `below`, `beside` and `inside`. Every shape has a box, the smallest box that holds it, and
these words only compare boxes.

## Write your own rule

Open the gallery sketch [Shapes and rules](../../../gallery/models/22_shapes_and_rules.md) and write an ice cream there.
It is the rule you just ticked, in Python:

```python
def ice_cream(parts):
    """A circle above a triangle (the cone)."""
    return made_of(parts, "circle", "triangle") and above(the(parts, "circle"), the(parts, "triangle"))

RULES = [house, tree, snowman, car, lollipop, ice_cream]
```

Put the function above `RULES`, and add its name to the list. Then draw an ice cream in the sketch. Try a flag next: a
rectangle beside a line.

## Where the idea comes from

Naming the simple shapes first, and then writing rules for what they make together, is an old idea from sketch
recognition. Tracy Hammond and Randall Davis's LADDER (2003) built an arrow out of three lines. Kevin Ellis and others
(2018) had a network find the shapes in a hand drawing before a program found how they fit. Here it is small enough for you
to write the rules yourself.

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>A network can name the parts.</b> Circle, square, triangle: simple things it can learn well.</span></li>
<li><span class="lm-mark">→</span><span><b>Rules name the whole.</b> A house is not learnt. It is written down, in a few lines of Python.</span></li>
<li><span class="lm-mark">→</span><span><b>You can change the rules.</b> A new rule is a new thing the game can ask for. The network does not change at all.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">That was the last step</p>

Play the game again, and this time look for the two parts: a network that names, and plain code that counts, measures
and decides. Most programs that seem smart are made like that.

<a class="md-button md-button--primary" href="../game/">Back to step 0: play the game →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/doodle-shapes">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../doodle.js"></script>
<script src="../shapes-and-rules.js"></script>
