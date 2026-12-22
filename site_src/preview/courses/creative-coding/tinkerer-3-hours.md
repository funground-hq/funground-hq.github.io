---
robots: noindex
search:
  exclude: true
title: "Creative coding · Tinkerer · 3 hours"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Creative coding · Tinkerer · 3 hours

**You will make:** a family of marks of your own design, set out in a pattern.

**You need:** a computer is easier than a phone here, because you will type more. A browser (Play is made for Chrome). Nothing to install and no account. Paper and a pencil for step 9. Do [Curious · 30 minutes](curious-30-minutes.md) first. For learners of 12 and over; if you are younger, do it with an adult.

**Time:** 16 steps, 180 minutes in all. You do not have to do them in one sitting. Good places to stop are after step 5 and after step 9.

**How each step works:** look, predict, make, compare, choose, extend. Play runs your sketch again a moment after you stop typing, so say your guess before you type.

**Keeping your work:** in Play, open **File** and choose **Keep as my sketch**. Play keeps it in this browser, under "My sketches" in the list of sketches, and calls it "Shared sketch" until you **Rename** it. From then on Play saves your changes as you type. **Duplicate** makes a copy and opens the copy, so you can change the copy and keep the first one. Type in one Play tab only: if you type in two tabs, one can undo what the other saved.

| Part | Steps | You make | Minutes |
|---|---|---|---|
| 1. Arrange | 1 | Five shapes that fit one word | 12 |
| 2. Names for your numbers | 2 to 5 | A picture that anyone can change from its top lines | 42 |
| 3. A recipe for a mark | 6 to 9 | **Your own mark, drawn three times** | 47 |
| 4. Patterns | 10 to 14 | A row, a grid, and a pattern you break on purpose | 52 |
| 5. Put it together | 15 and 16 | **Your marks, set out in a pattern** | 27 |

---

## Part 1: Arrange

### Step 1 · Five shapes with a feeling · 12 minutes

**You will make:** an arrangement of five shapes that fits one word you choose.

