---
title: "Step 5: Write the neuron in Python"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 5 of 9 · Lemon or orange?</p></div>

# Write the same neuron *in Python*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>In steps 2 to 4 you used a dot product, a cutoff and the downhill rule through sliders and buttons.
On this page the same three ideas are written as a **short Python program**. You read it piece by piece,
run it in Play, funground's editor, and then change it to see what happens.</p>

## Where we are

We have 10 lemons and 10 oranges. Each fruit has a **size** in centimetres and a
**colour score** from 0 (pure yellow) to 10 (deep orange). So far we built three things:

<ul class="lm-rules">
<li><span class="lm-mark">1</span><span><b>A score.</b> Multiply size and colour by two weights and add the results. This is a dot product.</span></li>
<li><span class="lm-mark">2</span><span><b>A neuron.</b> Compare the score with a cutoff. Above the cutoff means orange.</span></li>
<li><span class="lm-mark">3</span><span><b>Learning.</b> Measure the total error, find the slope for each knob, and step downhill many times.</span></li>
</ul>

Python is a programming language. It is the one most people use for machine learning.
You do not need to have programmed before. Each piece below is a few lines, and each line does one small thing.

## The program, piece by piece

<p class="lm-kicker">Piece 1 · The basket</p>

First we write down the data. Each fruit is three numbers in brackets: size, colour score, and the right answer.
The answer is 0 for a lemon and 1 for an orange. A line that starts with `#` is a note for the reader. Python ignores it.

```python
import math

# The basket. Each fruit is (size in cm, colour score, answer).
# answer 0 means lemon, answer 1 means orange.
fruits = [
    (2.5, 2.0, 0), (3.0, 3.5, 0), (3.5, 1.5, 0), (4.0, 3.0, 0), (4.5, 2.5, 0),
    (5.0, 4.0, 0), (6.0, 1.5, 0), (6.5, 3.0, 0), (3.0, 5.5, 0), (7.0, 2.0, 0),
    (6.0, 7.0, 1), (7.0, 8.0, 1), (7.5, 6.5, 1), (8.0, 7.5, 1), (8.5, 9.0, 1),
    (6.5, 8.5, 1), (9.0, 6.0, 1), (5.0, 8.5, 1), (8.5, 4.5, 1), (7.0, 6.0, 1),
]
```

<p class="lm-kicker">Piece 2 · The neuron</p>

This piece is steps 2 and 3 together. The line that starts with `score` is the dot product.
The line after it is the squeeze from step 4, which turns "score minus cutoff" into a confidence between 0 and 1.
The word `def` gives these lines a name, `confidence`, so that the rest of the program can use them.

```python
# The neuron: a dot product, then a squeeze into a number from 0 to 1.
def confidence(size, colour, w_size, w_colour, cutoff):
    score = w_size * size + w_colour * colour
    return 1 / (1 + math.exp(cutoff - score))
```

<p class="lm-kicker">Piece 3 · The total error</p>

This piece goes through every fruit, works out the miss (confidence minus right answer), squares it,
and adds everything up. It is the "one number for how wrong the neuron is" from step 4.

```python
# One number for how wrong the neuron is.
def total_error(w_size, w_colour, cutoff):
    error = 0
    for size, colour, answer in fruits:
        miss = confidence(size, colour, w_size, w_colour, cutoff) - answer
        error = error + miss * miss
    return error
```

<p class="lm-kicker">Piece 4 · The three knobs</p>

The knobs start at values that sort the basket badly. `step_size` and `steps` are your settings:
how far each step goes, and how many steps to take. `tiny` is used in the next piece.

```python
# The three knobs, starting at values that sort badly.
w_size = -0.4
w_colour = 0.3
cutoff = 1.0

step_size = 0.005
steps = 4000
tiny = 0.0001
```

<p class="lm-kicker">Piece 5 · Walk downhill</p>

In step 4 the slope of a knob was "how much the error changes when that knob grows a tiny bit".
The program does exactly that. It works out the error where it stands. Then it nudges one knob by `tiny`,
works out the error again, and divides the change by `tiny`. That gives the slope for that knob.
After finding all three slopes it moves every knob with the rule from step 4: new knob = old knob − (step size × slope).

```python
# Walk downhill.
for step in range(1, steps + 1):
    here = total_error(w_size, w_colour, cutoff)
    slope_size   = (total_error(w_size + tiny, w_colour, cutoff) - here) / tiny
    slope_colour = (total_error(w_size, w_colour + tiny, cutoff) - here) / tiny
    slope_cutoff = (total_error(w_size, w_colour, cutoff + tiny) - here) / tiny
    w_size   = w_size   - step_size * slope_size
    w_colour = w_colour - step_size * slope_colour
    cutoff   = cutoff   - step_size * slope_cutoff
    if step % 500 == 0:
        print("step", step, " total error", round(here, 2))
```

