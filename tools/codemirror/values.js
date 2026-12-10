// Edit a value by looking at it (S-354 the colour editor, S-355 the slider and the dial; D-180).
//
//   A swatch    before every colour string (a name or #rrggbb) in a colour place: the colour itself. A click opens the
//               140 colours in the order of the Blocks grid (S-304) and "More colours", the browser's own picker.
//   A handle    on the value at the cursor or under the mouse, and only there (D-180 b): a number gets a slider (a
//               pixels or a range place) or a dial (an angle place); a word with a known set of choices (text_align)
//               gets the list of its words. Alt+click and Alt+Enter open the same on any such value.
//
// What kind of place an argument is comes from completions.json ("kinds" and "options" of each function), found with
// completion.js's valuePlaceAt: nothing about funground is written here.
//
// Editing: the text follows the mouse or the arrow keys at once. These changes are quiet (the editor does not call onChange for
// them): when the learner lets go, or presses Enter, or clicks a colour, the change is one undo step and onCommit runs
// (Auto-run, the draft). In the colour and word lists Esc puts the old text back; in the slider and dial every release is
// already a step, so Esc only closes.
import { Annotation, Prec, StateEffect, Transaction } from "@codemirror/state";
import { Decoration, ViewPlugin, WidgetType, keymap } from "@codemirror/view";
import { ensureSyntaxTree } from "@codemirror/language";
import { isolateHistory, undo } from "@codemirror/commands";
import { numberAt } from "./numbers.js";
import { aliasesIn, usesStar, valuePlaceAt } from "./completion.js";

/** On a change the editor makes while a value is being edited: onChange is not told until the edit is let go. */
export const quiet = Annotation.define();
/** Asks the swatches and handles to be worked out again (the catalogue has arrived). */
export const refreshValues = StateEffect.define();

const HEX = /^#[0-9a-f]{6}$/i;

// ---- the colours: the Blocks grid's order (S-304)

// The grid of the Blocks view (blockly-fun, editors/fields.js): the colours without the numbered shades, one square for each
// colour (gray and grey, aqua and cyan), the greys first (white to black), then twelve bands of hue, light to dark in each.
// The order is the same code, so a colour sits in the same place in both views. 140 colours.
function gridPlace(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const light = (max + min) / 2;
  const chroma = max - min;
  const saturation = chroma === 0 ? 0 : chroma / (1 - Math.abs(2 * light - 1));
  if (saturation < 0.12 || chroma < 0.06) return { group: 0, band: 0, light };
  const hue = max === r ? ((g - b) / chroma + 6) % 6 : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4;
  return { group: 1, band: Math.floor(((hue * 60 + 15) % 360) / 30), light };
}

const tables = new WeakMap();

/** { listed: [{name, hex}] in grid order, hexOf(name) -> "#rrggbb" | null, nameOf(hex) -> name | null } for a prepared catalogue. */
function colourTable(data) {
  let table = tables.get(data);
  if (table) return table;
  const all = data.colours.map((c) => ({ name: c.label, hex: c.swatch.toLowerCase() }));
  const listed = all.filter((c) => !/\d$/.test(c.name))
    .filter((c, i, list) => list.findIndex((d) => d.hex === c.hex) === i)
    .map((c) => ({ c, place: gridPlace(c.hex) }))
    .sort((a, b) => a.place.group - b.place.group || a.place.band - b.place.band || b.place.light - a.place.light)
    .map(({ c }) => c);
  const hexes = new Map(all.map((c) => [c.name, c.hex]));
  const names = new Map();
  for (const c of [...all].reverse()) names.set(c.hex, c.name);          // the first name of a colour wins ...
  for (const c of [...listed].reverse()) names.set(c.hex, c.name);       // ... and the grid's name before any other
  table = { listed, hexOf: (name) => hexes.get(name.toLowerCase()) ?? (HEX.test(name) ? name.toLowerCase() : null), nameOf: (hex) => names.get(hex.toLowerCase()) ?? null };
  tables.set(data, table);
  return table;
}

