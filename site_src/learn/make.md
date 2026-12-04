---
title: Make it physical
---

# Make it physical

**At the end you can** make a sketch move something real: a servo, a light, a piece of cut card.

**You tinker with** sizes and angles. Change a slider in a sketch and the box you cut from card changes
size. Change an angle and a servo turns.

**It is for you if** you like to build, or you have a small board such as an ESP32.

**You need** a computer with funground installed for the board steps: see
[Run on your computer](../install.md). A sketch in the browser cannot reach a board on a USB cable.

**Stay safe.** Read [Safety and responsibility](../safety.md) with an adult first. It says who should use a craft
knife at what age, and why a beginner sends a laser-cutter file to an expert instead of running the machine.

This is the newest path. Two builds are on the site today, and one of them has not yet been tried on a real
board. The page says so plainly at each step.

<p class="fg-pathbar" data-pathbar></p>

## 1. Just enough Python

Six steps from [Learn to code](code.md). Do them in Play.

- [Open Play and make three changes](../play/index.md){ data-step="make/first-five" } · Level 1 · 5 minutes
- [The sketch: setup, draw and run](../guide/02_the_sketch.md){ data-step="make/guide-02" } · Level 1 · about 20 minutes
- [Shapes](../guide/03_shapes.md){ data-step="make/guide-03" } · Level 1 · about 15 minutes
- [Interaction: mouse, keyboard and controls](../guide/10_interaction.md){ data-step="make/guide-10" } · Level 2 · about 15 minutes
- [When something goes wrong: how to read an error](../guide/errors.md){ data-step="make/errors" } · Level 1 · 10 minutes

## 2. Just enough about models

Four steps from [How machines learn](ml/index.md).

- [Teach by example](ml/meet-a-model.md#5-teach-by-example){ data-step="make/meet-5" } · Level 1 · 10 minutes
- [Step 1: Sort by remembering the examples](ml/lemon-or-orange/nearest-neighbour.md){ data-step="make/lemon-nearest-neighbour" } · Level 1
- [Step 2: One score from two numbers](ml/lemon-or-orange/dot-product.md){ data-step="make/lemon-dot-product" } · Level 1
- [Step 3: Build a neuron by hand](ml/lemon-or-orange/perceptron.md){ data-step="make/lemon-perceptron" } · Level 1

## 3. From the screen to card

No electronics yet. A sketch draws six panels with fingers that lock together, sized with sliders, and saves
them as a file for a laser cutter. Then a box library makes boxes with holes, lids and hinges in a few lines, and
you take the file all the way to a real box: a paper print at actual size, a laser shop, glue and bolts. Without a
laser cutter, print the file and cut card with a craft knife.

- [A box from a laser cutter](../guide/projects/13_finger_box.md){ data-step="make/project-13" } · Level 2
- [Print and cut a box](../guide/projects/14_print_a_box.md){ data-step="make/project-14" } · Level 2 · new: nothing made with it has been cut yet

## 4. From the screen to a board

Four lessons with an Arduino Uno, a small board with pins for wires. Your sketch switches a real light, feels a wire
being touched, and reads a knob you draw with a pencil. You need the board, a computer with Chrome or Edge, and an
adult for the first lesson.

- [Meet the board](../lessons/board/01_hello.md){ data-step="make/board-01" } · a sketch and a board send each other lines of text · 30 minutes
- [Click to switch on the board's light](../lessons/board/02_light.md){ data-step="make/board-02" } · the sketch asks, the board does · 10 minutes
- [Make a switch from two wires](../lessons/board/03_wire.md){ data-step="make/board-03" } · a circuit, and a switch that closes it · 20 minutes
- [Make a knob from a pencil line](../lessons/board/04_knob.md){ data-step="make/board-04" } · a measuring pin gives a number from 0 to 1023 · 30 minutes

## Coming

These steps are planned. Each one will be published after it has been built and tested on a real board.

- <span class="fg-soon">**First board:** light an LED, read a touch pad, play notes.</span>
- <span class="fg-soon">**A neuron on a board:** carry the three numbers from step 3 of "Lemon or orange?" onto
  a board, and let it sort by itself.</span>
- <span class="fg-soon">**A board that learns from examples:** teach it with a sensor, then test it, with no
  computer attached.</span>
- <span class="fg-soon">**A phone as the brain:** a model on a phone decides, and the board acts.</span>

## Where next

- [Creative coding](creative.md): posters, patterns and type to put on what you make.
- [How machines learn](ml/index.md): teach a model, then see how it works inside.
- New to Python? [Learn to code](code.md) goes one small idea at a time.
