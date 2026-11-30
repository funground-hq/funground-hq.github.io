---
title: How machines learn
---

# How machines learn

**At the end you can** say what a model is, why it is sometimes wrong, and how a machine learns from
examples. You will have built a small learning machine yourself, first by hand and then in Python.

**It is for you if** you are curious about AI. You need no maths beyond multiplying and adding, and no
programming experience for the first two parts.

**You need** a browser. Chrome works best. The first part uses a camera and a microphone. It still works
without them, on photos.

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

## 2. Lemon or orange? A machine that sorts

A basket holds 10 lemons and 10 oranges. Each fruit is two numbers: its size and its colour. You build a
machine that reads those two numbers and says which fruit it is. Every step is one page with something to
operate, and takes a few minutes. Do them in order. Start with [the problem](lemon-or-orange/index.html).

- [Step 1: One score from two numbers](lemon-or-orange/step1-dot-product.html){ data-step="ml/lemon-1" } · Level 1 · the dot product
- [Step 2: Build a neuron by hand](lemon-or-orange/step2-perceptron.html){ data-step="ml/lemon-2" } · Level 1 · the perceptron
- [Step 3: Let the machine find its own knobs](lemon-or-orange/step3-gradient-descent.html){ data-step="ml/lemon-3" } · Level 2 · gradient descent
- [Step 4: Write the same neuron in Python](lemon-or-orange/step4-python.html){ data-step="ml/lemon-4" } · Level 2 · a short program you run on the page
- [Step 5: Many neurons working together](lemon-or-orange/step5-network.html){ data-step="ml/lemon-5" } · Level 3 · a neural network and backpropagation

## 3. Another way to sort

No knobs and no training this time. The machine keeps every example and lets the closest ones vote. You have
met this already: "Teach by example" in part 1 works the same way.

- [Step 6: Sort by remembering the examples](lemon-or-orange/step6-nearest-neighbour.html){ data-step="ml/lemon-6" } · Level 2 · nearest neighbour
- [The same idea in Python: teach with numbers](../../gallery/models/12_teach_with_numbers.md){ data-step="ml/numbers" } · Level 3 · a sketch that turns a pose into seven numbers and finds the nearest one it was taught

## 4. Machines that make

Steps 1 to 6 built machines that sort. These three build machines that make new things.

- [Step 7: Make new fruit](lemon-or-orange/step7-new-fruit.html){ data-step="ml/lemon-7" } · Level 2 · a Gaussian mixture model
- [Step 8: Make new words, one letter at a time](lemon-or-orange/step8-new-words.html){ data-step="ml/lemon-8" } · Level 2 · how a chatbot builds its answer
- [Step 9: A chart the machine draws itself](lemon-or-orange/step9-picture-map.html){ data-step="ml/lemon-9" } · Level 3 · a variational autoencoder

## 5. Build with a model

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
| nearest neighbour | Sorting a new thing by finding the stored examples that are closest to it |

## Where next

- To put a model on a small board, see [Make it physical](../make.md).
- To draw and animate more, see [Creative coding](../creative.md).
- Outside this site, Google's Teachable Machine lets you teach a picture, sound or pose model in the browser.
  It is a good side trip after "Teach by example".