// ---- finding a value

/** The plain string at a position: { from, to, quote, content }, or null. Not a triple-quoted one, an f-string or one with an escape. */
function stringAt(state, pos) {
  const line = state.doc.lineAt(pos);
  const tree = ensureSyntaxTree(state, line.to, 50);
  if (!tree) return null;
  let found = null;
  tree.iterate({
    from: line.from, to: line.to,
    enter(node) {
      if (found || node.from > pos || node.to < pos) return false;
      if (node.name !== "String") return;
      const match = /^(["'])((?:(?!\1)[^\\\n])*)\1$/.exec(state.doc.sliceString(node.from, node.to));
      if (match) found = { from: node.from, to: node.to, quote: match[1], content: match[2] };
      return false;
    },
  });
  return found;
}

/**
 * The value at `pos` that has an editor, or null: { type, from, to, ... }. `type` is "colour" (a string in a colour place), "choice" (a
 * string with a known set of words: `words`), "slider" (a number in a pixels or range place: `low`, `high`, `step`) or "dial" (an angle).
 */
export function valueAt(state, pos, data) {
  if (!data) return null;
  const string = stringAt(state, pos);
  if (string) {
    const text = state.doc.toString();
    const place = valuePlaceAt(text, string.from, string.to, data);
    if (place?.kind?.kind === "colour") return { type: "colour", ...string };
    if (place?.options?.length) return { type: "choice", words: place.options, ...string };
    return null;
  }
  const number = numberAt(state, pos);
  if (!number) return null;
  const text = state.doc.toString();
  const place = valuePlaceAt(text, number.from, number.to, data);
  const kind = place?.kind?.kind;
  if (kind === "angle") return { type: "dial", ...number };
  if (kind === "range") return { type: "slider", low: place.kind.low, high: place.kind.high, step: place.kind.step, ...number };
  if (kind === "pixels") return { type: "slider", ...pixelsEnds(text, place, number), step: 1, ...number };
  return null;
}

// A slider for pixels runs from 0 to the canvas: the width for an x-like place, the height for a y-like one, the larger for a size. The canvas is
// the sketch's f.size(width, height) when both are plain numbers, else 1000. A value outside it makes the ends wider, so the handle is on the bar.
function pixelsEnds(text, place, number) {
  const size = sketchSize(text);
  const across = /^(x|dx|x\d|width)$/.test(place.parameter);
  const down = /^(y|dy|y\d|height)$/.test(place.parameter);
  const high = size ? (across ? size.width : down ? size.height : Math.max(size.width, size.height)) : 1000;
  const value = Number(number.text);
  return { low: Math.min(0, Math.floor(value)), high: Math.max(high, Math.ceil(value)) };
}

/** The canvas of the sketch: {width, height} from the first `f.size(640, 400)` of plain numbers, or null. */
export function sketchSize(text) {
  const code = text.replace(/#.*$/gm, "");
  const names = [...aliasesIn(text)].map((name) => `${name}\\s*\\.\\s*`);
  if (usesStar(text)) names.push("(?<![\\w.])");
  const found = new RegExp(`(?:${names.join("|")})size\\s*\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*\\)`).exec(code);
  return found ? { width: Number(found[1]), height: Number(found[2]) } : null;
}

// ---- what stands in the line

class SwatchWidget extends WidgetType {
  constructor(css) { super(); this.css = css; }
  eq(other) { return other.css === this.css; }
  toDOM(view) {
    const swatch = document.createElement("span");
    swatch.className = "fg-valswatch";
    swatch.style.backgroundColor = this.css;
    swatch.setAttribute("role", "button");
    swatch.setAttribute("aria-label", "Colours");
    swatch.title = "Choose a colour";
    swatch.addEventListener("mousedown", (event) => event.preventDefault());       // the editor keeps the cursor
    swatch.addEventListener("click", () => this.owner?.(view, view.posAtDOM(swatch)));
    return swatch;
  }
  ignoreEvent() { return true; }
}

const HANDLE_TITLE = { slider: "Slide the number", dial: "Turn the dial", choice: "Choose a word" };

class HandleWidget extends WidgetType {
  constructor(type) { super(); this.type = type; }
  eq(other) { return other.type === this.type; }
  toDOM(view) {
    const handle = document.createElement("span");
    handle.className = `fg-valhandle fg-valhandle--${this.type}`;
    handle.setAttribute("role", "button");
    handle.setAttribute("aria-label", HANDLE_TITLE[this.type]);
    handle.title = HANDLE_TITLE[this.type];
    handle.addEventListener("mousedown", (event) => event.preventDefault());
    handle.addEventListener("click", () => this.owner?.(view, view.posAtDOM(handle)));
    return handle;
  }
  ignoreEvent() { return true; }
}

// ---- the popups

let open = null;            // the popup on the page: { close(keep) }

function element(tag, className, text) {
  const made = document.createElement(tag);
  if (className) made.className = className;
  if (text !== undefined) made.textContent = text;
  return made;
}

// One edit of one value: its text is replaced in place, the first change starts an undo step and the others join it (as an Alt+drag does).
class Edit {
  constructor(view, from, to, onCommit) {
    this.view = view; this.from = from; this.to = to; this.onCommit = onCommit;
    this.started = false; this.time = 0;
  }
  write(text) {
    const first = !this.started;
    if (first) this.time = Date.now();
    this.started = true;
    this.view.dispatch({
      changes: { from: this.from, to: this.to, insert: text },
      userEvent: "input.type.scrub",
      annotations: [quiet.of(true), first ? isolateHistory.of("before") : Transaction.time.of(this.time)],
    });
    this.to = this.from + text.length;
  }
  commit() {
    if (!this.started) return;
    this.started = false;
    this.onCommit();
  }
  cancel() {
    if (!this.started) return;
    this.started = false;
    undo(this.view);
  }
}

// Puts the popup beside the value: under it, or over it when there is no room under.
function place(view, popup, pos) {
  document.body.append(popup);
  const at = view.coordsAtPos(pos) ?? view.dom.getBoundingClientRect();
  const width = popup.offsetWidth;
  const height = popup.offsetHeight;
  const left = Math.max(4, Math.min(at.left, window.innerWidth - width - 4));
  const below = at.bottom + 4;
  popup.style.left = `${left}px`;
  popup.style.top = `${below + height > window.innerHeight - 4 ? Math.max(4, at.top - height - 4) : below}px`;
}

// The frame of every popup: it takes the keys, closes on a click outside, on a scroll of the editor and on a resize.
// `settle(keep)` is what closing does to the edit: keep it (commit) or put the old text back.
function show(view, popup, pos, { settle, onKey, outsideKeeps }) {
  open?.close(true);
  popup.tabIndex = -1;
  place(view, popup, pos);
  let closed = false;
  const close = (keep, refocus = true) => {
    if (closed) return;
    closed = true;
    settle(keep);
    popup.remove();
    document.removeEventListener("pointerdown", outside, true);
    window.removeEventListener("resize", resize);
    view.scrollDOM.removeEventListener("scroll", resize);
    open = null;
    if (refocus) view.focus();
  };
  const outside = (event) => { if (!popup.contains(event.target)) close(outsideKeeps, false); };
  const resize = () => close(outsideKeeps, false);
  popup.addEventListener("keydown", (event) => {
    if (onKey?.(event, close)) return;                    // the list's own keys: arrows, Home, End, Enter on "More colours"
    if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); close(false); return; }
    if (event.key === "Enter") { event.preventDefault(); event.stopPropagation(); close(true); return; }
    if (event.key === "Tab") { event.preventDefault(); close(false); }
  });
  document.addEventListener("pointerdown", outside, true);
  window.addEventListener("resize", resize);
  view.scrollDOM.addEventListener("scroll", resize);
  open = { close, popup };
  return close;
}

// A list the arrows walk (colours in a grid, words in a column). Each step is written at once; Enter keeps it, Esc puts the old text back.
function chooser(view, found, edit, { cells, columns, current, textOf, extra }) {
  let index = current;
  const mark = () => {
    cells.forEach((cell, i) => {
      cell.classList.toggle("is-active", i === index);
      cell.setAttribute("aria-selected", i === index ? "true" : "false");
    });
    cells[index]?.scrollIntoView({ block: "nearest" });
  };
  const go = (to) => {
    index = Math.max(0, Math.min(cells.length - 1, to));
    mark();
    const text = textOf(index);
    if (text !== null) edit.write(text);
  };
  mark();
  return {
    go,
    index: () => index,
    onKey(event, close) {
      const across = columns();
      const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: across, ArrowUp: -across };
      if (event.key in moves) {
        event.preventDefault();
        go(index < 0 ? (moves[event.key] > 0 ? 0 : cells.length - 1) : index + moves[event.key]);
        return true;
      }
      if (event.key === "Home") { event.preventDefault(); go(0); return true; }
      if (event.key === "End") { event.preventDefault(); go(cells.length - 1); return true; }
      return extra?.(event, close, index) ?? false;
    },
    click(i, close) {
      index = i;
      mark();
      const text = textOf(i);
      if (text === null) return;
      edit.write(text);
      close(true);
    },
  };
}