<p class="lm-kicker">Piece 6 · The report</p>

When the steps are done, the program counts how many fruits the neuron gets right, and prints the three knobs.

```python
# The report.
correct = 0
for size, colour, answer in fruits:
    says_orange = w_size * size + w_colour * colour > cutoff
    if says_orange == (answer == 1):
        correct = correct + 1

print("weight for size  ", round(w_size, 2))
print("weight for colour", round(w_colour, 2))
print("cutoff           ", round(cutoff, 2))
print(correct, "of", len(fruits), "correct")
```

<p class="lm-kicker">Piece 7 · The picture</p>

The last piece draws what the neuron learnt. `import funground as f` brings in funground, which draws.
Each fruit is a circle: gold for a lemon, orange for an orange. Bigger fruit sit further right, and more orange
fruit sit higher. The green line is where the score is exactly the cutoff. The neuron says "orange" above it and
"lemon" below it.

```python
# The picture: the fruits, and the line the trained knobs make.
import funground as f

f.size(400, 400)
f.background("white")


def x_of(size):
    return 40 + size * 32


def y_of(colour):
    return 360 - colour * 32


# The line is where the score is exactly the cutoff.
# Work out its colour score at size 0 and at size 10, and join the two points.
colour_at_0 = cutoff / w_colour
colour_at_10 = (cutoff - w_size * 10) / w_colour
f.stroke("seagreen")
f.stroke_width(3)
f.line(x_of(0), y_of(colour_at_0), x_of(10), y_of(colour_at_10))

f.stroke("black")
f.stroke_width(1)
for size, colour, answer in fruits:
    if answer == 1:
        f.fill("darkorange")
    else:
        f.fill("gold")
    f.circle(x_of(size), y_of(colour), 14)
```

## Run it

The box below holds the whole program, all seven pieces in order. Press **Run in Play**.
Play opens in a new tab with the program as it is in the box. Press **Run** there. The printed lines
appear under "Output", and the picture shows the fruits and the line that the trained knobs make.

<div class="lm-widget">
<label class="lm-label" for="code">The program (you can edit it)</label>
<textarea class="lm-code" id="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="run">Run in Play</button><button type="button" class="md-button" id="reset">Put the original program back</button><button type="button" class="md-button" id="copy">Copy the program</button></div>
<div class="lm-status" id="status" aria-live="polite"></div>
<p class="lm-hint">Change the program here or in Play. To try a change made here, press Run in Play again: each press
opens the program as it is now. The first run in Play downloads Python, so it needs an internet connection and can take
a little while. If a changed program never finishes, press <b>Stop</b> in Play.</p>
</div>

## Now change it

A program is something you can experiment with. Make one change at a time, press Run, and compare the output with what you expected.

<ul class="lm-traps">
<li><b>Take fewer steps</b>Change <code>steps = 4000</code> to <code>steps = 200</code>. Only 18 of 20 fruits are correct.
The neuron was walking in the right direction but had not arrived.</li>
<li><b>Take huge steps</b>Change <code>step_size = 0.005</code> to <code>step_size = 0.5</code>. The error stays at 10 and exactly half the fruits are wrong.
This is the "stuck on flat ground" case from step 4.</li>
<li><b>Add your own fruit</b>Add a line such as <code>(9.0, 1.0, 0),</code> inside the list. That is a very big, very yellow lemon. Does the neuron still sort the basket?
Then try an awkward one: <code>(4.0, 4.0, 1),</code>, a small pale orange. One fruit now stays wrong, because no straight line fits all of them.</li>
<li><b>Ask the neuron about a new fruit</b>Add this as the last line of the program: <code>print(confidence(6, 6, w_size, w_colour, cutoff))</code>.
It prints how sure the trained neuron is that a 6 cm fruit with colour score 6 is an orange.</li>
</ul>

One difference from real machine learning programs: they do not find slopes by nudging each knob. With millions of knobs
that would take far too long. They use a formula that gives all the slopes at once. Step 6 shows the idea behind it.

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>The whole learning machine fits in about forty lines.</b> There is no hidden part. Everything it does is on the page.</span></li>
<li><span class="lm-mark">→</span><span><b>Each idea became a few lines of code.</b> The dot product is one line. The downhill rule is three.</span></li>
<li><span class="lm-mark">→</span><span><b>Changing the program is how you learn what each part does.</b> Break it on purpose, then fix it.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

One neuron draws one straight line. In step 6 you meet a basket that no straight line can sort,
and you solve it with **three neurons working together**.

<a class="md-button md-button--primary" href="../network/">Go to step 6: many neurons working together →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-python">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../python.js"></script>
