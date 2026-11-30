---
title: "Step 8: Make new words, one letter at a time (autoregressive model)"
---

<div class="fg-lemon"><p class="lm-eyebrow">Step 8 of 9 · Lemon or orange?</p></div>

# Make new words, *one letter at a time*

<div class="fg-lemon" markdown>

<p class="lm-lede" markdown>On this page the machine invents names that sound like towns in Gujarat. It learns from a list of real town names
by **counting which letter follows which**. Then it builds a new name letter by letter, each time choosing the next letter
from what it counted. A chatbot produces its answers in the same way, with a far better way of choosing.</p>

## The examples: town names

In step 7 the machine learned from twenty fruits. Here it learns from <strong id="ncount"></strong> names of towns and cities in Gujarat.
They are written in small letters, because to the machine a name is only a row of letters.

<div class="lm-widget">
<div class="lm-names" id="names"></div>
</div>

We want the machine to make new names that are not in this list, but that sound as if they could be.
A fruit could be made in one go, because it was just two numbers. A name has to be built in order: the first letter, then the second, and so on.
So the question the machine must answer, again and again, is: **"given what I have written so far, which letter comes next?"**

## Learn by counting what follows what

The machine goes through every name and counts pairs. In "surat" the pairs are s→u, u→r, r→a and a→t.
It also counts which letter starts each name, and which letter is the last one before the name ends.
When it has done this for all the names, it has a table. For every letter, the table says what came after it, and how often.

Pick a letter to see its row of the table. Then tap any bar to see the names that the count came from, so you can check it yourself.

<div class="lm-widget">
<p class="lm-label">Pick what comes before</p>
<div class="lm-btns" id="letters"></div>
<div class="lm-cols">
<div>
<p class="lm-label" id="rowtitle"></p>
<div class="lm-bars" id="bars"></div>
</div>
<div>
<p class="lm-label">Where that count comes from</p>
<div class="lm-calc" id="where"></div>
</div>
</div>
</div>

This table is everything the machine knows. Making it took no slopes and no training steps, only counting.
It is still learning from examples: change the list of names and the table changes with it.

## Build a name letter by letter

To write a name, the machine looks at the last letter it wrote and reads that letter's row in the table.
It then picks the next letter **at random, but in proportion to the counts**. Think of a bag of paper slips:
after the letter "h", the list has "a" 26 times and "o" 8 times, so the bag for "h" holds 26 slips marked "a", 8 marked "o", and a few others. The machine draws one slip without looking.

One of the slips says "end of name". When the machine draws that one, the name is finished.

<div class="lm-widget">
<p class="lm-label">The name so far</p>
<div class="lm-sofar" id="sofar"></div>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="next">Draw the next letter</button><button type="button" class="md-button" id="finish">Finish this name</button><button type="button" class="md-button" id="fresh">Start a new name</button></div>
<div class="lm-cols">
<div>
<p class="lm-label" id="bagtitle"></p>
<div class="lm-bars" id="bag"></div>
</div>
<div>
<p class="lm-label">What just happened</p>
<div class="lm-calc" id="drawn"></div>
<div class="lm-status" id="st3" aria-live="polite"></div>
</div>
</div>
</div>

Make a few names. Some sound almost right. Many are odd, with letters piling up in ways no real town name has.
The reason is the machine's short memory. When it chooses a letter it looks at **one letter only**, the last one.
It has already forgotten everything before that.

## Give it a longer memory

We can count differently. Instead of asking "what follows this letter?", the machine can ask "what follows these **two** letters?"
or "these **three**?". The table gets more rows, one for every pair or triple of letters that occurs in the list. Everything else stays the same.

Set the memory and make ten names. Each name is marked as new, or as a copy of a real name from the list.

<div class="lm-widget">
<div class="lm-cols">
<div>
<div class="lm-knob"><label for="mem">Memory: letters it looks back <output id="omem"></output></label>
<input type="range" id="mem" min="1" max="3" step="1" value="2"></div>
<label class="lm-check"><input type="checkbox" id="greedy"> Always take the most common next letter, with no random draw</label>
<div class="lm-btns"><button type="button" class="md-button md-button--primary" id="make10">Make 10 names</button></div>
<div class="lm-readout"><div><b id="rows"></b>rows in the table</div><div><b id="copies">–</b>copies in this batch</div></div>
<div class="lm-status" id="st4" aria-live="polite"></div>
</div>
<div>
<p class="lm-label">The names it made</p>
<div id="batch" class="lm-calc lm-batch">Nothing yet. Press "Make 10 names".</div>
</div>
</div>
</div>