function colourPopup(view, found, data, onCommit) {
  const table = colourTable(data);
  const edit = new Edit(view, found.from, found.to, onCommit);
  const popup = element("div", "fg-valpop fg-valpop--colour");
  popup.setAttribute("role", "listbox");
  popup.setAttribute("aria-label", "Colours");
  const grid = element("div", "fg-valgrid");
  const cells = table.listed.map((colour) => {
    const cell = element("div", "fg-valcell");
    cell.setAttribute("role", "option");
    cell.dataset.name = colour.name;
    cell.title = colour.name;
    cell.style.backgroundColor = colour.hex;
    return cell;
  });
  const more = element("div", "fg-valcell fg-valcell--more", "…");
  more.setAttribute("role", "option");
  more.dataset.more = "";
  more.title = "More colours";
  cells.push(more);
  grid.append(...cells);
  const picker = element("input", "fg-valpicker");
  picker.type = "color";
  picker.tabIndex = -1;
  popup.append(grid, picker);
  const quote = found.quote;
  const written = (name) => `${quote}${name}${quote}`;
  const startHex = table.hexOf(found.content);
  picker.value = startHex ?? "#ffffff";
  const at = table.listed.findIndex((colour) => colour.name === found.content.toLowerCase() || colour.hex === startHex);
  const columns = () => getComputedStyle(grid).gridTemplateColumns.split(" ").length;
  const list = chooser(view, found, edit, {
    cells, columns, current: at,
    textOf: (i) => (i === cells.length - 1 ? null : written(table.listed[i].name)),
    extra(event, close, index) {
      if (event.key !== "Enter" || index !== cells.length - 1) return false;
      event.preventDefault();
      openPicker();
      return true;
    },
  });
  const openPicker = () => { try { picker.showPicker(); } catch { picker.click(); } };
  // "More colours": whatever the picker gives is written as its name, or as the hex when the colour has none.
  const fromPicker = () => edit.write(written(table.nameOf(picker.value) ?? picker.value.toLowerCase()));
  picker.addEventListener("input", fromPicker);
  picker.addEventListener("change", () => { fromPicker(); close(true); });
  const close = show(view, popup, found.from, { settle: (keep) => (keep ? edit.commit() : edit.cancel()), onKey: list.onKey, outsideKeeps: false });
  grid.addEventListener("click", (event) => {
    const cell = event.target.closest(".fg-valcell");
    if (!cell) return;
    const i = cells.indexOf(cell);
    if (i === cells.length - 1) { list.go(i); openPicker(); } else list.click(i, close);
  });
  popup.focus();
}

