---
robots: noindex
search:
  exclude: true
title: "Creative coding · 3 weeks · a story you tell in pictures"
---

> **Preview on the test site only.** A draft for the founder's review. Not tried with learners, and not on the real site. [All course drafts](../../index.md).

# Creative coding · 3 weeks · a story you tell in pictures

## Week 2 · Every page, with words

**This week you will make:** the first edition of your book (its first finished version): a cover, every page of your storyboard, the words, and page numbers, in one PDF.

**You need:** the same as in [week 1](week-1.md): a computer, Play, your "my story" sketch, your storyboard, and your note from step 16.

**Keeping your work:** at the end of every sitting, **File**, **Download .py**. Type in one Play tab only.

**Time:** three sittings of 65, 75 and 70 minutes.

**To add a page,** make the three moves from step 14: write its recipe, add `f.new_page()` and its call to the book above the save line, and put it on your desk below the save line.

---

## Sitting 4 · The pages in between · 65 minutes

### Step 17 · Mend one thing · 10 minutes

**You will make:** one fix, from your note.

**Open it:** "my story", and the note.

**Guess first:** Which page recipe holds the lines you need to change?

**Change it:** If your note names a picture, fix that picture now. If it names something for the words to say, keep it for sitting 5, and use this time on the page you like least.

**Look and choose:** Open "my story week 1" from the list of sketches and look at the same page. Do not type in it. Open "my story" again. Is the new version better? Keep it or undo it.

**What you just did:** You changed one thing because of what a reader told you.

### Step 18 · A page in between · 15 minutes

**You will make:** the page for the box that follows your beginning.

**Open it:** "my story".

**Guess first:** To put a new page between two others, which lines decide where it goes: the recipe, or the call?

**Change it:**

1. Write the page recipe. It can sit anywhere among the other recipes.
2. In the book, put a new `f.new_page()` and the call between the two pages where it belongs.
3. Put the page on your desk and arrange it.
4. Try a different order. Move one call, with the `f.new_page()` above it, to another place in the book. Download the PDF and look. Then move it back.

**Look and choose:** Read your pictures in order. Does the new page lead from the page before it to the page after it?

**What you just did:** The order of the book is the order of the calls above the save line. Move a call, and the page moves.

### Step 19 · Come close, go far · 15 minutes

**You will make:** a page where your hero is very near, or very far away.

**Open it:** "my story".

**Guess first:** At size 300, the whole hero will not fit in the picture square. Does it need to?

**Change it:**

1. Choose the next empty box on your storyboard and add its page.
2. Try the hero very large, with part of it off the edge of the page. Then try it very small, in a wide empty place.
3. A hero that reaches down into the white band is fine for now. The words will cover that part in sitting 5.

**Look and choose:** Put your pages on the desk in order. If the hero is the same size on every page, the book feels flat. Choose which page is your close one, and which is your far one.

