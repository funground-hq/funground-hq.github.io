---
title: Meet a model
---

# Meet a model

This is the first part of the path [Machine learning and AI](index.md). You use five models, then you try to make
them fail. Give it about 45 minutes.

**What a model is.** Most programs follow rules that a person wrote. A model is different: nobody wrote its
rules. It learnt them from a great many examples. To find a body in a picture, it was shown many pictures of
people with their points marked. Then the learning stopped. Your sketch only asks it questions.

**How to run a step.** Open the example. Press **Play with it online** on its page. The first time you use a
model, Play asks before it downloads it, because a model is a large file. After that your browser keeps it.

**What stays on your computer.** The camera's pictures and what the microphone hears stay on your computer.
The model runs in your browser. Only the download of the model file goes over the internet.

When you finish a step, tick it on the [path page](index.md).

## 1. See a body as points

[Open: A stick figure from your own photo](../../gallery/models/01_stick_figure.md)

The sketch shows a photograph with a green stick figure drawn on it. The model finds the body. The sketch
joins the points it found.

- Run it with the photo it comes with.
- Then give it a photo of your own. In Play, add the photo in **My files** and rename it `my_photo` (the `.jpg` or `.png` ending stays). Run it again.
- **Notice:** the model does not see a person. It gives back a list of points, such as a wrist and a knee.
  Everything else is ordinary drawing.

## 2. Follow your finger

[Open: Follow your finger](../../gallery/models/02_follow_your_finger.md)

Hold a hand up to your camera. A golden trail follows the tip of your index finger. With no camera, the sketch
uses a photo.

- Move slowly, then fast.
- Show the back of your hand, then make a fist.
- **Notice:** the model looks at every picture from the camera afresh. It gives 21 points for a hand, or
  nothing when it finds no hand.

## 3. Say a colour

[Open: Say a colour](../../gallery/models/04_say_a_colour.md)

Say the name of a colour into your microphone. The circle takes that colour, and the words the model heard
are written under it.

- Say "red", "teal", "gold".
- Say a whole sentence with a colour in it.
- **Notice:** the model writes down words. The sketch then looks for a colour name among them. Read what it
  wrote: is it what you said?

## 4. Name that sound

[Open: Name that sound](../../gallery/models/05_name_that_sound.md)

Make a noise near your microphone: clap, whistle, hum, tap a glass. The big word is the model's best guess.
The bars below are its next guesses. The longer the bar, the surer it is.

- Try five different sounds and write down what it called each one.
- **Notice:** the model never says "I do not know". It always gives its best guess, with a number for how sure
  it is.

## 5. Teach by example

[Open: Teach by example](../../gallery/models/06_teach_by_example.md)

Now you teach. Hold a thumb up inside the gold box and hold down the **1** key. Each moment you hold the key,
the sketch keeps what is in the box as one example of "thumbs up". Do the same with **2** for "thumbs down",
and with **0** for "nothing", with no hand in the box. Then put a hand in the box and watch the guess.

- Teach about ten examples of each.
- **Notice:** you wrote no rule about thumbs. You gave examples with names. For a new picture, the sketch
  finds the examples that look most like it and gives their name. Step 1 of "Lemon or orange?" shows this
  method on a chart.

## 6. Break it

A model is only as good as the examples it learnt from. It is good at things like its examples, and worse at
things that were rare in them. Now find where each model stops working. Write down what you did and what the
model said.

| Model | Try this |
|---|---|
| Body | Stand so that half of you is outside the picture. Try with two people. Try in low light |
| Hand | Wear a glove. Hold your hand very close, then far away |
| Words | Speak fast. Speak with a fan or music on. Say a name it is unlikely to know |
| Sound | Make a very short sound, such as one tap. Make two sounds at once |
| Your own "thumbs up" | Teach it with one hand, then test with the other. Teach it in one place, then test in front of a different background |

Then answer three questions.

1. Which model was easiest to break? What did you change?
2. Did a model ever give a wrong answer with a high score?
3. For your own model, what examples would you add so that it stops making that mistake?

**What you found.** A wrong answer is a gap in the examples. It is nobody's fault, and it is not about you.
A high score means "I am quite sure". It does not mean "I am right". The guide measures this for each model
in [Why a model is sometimes wrong](../../guide/20_models.md#why-a-model-is-sometimes-wrong).

## Next

Go on to [Lemon or orange?](lemon-or-orange/index.md) and build a machine that learns, starting from two
numbers.
