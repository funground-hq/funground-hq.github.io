---
robots: noindex
search:
  exclude: true
title: "Machine learning and AI · 3 weeks · a game that reads your signs"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Machine learning and AI · 3 weeks · a game that reads your signs

## Week 1 · A reader that knows your signs

**In three weeks you will make:** a game that reads signs drawn with the mouse. You invent the signs. You teach them with your own drawings. You test the reader fairly, find where it fails and mend it. Then somebody else plays.

**The brief.** Your piece must:

1. know four to six signs that you chose;
2. learn only from drawings: yours, and later another person's;
3. be tested on drawings it was never taught, and have a score from that test;
4. be mended at least once by changing its examples;
5. be a game that another person can play without you beside them;
6. carry an honest label: how often it is right, and for whom.

**What is fixed:** the machine in the starting sketch. It turns a drawing into squares and compares drawings. **What is yours:** the signs, every example, the tests, the settings, the answers and the game. There is no finished game here to copy. The code on these pages uses one sign, "moon", only to show where lines go.

**This week you will make:** a reader that names your signs and answers each one in its own way.

**You need:** a computer with a mouse or a trackpad and a keyboard, and Chrome. Paper and a pencil. From week 2, one other person you know. No camera, no microphone, no model to download, no account. Do [Maker · 3 days](../maker-3-days.md) first. For learners of 12 and over; if you are younger, do it with an adult.

**Keeping your work:** as in Maker, Play keeps your sketch in this one browser. At the end of every sitting choose **File**, **Download .py** as well. If your sketch is ever missing from My sketches, choose **File**, **Open file** and pick that file. Your examples are lines in your code, so they are kept with it.

**Time:** nine sittings of about an hour, three in each week. Nobody has timed them.

**How to work:** look, predict, make, compare, choose, extend. Say each guess aloud before you run.

