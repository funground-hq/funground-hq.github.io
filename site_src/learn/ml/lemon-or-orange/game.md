---
title: "Step 0: You against two machines"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 0 · Lemon or orange?</p></div>

# You against *two machines*

<div class="fg-lemon" markdown>


<p class="lm-lede" markdown>Before you build a machine that learns, play against two of them.
A mystery fruit appears. You see only its size and its colour. Is it a lemon or an orange?
You answer, and two machines answer at the same moment. Both start knowing nothing.
Watch who gets better, and how fast. A game takes about five minutes.</p>

<a class="md-button md-button--primary" href="../../../../play/?example=projects-11_you_against_two_machines">Play the game in Play</a>

**Best on a computer.** The game shows three things side by side: the fruit with the scores, and one chart for each
machine. On a phone they come out too small to read. Use a laptop or a desktop, with the keys or the mouse.

## How to play

1. Look at the fruit: its size in centimetres and its colour score, from 0 (pure yellow) to 10 (deep orange).
   Nobody sees its shape or its skin, not you and not the machines. That keeps the game fair.
2. Press **L** for lemon or **O** for orange. You can also click the buttons.
3. The fruit is shown. Then the memory machine's answer appears, then the neuron machine's. Each right answer is a
   point.
4. Press the **space bar** for the next fruit. There are three sets of ten fruits.

## What to watch

- **The memory machine** keeps every fruit it has seen. For a new fruit, it finds the 3 stored fruits nearest to it
  and lets them vote. Its chart fills up as you play.
- **The neuron machine** keeps no fruit at all. It keeps three numbers, its knobs, and they make one straight line
  on its chart: orange on one side, lemon on the other. After every fruit it turns its knobs a little. A big miss
  turns them a lot.
- **The scores.** In set 1 both machines are guessing. Compare set 1 with set 3. Did you get better too?

## What the steps explain

The game shows two machines working. The steps show how they work, one small idea at a time:

- **Step 1, [Sort by remembering](nearest-neighbour.md),** is the memory machine: distance, and the vote of the
  nearest fruits.
- **Steps 2 and 3, [One score from two numbers](dot-product.md) and [Build a neuron by hand](perceptron.md),** are
  the neuron machine's three knobs and its line.
- **Step 4, [Let the machine find its own knobs](gradient-descent.md),** is how the neuron turns its knobs after
  each fruit.

Play it once now, and once again after step 4. The second time, you will know what each machine is doing.

<a class="md-button md-button--primary" href="../nearest-neighbour/">Go to step 1: sort by remembering →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-game">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
