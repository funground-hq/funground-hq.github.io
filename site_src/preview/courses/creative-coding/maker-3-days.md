---
robots: noindex
search:
  exclude: true
title: "Creative coding · Maker · 3 days"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../index.md).

# Creative coding · Maker · 3 days

**You will make:** a poster of your own, saved as a picture you can print or send.

**The brief:** Make a poster that says something about you, without you having to explain it.

"About you" is wide: something you like, a place, a wish, a team, an event at your school, or a person you invent. You never have to give real personal details. A nickname or a made-up subject is fine.

**What is fixed:** one page made with code, in three colours, with one main picture that people see first. You will also try a pattern and a few words on it, and keep each one only if it helps. **What is yours:** the subject, what each part is, how big it is, where it goes, and what you leave out. There is no finished poster to copy. You start from plain shapes.

**You need:** a computer is easier than a phone. A browser (Play is made for Chrome), nothing to install, no account. Paper and a pencil. Someone to show it to on day 3. A printer is optional. Do [Tinkerer · 3 hours](tinkerer-3-hours.md) first, in the same browser, so your kept sketches are there. For learners of 12 and over; if you are younger, do it with an adult.

**Keeping your work:** Play keeps sketches in this one browser. On a computer you share, also choose **File**, **Download .py** at the end of each day. **File**, **Open file** brings a sketch back. Type in one Play tab only. If your Tinkerer sketches are gone, you can still do every step with plain shapes.

**Time:** three sittings, one a day: about 65, 75 and 60 minutes. Take up to 90 if you like.

---

## Day 1 · Decide and arrange · 65 minutes

### Step 1 · What will it say? · 15 minutes

**You will make:** one sentence, one mood word and a short list, on paper.

**Open it:** paper and a pencil.

**Guess first:** Think of a poster you walked past this week. What do you remember of it? Was it one thing, or many?

**Change it:**

1. Choose your subject.
2. Write one sentence: "My poster says ___."
3. Choose a mood word: calm, loud, playful, serious, mysterious, or your own.
4. Write what someone should notice first, and what they should find second.

**Look and choose:** Write a second sentence, for a different subject. Choose one of the two.

**What you just did:** You set your intention before writing any code, as in step 1 of Tinkerer.

### Step 2 · You have tried these before · 15 minutes

**You will make:** a list of three or four things you already know that this poster will use.

**Open it:** Play, and your kept sketches under "My sketches".

**Guess first:** Before you open an old sketch, say what its code does. Then open it and check.

