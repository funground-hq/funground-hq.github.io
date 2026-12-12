---
title: Word games
---

# Word games: how close are two words?

A machine can measure how close two words are in meaning. To the machine, each word is a list of 300 numbers. Two
words used in the same kind of sentence get similar numbers. Their closeness is one sum, the same sum a neuron does in
[Lemon or orange?](lemon-or-orange/dot-product.md): multiply the numbers in pairs and add them up. It is about 0 for
words with nothing in common, and 1 for the same word.

These four games are built on that one number. In each game you play first, and then the machine plays the same move
and shows you its numbers, so you can check it. Sometimes it is clever, and sometimes it is odd. Both teach you
something about how a machine "knows" what words mean: only from how people use them.

**Best on a computer.** The first time you open a game, Play downloads the word numbers (0.6 MB, and 6 MB more for One
clue). After that they are kept, and the game starts at once.

## One clue

Twelve words are on the board. Three are yours, and one is a trap. Type **one clue word**. The machine picks the three
board words closest to your clue. You get a point for each of your words it picks, but if it picks the trap, you lose
the round. After the round, the bars show how close each word was to your clue, and the game explains a word the
machine missed.

<a class="md-button md-button--primary" href="../../../play/?example=projects-12_one_clue">Play One clue</a>

## Odd one out

Four words, and one does not belong. Pick it. Then the machine picks: for each word, it takes the average closeness
to the other three, and leaves out the word with the lowest. Four bars show those averages. Some words have two
meanings, like *bat*. Watch what the machine does with them.

<a class="md-button md-button--primary" href="../../../play/?example=projects-13_odd_one_out">Play Odd one out</a>

## Meaning dials

A word appears, such as *kettle*. Place it on a chart: cold to hot across, safe to dangerous up. Then the machine
places it, and an arrow shows how far apart you were. Ten words make a round, and a lower score is better. With an
Arduino Uno, two knobs and a button can move your marker.

<a class="md-button md-button--primary" href="../../../play/?example=projects-14_meaning_dials">Play Meaning dials</a>

## Meaning steps

Get from a start word to a target word, one step at a time. At each step you see the five words closest to the word
you stand on, each with its closeness, and you pick one. Can you get there in as few steps as the machine's shortest
route?

<a class="md-button md-button--primary" href="../../../play/?example=projects-15_meaning_steps">Play Meaning steps</a>

## Change a game

Each game is a Python sketch you can read and change in Play. The closeness is a few lines of plain Python, in the
file `meaning.py` beside the games. Each game's "Make it yours" list gives you ideas, such as adding your own board
to One clue.

## Credits

The word numbers are from ConceptNet Numberbatch 19.08, by Luminoso Technologies, Inc., under the
[Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) licence (CC BY-SA 4.0).
This data contains semantic vectors from ConceptNet Numberbatch, by Luminoso Technologies, Inc. The games use a changed
copy: only the words of the games, each number rounded to a whole number from -127 to 127. That copy is under
CC BY-SA 4.0 too.

The words a player may type in One clue were chosen with the help of FrequencyWords, by Hermit Dave (CC BY-SA 4.0),
a list of how often words are used. Only the choice of words comes from it.

The games, their boards and their word lists were written for funground.