function choicePopup(view, found, onCommit) {
  const edit = new Edit(view, found.from, found.to, onCommit);
  const popup = element("div", "fg-valpop fg-valpop--choice");
  popup.setAttribute("role", "listbox");
  const cells = found.words.map((word) => {
    const cell = element("div", "fg-valword");
    cell.setAttribute("role", "option");
    cell.dataset.word = word.word;
    cell.append(element("strong", "", word.word));
    if (word.meaning) cell.append(element("span", "", word.meaning));
    return cell;
  });
  popup.append(...cells);
  const written = (word) => `${found.quote}${word}${found.quote}`;
  const list = chooser(view, found, edit, {
    cells, columns: () => 1, current: found.words.findIndex((word) => word.word === found.content),
    textOf: (i) => written(found.words[i].word),
  });
  const close = show(view, popup, found.from, { settle: (keep) => (keep ? edit.commit() : edit.cancel()), onKey: list.onKey, outsideKeeps: false });
  popup.addEventListener("click", (event) => {
    const cell = event.target.closest(".fg-valword");
    if (cell) list.click(cells.indexOf(cell), close);
  });
  popup.focus();
}

// The text of a number: as many decimals as the step has (0.01 gives 2), and no more ("0.5", never "0.50" or "-0").
const decimalsOf = (step) => (String(step).split(".")[1] ?? "").length;
const written = (value, decimals) => String(Number(value.toFixed(decimals)));

