---
title: Machine learning and AI
---

# Machine learning and AI

This path is about how machines learn. You find out the curious way: use a model, try to fool it, then
build one yourself.

**At the end you can** say what a model is, why it is sometimes wrong, and how a machine learns from
examples. You will have built a small learning machine yourself, first by hand and then in Python.

**You tinker with** a model. First you change the examples you show it, and watch its guesses change. Then
you turn the three knobs of a small machine you build by hand, until it sorts lemons from oranges.

**It is for you if** you are curious about AI. You need no maths beyond multiplying and adding, and no
programming experience for the first two parts. The Python part is easier after
[Learn to code](../code.md) lessons 1 to 11.

**You need** a browser. Chrome works best. The first part uses a camera and a microphone. It still works
without them, on photos.

**Be fair.** Ask before you point the camera at someone, and never use a guess to judge a person. See
[Safety and responsibility](../../safety.md).

<p class="fg-pathbar" data-pathbar></p>

## 1. Meet a model

Use five models that are already trained, then try to make them fail. Each step is one sketch that you run in
your browser. Start with [what this part is about](meet-a-model.md).

- [See a body as points](meet-a-model.md#1-see-a-body-as-points){ data-step="ml/meet-1" } · Level 1 · 5 minutes
- [Follow your finger](meet-a-model.md#2-follow-your-finger){ data-step="ml/meet-2" } · Level 1 · 5 minutes
- [Say a colour](meet-a-model.md#3-say-a-colour){ data-step="ml/meet-3" } · Level 1 · 5 minutes
- [Name that sound](meet-a-model.md#4-name-that-sound){ data-step="ml/meet-4" } · Level 1 · 5 minutes
- [Teach by example](meet-a-model.md#5-teach-by-example){ data-step="ml/meet-5" } · Level 1 · 10 minutes
- [Break it](meet-a-model.md#6-break-it){ data-step="ml/meet-6" } · Level 2 · 15 minutes

## 2. Doodle cards: how a machine names your drawing

A card says "Draw a ladder". A machine has 20 seconds to name your drawing. Here you find out how. Each step is one page with
something to draw on, and takes about 3 to 5 minutes. Play the game first, then do the steps in order. Start with [the problem](doodle-cards/index.md).

- [Step 0: Play the game](doodle-cards/game.md){ data-step="ml/doodle-game" } · Level 1 · three levels of cards, best on a computer
- [Step 1: What the model sees](doodle-cards/what-it-sees.md){ data-step="ml/doodle-what-it-sees" } · Level 1 · a drawing becomes 784 numbers
- [Step 2: Fifteen scores, one guess](doodle-cards/scores.md){ data-step="ml/doodle-scores" } · Level 1 · the model's real scores
- [Step 3: Words the pen knows](doodle-cards/words-the-pen-knows.md){ data-step="ml/doodle-words" } · Level 2 · a network plus plain code: how many, how big, what colour
- [Step 4: Shapes plus rules](doodle-cards/shapes-and-rules.md){ data-step="ml/doodle-shapes" } · Level 2 · a network names the shapes, rules name the whole

## 3. Lemon or orange? A machine that sorts

A basket holds 10 lemons and 10 oranges. Each fruit is two numbers: its size and its colour. You build a
machine that reads those two numbers and says which fruit it is. Every step is one page with something to
operate, and takes a few minutes. Do them in order. Step 1 comes first because you may have used it already in "Teach by example". Start with [the problem](lemon-or-orange/index.md).

- [Step 0: You against two machines](lemon-or-orange/game.md){ data-step="ml/lemon-game" } · Level 1 · a game: play first, best on a computer
- [Step 1: Sort by remembering the examples](lemon-or-orange/nearest-neighbour.md){ data-step="ml/lemon-nearest-neighbour" } · Level 1 · nearest neighbour
- [Step 2: One score from two numbers](lemon-or-orange/dot-product.md){ data-step="ml/lemon-dot-product" } · Level 1 · the dot product
- [Step 3: Build a neuron by hand](lemon-or-orange/perceptron.md){ data-step="ml/lemon-perceptron" } · Level 1 · the perceptron
- [Step 4: Let the machine find its own knobs](lemon-or-orange/gradient-descent.md){ data-step="ml/lemon-gradient-descent" } · Level 2 · gradient descent
- [Step 5: Write the same neuron in Python](lemon-or-orange/python.md){ data-step="ml/lemon-python" } · Level 2 · a short program you run in Play
- [Step 6: Many neurons working together](lemon-or-orange/network.md){ data-step="ml/lemon-network" } · Level 3 · a neural network and backpropagation

## 4. Remembering, in Python

Step 1 sorts by remembering the examples. Here is the same idea in a sketch you can run and change.

- [The same idea in Python: teach with numbers](../../gallery/models/12_teach_with_numbers.md){ data-step="ml/numbers" } · Level 3 · a sketch that turns a pose into seven numbers and finds the nearest one it was taught

## 5. Machines that make

Steps 1 to 6 built machines that sort. These three build machines that make new things. They are look and play pages: the main text needs no maths, and the maths sits in boxes for whoever wants it.

- [Step 7: Make new fruit](lemon-or-orange/new-fruit.md){ data-step="ml/lemon-new-fruit" } · Level 2 · a Gaussian mixture model
- [Step 8: Make new words, one letter at a time](lemon-or-orange/new-words.md){ data-step="ml/lemon-new-words" } · Level 2 · how a chatbot builds its answer
- [Step 9: A chart the machine draws itself](lemon-or-orange/picture-map.md){ data-step="ml/lemon-picture-map" } · Level 3 · a variational autoencoder

## 6. Build with a model

Now use a model in a sketch of your own. These are complete sketches to read, run and change.

- [Body as instrument](../../gallery/models/11_body_as_instrument.md){ data-step="ml/build-instrument" } · Level 2 · your hand plays the notes of a raga
- [Mirror puppet](../../gallery/models/15_mirror_puppet.md){ data-step="ml/build-puppet" } · Level 3 · a drawing on paper copies your moves
- [Models: bodies, hands, words and sounds](../../guide/20_models.md){ data-step="ml/guide-20" } · Level 2 · the guide chapter, with every model and how to use it in your code

## The words on this path

| Word | What it means here |
|---|---|
| model | A program that learnt its rules from examples. Nobody wrote the rules by hand |
| example | One thing the machine learns from, together with its right answer |
| label | The right answer that goes with an example, such as "lemon" or "thumbs up" |
| score | A number the machine works out. In "Lemon or orange?" it is what a fruit's two numbers add up to. In the camera sketches it says how sure the model is |
| weight | How much one input counts. A big weight for colour means colour matters a lot |
| cutoff | The score above which the neuron says "orange". Other books call it the threshold, or use a number called the bias that does the same job |
| training | Changing the weights and the cutoff a little at a time, so that the machine gets fewer examples wrong |
| error | How wrong the machine is on its examples, as one number |
| step size | How big each change is during training. Other books call it the learning rate |
| pixel | One small square of a picture. The doodle model reads a picture that is 28 pixels wide and 28 tall |
| rule | A step written in plain code, with no learning: for example, a triangle above a square is a house |
| nearest neighbour | Sorting a new thing by finding the stored examples that are closest to it |

## Where next

- To put a model on a small board, see [Talk to a board](../board.md).
- To draw and animate more, see [Creative coding](../creative.md).
- Outside this site, Google's Teachable Machine lets you teach a picture, sound or pose model in the browser.
  It is a good side trip after "Teach by example".