**Open it:** your sketch from Curious, under "My sketches". Choose **File**, **Duplicate** first, so that your Curious picture stays as it was. If the sketch is not there, [open the three shapes in Play](https://funground-hq.github.io/play/#code=ZcxNCoMwEAXgfU4RXE2gSGyt9DoxJhocjeQHsaevE6FddDGzeHzvuWXzIXGb1zH4vA5cRW4Zs3V0bwNdK2-8lVKcQa_0fBmo9sklUwly1iFCFeejx0yRrYPRCajYndeURwtfm_yiki9Uu6DRwONOqPmTo8ehOIPotmjg-YO0-7pwnPwOgn0A).

**Guess first:** Suppose you copy the two lines that make the circle, `f.fill("tomato")` and `f.circle(...)`, and paste them on the line above `f.show()` without changing a number. How many circles would you see?

**Change it:**

1. Do it: copy the two lines and paste them. You still see one circle, because the copy is drawn exactly on top of the first. Change the copy's numbers until you can see both.
2. Add a fifth shape the same way: copy two lines, paste, change the numbers.
3. Choose one word: calm, crowded, playful, heavy, balanced, or a word of your own. Move the five shapes, and change their sizes, until the picture fits your word.

**Look and choose:** Ask someone to guess your word from the picture. If they cannot, which shape would you move? Keep the version that fits best.

**What you just did:** You decided what the picture should feel like, and then arranged it to fit. That decision is called an intention. Later lines are drawn on top of earlier ones, which is why the copy hid the first circle.

---

## Part 2: Names for your numbers

### Step 2 · One number with a name · 10 minutes

**You will make:** three circles whose spacing you control from one line.

**Open it:** [Open the three circles in Play](https://funground-hq.github.io/play/#code=bZDBDoIwEETv_YoNpxLRVERvfguppWBD6ZJSRP16tyEoJtw6s7OzLzVdjz5APbrG4-gqkAPUjNWHwbw1vxQig0KIlDEl3UMOpUKLo4crJNPdBJ2wThq3cgN2MmDCpFLahdWgQVslVEOu1-WTrFMuFvkimQvBGtnT63gWc21kiJqCRHSTqp0h-R9MSjOH5RA8tpqnMVoba_mKLEaU8cpqvgBksNzO4Hvst_zHv7EOeyDYdclZbMV2W7H4vXeceMo-).

```python
import funground as f

f.size(640, 400)

canvas_colour = "white"
main_colour = "tomato"
accent_colour = "gold"

centre_x = 320
centre_y = 200
gap = 150
main_size = 120

f.background(canvas_colour)
f.no_stroke()

f.fill(main_colour)
f.circle(centre_x, centre_y, main_size)

f.fill(accent_colour)
f.circle(centre_x - gap, centre_y, 50)
f.circle(centre_x + gap, centre_y, 50)

f.show()
```

**Guess first:** Read the code before you press Run. The word `gap` is written three times. Which circles do you think it moves?

![A large red circle in the middle of a white canvas with a small yellow circle on each side](images/tinkerer-3-hours-01.png)

**Change it:**

1. Change `gap = 150` to `gap = 80`.
2. Now try `gap = 250`.

**Look and choose:** At which gap do the three circles feel like one group? At which do they feel like three separate things? Keep the gap you like.

**What you just did:** The line `gap = 150` gives a number a name. A name for a value is called a variable. You changed it in one place, and every line that uses the name changed with it. (Two more new things: `f.no_stroke()` switches off the thin outline round each shape, and the canvas is the area you draw on.)

### Step 3 · Move the whole group · 10 minutes

**You will make:** the same group, in a place you choose.

**Open it:** the same sketch.

**Guess first:** If `centre_x` changes from `320` to `200`, what moves: one circle, or all three?

**Change it:**

1. Change `centre_x` to `200`.
2. Change `centre_y` to `100`, then to `300`.
3. Look at the line `f.circle(centre_x - gap, centre_y, 50)`. With `centre_x = 200` and your `gap`, how far across is the left circle? Work it out, then check on the picture. The **Guides** button in Play shows a grid to read from. On a phone it is in the **More (⋯)** menu.

**Look and choose:** Try the group in the middle, high up, low down and to one side. Where does it sit best? Keep that one.

**What you just did:** `centre_x - gap` is a small sum. Python works the sum out first and then draws. The side circles are placed *from* the centre, so when the centre moves, the whole group moves as one.

### Step 4 · One value that follows another · 10 minutes

**You will make:** a big circle that grows and shrinks with the gap.

**Open it:** the same sketch.

**Guess first:** Suppose the line `main_size = 120` said `main_size = gap - 30`. With `gap` at `150`, how wide would the big circle be? And with `gap` at `250`?

**Change it:**

1. Write `main_size = gap - 30` in place of `main_size = 120`. It works because the `gap` line comes first: Python reads from the top, so it already knows `gap`.
2. Try `gap = 80`, `150`, `250` and `320`.
3. Find the smallest gap and the largest gap that still look good to you. Write the two numbers down.

**Look and choose:** Somewhere the picture becomes too crowded, and somewhere it becomes too spread out. Where are those points for you? Keep a gap from inside your range.

**What you just did:** You tied one value to another. The big circle now follows the gap. The numbers change, but the relationship between them stays.

### Step 5 · Your own controls · 12 minutes

**You will make:** a small picture that someone else can change by editing only the top lines.

**Open it:** the same sketch.

**Guess first:** The number `50` is written twice, once for each side circle. How could you change both side circles by editing one line?

**Change it:**

1. Under the `main_size` line, add a new line: `side_size = 50`. In the two side-circle lines, replace `50` with `side_size`. The picture should look the same. Now change `side_size`.
2. Add one more name of your own. For example `side_colour = "navy"`, used in a new `f.fill(side_colour)` line placed before one of the side circles.
3. Change the colours and numbers at the top until the picture is yours.

**Look and choose:** Give the sketch to someone, or come back to it yourself after a break. Change only the lines above `f.background`. Make three different pictures. Point to one line that states a choice, and one line that works something out from it. Keep the picture you like with **File**, **Keep as my sketch**, and **Rename** it "circles".

**What you just did:** You made variables of your own and put the choices at the top, where a person can find them. The top lines say *what the picture is*. The lines below work out *where things go*.

> **Pause. You made** a picture controlled by names you chose. This is a good place to stop for the day.

---

## Part 3: A recipe for a mark

### Step 6 · Three flowers · 10 minutes

**You will make:** three flowers, each changed by one line.

**Open it:** [Open the three flowers in Play](https://funground-hq.github.io/play/#code=dZDdbsMgDIXveQorV0TNoiyNqmovU1FiGhSKKyBLs6efm7HupxsXCM75jm3Zni8UEpjJnwJNvgcVwQghejRgHM0Y5LWCpYILJuUOmhxNoQKNPgXM3_JFAB9TezrEFGhEWWbFWOfk9-inoW3QDuUVnqBt1gZd8-Bt_vdYztG_vc0vbx3k59SPqQq2HBDC1NG-odx1awmWTH1UevzYkCzmwSYsGMwLet4x1zZ8FYnOKlHBrxO5npmMbNs7QkEPtr8hCzp2v6Buf4fiuBzdhDfKq9dlbVbHgWZZinc).

```python
import funground as f


def flower(x, y, petal_colour, centre_colour):
    f.no_stroke()
    f.fill(petal_colour)
    f.circle(x - 20, y, 40)
    f.circle(x + 20, y, 40)
    f.circle(x, y - 20, 40)
    f.circle(x, y + 20, 40)
    f.fill(centre_colour)
    f.circle(x, y, 30)


f.size(640, 400)
f.background("white")

flower(160, 200, "tomato", "gold")
flower(320, 200, "orchid", "yellow")
flower(480, 200, "skyblue", "navy")

f.show()
```

**Guess first:** `f.circle` is written five times. How many circles will the picture have?

![Three small flowers in a row, each made of four round petals and a round centre, in different colours](images/tinkerer-3-hours-02.png)

Look at the three flowers. What is the same in all of them? What is different?

**Change it:**

1. In the line `flower(320, 200, "orchid", "yellow")`, change `"orchid"` to `"seagreen"`. Which flower changes?
2. In the first `flower` line, change `160` to `80`.
3. Change one more thing in one of the three lines.

**Look and choose:** Should the three flowers be evenly spaced, or should one stand apart? Keep one version.

**What you just did:** There are fifteen circles, and you never typed fifteen lines. Each `flower(...)` line asks for one whole flower and says where it goes and which two colours it has. Asking like this is known as calling.

### Step 7 · Change the recipe · 10 minutes

**You will make:** a new kind of flower, three at once.

**Open it:** the same sketch.

**Guess first:** Find the lines under `def flower`. They are pushed in from the left edge. The last of them is `f.circle(x, y, 30)`. If its `30` becomes `60`, how many flowers will change: one, or all three?

**Change it:**

1. Change that `30` to `60`.
2. Change all four `40`s to `25`.
3. Delete one of the four petal lines.

**Look and choose:** Which do you like better: a big centre with small petals, or the first flower? Keep your recipe.

**What you just did:** The block that starts with `def flower` is a function: a recipe with a name. Python reads the recipe and remembers it, but draws nothing until a line calls it. The lines pushed in by four spaces belong to the recipe. Change the recipe once, and every flower changes.

### Step 8 · Give the recipe a size · 12 minutes

**You will make:** big and small flowers from one recipe.

**Open it:** the same sketch, with the recipe as it was in step 6. To keep your step 7 flower, choose **File**, **Keep as my sketch** first. Then open the flowers again from the link in step 6. If your changes are still there, press **Reset**. On a phone it is in the **More (⋯)** menu.

**Guess first:** Each call says where the flower goes and what colours it has. What is missing, if you want one big flower and two small ones?

**Change it:**

1. Add `size` to the top line of the recipe:

    ```py
    def flower(x, y, size, petal_colour, centre_colour):
    ```

    Play now stops with an error that says `flower()` is `missing` something. That is expected. The recipe asks for five things, and each call still gives four.

2. Give every call a size, as its third item: `flower(160, 200, 40, "tomato", "gold")`. Use `60` for the second flower and `25` for the third. The error goes away, but the flowers look as they did. The recipe is given a size now, and does not use it yet.

3. Inside the recipe, use `size` where the fixed numbers were:

    ```py
        f.circle(x - size / 2, y, size)
        f.circle(x + size / 2, y, size)
        f.circle(x, y - size / 2, size)
        f.circle(x, y + size / 2, size)
        f.fill(centre_colour)
        f.circle(x, y, size * 0.75)
    ```

    `size / 2` means half of the size. `size * 0.75` means three quarters of it. Now the three flowers differ in size.

4. Add a fourth flower in a new place, with its own size.

If the error about something `missing` stays, one of your calls has no size yet.

<details>
<summary>Stuck? Here is the whole sketch after the changes.</summary>

[Open the flowers with sizes in Play](https://funground-hq.github.io/play/#code=hdBRb4MgEADgd3_FxSdcmWPOtkv_TEPxqETKNYi17tcPrW5rmmY8wd13B5w5nckH0J07eupcBbIFnSRJhRq0pR49u3IYOLTmCzmcMUi7V2Sp8xwUuuBxPma7BOLSuaN9Gzw1yLI5oo217G_pklDGK4vsCq9Tf3iD4ueyB7P638TEXatnZvXETA-9_9Vj9a0EXkDk23UWZ6XzMcA2peBQCpHFwEGq5jZQlva1CZhGOM_zfRNdISbMIQ10koHSuDuSraKb2UexsNGn5FVtqpENaKP4heXnAot1TLfNcLAdjtLJyzBdnLc19SxLvgE)

```python
import funground as f


def flower(x, y, size, petal_colour, centre_colour):
    f.no_stroke()
    f.fill(petal_colour)
    f.circle(x - size / 2, y, size)
    f.circle(x + size / 2, y, size)
    f.circle(x, y - size / 2, size)
    f.circle(x, y + size / 2, size)
    f.fill(centre_colour)
    f.circle(x, y, size * 0.75)


f.size(640, 400)
f.background("white")

flower(160, 200, 40, "tomato", "gold")
flower(320, 200, 60, "orchid", "yellow")
flower(480, 200, 25, "skyblue", "navy")

f.show()
```

</details>

**Look and choose:** Make one flower the leader by its size. Then make all four different sizes. Which picture do you prefer? Keep it.

**What you just did:** The names in the top line of the recipe, `x`, `y`, `size` and the two colours, are called parameters. They are blanks in the recipe. Each call fills the blanks, in the same order.

### Step 9 · Invent your own mark · 15 minutes

**You will make:** a mark of your own design, drawn at least three times. This is the first half of your finished piece.

**Open it:** [Open the mark starter in Play](https://funground-hq.github.io/play/#code=dc7RCoMgFAbge5_i0JWChGsS214mnB1LshxatPb0M5YwBjsXcvj58Px2fPgwg1mmLvhlakFFMISQFg2MWzOqMNAnh41DtC_koL3zS2A3AmlMOfkmzsEPSNmRGOscPdQRaRu0w69vWDpgyn2jtRQcpBAsBXelh08LWqy9nbFIMJc41QlWIj37UkRUXUCcEsniXGVx_SPkJQv5I_Y6vV8pI28).

```python
import funground as f


def my_mark(x, y, size, colour):
    f.no_stroke()
    f.fill(colour)
    f.circle(x, y, size)


f.size(640, 400)
f.background("white")

my_mark(160, 200, 60, "seagreen")
my_mark(320, 200, 90, "seagreen")
my_mark(480, 200, 40, "seagreen")

f.show()
```

**Guess first:** The recipe has one circle so far. Before you add anything, decide what your mark will be: an eye, a leaf, a tile, a sun, a face, or a sign that has no name. Draw it on paper in ten seconds, using only circles, ellipses and rectangles. How many shapes does it need?

**Change it:**

1. Add your shapes inside the recipe, one at a time. Place each one from `x` and `y`, and size each one from `size`, as the flower does. For example, `f.ellipse(x, y, size * 2, size)` is an ellipse twice as wide as it is tall.
2. A shape in a second colour needs its own `f.fill(...)` line before it.
3. Call your mark at least three times, with different places, sizes and colours.

**Look and choose:** Make two versions of your mark: one with a shape added, or one with a shape taken away. Which one is still clear when it is small? Keep that one with **File**, **Keep as my sketch**, and **Rename** it "my mark".

**What you just did:** You wrote your own function with parameters. What is the same every time went into the recipe. What changes each time is supplied by the call.

> **Half-way. You made** a mark of your own and drew it three times from one recipe. This is a good place to stop for the day.

---

## Part 4: Patterns

### Step 10 · A row from one line · 10 minutes

**You will make:** a row of circles drawn by a single `f.circle` line.

**Open it:** [Open the row in Play](https://funground-hq.github.io/play/#code=JY7BCoMwEETv-YrF06YVCUVtKfRbSpomuhizJYko_fpGO7d5MzBD84djBreEIfIS3qATOCFck-hrsW9VDa1SsoCXNtO_g9U6UrbVTgM_U448WdydI--xyjzrzCUWjiMQUICow2DxJu8CijZ4QK_gXLITXLuDucZQNN7iVsNFldlOyePHyCtK8QM).

```python
import funground as f

f.size(640, 400)
f.background("white")
f.no_stroke()
f.fill("tomato")

for i in range(8):
    x = 60 + i * 75
    f.circle(x, 200, 50)

f.show()
```

**Guess first:** There is one `f.circle` line. How many circles will you see?

![Eight red circles in an evenly spaced row across the middle of a white canvas](images/tinkerer-3-hours-05.png)

**Change it:**

1. Change `8` to `4`. Guess the number of circles before you look.
2. Change it to `12`. Count the circles. Where are the missing ones?

**Look and choose:** Few marks or many: which row do you like? Keep a number that fits on the canvas.

**What you just did:** `for i in range(8):` is a loop. It runs the lines pushed in below it 8 times. One drawing line made many marks.

### Step 11 · Change the spacing · 10 minutes

**You will make:** a row with a spacing you chose.

**Open it:** the same sketch, with `range(8)`.

**Guess first:** In `x = 60 + i * 75`, what does the `75` do? If it becomes `50`, will the circles be closer together or further apart?

**Change it:**

1. Change `75` to `50`, then to `90`.
2. Put `75` back. The name `i` counts the turns of the loop: 0, then 1, then 2, and so on. `*` means multiply. Work out `x` for the first four circles, then check on the picture:

    | `i` | `60 + i * 75` | `x` |
    |---|---|---|
    | 0 | 60 + 0 | 60 |
    | 1 | 60 + 75 | ? |
    | 2 | 60 + 150 | ? |
    | 3 | ? | ? |

3. Make 12 circles fit on the canvas by changing the spacing and the size.

**Look and choose:** Compare a tight row and a loose row. Which feels calm? Which feels busy? Keep one.

**What you just did:** Each time round the loop, `i` is one bigger. So the sum gives a new `x`, and each circle lands further along. Even spacing like this makes a rhythm, like a steady beat.

### Step 12 · Let the counter change more · 10 minutes

**You will make:** a row that climbs, and a row that grows.

**Open it:** the same sketch, with `range(8)` and `75`.

**Guess first:** Suppose `f.circle(x, 200, 50)` became `f.circle(x, 100 + i * 25, 50)`. What shape would the row make?

**Change it:**

1. Make that change and look.
2. Put `200` back. Now change the size: `f.circle(x, 200, 30 + i * 5)`.
3. Use both at once.

**Look and choose:** A flat row, a climbing row or a growing row: which would you use as a border? Keep it.

**What you just did:** The counter `i` can feed any number: how far across, how far down, how big. That is how a pattern can change a little with every mark.

### Step 13 · Rows of rows · 12 minutes

**You will make:** a grid of circles.

**Open it:** [Open the grid in Play](https://funground-hq.github.io/play/#code=Vc_RCoIwFAbg-z3FwautRCapYNCzxFqbDudOzIna07dZFJ27838_B44ZH-gD6Nl1Hmd3BzGBJkQXk3kq2lQ8h4pzFoObkMO7Q7OlN0FlKXV4nYLHQdG0aWMtzQKOImBkotGDxwWMAy9cp-iJnQnESSDR_qD5QJoVLtDWcNwbB2j5V7YoZckjpat_pAtpvLSKrjlsOdSc7V_0uFBGXg).

```python
import funground as f

f.size(640, 400)
f.background("white")
f.no_stroke()
f.fill("tomato")

for row in range(3):
    for col in range(6):
        x = 95 + col * 90
        y = 110 + row * 90
        f.circle(x, y, 50)

f.show()
```

**Guess first:** This sketch has a loop inside a loop. The outer loop counts 3 rows. The inner loop counts 6 columns. How many circles will there be?

![Eighteen red circles in a grid of three rows and six columns](images/tinkerer-3-hours-06.png)

**Change it:**

1. Change `range(3)` to `range(4)`. Does the fourth row fit? Change the `90` in the `y` line until it does.
2. Change the number of columns, and the `90` in the `x` line.
3. Let a counter change the size: replace `50` with `20 + col * 6`. Then try `20 + row * 15`.

**Look and choose:** Sizes that grow across, or sizes that grow downwards? Keep the grid you like.

**What you just did:** For each turn of the outer loop, the inner loop runs all the way through. So each row gets a full line of circles. The counters have the names `row` and `col` so that you can tell them apart. The lines inside the inner loop are pushed in by eight spaces.

### Step 14 · Break the pattern · 10 minutes

**You will make:** a grid with one mark that does not follow the rule.

**Open it:** your grid from step 13, with the size back at `50`. If you changed the two `90`s, use your own numbers in place of `90` below.

**Guess first:** Suppose you add these two lines after the loops and before `f.show()`, not pushed in. Will you get an extra circle, or will one red circle seem to turn gold?

```py
f.fill("gold")
f.circle(95 + 4 * 90, 110 + 1 * 90, 50)
```

**Change it:**

1. Add the lines and look. The gold circle is drawn on top of a red one, at column 4 and row 1. Counting starts at 0, so that is the fifth column and the second row.
2. Move it. Change the `4` and the `1` to choose another column and row.
3. Make it differ in another way: larger, or `"white"` so that it leaves a hole.

**Look and choose:** Where does your eye go now? Try one odd mark, then three. Which is stronger? Keep one.

**What you just did:** You made a regular pattern and then interrupted it on purpose. People look at the interruption. The two lines are not pushed in, so they are outside the loops and run once.

---

## Part 5: Put it together

### Step 15 · Your marks in a pattern · 15 minutes

**You will make:** your own mark, repeated in a row or a grid. This is the finished piece of this rung.

**Open it:** [Open the flowers in a grid in Play](https://funground-hq.github.io/play/#code=hZHRboMwDEXf-YornkKbsbBRqk7at1QMkjZqGlchCLqvX6CUDVXV_JT43Gs7jj5fyHmo1h4ctbZG2UBFUVRLBWWok471HFeORn9Ljov0pdlXZKh1HJW03snpmnxECKFSS_vGOzpJlkwZpY1hf613UGlXGcl6vIz18Yq3udmDZv2_JoBFqWea9RPNOOjyVY_umwUriHS7ScKuVDokWJELjlyIJCS-yup0WyiLu6P2Mg5CRQ6OOmgLV9qDZO_3nQUQ2v2CYgJD9PjEbhNGHhQr7MRMroFkmQhoqLpAi6_Litmdc8SezqWnOJwOZOpxsLQ5UseS6Ac). It shows how a recipe goes inside a loop. You will swap in your own mark.

```python
import funground as f


def flower(x, y, size, petal_colour, centre_colour):
    f.no_stroke()
    f.fill(petal_colour)
    f.circle(x - size / 2, y, size)
    f.circle(x + size / 2, y, size)
    f.circle(x, y - size / 2, size)
    f.circle(x, y + size / 2, size)
    f.fill(centre_colour)
    f.circle(x, y, size * 0.75)


f.size(640, 400)
f.background("white")

for row in range(3):
    for col in range(6):
        x = 95 + col * 90
        y = 110 + row * 90
        flower(x, y, 16 + col * 4, "tomato", "gold")

f.show()
```

**Guess first:** The call to `flower` is inside both loops, and its size is `16 + col * 4`. Which flowers will be the biggest: those on the left, or those on the right? Decide, then press Run.

![Flowers in a grid of three rows and six columns. They grow larger from left to right](images/tinkerer-3-hours-07.png)

**Change it:**

1. Run it and check your guess. Then choose **File**, **Keep as my sketch**, and **Rename** it "my pattern".
2. Fetch your recipe. Open "my mark" from the list of sketches. Copy your whole recipe, from `def my_mark` down to its last pushed-in line. Open "my pattern" again. Paste the recipe under the flower recipe, with an empty line between them.
3. In the loop, replace the `flower(...)` line with a call to your mark, such as `my_mark(x, y, 16 + col * 4, "seagreen")`.
4. Choose a row or a grid. Change the `range` numbers and the spacing to suit your mark.
5. Choose **File**, **Duplicate**. Play opens the copy. In the copy, let a counter change one more thing, or interrupt the pattern once, as in step 14.

**Look and choose:** You now have two versions: "my pattern", and the copy that varies or is interrupted. Open each from the list of sketches and look at both. Which one holds your eye longer?

**What you just did:** You called a function inside a loop. The loop decides how many marks there are and where they go. The recipe decides what each one looks like.

### Step 16 · Choose, keep and explain · 12 minutes

**You will make:** one kept version, and your reasons for it.

**Open it:** your two versions from step 15, one after the other, from the list of sketches.

**Guess first:** What will another person look at first in each version?

**Change it:** Show both to someone and ask what they saw first. Then make one last change to the version you prefer. Only one.

**Look and choose:** Choose one version as your finished piece. Finish these sentences aloud, or write them down:

- "In my recipe I put ___, because it is the same every time. I left ___ to change each time."
- "The loop draws ___ marks. I chose that number because ___."
- "I broke the pattern at ___, because ___." Or: "I kept the pattern regular, because ___."

**What you just did:** You explained your choices. A person who can say why they chose something can also change their mind on purpose.

---

**You made:** a family of marks of your own design, set out in a pattern, and a kept sketch of it.

**You can now:** name your numbers, write a recipe for a mark and call it with different sizes and colours, repeat it with a loop, and say why your pattern looks the way it does.

**Next:** [Maker · 3 days](maker-3-days.md). You will make a poster of your own, with your mark, a pattern and words on it.