**What you just did:** Size says how near something is. A change of size from page to page gives a book rhythm, like the rhythm of a row in Tinkerer. [Creative practice, lesson 5](https://funground-hq.github.io/course/05_rhythm_variation/) has more about rhythm.

### Step 20 · The pages that are left · 15 minutes

**You will make:** a page for every box of your storyboard.

**Open it:** "my story".

**Guess first:** When the book is whole, how many page recipes will it have? How many `f.new_page()` lines?

**Change it:** Add each page that is left, one at a time, with the three moves. If more than two are left, join two boxes into one page, or give this step a sitting of its own. If none is left, improve your weakest page.

**Look and choose:** For each new page, try the hero in two places before you keep one.

**What you just did:** You built the rest of the book with moves you already know.

### Step 21 · Flip through · 10 minutes

**You will make:** a book of pictures, checked.

**Open it:** the PDF, downloaded again.

**Guess first:** On which page is your hero most likely to look wrong?

**Change it:** Go through the pages and check three things.

1. Every hero is drawn by a call to its recipe, never by loose shapes typed into a page.
2. Every colour comes from a name at the top.
3. The ground is in the same place on every page, unless you moved it on purpose.

**Look and choose:** Which page looks least like the others? Fix it, or decide that it should be different and say why. Then **File**, **Download .py**.

**What you just did:** Your hero looks the same everywhere because it is written in one place.

---

## Sitting 5 · Words · 75 minutes

### Step 22 · Words on paper · 10 minutes

**You will make:** the words for every page, on paper.

**Open it:** your storyboard.

**Guess first:** How many words will fit in the band under a picture: 10, 25 or 60?

**Change it:**

1. For each page, write one or two sentences. Stay under 20 words a page.
2. Read each page aloud. Cross out what the picture already shows. Keep what a picture cannot show: a name, a sound, a thought, what someone says.
3. Choose your language. Letters for English and Hindi are built in.

**Look and choose:** Write one page in two ways: once telling it (Dot is sad.), and once with someone speaking ('Too high,' says Dot.). Which sounds better aloud? Use that way where it fits.

**What you just did:** In a picture book, the picture and the words share the work. Each says what the other cannot.

### Step 23 · Words that turn at the edge · 15 minutes

**You will make:** a few lines of words inside a box.

**Open it:** [Open the words try-out in Play](https://funground-hq.github.io/play/#code=PU_LasMwELz7KwadZEhN8yj02n_oPcjxyhJxd4O0xmm_vpIMgdXAaIbZ2fjzkKTwK89JVp7gMnzX-SHHP7Lm68P0hYzudt91a7YQldovyzVrkjvZynxcFmtmFzmPkqQ5Et3Uvh9Q5nLaoe9e3nEpsc2n9NRr23j8fPFRntZ8B8oElwhZHU9vkbFJmvKAovw2IVABFeQgG-prBuiaGE6hgUDTTBAPhxKKklPTytkOTBuWyDSY0q42rHC-7DVrou27fw).

```python
import funground as f

f.size("A5")
f.background("white")
f.no_stroke()
f.fill("gainsboro")
f.rect(0, 0, 420, 420)

f.fill("black")
f.text_size(18)
f.text_box("These are stand-in words. They are here to show how words turn at the edge of a box and start a new line.", 40, 440, 340)

f.show()
```

**Guess first:** In Maker, long words ran off the edge of your poster. Here the last number, `340`, is the width of a box. What will happen at its edge?

**Change it:**

1. Run it. The words turn and start a new line.
2. Change `340` to `200`. Then put it back.
3. Change `f.text_size(18)` to `26`.
4. Type the words of one of your own pages between the quotation marks.

**Look and choose:** Try sizes `16`, `18` and `22` with the words of your longest page. Which can you read from arm's length, and still fits in the band?

**What you just did:** `f.text_box` draws words inside a box and starts a new line at its edge. Its three numbers are the left side, the top and the width. As in Maker, other scripts, such as Gujarati or Tamil, come out as empty boxes. The guide has a section on [other scripts](https://funground-hq.github.io/guide/06_text/#telugu-tamil-bengali-and-other-scripts), for funground on a computer. In Play you can leave a page without words and write them by hand after printing.

### Step 24 · The words that did not fit · 10 minutes

**You will make:** a warning, in red, when a page has too many words.

**Open it:** the same try-out.

**Guess first:** The band has room for four lines. If the box has a bottom, what happens to a fifth line?

**Change it:**

1. Replace the `f.text_box` line with three lines. Keep your own words where the dots are:

    ```py
    rest = f.text_box("...", 40, 440, 340, 100)
    f.fill("red")
    f.text(rest, 40, 545)
    ```

    The new fourth number, `100`, is the height of the box.
2. Change `100` to `40`. The words that no longer fit appear in red. If yours fill only one line, try `20`.
3. Put `100` back. Make your words longer until the red comes back.

![One line of black words in the band, and the words that did not fit below it in red](images/words-left-over.png)

**Look and choose:** How many words fit at the size you chose? Write that number on your storyboard.

**What you just did:** `f.text_box` gives back the words that did not fit. Writing `rest =` in front gives them a name. You drew them in red as a warning. When everything fits, `rest` is empty and nothing red is drawn. The guide explains this under [Several lines and text boxes](https://funground-hq.github.io/guide/06_text/#several-lines-and-text-boxes).

### Step 25 · One recipe for the words · 15 minutes

**You will make:** the words of your first page, in a design that every page will share.

**Open it:** "my story".

**Guess first:** Every page needs the same band, and letters of the same size in the same place. Where should those lines live, so that you write them once?

**Change it:**

1. In a recipe. Write it under your other recipes:

    ```py
    def words(message):
        f.fill(paper)
        f.rect(0, 420, 420, 175)
        f.fill(ink)
        f.text_size(18)
        rest = f.text_box(message, 40, 440, 340, 100)
        f.fill("red")
        f.text(rest, 40, 545)
    ```

    Its first two lines paint the band clean, so nothing from the picture reaches into the words.
2. As the last line of your first page recipe, call it with that page's words: `words("Dot sees a block.")`, with your own words.
3. Use the text size you chose in step 23.

**Look and choose:** Try the words lower (`460` in place of `440`). Try a narrower box with more space each side (`60` and `300` in place of `40` and `340`). Keep one design. It is now the design of every page.

**What you just did:** A design shared by every page is a recipe. Change it once, and all the pages follow.

### Step 26 · Words on every page · 15 minutes

**You will make:** your whole story in words, with no red.

**Open it:** "my story".

**Guess first:** Which of your pages has too many words?

**Change it:**

1. Add a `words(...)` call as the last line of every page recipe.
2. Put each page on your desk. Where red shows, cut words, or move a sentence to the next page.
3. A page may have no words at all. Call `words("")` there, so the band is still painted clean.
4. When someone speaks, put single marks round what they say: `words("'Too high,' says Dot.")`. A double mark inside the words would end the message early and give an error.

**Look and choose:** For your longest page there are two ways: cut words there, or make the letters smaller in the whole book. Try both. Cutting is nearly always better.

**What you just did:** You fitted the words to the pages, and you did it by cutting.

### Step 27 · Read it aloud · 10 minutes

**You will make:** one sentence, improved.

**Open it:** the PDF, downloaded again.

**Guess first:** Which sentence will be hardest to say aloud?

**Change it:** Read the whole book aloud, slowly, turning the pages. Mark each place where you trip.

**Look and choose:** Rewrite the worst sentence in two ways. Keep the one that is easier to say. Then **File**, **Download .py**.

**What you just did:** You tested the words in the way they will be used. A picture book is read aloud.

---

## Sitting 6 · Numbers, a cover and a first edition · 70 minutes

### Step 28 · Page numbers · 10 minutes

**You will make:** a number at the foot of every story page.

**Open it:** "my story".

**Guess first:** `f.text` draws words. If you give it a number with no quotation marks, will it draw the number?

**Change it:**

1. Write a recipe:

    ```py
    def page_number(number):
        f.fill(ink)
        f.text_size(12)
        f.text_align("center")
        f.text(number, 210, 568)
    ```

2. As the last line of each page recipe, call it with that page's number: `page_number(1)`, `page_number(2)`, and so on.
3. Download the PDF. Look at the numbers. Then look at the words on page 2 and after. Something else has changed. The next step finds out why.

**Look and choose:** A number in the middle, or in a corner (`f.text_align("right")` with `380` in place of `210`)? Keep one.

**What you just did:** `f.text` draws numbers too. You type each number by hand, so if you move a page, change its number.

### Step 29 · What carries over · 10 minutes

**You will make:** words that stay the way you chose.

**Open it:** "my story".

**Guess first:** Only the number recipe has an `f.text_align` line. So why did the words on the next page move?

**Change it:**

1. A setting stays until a later line changes it, even on the next page. Page 1's number set `f.text_align`. Page 2's words were drawn next.
2. In the `words` recipe, add `f.text_align("left")` on the line above `rest = ...`.
3. Now try `"center"` there instead.

**Look and choose:** Words from the left, or centred words? This time it is your choice and not an accident.

**What you just did:** Settings such as `f.text_align`, text size and fill colour carry over from line to line and from page to page. A recipe that sets what it needs looks the same wherever it is called.

### Step 30 · A cover · 15 minutes

**You will make:** the front of your book.

**Open it:** "my story".

**Guess first:** Your cover will have a title in big, bold letters. Which other page might turn bold?

**Change it:**

1. Write a recipe, with your own title and your own hero call:

    ```py
    def cover():
        f.background(sky)
        hero(210, 230, 220, 0)
        f.fill(ink)
        f.text_align("center")
        f.text_style("bold")
        f.text_size(36)
        f.text_box("DOT AND THE BLOCK", 40, 420, 340)
    ```

2. Make it the first page of the book: `cover()`, then `f.new_page()`, above your first page's call.
3. Put your first story page on the desk. Its words are bold. Add `f.text_style("normal")` to the `words` recipe, above the `f.text_align` line.
4. Add a smaller line at the end of `cover`: `f.text_style("normal")`, `f.text_size(16)`, then `f.text("by ...", 210, 540)` with a nickname.

**Look and choose:** A cover makes a promise about the story. Try the hero large and whole. Then try showing only a part of it, as a hint. Keep one. [Creative practice, lesson 7](https://funground-hq.github.io/course/07_cover/) is about covers.

**What you just did:** A cover is one more page recipe, placed first in the book. It has no number.

### Step 31 · The last page · 10 minutes

**You will make:** a page that closes the book.

**Open it:** "my story".

**Guess first:** What should a reader see after your ending: nothing, "The end", or something small that makes them smile?

**Change it:** Write a recipe such as `the_end`, with a background, a few centred words, and perhaps your hero, very small. Add it as the last page of the book.

**Look and choose:** Download the PDF and look at it with the last page, then without (put a `#` before its two lines in the book). Keep the better one.

Stuck? [Open the stand-in book in Play](https://funground-hq.github.io/play/#code=nVVNb9swDL37VxDaxdnSLLGdLC2wQ7cOGLChvfQe-EOOhThSIClLvV8_SrKSqHW6dUEgSyRFPj6SNtvuhNRQ7_laij2vIFdQR9Eu31EJn4EcGqYpiRjfmFPR5uWGRGrTmdM6Z1wVQgoS9ZdRqFj7i0oSRVFFa2ioFPHTGLoxKPabjqEVYjO6iQB_9YSLldJSbGg86iU1a9uYVGy7lnlHvLRksmzpmZ_A3GJ9bgofbCh4b-3xMZ0keB2uTufZ-LRPRz3gohXl5jzSX7AiMf4saakxcB_hI5zHsyfHgMPvou2QT3ToYxTIrmMyTOpCbCxDEHs6BvxniVsCU-f1uXWaePvZdOoxHYSsVLylSuXrU_ovmfZOspOTT_NL3Gj6pFcm83i2DGW6w3IRLuQ2b0mgylu25jFpaa17haRKY4_1-kI8eZgIwIAwS5r5dM47StIqcB4bV-7WPJsfy4GuVny_LaiM3SPMfzihZAh1SbnGMQhiOpdjSGYm7GLpw5YCJ2awC44VtnNk7yWpWQzd01fJvozDc16ItiIv80kXgcywTO4eHuH2_g4ev3-DLz8fvv4gPeOJY_xfS-oICwLEJAelc15dMY4bITviGcqmQWHQSmpPUz85du9mNp0aYuam-h6QZW1pxNe4LIzKKVyPkzuhQVGqIHc-Jj3a8z6YBRh2UhQt3b4dxez6dRiHnGsFWuDrQYPgwPQEHhvqvAIzKgENWzdDGJMAo26wFy4jtDUbQjj38mQYovWrhuKnQXyKjftmfqzcQlicWrsPfi8OYAAgC8iM9qwMIck8ErQ6BzI8Vf89Ohd7O8nC3jYlRBi-pZOlbel6Yo3J7RxdRO9cSvi1ugGKb4LOZjQGnAfMn8qofz_gNU4PK6PEw_lIDGiOjTqg6xtkQGMZC-VHIi3s_BfC3nYrO6iTXVW7BPqyqFJSym_s3lyHTuwhl9QUcsP4Gu1egWP8N-IQj6I_) to see every recipe in place. It is not a story to copy.

![The six pages of the stand-in book: a cover, four story pages with words and numbers, and The end](images/stand-in-book.png)

**What you just did:** You gave the book its own beginning and end, apart from the story's.

### Step 32 · Check every page · 15 minutes

**You will make:** a list of what is wrong, and the two worst things fixed.

**Open it:** the PDF, downloaded again.

**Guess first:** How many problems will you find: none, three or ten?

**Change it:** Go through every page with this list.

1. Is the hero the same hero?
2. Are there any red words?
3. Are the numbers in order?
4. Can the words be read from arm's length?
5. Does the band hide anything the picture needs?
6. Are there full names, addresses, school names or phone numbers anywhere? Take them out.

**Look and choose:** Choose the two worst problems and fix them. Write the others down for week 3.

**What you just did:** You checked the book as a reader, page by page, before calling it an edition.

### Step 33 · First edition · 10 minutes

**You will make:** your first edition, and a first reading.

**Open it:** "my story".

**Guess first:** At which page will a listener lean closer?

**Change it:**

1. Download the PDF. This is your first edition.
2. Choose **File**, **Duplicate**. **Rename** the copy "my story edition 1" and leave it as it is. Open "my story" again and choose **File**, **Download .py**.
3. Read the book to someone, a younger child if you can. Watch their face.

**Look and choose:** Where did they lean closer? Where did they look away? Write both down for week 3.

**What you just did:** You finished a whole book and read it to its first listener.

---

**You made:** the first edition of your book: a cover, every page with its picture, words and number, and a last page, in one PDF.

**You can now:** add a page anywhere in a book, set words in a box and see when they do not fit, give every page one shared design, and explain why a setting carries over to the next page.

**Next:** [Week 3](week-3.md). You will improve the book, make one moment move, and choose how your story goes out into the world.
