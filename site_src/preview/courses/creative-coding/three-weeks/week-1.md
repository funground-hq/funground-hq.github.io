---
robots: noindex
search:
  exclude: true
title: "Creative coding · 3 weeks · a story you tell in pictures"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Creative coding · 3 weeks · a story you tell in pictures

## Week 1 · Your hero, and the story in three pictures

**In three weeks you will make:** a small story of your own, told in pages. Each page has a picture made of shapes and a few words. You finish with a book you can print, a story that moves, or both.

**The brief:** Tell a small story that is yours. Someone wants something, something gets in the way, and it ends the way you decide.

**What is fixed:** upright pages of one size: a cover, then 4 to 8 story pages. On each page, a picture in the top square and words in the band (a strip) below it. A hero built from shapes by one recipe. **What is yours:** the story, who is in it, where it happens, the colours, the words and the ending. There is no story here to copy. The only example is a grey dot and a black block, called the stand-in. It is dull on purpose: it only shows where lines of code go.

**This week you will make:** your hero and its world in code, and your story in three pictures without words: the beginning, the problem and the ending.

**You need:** a computer, because there is a lot of typing. A browser (Play is made for Chrome), nothing to install, no account. Paper and a pencil. Someone to show your pages to at the end of each week. A printer is optional, in week 3. Do [Maker · 3 days](../maker-3-days.md) first. For learners of 12 and over; if you are younger, do it with an adult.

**Keeping your work:** as in Maker, Play keeps your sketches in this one browser. Three weeks is long for one browser to hold your only copy, so at the end of every sitting choose **File**, **Download .py**. **File**, **Open file** brings a sketch back. Type in one Play tab only.

**Time:** nine sittings, three in each week, of 60 to 75 minutes. Take up to 90 if you like. This week: 65, 65 and 70 minutes. In every step, say your guess before you type: Play runs your sketch again a moment after you stop.

---

## Sitting 1 · Find your story and your hero · 65 minutes

### Step 1 · A small story · 15 minutes

**You will make:** your story in five sentences or fewer, on paper.

**Open it:** paper and a pencil.

**Guess first:** Think of a picture book you liked when you were small. How many things happen in it?

**Change it:**

1. Choose a hero: an animal, a thing, a shape, or a creature you invent. Not a real person.
2. Finish three sentences. "My hero wants ___." "But ___." "In the end ___."
3. Add one or two sentences in between, if the story needs them.

If nothing comes, start from something near you: a kite on a roof, one lost chappal, the last ladoo, a puddle after rain, a power cut, a ball over the wall. These are places to start, not stories.

**Look and choose:** Write the three sentences again for a different hero. Choose the story you want to spend three weeks with. The ending is yours: happy, funny, sad, or left open.

**What you just did:** You found the parts of a story: a hero who wants something, a problem, and an ending. A small story is enough.

### Step 2 · A storyboard · 15 minutes

**You will make:** your story as 4 to 8 small boxes on paper.

**Open it:** a sheet of paper. Fold it in half three times and open it again. You have eight boxes. Turn it so the boxes are upright, like your pages.

**Guess first:** How many pages does your story need? Say a number from 4 to 8.

**Change it:**

1. In each box, draw one moment of the story with stick figures. One box is one page. Leave boxes empty if you need fewer.
2. Draw a line across each box, a little below the middle. The picture goes above it, the words below.
3. Under each line, write a few words about what happens. They are notes, not the final words.
4. Put a star on three boxes: the beginning, the problem and the ending.

**Look and choose:** Cover one box with your thumb. Does the story still make sense? If it does, you may not need that page. Five or six pages are plenty.

**What you just did:** You decided what goes on each page before writing any code. A plan drawn as boxes is called a storyboard.

### Step 3 · Your hero from shapes · 10 minutes

**You will make:** two drawings of your hero, and one chosen.

**Open it:** paper.

**Guess first:** Your hero will be on every page, sometimes large and sometimes tiny. How many shapes can it have and still be clear when it is tiny?

**Change it:** Draw your hero using only circles, ellipses and rectangles, as you did for your mark in Tinkerer. Aim for 4 to 8 shapes. Then draw a second version, with a different body or fewer parts.

**Look and choose:** Hold the paper at arm's length. Which hero can you still recognise? Choose it. Beside it, write the one thing that makes it this hero and no other: its ears, its hat, its single eye.