Try all three settings, a few batches each. This is what we measured over five thousand names at each setting:

<ul class="lm-traps">
<li><b>Memory 1</b>The names are mostly noise. Almost none are copies (about 1 in 500).</li>
<li><b>Memory 2</b>The names start to sound like places. Few are copies (about 1 in 50).</li>
<li><b>Memory 3</b>The names sound right, but about 1 in 3 is a real name from the list. With so few examples, three letters are often enough to pin down
one particular town, so the machine repeats what it has seen.</li>
</ul>

Now tick the box and make names again. Without the random draw the machine writes **the same name every time**,
because there is only one path through the table. The random draw is what lets the machine produce something new on each run.

## The names for what you built

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">Piece by piece</p><p class="lm-card__title">Autoregressive model</p>
<p>A model that produces one piece at a time, where each new piece depends on the pieces it has already produced. Its own output becomes its next input.</p></div>
<div class="lm-card"><p class="lm-card__tag">The memory</p><p class="lm-card__title">Context</p>
<p>The earlier pieces the model looks at when it chooses the next one. Here it was one, two or three letters.</p></div>
<div class="lm-card"><p class="lm-card__tag">This counting table</p><p class="lm-card__title">Markov chain</p>
<p>The name for a model whose next step depends only on a fixed, short stretch of what came just before.</p></div>
<div class="lm-card"><p class="lm-card__tag">A model of text</p><p class="lm-card__title">Language model</p>
<p>Any model that says which piece of text is likely to come next. The table you used is a very small one.</p></div>
</div>

## From this table to a chatbot

A chatbot writes its answer the way this page wrote names. It looks at the text so far, works out how likely each possible next piece is,
draws one at random in proportion, adds it to the text, and repeats. Three things are different in size, not in kind.

<div class="lm-cards">
<div class="lm-card"><p class="lm-card__tag">The pieces</p><p class="lm-card__title">Parts of words, not letters</p>
<p>The pieces are called <b>tokens</b>. A token is a short word or a part of a longer word. There are tens of thousands of different ones.</p></div>
<div class="lm-card"><p class="lm-card__tag">The memory</p><p class="lm-card__title">Thousands of pieces, not three</p>
<p>The context covers whole pages of text, including your question.</p></div>
</div>

The third difference follows from the second. A counting table cannot work with a long memory.
You saw the start of the problem at memory 3: most rows had been seen only once or twice, so the machine copied.
With a memory of a thousand pieces, almost every row would never have been seen at all.

So a chatbot replaces the table with a **neural network**, built from the neurons of steps 3 and 6 and trained with the gradient descent of step 4.
The network takes the context as input and gives a score for every possible next token. Because it works from weights and not from exact matches,
it can give sensible scores for text it has never seen before.

## What you now know

<ul class="lm-rules">
<li><span class="lm-mark">→</span><span><b>Text is generated one piece at a time.</b> Choose the next piece, add it, look again, repeat.</span></li>
<li><span class="lm-mark">→</span><span><b>More memory gives better text, and needs more examples.</b> With too few examples a long memory just copies.</span></li>
<li><span class="lm-mark">→</span><span><b>The random draw matters.</b> It is why the same question can get a different answer each time.</span></li>
</ul>

<div class="lm-callout" markdown>
<p class="lm-callout__kicker">Next</p>

A fruit was two numbers and a name was a short row of letters. A picture is a much longer list of numbers. In step 9 the machine
**squeezes pictures of handwritten digits into two numbers each**, and draws its own chart of them.

<a class="md-button md-button--primary" href="../picture-map/">Go to step 9: a chart the machine draws itself →</a>
</div>

<p class="lm-done" markdown>
<button type="button" class="md-button" id="fg-done" data-done-step="ml/lemon-new-words">Mark this step as done</button>
[Back to the path](../index.md)
</p>

</div>

<script src="../lemon.js"></script>
<script src="../new-words.js"></script>
