---
title: Your sketchbook on GitHub
---

# Your sketchbook on GitHub

Play keeps your sketches in this browser. A **sketchbook** keeps them on GitHub instead: in a repository of your own,
where you can open them on any computer, share them with a link and see every version you saved.

You need a GitHub account. GitHub's rules say you must be **13 or older** to have one. If you are younger, keep your
sketches in Play (they stay in this browser) or download them from the **File** menu.

There are two ways to use a sketchbook. Both use the same repository, so you can mix them.

| | In Play | In github.dev |
|---|---|---|
| Where you write | this site's Play page | GitHub's own editor, in the browser |
| How you save | **File** → **Save to sketchbook** | **Source Control** → **Commit & Push** |
| What you install | nothing | the funground extension, once |

## 1. Make your own sketchbook

1. Sign in to GitHub.
2. Open the [funground sketchbook](https://github.com/funground-hq/sketchbook) and press **Use this template**, then
   **Create a new repository**.
3. Give it a name, such as `sketchbook`. A **public** repository lets you share a sketch with a link. A **private** one
   only you can see.

Your sketchbook has a `sketches` folder with a few sketches to start from, such as `first_sketch.py`.

## 2. Use it from Play

### Sign in

Open the **File** menu in [Play](index.md) and choose **Sign in to GitHub**. GitHub asks whether to let *funground-play*
know who you are. Say yes, and GitHub sends you back to Play with your sketch as you left it. The File menu now says
**Signed in as** your GitHub name, and has two more items: **Open from sketchbook…** and **Save to sketchbook**.

### Connect your sketchbook, the first time

Signing in tells Play who you are. It does not yet let Play see any of your repositories. The first time you choose
**Open from sketchbook…**, Play says *Your sketchbook is not connected yet* and gives a link: **Connect your
sketchbook**.

1. Follow the link. GitHub asks where to install *funground-play*.
2. Choose **Only select repositories** and pick your sketchbook. Play can then read and save that one repository, and
   no other.
3. Come back to Play and choose **Open from sketchbook…** again.

You do this once. To connect another sketchbook later, follow the same link again and add it.

### Open a sketch

**File** → **Open from sketchbook…** lists the `.py` files in your sketchbook's `sketches` folder. Choose one and it
opens in Play. If you have connected more than one sketchbook, choose which one at the top. Play remembers your choice.

### Save a sketch

**File** → **Save to sketchbook** saves the sketch you are looking at into the `sketches` folder, named after the sketch
(*My bouncing ball* becomes `sketches/my_bouncing_ball.py`). A sketch you opened from your sketchbook is saved back to
the same file. Every save is a new version on GitHub, with a message such as *Save My bouncing ball from Play*, so
nothing you saved before is lost.

If the file on GitHub has changed since you opened it (perhaps you edited it in github.dev), Play asks before saving
over it. Say no, and your sketchbook stays as it was.

Play saves the file you are looking at. A sketch with more than one file is saved one file at a time.

### Sign out

Choose **Signed in as … · Sign out** in the File menu. Closing the tab signs you out too.

## 3. Use it in github.dev

On your sketchbook's page on GitHub, press the **.** key (full stop). The page becomes github.dev, GitHub's own editor
in the browser. The first time, it offers the **funground** extension: press **Install**, and choose **Trust Publisher
& Install** for *Funground HQ*. Open a sketch from `sketches` and press **Ctrl** + **Enter** (**Cmd** + **Enter** on a
Mac) to run it beside your code.

To save, open **Source Control** (the branch icon on the left), write a few words about what you changed, and press
**Commit & Push**. The sketchbook's own page tells you more.

## What is kept, and where

- **Your sketches** are in your own repository on GitHub. funground does not keep a copy.
- **Your sign-in** stays in this browser tab only, and is gone when you close the tab or sign out. Play never sees
  your GitHub password: you type it on GitHub's own page.
- **Your sketchbook's name** is remembered in this browser, so Play opens the same one next time.
- **What Play can reach** is only the repositories you connected. To take that away, open GitHub's **Settings** →
  **Applications** → **Installed GitHub Apps**, and configure or uninstall *funground-play*.
- **Your sketches run** in a separate, sandboxed website, so a sketch can never use your GitHub sign-in.

## When something goes wrong

| Play says | What to do |
|---|---|
| Your sketchbook is not connected yet | Follow **Connect your sketchbook** (section 2) |
| There is no sketches folder in … | Make a folder called `sketches` in that repository, or save a sketch there first |
| Your GitHub sign-in ran out. Please sign in again. | Choose **Sign in to GitHub** again |
| GitHub did not sign you in. Please try again. | Try again. If it keeps happening, sign out of GitHub and back in |
| GitHub would not let this sketch be saved (…) | Check that the sketchbook is connected, and that you may write to it |
