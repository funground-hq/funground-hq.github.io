---
title: "Step 0: Play the game"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 0 · Doodle cards</p></div>

# Play the *game*

<div class="fg-lemon" markdown>


<p class="lm-lede" markdown>A card says what to draw. You draw it on the pad with the mouse. A machine looks at your drawing
and says what it thinks it is. If it says the same as the card, you win the card. A round has five cards, and a round takes
about five minutes.</p>

<a class="md-button md-button--primary" href="../../../../play/?example=models-20_doodle_cards">Play the game in Play</a>

**Best on a computer.** You draw with the mouse, and the game needs a big window. The first time, Play asks to download the
model. It is small (2 MB). Your drawing never leaves your computer.

## How to play

1. Read the card. At level 1 it says "Draw a ladder."
2. Draw it on the white pad. Make it big and clear. A small, tidy drawing is better than a fast one.
3. A moment after you draw, the machine names your drawing. If its guess matches the card, you win the card.
4. If the time runs out first, the card is lost. Then the next card comes.
5. Win **3 cards of 5** and the next level opens.

## The three levels

- **Level 1: the 15 things.** The card names one thing: ladder, clock, wheel, pizza and so on. Only the network is at work.
- **Level 2: words the pen knows.** The card adds words: "three small apples", "a big red wheel". You also choose the pen
  colour. The network names each drawing. Plain code does the rest: how many, how big and what colour.
- **Level 3: shapes plus rules.** The card names a whole thing made of simple shapes: "Draw a house." Draw each shape in one
  go, without lifting the pen. A second network names each shape. Rules in plain code say what the shapes make together.

## What to watch

- **The guess changes as you draw.** Stop after the first stroke. What does the machine say? Does it change by the last stroke?
- **A drawing it does not know.** At level 1, draw something that is not on its list. It still picks one of its 15 things.
  Step 2 shows why.
- **Level 2 and 3 have two parts.** One part is a network. The other is plain code. Try to tell which part says what.

## What the steps explain

- **Step 1, [What the model sees](what-it-sees.md),** is what the machine gets from your pad: a grid of 784 numbers.
- **Step 2, [Fifteen scores, one guess](scores.md),** is how the machine turns those numbers into a name. This is level 1.
- **Step 3, [Words the pen knows](words-the-pen-knows.md),** is how level 2 counts, measures and checks colour.
- **Step 4, [Shapes plus rules](shapes-and-rules.md),** is how level 3 builds a house from a triangle and a square.

Play level 1 now. Play it again after step 2, and you will know what the machine is doing.

<a class="md-button md-button--primary" href="../what-it-sees/">Go to step 1: what the model sees →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/doodle-game">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../doodle.js"></script>
