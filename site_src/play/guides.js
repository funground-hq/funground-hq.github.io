// The guides Play can show beside the code (S-368, D-193 a): `play/?guide=first-five` opens the starter sketch and asks for
// one change at a time. A step names a line by `anchor` (the first line whose code has it) and the text to change by `old`,
// so the step follows the learner's edits: it is found by what the line says, not by its number.
// `back` is read from the Play page (/play/), and `where` is shown in the lesson panel's head.

export const GUIDES = {
  "first-five": {
    where: "Learn to code · Your first five minutes",
    back: "../learn/code/",
    steps: [
      { anchor: "f.background(", old: '"navy"', text: 'Find "navy" and change it to another colour, such as "plum". Then press Run.', praise: "The background changed." },
      { anchor: "f.fill(", old: '"tomato"', text: 'Find "tomato" and change it to "gold", or to a colour you like. Press Run.', praise: "The circle has a new colour." },
      { anchor: "f.circle(", old: "80", text: "Find 80 and change it to a bigger or a smaller number. Press Run.", praise: "The circle is a new size." },
    ],
    done: "You changed a program three times. That is what coding is.",
  },
};