| You have made | Where | On a poster it could be |
|---|---|---|
| One shape that stands out | [Curious](curious-30-minutes.md) | The main picture |
| Five shapes that fit a word | [Tinkerer, step 1](tinkerer-3-hours.md#part-1-arrange) | The layout |
| Names for colours and sizes | [Steps 2 to 5](tinkerer-3-hours.md#part-2-names-for-your-numbers) | Your three colours |
| Your own mark, with a size | [Steps 8 and 9](tinkerer-3-hours.md#part-3-a-recipe-for-a-mark) | The main picture, or the pattern |
| A row, and a grid | [Steps 10 to 13](tinkerer-3-hours.md#part-4-patterns) | A border, or a background |
| A pattern broken on purpose | [Step 14](tinkerer-3-hours.md#part-4-patterns) | The place people look |

**Change it:** Run two of your old sketches. Tick three or four rows that you want to use. You do not need them all.

**Look and choose:** Beside each tick, write what it will be on your poster. If you have forgotten how one works, its link takes you back.

**What you just did:** You chose your tools from things you have already tried.

### Step 3 · A rough page · 10 minutes

**You will make:** a first arrangement of plain grey shapes.

**Open it:** [Open the rough page in Play](https://funground-hq.github.io/play/#code=PZDBbsMgDEDvfIWVXsgWVShLuqo_U1FiEqsEIkMabV9faKtYwgfj9zCmeQmcwK5-5LD6AXQEK4Q9RvpH2Z1VA6dO1blw0-b-7pHVNlHCqlR9uMbE4Y6yFuIAaUKYNXlYyKSVMXdYck5WA80j678XY4iNQ9l2Wd72JZUXPvSiU0L2OxjJPZALFxgIspq1H1Ge64uAHPbIaJLsFHzn6y_o2waK-OdUzq7dAg9xl95c_sxrlg_cQK9UAXP6LcPkBUxhk7V4Ag). The circle stands for your main picture, the squares for your pattern, and the black bar for your words.

```python
import funground as f

f.size(480, 640)
f.background("white")
f.no_stroke()

# the main picture
f.fill("dimgray")
f.circle(240, 250, 240)

# the pattern
f.fill("silver")
for i in range(8):
    f.rect(40 + i * 52, 40, 36, 36)

# the words
f.fill("black")
f.rect(40, 500, 400, 70)

f.show()
```

![A tall white page with a row of small grey squares at the top, a large grey circle in the middle and a black bar near the bottom](images/maker-3-days-01.png)

**Guess first:** Three lines start with `#`. What will they draw?

**Change it:** They draw nothing. Now change only numbers: move the circle, change its size, move the bar.

**Look and choose:** Draw the result small on your paper: a box with a circle, a bar and some squares.

**What you just did:** A line that starts with `#` is a note for people. Python skips it. Notes mark out the parts of a longer sketch.

### Step 4 · Two more roughs, then choose · 15 minutes

**You will make:** three small drawings, and one chosen.

**Open it:** the same sketch.

**Guess first:** Which will suit your mood word: the main picture in the middle, or to one side?

**Change it:** Make two more arrangements. Draw each one small on your paper. Some to try:

1. The main picture small and to one side, with empty space around it.
2. The bar large and high, the main picture below it.
3. The pattern down one edge: `f.rect(40, 40 + i * 52, 36, 36)`.

**Look and choose:** What do you notice first in each drawing? Is there enough empty space? Choose one that is not the page you started from, and write one line saying why. Set the sketch to it, then **File**, **Keep as my sketch**, and **Rename** it "rough".

**What you just did:** You tried the big decisions quickly, with plain shapes, before spending time on details. Designers call these roughs.

### Step 5 · Plan tomorrow · 10 minutes

**You will make:** a plan, beside your chosen drawing.

**Open it:** your paper.

**Guess first:** Which part will be hardest to build tomorrow?

**Change it:** Write:

1. Main picture: your own mark drawn large, or one or two shapes?
2. Pattern: a row or a grid, made of what, and where?
3. Words: the exact words. Five or fewer, and perhaps a smaller second line. Leave out full names, addresses and phone numbers. Leave out your school's name too, unless the poster will only be shown in person.
4. Three colours: one for the paper, one for the main things (the ink), one to stand out (the accent).

**Look and choose:** Is anything fighting with the main picture? If so, cross one thing out.

**What you just did:** You planned before the code. Tomorrow you may change the plan where you find something better.

---

## Day 2 · Build it · 75 minutes

### Step 6 · The page and its three colours · 10 minutes

**You will make:** an empty page in your colours.

**Open it:** [Open the poster starter in Play](https://funground-hq.github.io/play/#code=TY9BasMwEEX3OsXgbmQIwXVCCIGcpSjyuBKWZ4Q0rmhPX8neZDmPz_t__Bo5CcwbfSfeaAKTYVYqmogJntAV5wU75Wlp1ysYu3TKWIskDQivRrhTaj5n_4f6eh9OcLsOfQWvmj2ketc1RvyVJfGCulfqA6QwCGaBiSU_YMKAgiAOM0LwhBmKQ4Jf3sCZHwTrOCNVz-xD0HVUc1qfbEA9DrX6Mrb-vX6PHEvfU_f3VJ3weW59sBpPEL2VLWHD44GjEcFEjVwOUjhNef_XcdG9-gc). Then **File**, **Keep as my sketch**, and **Rename** it "poster".

```python
import funground as f

paper = "white"
ink = "black"
accent = "tomato"

f.size(480, 640)
f.background(paper)
f.no_stroke()

# two test dots: delete these lines when you have chosen
f.fill(ink)
f.circle(200, 320, 60)
f.fill(accent)
f.circle(280, 320, 60)

# 1. the main picture

# 2. the pattern

# 3. the words

f.show()
```

**Guess first:** If `paper` and `ink` were the same colour, what would you see?

**Change it:**

1. Set `paper`, `ink` and `accent` to your three colours. Names you have met: white, black, navy, skyblue, seagreen, gold, tomato, orchid, silver. The guide's [colour chapter](https://funground-hq.github.io/guide/04_colour/) has more.
2. Check that both dots show clearly on the paper.
3. If your rough is wide, swap the two numbers in `f.size`.

**Look and choose:** Swap the `paper` and `accent` colours. Which way round fits your mood word? Keep it, then delete the test-dot lines.

**What you just did:** You gave each colour a job. Three colours with clear jobs are easier to control than ten.

### Step 7 · The main picture · 15 minutes

**You will make:** the one thing people see first.

**Open it:** your "poster" sketch. Work under `# 1. the main picture`.

**Guess first:** In Tinkerer your mark was drawn at sizes from 16 to 90. At size 200, will every part of it grow?

**Change it:**

1. To use your own mark, open "my mark" from the list of sketches and copy its recipe. Open "poster" again and paste the recipe under the `import` line. Call it once under the note, large: `my_mark(240, 260, 200, accent)`. For plain shapes, write `f.fill(accent)` and one or two shape lines.
2. If part of your mark stayed small, that part has a fixed number in the recipe. Change it to use `size`, as in [Tinkerer step 8](tinkerer-3-hours.md#part-3-a-recipe-for-a-mark).
3. Move it and size it to match your rough.

**Look and choose:** Half close your eyes. Is the main picture what you see? Try it larger and smaller, and keep one.

**What you just did:** You used a recipe from an old sketch in a new one, at a new size.

### Step 8 · The pattern · 15 minutes

**You will make:** a row or a grid of small marks.

**Open it:** the same sketch. Work under `# 2. the pattern`.

**Guess first:** How many marks will your pattern need to reach across the page?

**Change it:**

1. Start from a loop you know. For example:

    ```py
    f.fill(ink)
    for i in range(8):
        f.rect(40 + i * 52, 40, 36, 36)
    ```

2. Put your own mark in the loop if you like: `my_mark(40 + i * 52, 60, 14, ink)`.
3. Change how many, how far apart, how big, and where.

**Look and choose:** Let the counter change one thing, or break the pattern once. Keep the version that suits your mood word.

**What you just did:** You fitted a pattern to a page of a new shape, by changing its count and spacing.

### Step 9 · With and without · 10 minutes

**You will make:** a pattern that supports the main picture.

**Open it:** the same sketch.

**Guess first:** Suppose every pattern line started with `#`. What would the poster show?

**Change it:** Put a `#` at the start of each pattern line, the pushed-in lines too, and run. Play may show an error until every one of those lines has its `#`. Then take the `#` marks away and run again.

**Look and choose:** Does the pattern help the main picture, or fight it? If it fights, make it smaller, fewer, or closer to the paper colour. You may also leave it switched off.

**What you just did:** You compared "with" and "without" by switching lines off with `#`, deleting nothing.

### Step 10 · Words on the canvas · 15 minutes

**You will make:** your words on your poster.

**Open it:** [Open the words try-out in Play](https://funground-hq.github.io/play/#code=y8wtyC8qUUgrzUsvyi_NS1FILFZI4-JK0yvOrErVMLEw0FEwMzHQBAokJSZnQ9RoKJVnZJakKmmC1KVl5uRoKCXlAGWVQMpKUitK4iGaDWB8DaVI_9AghXD_IJdgJR0FE6ChQJPB2osz8ss1NLkA). Try things here, then copy them into your poster.

```python
import funground as f

f.size(480, 640)
f.background("white")

f.fill("black")
f.text_size(40)
f.text("YOUR WORDS", 40, 480)

f.show()
```

**Guess first:** The words are drawn at `40, 480`. Is that point the middle of the words, or one of their corners?

**Change it:**

1. Type your own words between the quotation marks. The point is their top-left corner.
2. Change `f.text_size(40)` to `80`. Do the words still fit? Words do not move to a new line. They run off the edge.
3. Centre them. Add `f.text_align("center")` above the `f.text` line, and change `40` to `240`, half of the page's width. The point is now the middle of the words. In code this word is spelt `center`; `centre` gives an error.
4. Add a smaller second line: `f.text_size(20)`, then another `f.text(...)` lower down.
5. For thick letters, put `f.text_style("bold")` before the large line and `f.text_style("normal")` before the small one.

Copy your text lines. Open "poster" from the list of sketches and paste them under `# 3. the words`, with `f.fill(ink)` before them.

**Look and choose:** What is read first: the words, or the main picture? Decide which you want, and change sizes until it happens. One word can be enough.

**What you just did:** `f.text` draws words at a place, in the fill colour. `f.text_size` sets how big the letters are. `f.text_align` says which point of the words your two numbers mean. Letters for English and Hindi are built in. Other scripts, such as Gujarati, are not built in yet and come out as empty boxes. The guide's [text chapter](https://funground-hq.github.io/guide/06_text/) has more.

### Step 11 · Step back · 10 minutes

**You will make:** version 1 of your poster, kept.

**Open it:** your "poster" sketch, with your paper rough beside it.

**Guess first:** Yesterday you guessed which part would be hardest. Were you right?

**Change it:** Fix one thing that is plainly wrong, such as words that run off the page.

**Look and choose:** Write down one thing that still bothers you, and leave it for tomorrow. Choose **File**, **Duplicate**. Play opens the copy. **Rename** the copy "poster 1" and leave it as it is. Tomorrow you work in "poster".

**What you just did:** You finished a first version and stopped.

---

## Day 3 · Compare, save and show · 60 minutes

### Step 12 · Fresh eyes · 10 minutes

**You will make:** a list of up to three things to try.

**Open it:** your "poster" sketch.

**Guess first:** What will a person see in the first three seconds?

**Change it:** Show someone the poster for three seconds, then hide it. Ask what they saw. If nobody is near, look away and look back.

**Look and choose:** Is that what you wanted noticed first? Can the words be read? Is anything fighting? Would it be better with one thing removed? Choose up to three things to try.

**What you just did:** You tested your poster against the sentence you wrote on day 1.

### Step 13 · One change at a time · 15 minutes

**You will make:** version 2.

**Open it:** your "poster" sketch. To compare, open "poster 1" from the list of sketches, look, and open "poster" again. Do not type in "poster 1".

**Guess first:** Before each change, say what you expect it to do.

**Change it:** Try your three things, one at a time. If you have fewer, use these:

1. Change the size of the main picture.
2. Swap two of your three colours.
3. Switch one thing off with `#`.

**Look and choose:** After each change, compare with "poster 1". Keep the change or undo it.

**What you just did:** You changed one thing at a time, so you know which change made the difference.

### Step 14 · Choose · 10 minutes

**You will make:** your final poster.

**Open it:** "poster" and "poster 1", one after the other, from the list of sketches.

**Guess first:** Which version would a stranger choose?

**Change it:** Decide: version 1 or version 2? Open the one you prefer, and delete lines you switched off and no longer want.

**Look and choose:** Write one line saying why you chose yours. Keep both sketches.

**What you just did:** You kept the version you turned down. It shows how you decided.

### Step 15 · Save the picture · 10 minutes

**You will make:** your poster as a file.

**Open it:** the version you chose.

**Guess first:** Play keeps your code in this browser. Is your picture a file yet?

**Change it:**

1. It is not. Press **Save picture** under the picture. On a phone it is in the **More (⋯)** menu. Play saves a PNG file: a picture you can send or print.
2. You can also save from the code. Add `f.save("my_poster.png")` on the line above `f.show()`. When the sketch runs, Play lists the file with a **Download** link in **Output**.
3. For printing, change `.png` to `.pdf`. A PDF stays sharp at any size.
4. Keep the code too: **File**, **Download .py**.

[This small sketch](https://funground-hq.github.io/play/#code=y8wtyC8qUUgrzUsvyi_NS1FILFZI4-JK0yvOrErVMLEw0FEwMzHQBAokJSZnQ9RoKJVnZJakKoFE0zJzcjSUknKAkmB-SWpFSTxErwGMr6EU7BjmquDrqqSjYAI00NgAKAWyIrEsVUMptzK-IL-4JLVIryAvHWxGcUZ-uYYmFwA) shows the saving line in place:

```python
import funground as f

f.size(480, 640)
f.background("white")
f.fill("black")
f.text_size(40)
f.text("SAVE ME", 40, 300)

f.save("my_poster.png")
f.show()
```

**Look and choose:** Open the saved file. Does it look the same as in Play? Choose what you will use: the PNG to send, or the PDF to print.

**What you just did:** You turned a picture on the screen into a file. The guide's [saving chapter](https://funground-hq.github.io/guide/13_saving_your_work/) explains more.

### Step 16 · Show it and say how it works · 15 minutes

**You will make:** a showing of your poster.

**Open it:** the saved picture and your sketch, side by side.

**Guess first:** What will they ask you?

**Change it:** Show the poster, then say four things:

1. What you wanted noticed first.
2. One choice you made, and the version you turned down.
3. One part of the code that is yours. Change a number in it while they watch.
4. What you would add with more time.

**Look and choose:** Decide where the poster goes: on a wall, to a friend, or kept for yourself.

**What you just did:** You showed your work and explained how your code makes it.

Before you send it on or post it online, read [Sharing your work](https://funground-hq.github.io/safety/#sharing-your-work). A poster that goes online should have no full names, addresses, school names, phone numbers or photos of people, in its words or in its code. If your poster names your school, show it in person only.

---

**You made:** a poster of your own, as a picture file, with the sketch that draws it and an earlier version.

**You can now:** plan a piece before coding it, build it in parts, put words on the canvas, compare versions, save your work, and say how your code makes the picture.

**Next:** [3 weeks · a story you tell in pictures](three-weeks/week-1.md). You tell a small story of your own in pages, as a book you can print, a story that moves, or both. It is a draft, like this page. If you would rather stay with posters, [Creative practice with funground, lesson 8](https://funground-hq.github.io/course/08_poster_systems/) turns one poster into a family of posters.