**Be safe and fair.** A model gives back a guess, and guesses are sometimes wrong. Never use a guess to judge a person, or to make fun of them. Keep full names and school names out of your code: a drawer is a letter. Read [Safety and responsibility](https://funground-hq.github.io/safety/#the-camera-the-microphone-and-other-people). It says to ask before a camera points at someone. This course uses no camera, and adds a rule of its own: ask before you keep someone's drawings in your code, and ask again before you share it.

---

## Sitting 1 · Choose your signs and teach them · 60 minutes

### Step 1 · Choose your signs · 10 minutes

**You will make:** a sheet of paper with four to six signs.

A sign is a small drawing that you can make in about five seconds, with a few strokes of the pen. Some places to start, or use your own: weather signs, marks for a secret club, a few letters of a script you know, kolam shapes, tracks of animals, signs for the moves of a game.

**Change it:** draw each sign three times on paper and give it a short name. Make two of your signs look a little alike, on purpose. You will need something for the reader to find hard.

**Guess first:** which two signs will the reader mix up most? Write it down. You check it in week 2.

**What you just did:** you chose what the model will know. It will never say any other name.

### Step 2 · Meet the reader · 10 minutes

**Open it:** [the sign reader][reader], and press **Run**. It knows three plain signs: ring, cross and wave. A script made its twelve examples.

![A pad with a cross drawn on it, two small grids of squares beside it, and the word cross](images/reader.png)

**Guess first:** you will draw a ring very small, in a corner of the pad. Then you will draw it big, in the middle. Will the grid called "what the reader sees" look different?

**Change it:** draw the small ring. Look at the top grid. Press **C** to clear, and draw the big one. Then draw something it was never taught, such as a triangle.

**Look:** compare the two grids. Read the name and the number beside it, at the top of the screen. What did it call your triangle?

**What you just did:** you saw a drawing become 64 squares, 8 across and 8 down, as in [Tinkerer step 2](../tinkerer-3-hours.md). The reader is given the squares, not your drawing.

### Step 3 · Put your own names in · 10 minutes

**First:** untick the **Auto-run** box in Play, as in Maker. Do this at the start of every sitting: Play ticks it again each time the page opens. With it ticked, Play runs the sketch again when you stop typing.

**Guess first:** with your names in and no examples, what will the reader say when you draw?

**Change it:** under the note at the top, the lines marked YOUR PART hold six numbered pieces. They are the only lines you change.

1. In piece 1, put your own names in place of the three, for example `NAMES = ["moon", "star", "hill", "wave"]`.
2. In piece 2, delete the twelve example lines, so that it reads `EXAMPLES = [` and then `]`.

Press **Run**. Then choose **File**, **Keep as my sketch**.

**Look:** the top line says "teach me first", whatever you draw. It knows your names, and no examples.

**If it stops with an error:** read the last line of the message. Most often a quote mark, a comma or a bracket is missing.

### Step 4 · Teach three of each · 20 minutes

**Guess first:** you will teach one drawing of each sign. Will the reader then name your next drawing correctly?

**Change it:**

1. Draw your first sign on the pad. Press **1**. The pad clears, and a line that starts with a bracket appears under **Output**.
2. Draw your second sign and press **2**, and so on, until each sign has one example. Now draw any of your signs and read the name. Was your guess right?
3. Teach two more of each. Draw them as you naturally would. A stroke that went wrong? Press **C** and start again.
4. Under Output, select every line that starts with a bracket, and copy them together. Paste them between the square brackets of `EXAMPLES`. If a line that starts with `#` comes too, leave it: Python skips it. Press **Run**. A Run empties Output, so no line gets pasted twice.

**Read one line.** `("moon", "A", "uey...")` is one example: its name, who drew it, and the path of the pen. You are drawer A. Each pair of marks in the path is one spot the pen passed.

**Take care:** an example that is only under Output is lost at the next Run. A red line on the screen counts them.

**What you just did:** you taught a model. Its examples are in your code, so they stay.

### Step 5 · Look at all your examples · 10 minutes

**Guess first:** which sign did you draw most differently from one time to the next?

**Change it:** press **E**. This is the wall: every example, in a row for each name. Press **E** again to go back.

**Look and choose:** in which row are the three drawings most alike? Which two rows look most alike? Compare with your guess in step 1.

Now read the line "Hide-one test" under Output. The sketch hides each example in turn, asks the others what it is, and counts. It is the fair test of [Maker step 11](../maker-3-days.md). Write the count on paper, with "3 of each".

**What you just did:** you looked at your data before you trusted a score.

Choose **File**, **Download .py**.

---

## Sitting 2 · How it decides, in your own code · 65 minutes

Open [Play](https://funground-hq.github.io/play/) in the same browser, untick **Auto-run**, pick your sketch under **My sketches** and press **Run**. Every sitting starts this way.

### Step 6 · Be the reader by hand · 10 minutes

**Guess first:** you will draw one sign twice, as alike as you can. Will the reader see the same squares both times?

**Change it:** draw a sign. The bottom grid shows the taught example that is nearest to it. A red square is a square where the two differ: black in one, white in the other. Count the red squares. Then read the words under the grid.

**Look:** does your count match the number before "differ"? Clear, draw the sign again, and count again. Is it the same number?

**What you just did:** you did the reader's whole job by hand. It counts the squares that differ. The example with the smallest count is the nearest, and its name is the guess. That is nearest neighbour, as in [Lemon step 1](https://funground-hq.github.io/learn/ml/lemon-or-orange/nearest-neighbour/), with 64 numbers in place of two.

### Step 7 · Write the counting yourself · 20 minutes

**You will make:** the heart of your model, in five lines that you type.

First write down the "Hide-one test" line from Output.

**Guess first:** when your own lines do the counting, should that line change?

**Change it:** in piece 5, the first line below, `def differ(a, b):`, is there already. Put the five lines under it in place of the line that starts with `return`. Keep the spaces at the start of each line: they matter.

<!-- check: function differ -->
```py
def differ(a, b):
    count = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            count = count + 1
    return count
```

**Read it:**

- `def differ(a, b):` starts a function: a command with a name. The machine uses it each time it compares two drawings. See [lesson 12](https://funground-hq.github.io/lessons/code/12_your_own_function/).
- `a` and `b` are two drawings as the reader sees them: two lists of 64 numbers, each a 1 for black or a 0 for white.
- `count = 0` starts a count at nothing.
- `for i in range(len(a)):` runs the lines under it once for every square. `len(a)` is how long the list is: 64. `i` is 0, then 1, up to 63. See [lesson 11](https://funground-hq.github.io/lessons/code/11_repeat/).
- `a[i]` is square number `i` of drawing `a`. `!=` asks "are these different?".
- `count = count + 1` adds one to the count, as in [lesson 10](https://funground-hq.github.io/lessons/code/10_remember/).
- `return count` hands the count back to the machine.

Press **Run**.

**Look:** the "Hide-one test" line must be exactly as before. If it is, your counting works. Draw a sign, and count the red squares once more.

**If it stops with an error:** check the colon at the end of the `for` line and the `if` line, and that each line starts as far in as it does above. Still stuck after ten minutes? Put `return count_squares(a, b)` back as the only line under `def`. The reader works again, and you can try once more later.

**What you just did:** you wrote the rule that compares two drawings. The model is your examples, this rule, and one step that the machine does: it picks the smallest count.

### Step 8 · Break your counting on purpose · 10 minutes

**Guess first:** you will change `!=` to `==`, which asks "are these the same?". What will the reader say now?

**Change it:** make that one change. Press **Run**, draw two of your signs, and read the "Hide-one test" line. Then put `!=` back, and run again.

**Look:** with `==`, the smallest count belongs to the example that is least like your drawing. So the reader picks the worst match.

**What you just did:** you tested your own code by breaking it, as in Tinkerer step 17.

### Step 9 · Read the score · 10 minutes

The number beside the name is the score. It compares the nearest name with the runner-up. A score of 0.5 means that two names are equally near: a coin toss. A score of 1 means an exact match.

**Guess first:** you will draw a scribble. Will its score be low?

**Change it:** draw a clear sign, then a sign half-way between two of yours, then a scribble. Write the name and the score each time.

**Look and choose:** which of the three answers would you trust least? A high score means "one name is far ahead". It does not mean "I am right": you saw this in [Tinkerer step 3](../tinkerer-3-hours.md).

### Step 10 · Three examples, then eight · 15 minutes

**You will make:** two scores, to compare.

1. **Score A.** Draw each sign three times. Do not press a number key: only read the name. Make a mark on paper for each right answer.
2. Teach five more of each, so that each sign has eight. Change a little each time: bigger, smaller, a bit tilted, slower, in a corner. Copy the new lines from Output into `EXAMPLES`, after the lines that are there. Press **Run**.
3. **Score B.** Draw each sign three times again, and mark.

**Guess first:** before step 3, say which sign will gain most.

**Look:** compare A with B, and the two "Hide-one test" lines. Press **E**: is any row hard to tell from another?

**What you just did:** you changed a model by changing its examples, and measured the change.

Choose **File**, **Download .py**.

---

## Sitting 3 · Make it answer, and show it · 60 minutes

### Step 11 · An answer for each sign · 20 minutes

**You will make:** a small picture for each sign, in the box on the right. That box is your space: across 490 to 700, and down 60 to 360.

Piece 6, `react`, is a function too. The sketch paints the screen again about 60 times a second, and each painting is called a frame. `react` runs once in every frame. It is given the reader's guess, as `name`. Now it only writes the name. You know how to make it do more from [Maker steps 7 and 8](../maker-3-days.md): one `if` for each name, and the drawing words `f.fill`, `f.circle`, `f.rect` and `f.text`.

**Guess first:** you will code an answer for one sign only. What will the box show for the others?

**Change it:** add the last three lines below at the end of `react`, with one of your names and your own picture:

<!-- check: function react -->
```py
def react(name, score):
    f.no_stroke()
    f.fill("black")
    f.text_size(28)
    f.text(name, 505, 75)
    if name == "moon":
        f.fill("gold")
        f.circle(595, 210, 120)
```

Press **Run** and draw that sign. Then add an `if` for each of your other signs, and run after each one.

**Look and choose:** draw each sign in turn. Could someone tell the answers apart without reading a word? If not, change one.

**Take care:** an answer that fills much of the box can flash when the guess flips. Keep flashes to three a second or fewer: see [Safety](https://funground-hq.github.io/safety/#on-the-screen).

### Step 12 · When it is not sure · 10 minutes

The reader always has a nearest example, so it always has a name. The machine helps in two cases. When the pad is empty, `name` is `"nothing"`. When the score is under `SURE`, in piece 4, `name` is `"not sure"`.

**Change it:** give "not sure" an answer of its own, at the end of `react`:

<!-- check: end-of react -->
```py
    if name == "not sure":
        f.fill("silver")
        f.rect(545, 160, 100, 100)
```

**Guess first:** with `SURE = 0.8` in place of 0.6, will your clear signs still get their own answers?

**Change it:** try `SURE = 0.8`, then `SURE = 0.5`. After each Run, draw each sign twice and a scribble twice.

**Look and choose:** a low `SURE` answers scribbles with a sign's picture. A high one says "not sure" to good drawings. Keep the value you prefer, and say why.

**What you just did:** you set a cutoff, as in Tinkerer step 4. A person chooses it. The model does not.

### Step 13 · Try to fool it · 15 minutes

Trying to fool a model is a good way to learn what it does not know.

**Guess first:** which will fool it most: a tiny drawing, a tilted one, a fast one, or one made with your other hand?

**Change it:** try all four, on two of your signs. Then draw one sign in a different way: start from another end, or use two strokes in place of one.

**Look:** write down each drawing that got a wrong name, and what was different about it. Keep this list for week 2. Do not teach these drawings yet.

**What you just did:** you looked for the gaps in your examples, as in [Break it](https://funground-hq.github.io/learn/ml/meet-a-model/#6-break-it).

### Step 14 · Show it, and write its first card · 15 minutes

Show your reader to someone. Draw each sign and let them see its answer.

**Guess first:** they will draw one of your signs, without being shown how you draw it. Will the reader name it?

Let them draw, and watch what the reader says. If it reads their drawing wrongly, say so: the mistake is the reader's, not theirs.

Write a card with four lines: the names it knows; how many examples of each; its "Hide-one test" count; one thing that fools it.

Choose **File**, **Download .py**.

---

**You made:** a reader that names four to six signs of your own and answers each one, with a counting rule that you typed yourself.

**You can now:** say what the reader sees, how it compares two drawings, what its score means, and what more examples change.

**Next:** [week 2](week-2.md). The card's count comes from your own examples. Next week you find out what the reader does with drawings it has never been given.

[reader]: https://funground-hq.github.io/play/#code=rVzrctvGkv7Pp5jAdSpEDDOi7uKGqdLVki05PraySValUoEkSEICARoARVKpPNf5v0-2_XXPAAMSdJI9R1WyyMFMT09P37thx3Fux4HKwlGs0sAfBGmjcZb6c-XLWBKrnJ5P_YGah_mYv0ySWRa0FNbJEhX7kyBTYe6pYZpMeFKw8CfTiEbzsZ8rPw3UUzDNVQh4YaaGYRS0Go33wTLrqLbKE7VPE4Iprx0QAmE8sjefxdiHYWGzljpV_Sjw08zMaKlzlY2TuQzM_ShSybDAotW4VRkdoD8mjHpBPg8Cgh34_TH28eMBfcly-txSZ6o_9uNRkBWoBOm3mYqCPA_SlrqxdpmEWe4_EXT1UdGZppG_pDNdJnMihRoE_XAQZJ3GG5UFQdNV-SyNM6KrOV0Y06nffro6Uwv5k32ZEZ2YHvNxQBTjoxGi8yAm0m7pUcAOBypO8hbBHoTDYZAS-H4yi3PBSwMyUOaJ2TPT07FwNAuyjNYNw3iQ0cUlqQI9mLyefYVCdVkIOvhZLpePmSVXZBOiORFREKHxOMM0okuYNZSKA6BEtxeEo3EvmaWe8jNhh0CNsDRdquwpoCtSt4wIQ45nkx5tC4Q_JDnfFkEcJPM4Soj1BowJiJIRQVSfMEp9Dx8nYT9NpuMkDvh6MZIMgogZr1PlUF-TmifQBV7lAMdnyv0UXGEQI47CMJ0wzQLl3DD_BKBJGhtGOr7y1A5dWfBEN-nT0SaagpCVTC1pLYtW5rQajuM0wsk0SXM1nMWjlCg3AFmGjcYr1cWP-u2nnz-pj8efbgXpJI6WKqJNGRJRMxhAeIRlZQnWtlvqt2IjQiOnwxHxs3DRUpA51fbUNvAExlnCksZEpz0mXiGlSToAs3w4vjn_rLrqzknplI6nHKJtluHD3H8OnHtsua23LEROnQMgLoAgNYWt5mPwYjBnXSGSmxdkJVZ3WwSJfm5LKvMdZJrP5kH0TEMV1aKyfhqSapkQP7TUVUwrSI_sMH0gnnwmlcxIXM5_Pb75eC1naWCfZnGiY_wzC5bB6fDt-F10Pb3ObxY3J-8v3l6dXi-vZzdfrifvw6vgonfiL_y8Px1Gj7Q0DRzXqwMV7U_384PF0fHgbHwWnU1P8-VidvzlZHISHgcv_vwoO0wOng5Hfj84Cg8m-xvAEH16i8ExgTifnudni9OTl4vnq_Rd_P7x3fCqd3F0crg4yA-nR1F_PAqe-klvA6B4J9193n85OO29HV49vovfpe-er17enp1dvrx_vk5v4pvHm-H73tvD0_3l3mzvy_7kIDwMen6wH-5Odkqgxc3LKZNpmj7PXpanJ5cX11cf1fX0XX7xfLJcnM7efnk_ud60sL8zPBj1HodxmE5mX-YE4ez48kxd7Z4fnPQWwezxyyT-8jgbLwcnm0AMd0eHj_1olDxlyTw9fj57uTx7d3lz_dNH9Uvv8-Cn4fXj5eQsefnynKfP8eLxeHjauzi42gSOkJk8JnGWzmfHi_Pjq_P3Vx_U-eg4Wkyf83zx5SS-eHw3-lAuZ9Y3q0f5eBpGT-PkcRp_SbPn_GV2trg8OT89Pp9fZBfJ5dP1-EP0z-mnfAOAw-ho3BsMjsZH4eBpHEXxNMmni3wxy5-n82gBQhxd9N-Orp42AOi99J-DNEyfnqOX-Gx6mZ_NXubPi_RkerZpz6PYf-wNh8PR4ygepyEWPtN9xtljPlyEywmWsWzvaNmGkSxtSRNKTm27FVcAijh4hq32Z6NxDuEjZ6Fxe_75VsSOAe621AfR7KKBjGnWEj2lB6SS-uMkyWC82Tx21aGyf16x0tDbkom1bSvp0BrL2ri4uiUwt-ksqMDBQIcsQ17xPkit2sZ0GKYwfBd-lNFkUvnPbIoLmzynPbE0bnz--dM5bbPV2q_sYlwYolDWT1JtZA3-Pillh2y6ymakUxqfb0nlExCH1bJjYGg9T6g58DYcbB-LTWFDQ7ABcKnvZsdtfCLCE5yDrSrpSMMDgGf7I7JWQBrXY-xjlDTqgD0Exn7ix0ty9ODzNXCZey0Fn6fiZ8Cm9pPJlP4ORCmHOVvSbdbL8zTMA4G2ZDUfDVuNQTA07gzZ8J7bYZ5NAzhO4lU86MuQ57z5fkv9AqbhqxIrPUiCrPRL2M8x5nBK6hYH9Vn21e7RFmh5sLXlMR_Cr1D7PLazvyUYEU36uTZffG8ar2ErTh6yPE2eyLnTI-RcRE2nF_l9klI9lgcLwjt8CZrbh_aYBrm3teepgz05jJj828tzdXN8enn14bzDnJWkTxl7S3BMWuoTbkl8SiBtHDlCGr4cLJ0aV3xQ4xfcHH96DyF0ttrbO7t7-weHR36vT4ccjcPHp2gSJ1PSXfnseb5YvhyfnJ6dX7y9vHr3_vrmw08f__np8-3P__3Lr7_9jyMsRIaXdBS7SnTzEz9lh4cJy6wdMzkbH4_PHn71FP785qnT8-trwmCbCL5Pv3uq5udV4fUTbLqNfhBFuNCBuHK4H_IXG0L7DErlfhOQ9UgCPllEfjucDg3BE8eXXcXyGZ0ta2SIE-o34D3mhvVsNYS4AwC1J2TvuCX6rp01kuGQAGdBTje3CfvCQ9X6ke6WVumzIMRpwGUlMKItaqBo9eHhQ5Y75NBpxdGAJ9aFHdh4soQ9bU3AOJk3nkNy3LrwSQZO7Wb8AFsAN6dB-uOBJaorWrPRS9I0mdMx9MAqAFbM8zF56BRmQfNMZ7AGttWxbrKh9RJp2vojiIoizRP3rViKwEbhkBY26Ey0uPmBLp6iK0_pD659BSxcWvVp_rFUgahwE9ro6_JY-lhJGtshWq0xizOyGpswfqX9-in5bTiXccLTWVwG0bAQodb4fVz-MsgbY2I-0IbuxtnESxGFbcr5SP8GHHk6vJsABk30ro2cieqpNIT17oIuW6uwIH5L9tpxbOZBC9nGPE0YmXqp0SAqnoRgAUMqFggAomXDBwJv2kpt5NGwCMom4FaLOYhQwQaC8FpIe0kBDv90NAdT3OAEQpdZonY5-ShhnwxTgO0xd2nHPg0OQbpq53DD7uCQoZ8qnwxkvh6N2iI-SsNBthGVFUyYtKSNeRGZFBiwWUxW76mJSEubLgo7b2FT5dQwLj2aIQkJrRM7yvH9Xk_1-44QNtBPeBfagfWj1vPkQ1AyAsGsZbDv7ppsb1pkk4JFEwe9C-9dT62Pqteqfe-6LGYhWCmFl9Mk1ouCmOfQsm33vmGfHJOZenBl6GytbBqFpE3v9bH50JrDqq6Eo5zWYxLGTUf_ZYzuFveEh3xc3jP4haeWAC8nF_w0FWjUwNb7sfA29dSCzsdmAUTMJxeysC2w19i9pY4t0jKhYVZH4XMgdMeyTj2NX8Kp3tHTMO7aHRxDf3lD3wx-cBiq5DBs8B9NSRkMwYHQAVv36jvVZGDfMUzxgYQE9JwPW0tYGZ2KwpOnwgHhkNUgg-gUPKFJgn15LAqGyDEkU0-9JAklNcZ-NNQKzZPTfc8-yJYBStFBR_21n1dAiJ1Ny8ugLCGsXS9ZqAQRENSCFUEUmBaYETYTYr9FldlwLOJ3PFnWPCnAwCHyWBcDjr-ohaPe6O0wYVk_gTApgMJR1eBK-J5qu-vYr9AV4wSsyRDeMHYuUXhbTlo-AED9QNjiDUGn73hMl9HaaxjpXuOI8rLxuLmgJNayTaRqLgjYctvF1BoxLM5GShk8t02ciAP6vYxW0v4LAMG3Jb4RSBcaaU3bWKpJQNEkt7NikvzoiS4eBpCtbgiXAi4f9Ky4hcIOkBn2lS3GMD98Q11Ci3YoMCSkQ5AJO-PceGbwtZ-tQesn0WwSa14zFEeOL28Sywh_AAJuk4DiOl13DUrKzlINiKVw0J9DgGTeAYzoAZoomN0T3HZjVYRFadVEfRVVns0mzTZfDvtulCFGCkIUI8-GXEOJftOVh0YbStCEnUhzPoXTLsxrqRcvqtlwjqv-Mylxox95EZ389z_-mr4B5I5qbnAtPe0LafzcQoZCr8CZyBJQOp0S5HnQNJlQS0SIUiHoBHIwy4bG26SooypJcp6uidY1GSlWgoWvzAyLGgwsgYYnZ09SDecHGbgrJ97Tb2eNgdZmwXtnEMSKrm0aeOaaaVh19OvprKsMOn0F95pB-PETe-4ZJeuDQZN38KhktezK9Y-C3F3xcYuSB5iCkiEmicQAewHWmyldfTjZBmcTKxn0k3iw-rTN9MFZ4R7JoKt-JBsdIKgCZFmNEIWDTIbyvWriEbwDHmDZqIwQjC2BYdSwplyBVhH3aMQ9AWA5o7IpQt3WHmda6OQIDkjT_RdhiJEYLNFHwp4MqJbHMZmLB7qWBwQGzVIQLxH129E0RxqEE8pHT1ISgVxnEopzhkQULjNGKW7kTsHdCFc1OUhYCIMrQlCy_X29sgnF0iADaFSJ5n6tTUIXN0S5HAOaHtGIKx4tVhpFhPM-kJqwzsz5HeRQl5UwiWqeLC6cbuDoLEG4WBTupFQphy9KqRKLYWLpmUVJz4_kCc0WXim-ebqQCAdkwRx_R4d6Q9r-9z_wa2sWncIyG3OEUVUznPa1dEzms1dYkKxpBycuiFZMHSXJAL4D-Qu0QpCClDXNdogPtiw7I1Pu5DHrBoCAmZRduyyIroH52nZq6Bp50jcyqap7mDYtf0p-76AZVvUbE-nOpAfzlPdy3Xu2lfSIMV57zFmG11WrVyG7Zo40QG2wiYpzlwP0kkk--0udeMpmUZ7ZwR-YhtKEx7nwxSfOHwRLjixNckGS0T_NckqxlJxRIfmKSDZKGpe8UXKvUb-82rpwQr3JUvwGZhjzKbSUCIXvB3RwgL0ZZAAyKlwuDod5zCEEnnrw14th-syjrlPaPuEEdnVFaQv27ip2t5VcRG_JQPViAlniW-UwyPMq8isz2vfWQSzMDEOAGYjgIXdPFGgK41CCfEJpXW1j_Elv4OtQ8A3-APbqQZg1aEM2OLwvNAlFnowe-LtyHN5XCxB9RwWisG9ITMJ5hRoDxpwqIRSLCuprJSWdUCJfy7pztdgtGEIg16F6i9KQ7h1hj1jntZAszXTVvoQoeCOVKUG7wHWL8DtJniwd-gvlzDkTXpvEU_7ID2NRlURMrVSLxMmqqkTy04ppobd0mkROKYnE0qV09bk5Pc32dD3JKAvJigrA-I6A3G3f34sLg4_S05BL4oeh4JM4DxRiktO8s0VGHQJRYJe1kMmRRgIq9o2JiTTbydO1kkXVGNphenljOhxphuof8oimEAYeRr7_3h6y9Sm7--GKGydYrJdJqs_TgCou2NWTfeifiqoG2Tp_xWkWLWd6DVbytB0Sj4GV1uD6lSRqN6GcJ-SzUOpU40DHg8XQJ5U70seyp8i4fRn1x21Tke519dB2FJQMWW1sCoAs_6gQ0qr3bSygSZARogHZs1JmmBQFHJTsMjsViWJUZsJJDhDoKwV0Hlx55lJ4TzQW61KkLb6FTPHDVceocN7xsCL1dU78XybAXSe830AET6MlecgKXaAQHuZVn4x74sQnM_twdOdxdImottJAxUk9XbR5g6JNgRzSgNT6tqJhELk3TI5Cx9k7h1Qja29BxJCtuKtyAe8nhNakQt7vjvOoJmLkaksqBV2fkaTtkZsQl4_Q36gu_rKHVx9IVnnLViSe0A3qawvsbmZKohDH98qxNsb2SGtywoUSDYcuJ-2q7hnOIVrtgbJO-bi5LfqXVvyodnRE03Y3LWo6MAYZFadEskPt-1fk2V3LBpXZqfUE--rcv52qqqCJeZSpeU2Jq9dICn1nWG-px5bWWDFvu2ZeMVZDjFXTUHko6o-6nZZOzdOyxH1UQ_mDDStw8ibn_t3C39L4C8o7-0XuGkFlZonjre3q8n0hbz5GI52k3Iyx593-rn9bcWyNdjLFg8KX_YterHZXChqQ6_O__1Ia8zVn89_zNb_m9RpagiIP_SgkjoU82qUKHrU1ftmYwz6I1mEkG6zyaSL7UZL6kjtiRw4NC4E0IvAEzojhW5ivu1Z5UOeJVMPyWt0CVd4sspikTVyoSjCfa6Um92V4b8tdETE6RStbTiZBnob9BzH8AVWKH2bTARTb7-EfVcbl0KnpnAsVyBFl3iV_NOQmMiTJ6vRHEnfosWXuVqBa1qbyQBcwDesb40Q1de6IXLm8W9OXrXqzPE-kQCP9LJQWkcmrtDf1eU93-MDnkAK9McdS8e_qgn5Jv1Ue4gcBldW5zeNX9QMlrymtJ19IkEnTw1_gHhA8XOqHv8nDyvUaHFZz9-xNt7jp26LU5jPoRi92uqX9YBWWjujvSiZihJlf0KdisxFjWz5xrVuUyMO6nwlVfzZeDx5avfT6tnCEjmRtdFvNWhfWCCI45Lo_98OQvEyINYpLDYcFMaSnTscfJo4q6Fqk6iiwJM9iSdApkcWEDQZltz-3YVgocn8bGnoKMgJNLYLDFuUPEZGRpquhJF_C3pGrKVqZvU7dYrZFY0mW6zNRXfMevzbbmIIOsIIv8YbXSM6tGG8X4-wn_dhVu7VsBuCGPbCwKplrF45-EmOcNshWo45ZTR8MapDa0xf2roCqCOVqC01jk3BUkARj2cEDa3tprWcukAYQCl_BHhvewOBcbkz6oGhzSdjKlD0g8riSslzROLoBhmqG0rHiqUq7iVeaA843dK22cU8K-ibuLtILpveF4jAgUV5n2RSD8caKFn-lpBWG21OlIYZ0OKc0RItLZ1XXNE6JLjdavKO9IAH2rbTWfkvK7FtA-VYsPo7g8pjrfSvzTQPQa1PxWtuo8_WAFpeBC-N20aL5rOzglJRGXmnHReVRcw9-Vht85LuYMhmjjCkyEHbEuGKUiHvsPJNXTTSRbyLr2WWhfkWGanUIlSko3nDdeWKUjFXJrEs1F2CEk2lcaiTKoxRiayVp1vG_5epOpziFOH9afLRgQx6aRGw7QPZ1ThV3gDbTVQbHZWp2he2UhDo2XbetAEE0oTZ08MypY7knthyzVS3mcu_2uT230pS3ZrJN7oH78b7qcqy4GxtBOTVYTYHVRxsr3ZdoupdtNpe-ZQEmrYgbj72yhvTNJodEnPMa1HIW63rUINdVAWRkBTX5UgNxAIhnNkTTSskNs85d03zSuQV67EqU8w-1f18DcQKIN45083KxoYTNLXBNPzcA4BfzFOvm1kJ0uD7QZHc8887P7-9XnZ-7DkoUduRazFhxoFb9nDVRsrszjQQXG5vwzkEHUyU3vRb6bNQiJclwekgkrqutC11MREcamh1JS5FO5lk_dHmFJKS_7hQVx2JTySvuCjhv0J6m1QJ7cQ_aWBpLXXrlw5ZMIPfPfFxWl9KBR6PqUnYY_3xlGqAMXF0qrkdh5pdrmLEWAzGHLZyl7AbLZ9MVR2POyQJpHZQ-dY7pD9CsvXuoU9a6MZJcOLqtPHgYpf6UWg8ymbbT3rLSzbXzKGvtwekv80w1DGzl8Dob1Xu1dqiDdC6Y1bhAZDGbVGjI_BHtpRNRdLpuexcVz4j86q5J9fxJf7_MXm_vxz-VBv_KdgYPHLOSXBy2wgnNagr1uS--2r4Be1NJuQk_20XVZROzPG6r5yRyyHkzXdqhx87Kq3mnOtLnV0kkyEftnNvLEdjjbdoRXqNAfrDlCGT8tvdLoGLXmDvwAkV7u3LGPEmirFlpli6aBjglUdrVc-RVpe3C59dSSCHwSxwQUbzi2KnWZ7yyquMZlygrPB-gVRpmQ169cGfXpjCumO_UfDcZweorHJXkYtuMctpew_MUszX9s_50e2ftMV9J3bsDjsawfURs2W6XTS26dGGVhKr37-gZnSJLUyhRvdQo4lY1gSTOl6Q_zO47-9buTGa2BoXqLt03Thzr292W9gmeJTZ0UL5Izpa2qEtYJlbRbO6KcQrKwCC3ZiTneK0Z-1G-TJsJbAxzq0fxVeNXsuj2_0d-KrlIycLxQnxpVgiGDDweubrejA3hMqM6toM6WBsJ651DPUgxrYweWlevX15HDVS_d5vol-sUvX-uz0rebtkVruiNCPO6OX35yGKi5XJ3exvSh7cQywStEVB-H4OrF2Usxwm7WGyDiIyEgklZvjEyv7urJVszoo5gVpjvA3ll8vKC3Vfw9bcWyiBAw3T1jnuH-jTEFkGPknMQxFKxrBgtK7we2tWM37UH1zGVN6-IsJwIUceSsijJnN-xBSnR8E5KMehFs8D54w48eO_-WR7MUuZ1ruhXlB_ESVeV_57WkUx8pVQjuqb6ntXOVsXKyhR63U2U1XZbP90QZi6Ll-XqcNlza1p0zXsD_16L7lCKHSZxWBQ8JC1kUoZFzaMc_tUue9TMNsNaOMbyWpKju_2cQnGRgi3r7TKiyw_IFvGbnaK8ylc17Tj-GxOsrPDInxvD0sld9VFN1siOdiRk71pNysPaAo7hlyyk9-ZTx36wxjSci91nviBi6T2-V3iBlLimUoDXD4kieNr5er6i-hppZyVjgd7aMBtbCQq9h2MeOOAZkfaiBFThGT2P26Ri85JmDUPjbRH-vw3k3dhqR-tKXrmWS7SLifdBN-5VL0vYmnQYUX0WN93G_wE