function sliderPopup(view, found, onCommit) {
  const edit = new Edit(view, found.from, found.to, onCommit);
  const popup = element("div", "fg-valpop fg-valpop--slider");
  const decimals = decimalsOf(found.step);
  const low = Math.min(found.low, Number(found.text));
  const high = Math.max(found.high, Number(found.text));
  const readout = element("output", "fg-valread", found.text);
  const slider = element("input", "fg-valrange");
  slider.type = "range";
  slider.min = String(low);
  slider.max = String(high);
  slider.step = String(found.step);
  slider.value = found.text;
  slider.setAttribute("aria-label", "Value");
  popup.append(element("span", "fg-valend", String(low)), slider, element("span", "fg-valend", String(high)), readout);
  slider.addEventListener("input", () => {
    const text = written(Number(slider.value), decimals);
    readout.textContent = text;
    edit.write(text);
  });
  slider.addEventListener("change", () => edit.commit());                // letting go, or one key: one undo step
  show(view, popup, found.from, { settle: () => edit.commit(), outsideKeeps: true });
  slider.focus();
}

const SVG = "http://www.w3.org/2000/svg";

function dialPopup(view, found, onCommit) {
  const edit = new Edit(view, found.from, found.to, onCommit);
  const popup = element("div", "fg-valpop fg-valpop--dial");
  const decimals = (found.text.split(".")[1] ?? "").length;
  let value = Number(found.text);
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 120 120");
  svg.setAttribute("class", "fg-valdial");
  svg.setAttribute("tabindex", "0");
  svg.setAttribute("role", "slider");
  svg.setAttribute("aria-label", "Angle in degrees");
  svg.setAttribute("aria-valuemin", "0");
  svg.setAttribute("aria-valuemax", "360");
  const part = (tag, attributes) => {
    const made = document.createElementNS(SVG, tag);
    for (const [name, v] of Object.entries(attributes)) made.setAttribute(name, v);
    svg.append(made);
    return made;
  };
  part("circle", { cx: 60, cy: 60, r: 54, class: "fg-valdial__face" });
  for (const degrees of [0, 90, 180, 270]) {                              // the canvas's way: 0 is to the right, 90 is down
    const a = (degrees * Math.PI) / 180;
    part("line", { x1: 60 + 46 * Math.cos(a), y1: 60 + 46 * Math.sin(a), x2: 60 + 54 * Math.cos(a), y2: 60 + 54 * Math.sin(a), class: "fg-valdial__tick" });
  }
  const hand = part("line", { x1: 60, y1: 60, x2: 110, y2: 60, class: "fg-valdial__hand" });
  const knob = part("circle", { cx: 110, cy: 60, r: 7, class: "fg-valdial__knob" });
  const readout = element("output", "fg-valread");
  popup.append(svg, readout);
  const draw = () => {
    const a = (value * Math.PI) / 180;
    const [x, y] = [60 + 46 * Math.cos(a), 60 + 46 * Math.sin(a)];
    hand.setAttribute("x2", x);
    hand.setAttribute("y2", y);
    knob.setAttribute("cx", x);
    knob.setAttribute("cy", y);
    svg.setAttribute("aria-valuenow", written(value, decimals));
    readout.textContent = `${written(value, decimals)}°`;
  };
  const set = (next) => {
    value = next;
    draw();
    edit.write(written(value, decimals));
  };
  const fromPointer = (event) => {
    const box = svg.getBoundingClientRect();
    let degrees = (Math.atan2(event.clientY - (box.top + box.height / 2), event.clientX - (box.left + box.width / 2)) * 180) / Math.PI;
    if (event.shiftKey) degrees = Math.round(degrees / 15) * 15;
    set(((Math.round(degrees) % 360) + 360) % 360);
  };
  let dragging = false;
  svg.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    svg.focus();
    svg.setPointerCapture(event.pointerId);
    dragging = true;
    fromPointer(event);
  });
  svg.addEventListener("pointermove", (event) => { if (dragging) fromPointer(event); });
  const release = () => { if (dragging) { dragging = false; edit.commit(); } };       // letting go: one undo step
  svg.addEventListener("pointerup", release);
  svg.addEventListener("pointercancel", release);
  const keys = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 15, PageDown: -15 };
  svg.addEventListener("keydown", (event) => {
    if (event.key === "Home") { event.preventDefault(); set(0); edit.commit(); return; }
    if (!(event.key in keys)) return;
    event.preventDefault();
    set(value + keys[event.key] * (event.shiftKey ? 10 : 1));
    edit.commit();                                                       // one key, one undo step (as Alt+Up is)
  });
  draw();
  show(view, popup, found.from, { settle: () => edit.commit(), outsideKeeps: true });
  svg.focus();
}