**What you just did:** You designed a character that is simple enough to draw again and again.

### Step 4 · Build your hero · 15 minutes

**You will make:** your hero in code, on a page.

**Open it:** [Open the hero starter in Play](https://funground-hq.github.io/play/#code=TY7RCoMwDEXf-xWhTy2ITNn2sLd9yai11aI2I6049_WrdYIhhORwuTdueiNFsLPvCGffggpgGWOtsdAbQvEpYC0guK-RDwapbOnxFSLhYIT8E-vGUfDWTR2plR9UO9KjOTskY1tum-DPW9LZslF62JMFX3oXTabnhMO9U86HBgmzgoyO4lJA6mu9j-SeP66rdOdR3TeYEntchGQ_). Then **File**, **Keep as my sketch**, and **Rename** it "my story". You will work in this sketch for three weeks.

```python
import funground as f


def hero(x, y, size):
    f.no_stroke()
    f.fill("dimgray")
    f.circle(x, y, size)


f.size("A5")
f.background("white")
f.no_stroke()
f.fill("gainsboro")
f.rect(0, 0, 420, 420)

hero(210, 210, 160)

f.show()
```

**Guess first:** The size is given as `"A5"`, not as two numbers. Will the page be wide or tall?

![An upright page: a pale grey square with a dark grey circle in it, and a white band below](images/hero-starter.png)

**Change it:**

1. Run it. A5 is an upright page, 420 across and 595 down: half a sheet of printer paper. The grey square is where your pictures go. The white band below it is for words.
2. Add your shapes inside the `hero` recipe, one at a time. Place each one from `x` and `y`, and size each one from `size`, as in [Tinkerer step 9](../tinkerer-3-hours.md#part-3-a-recipe-for-a-mark). For example, an ear: `f.circle(x - size * 0.4, y - size * 0.5, size * 0.3)`.
3. A part in another colour needs its own `f.fill(...)` line before it.

**Look and choose:** Compare the screen with your drawing. Change the size of one part until the hero looks right. Keep the drawing.

**What you just did:** `f.size("A5")` makes a page in a paper size that has a name. Your hero is a recipe, so every page will draw it from the same lines.

### Step 5 · Near, far, and still itself · 10 minutes

**You will make:** your hero three times: near, far, and in between.

**Open it:** "my story".

**Guess first:** At size 30, which part of your hero will be hardest to see?

**Change it:**

1. Under the first call, add two more: `hero(90, 330, 60)` and `hero(330, 120, 30)`.
2. If a part stays big when the hero is small, or drifts away from it, that part has a fixed number in the recipe. Change it to use `size`.
3. Change the three places and sizes to your own.

**Look and choose:** A big hero looks near. A small one looks far away. Is the small one still your hero? If not, make its special part bigger in the recipe, or take one part away. Then **File**, **Download .py**.

**What you just did:** You tested that one recipe keeps your hero the same at every size. That is how it will look the same on every page.

---

## Sitting 2 · A cast and a place · 65 minutes

### Step 6 · A blank for what changes · 15 minutes

**You will make:** a hero that can change in one way you choose.

**Open it:** the stand-in first. [Open the looking dot in Play](https://funground-hq.github.io/play/#code=ZY_dDoIwDIXv9xQNV5sOAqgxeueTGH42WIDVbBDEp3dMCRh30a1fz05b1T3Q9CAHXRkcdAmZBUkIKYWEWhikTw4TB6tegkOL2LArAXdkpPFue4ONoOxLpGpbGpSqq0w2BQstlClasfH5lY-16sWfGPa-Gez8D3fFUeoMIFzzhK_vA3Mjy2jOaXA7OTsZ5VnRfHaiQZUpbXM06CrEr5UmMYfEh9SFMGEbnl4WHm_x8bxgp57b1ThSRt4).

```python
import funground as f


def hero(x, y, size, look):
    f.no_stroke()
    f.fill("dimgray")
    f.circle(x, y, size)
    f.fill("white")
    f.circle(x + look * size * 0.2, y - size * 0.1, size * 0.3)


f.size("A5")
f.background("gainsboro")

hero(210, 110, 120, -1)
hero(210, 290, 120, 0)
hero(210, 470, 120, 1)

f.show()
```

**Guess first:** The three calls differ only in their last number: `-1`, `0` and `1`. What will be different about the three dots?

![Three grey dots, each with a white eye: one looks left, one straight ahead, one right](images/looking-dot.png)

**Change it:**

1. Run it. The blank called `look` moves the eye: `-1` is left, `0` is the middle, `1` is right. Try `0.5`, then `2`.
2. Now your own hero. What changes about it in your story? Where it looks, how wide its mouth opens, how high its tail is, how long its ears are. Choose one thing.
3. Open "my story" from the list of sketches. Add a blank for that thing to the top line of your recipe, as the stand-in adds `look`.
4. Give every call a value for it. Until you do, Play shows an error with the word `missing`, as in Tinkerer step 8.
5. Use the blank in one shape line. The stand-in multiplies: `look * size * 0.2` is how far its eye moves.

**Look and choose:** Call your hero with three different values. Which values will your story need? Write them on your storyboard.

**What you just did:** What is the same about your hero on every page is in the recipe. What changes in the story is a blank. Decide your blanks now: adding one later means changing every call.

### Step 7 · Someone or something else · 15 minutes

**You will make:** a second recipe: another character, or a thing your story needs.

**Open it:** "my story".

**Guess first:** If the hero's call comes after the other recipe's call, which of the two is drawn in front?

**Change it:**

1. Look at your storyboard. What else is in the pictures: a friend, a tree, a wall, a kite, a door? Choose the one that matters most.
2. Write a new recipe under the hero recipe, with an empty line between them. Give it its own name, and `x`, `y` and `size`. Keep the shape of the stand-in's block: a top line that starts with `def` and ends with `:`, then lines pushed in by four spaces.

    ```py
    def block(x, y, size):
        f.no_stroke()
        f.fill("black")
        f.rect(x - size / 2, y - size / 2, size, size)
    ```

    Yours has your own shapes. You can also paste in "my mark" from Tinkerer.
3. Call it once before the hero's call. Then move the call to after the hero's.

**Look and choose:** Which should be in front? Keep that order.

**What you just did:** A sketch can hold several recipes. Later calls are drawn on top, so the order of the calls decides who is in front.

> **If you need a point** for a roof, a beak or a mountain: `f.triangle(110, 320, 210, 120, 310, 320)` draws a triangle from its three corners. The guide shows it under [More shapes](https://funground-hq.github.io/guide/03_shapes/#more-shapes).

### Step 8 · The place · 10 minutes

**You will make:** the place where your story happens, as a recipe.

**Open it:** "my story".

**Guess first:** A place is the whole picture. It has no position and no size to fill in. So what goes between the brackets, `(` and `)`, of its recipe?

**Change it:**

1. Nothing goes there. Write this under your other recipes:

    ```py
    def place():
        f.background("white")
        f.no_stroke()
        f.fill("gainsboro")
        f.rect(0, 0, 420, 420)
        f.fill("silver")
        f.rect(0, 320, 420, 100)
    ```

2. Near the bottom of the sketch, delete the four lines from `f.background("white")` to `f.rect(0, 0, 420, 420)`. Write `place()` there.
3. Make it your place. The second rectangle is the ground. Add one or two shapes: a sun, a far hill, a window. Keep the place plain, because it is behind everything on every page.

**Look and choose:** High ground or low ground? In the ground line, try `250` with `170` in place of `320` with `100`. Then try `370` with `50`. Keep one.

**What you just did:** A recipe can have no blanks. Its brackets stay, with nothing in them: `place()`.

### Step 9 · Colours named once · 10 minutes

**You will make:** your colours as names at the top of the sketch.

**Open it:** "my story".

**Guess first:** In Maker, `paper`, `ink` and `accent` were used in lines at the bottom of the sketch. Will a name from the top also work inside a recipe?

**Change it:**

1. Under the `import` line, write names for your colours:

    ```py
    paper = "white"
    ink = "black"
    sky = "gainsboro"
    ground = "silver"
    ```

2. Use them in `place`: `f.background(paper)`, `f.fill(sky)` and `f.fill(ground)`. It works. A name made at the top can be used inside every recipe. (`ink` is for the words, in week 2.)
3. Give the names your colours. Add a name for your hero's colour and use it in the hero recipe. Four to six colours are enough for a whole book. The guide's [colour chapter](https://funground-hq.github.io/guide/04_colour/) has more names.

**Look and choose:** Try a second set of colours by changing only the top lines. Day or evening? Warm or cold? Keep the set that fits the feeling of your story.

**What you just did:** You put every colour of the book in one place. Change one line there, and every page will change.

### Step 10 · The first picture · 15 minutes

**You will make:** the picture for your first starred box.

**Open it:** "my story", with your storyboard beside it.

**Guess first:** A page is a place with a hero and things in it. Could a page be a recipe too?

**Change it:**

1. It can. Delete your test calls near the bottom. Write a page recipe under the other recipes:

    ```py
    def page_start():
        place()
        block(300, 250, 140)
        hero(80, 290, 60, 1)
    ```

    Put your own calls inside it. Give it a name that says what happens, such as `page_kite_flies`. A name has no spaces.
2. The bottom of the sketch is now three lines:

    ```py
    f.size("A5")

    page_start()

    f.show()
    ```

3. Move and size the hero and the thing until the picture matches your first starred box.

**Look and choose:** Try the hero large and near, then small and far. Which is the better beginning? Keep it. Then **File**, **Download .py**.

Stuck? [Open the stand-in at this point in Play](https://funground-hq.github.io/play/#code=hVHbToQwEH3vV0z6BIrIsrtGTXzwS0yBAk27lLSsK3690wsubGIkpO1Mz8w5PSNOozYTtOehM_o8NMAstISMbOQG3oBeejFxSsQgXVQpVktKrJxd1DEx2EobTUksxqQV6pMbSghpeAs9Nzr5ymDOwIpvnoHSWqavBPBr80F_2MloyZM0ZlqhVEIbceoMm-mSrYWpFV_12cC91lso3HsquPN43Iq8xHJ4uMa77Hrep1FwpXQt10z_aEVjltjwekLiyPAIaz4fBQeC_sA2op_YcOGo0N3g5PZRf3DjGDbcRQb4H8qwbKCh6y16Xy74XVH8amIdRzpmpkVYVOnPwZ99gTXl0RUeIpGf9LNLv-Dy5K5cxzZ3703o-xGnSda9_V2vL0lKfgA) to see where each part goes.

**What you just did:** You made a recipe out of other recipes. One line, `page_start()`, now draws a whole page.

---

## Sitting 3 · Three pages · 70 minutes

### Step 11 · A second page · 15 minutes

**You will make:** the picture for the problem, on a page of its own.

**Open it:** "my story".

**Guess first:** Suppose you call two page recipes, one straight after the other. Will you see both pictures, or one?

**Change it:**

1. Write a second page recipe, for your second starred box, such as `page_problem`. Start it with `place()`.
2. Call it under the first call, so that `page_problem()` follows `page_start()`. You see one picture. The second was painted over the first, on the same page.
3. Put `f.new_page()` on a line between the two calls.
4. Arrange the problem picture. Where is the hero now, and which way does it look?

**Look and choose:** The screen still shows only the problem picture. Is the first picture kept this time, or lost? Say your guess. The next step finds out.

**What you just did:** `f.new_page()` ends the page you are on and starts an empty one of the same size. Play shows the last page.

### Step 12 · One file with every page · 10 minutes

**You will make:** your two pages in one file.

**Open it:** "my story".

**Guess first:** In Maker, `f.save` wrote one picture. With two pages, will it write one file or two?

**Change it:**

1. On the line above `f.show()`, add `f.save("my_story.pdf")`.
2. Run. Play lists the file with a **Download** link in **Output**. Download it and open it.
3. Scroll through it. Both pages are there, in order.

**Look and choose:** Look at page 1 and then page 2. Is it the same hero? What changed between the pages?

**What you just did:** One `f.save` with a name that ends in `.pdf` writes every page into one file. If Play becomes slow while you type, put a `#` before the save line, and take it away when you want the file.

### Step 13 · Look at any page · 10 minutes

**You will make:** a way to put any page on the screen.

**Open it:** "my story".

**Guess first:** The save line has already written the file. If you draw one more page after the save line, will that page be in the file?

**Change it:**

1. Between the save line and `f.show()`, add:

    ```py
    # on the screen: the page you are working on
    f.new_page()
    page_start()
    ```

2. Run. Your first picture is on the screen. Download the file again. It still has two pages.
3. In those lines, change `page_start()` to `page_problem()`.

**Look and choose:** Go from one page to the other this way, twice. Change one thing in the first picture that makes the second a bigger surprise.

**What you just did:** The lines above the save line are the book. The lines below it are your desk. The page on your desk is on the screen, and it is not in the file.

### Step 14 · The ending · 15 minutes

**You will make:** the picture for your last starred box.

**Open it:** "my story".

**Guess first:** How will a reader know, from the picture alone, that the story has ended?

**Change it:**

1. Write a third page recipe, such as `page_end`.
2. Add it to the book: above the save line, one more `f.new_page()` and then your call.
3. Put it on your desk: change the call below the save line.
4. Arrange the picture. An ending can show what the hero wanted, or what it got instead.

**Look and choose:** Make the ending differ from the beginning in one strong way: where the hero is, its size, the value of its blank, or what is beside it. Try two ways and keep one.

<details>
<summary>Stuck? Here is the bottom of the stand-in at this point. It is not a story to copy.</summary>

```py
f.size("A5")

# the book: every page, in order
page_start()
f.new_page()
page_problem()
f.new_page()
page_end()

f.save("my_story.pdf")

# on the screen: the page you are working on
f.new_page()
page_problem()

f.show()
```

[Open the whole stand-in with three pages in Play](https://funground-hq.github.io/play/#code=lZLdboMwDIXv8xQWu6Eb6-jftFXaxZ5kCmBoBI2RoevY088JsJVq3dSqgtjY5ztxYvY1cQv5wRZMB5uBbiBXqtY1MrxAcNyZFgNlbOmipNJpGaim7FxUaGObhJgCNTRLsjHVO3KglMowhx0yhR8RdBE05hMjqIjK2VaB_PK5pbemZSoxnA2Z3FRVGGRmX7DugjGbGk4rPNGZlHuv56Vw51Fw6-vlFc-X0g73P_Ei-lmvZoPhpKK0PCX941UGM8aMaSvggfAApzwf9RPo_fe0WuYpgiMjken2k5xu6gJbjmHCjiOQ_3rZPyalvep59Wo51i_i-NuTLlBwmtvR2ODSr_v5rGLpWW5c43oA-ZN-culneTy6TxPFmimpcH-95uL5sijKpK4W9PnFZhD0-87n7lTC4HUjd07dQLtDSOT6bAHlMnceFoGxQJwhq9MRSa_F45tLSTDd6i_fvGMP1O8C3HeiQ9zN6yzv0WQ9vUkZ0W792jVCRwfQjHAkLo0tpO5PsiPs6BjO1Bc)

![Three pages: a grey dot far from a black block, then beside it, then on top of it](images/stand-in-three-pages.png)

</details>

**What you just did:** You added a page in three moves: a recipe, two lines in the book, and a look on your desk. Every later page is added in the same way.

### Step 15 · Same and different · 10 minutes

**You will make:** three pictures that read as one story.

**Open it:** "my story". Put each page on your desk in turn.

**Guess first:** Between one page and the next, how many things should change?

**Change it:**

1. Check what stays the same on all three pages: the hero's shapes and colours, the place, the ground.
2. For each page, say in a few words what changed since the page before: "it moved closer", "it looks up".
3. If two pages are nearly alike, change one of them more: move the hero, resize it, or change its blank.

**Look and choose:** Can you find the hero on each page within one second? Fix the page where you cannot.

**What you just did:** A reader follows a story by what stays the same, and notices what happens by what changes.

### Step 16 · Show it without words · 10 minutes

**You will make:** a showing of your three pages, and one note.

**Open it:** the PDF, downloaded again.

**Guess first:** Which part of your story will pictures alone not manage to tell?

**Change it:** Show someone the three pages, in order. Say nothing. Ask them to tell you the story.

**Look and choose:** What did they get right? What did they miss? Write one note: a picture to fix, or something the words must say. Then choose **File**, **Duplicate**. Play opens the copy. **Rename** the copy "my story week 1" and leave it as it is. Open "my story" again, and choose **File**, **Download .py**.

**What you just did:** You tested your pictures on a reader before adding any words.

---

**You made:** a hero, a place and a second character or thing, each drawn by its own recipe, and your story in three pictures, saved as one PDF.

**You can now:** plan a story as a storyboard, keep a character the same from page to page, make a document with several pages, and put any page on the screen while you work on it.

**Next:** [Week 2](week-2.md). You will add the pages in between, the words, page numbers and a cover.