/** Opens the editor of the value at `pos`, if it has one. Gives true when it did. */
function openAt(view, pos, getData, onCommit) {
  const data = getData();
  if (view.state.readOnly) return false;             // Read mode on a phone: a touch changes nothing
  const found = valueAt(view.state, pos, data);
  if (!found) return false;
  if (found.type === "colour") colourPopup(view, found, data, onCommit);
  else if (found.type === "choice") choicePopup(view, found, onCommit);
  else if (found.type === "slider") sliderPopup(view, found, onCommit);
  else dialPopup(view, found, onCommit);
  return true;
}

// ---- the extension

/**
 * @param {() => object | null} getData  the prepared completions.json, or null until it arrives
 * @param {() => void} onCommit  an edit was let go: one undo step has been made
 */
export function valueEditors(getData, onCommit) {
  const opener = (view, pos) => openAt(view, pos, getData, onCommit);

  const plugin = ViewPlugin.fromClass(class {
    constructor(view) {
      this.view = view;
      this.hover = null;                 // the position under the mouse
      this.hoverKey = null;
      this.down = null;                  // an Alt+press: where it began, for Alt+click
      this.decorations = this.build();
      this.onMove = (event) => {
        const pos = view.posAtCoords({ x: event.clientX, y: event.clientY }, false);
        const found = pos === null ? null : valueAt(view.state, pos, getData());
        const key = found ? `${found.from}:${found.to}` : null;
        if (key === this.hoverKey) return;
        this.hover = found ? pos : null;
        this.hoverKey = key;
        view.dispatch({ effects: refreshValues.of(null) });
      };
      this.onLeave = () => {
        if (this.hoverKey === null) return;
        this.hover = null;
        this.hoverKey = null;
        view.dispatch({ effects: refreshValues.of(null) });
      };
      // Alt+click (S-208's Alt+drag begins the same press and stops the editor's other handlers, so these listen on the editor's element,
      // which the press passes first). A press that moved is a drag and opens nothing.
      this.onDown = (event) => { this.down = event.altKey && event.button === 0 ? { x: event.clientX, y: event.clientY } : null; };
      this.onUp = (event) => {
        const down = this.down;
        this.down = null;
        if (!down || !event.altKey || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 3) return;
        const pos = view.posAtCoords({ x: event.clientX, y: event.clientY }, false);
        if (pos !== null) opener(view, pos);
      };
      view.dom.addEventListener("mousemove", this.onMove);
      view.dom.addEventListener("mouseleave", this.onLeave);
      view.dom.addEventListener("pointerdown", this.onDown, true);
      view.dom.addEventListener("pointerup", this.onUp, true);
    }

    update(update) {
      const asked = update.transactions.some((t) => t.effects.some((e) => e.is(refreshValues)));
      if (update.docChanged && this.hover !== null) this.hover = update.changes.mapPos(this.hover);
      if (update.docChanged && open && !update.transactions.some((t) => t.annotation(quiet))) open.close(true, false);   // the text changed under it
      if (asked || update.docChanged || update.viewportChanged || update.selectionSet || update.focusChanged) this.decorations = this.build();
    }

    build() {
      const view = this.view;
      const state = view.state;
      const data = getData();
      if (!data) return Decoration.none;
      const table = colourTable(data);
      const text = state.doc.toString();
      const ranges = [];
      const tree = ensureSyntaxTree(state, view.viewport.to, 20);
      if (tree) {
        tree.iterate({
          from: view.viewport.from, to: view.viewport.to,
          enter: (node) => {
            if (node.name !== "String") return;
            const content = /^(["'])((?:(?!\1)[^\\\n])*)\1$/.exec(text.slice(node.from, node.to));
            const css = content && table.hexOf(content[2]);                // cheap first: most strings are not colours
            if (!css || valuePlaceAt(text, node.from, node.to, data)?.kind?.kind !== "colour") return;
            const widget = new SwatchWidget(css);
            widget.owner = opener;
            ranges.push(Decoration.widget({ widget, side: -1 }).range(node.from));
          },
        });
      }
      // The handle: on the value at the cursor and on the one under the mouse, nowhere else (D-180 b). A colour needs none: its swatch is the handle.
      const places = [this.view.hasFocus ? state.selection.main.head : null, this.hover].filter((pos) => pos !== null);
      const seen = new Set();
      if (!state.readOnly) {
        for (const pos of places) {
          const found = valueAt(state, pos, data);
          if (!found || found.type === "colour" || seen.has(found.from)) continue;
          seen.add(found.from);
          const widget = new HandleWidget(found.type);
          widget.owner = opener;
          ranges.push(Decoration.widget({ widget, side: 1 }).range(found.to));
        }
      }
      return Decoration.set(ranges, true);
    }

    destroy() {
      this.view.dom.removeEventListener("mousemove", this.onMove);
      this.view.dom.removeEventListener("mouseleave", this.onLeave);
      this.view.dom.removeEventListener("pointerdown", this.onDown, true);
      this.view.dom.removeEventListener("pointerup", this.onUp, true);
      open?.close(true, false);
    }
  }, {
    decorations: (plugin) => plugin.decorations
  });

  const keys = Prec.high(keymap.of([{
    key: "Alt-Enter",
    run: (view) => opener(view, view.state.selection.main.head),
  }]));

  return [plugin, keys];
}
