// Play talks to a USB board (S-343): an ESP32 or Pico running MicroPython, as in guide project 12 (the servo puppet).
//
// A sketch runs in the preview, on another origin, and its `import serial` gets the runner's stand-in for pyserial (the
// runner's serial.js). Web Serial needs a click on this page, so the port is opened here: the preview passes the sketch's
// `serial` messages up ("open" with the baud rate, "write" with bytes, "close", "unavailable"), and this file answers with
// "status" (can this browser reach a board?) and "data" (what the board sent). Nothing is installed: Chrome or Edge on a
// computer has Web Serial; elsewhere the sketch's own `except serial.SerialException` branch runs.
//
// A port the learner has chosen once is remembered by the browser (navigator.serial.getPorts()), so the next Run connects
// without asking. Stop, a new Run, or the end of the sketch closes the port, so Thonny or another program can have it.

const NEEDS_CHROME = "A USB board needs Chrome or Edge on a computer. The sketch runs without it here.";

/**
 * @param {object} options
 * @param {HTMLElement} options.picture  where the Connect bar sits (over the sketch)
 * @param {(message: object) => void} options.tell  a message to the preview
 * @param {(text: string, kind?: string) => void} options.say  a line in Play's status
 */
export function createBoard({ picture, tell, say }) {
  const serial = globalThis.navigator?.serial ?? null;
  let port = null;              // the open port, or null
  let reader = null;
  let writer = null;
  let baudrate = 0;             // what the sketch asked for, while it wants a board
  let queue = [];               // bytes written before the port is open
  let chain = Promise.resolve(); // opening and closing happen one after another

  // ---- the bar over the picture (the S-364 ask's look)
  const make = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? "" });
  const title = make("strong", "fg-play__asktitle", "This sketch wants a USB board.");
  const text = make("span", "fg-play__asktext");
  const connect = make("button", "fg-btn fg-play__askdownload", "Connect");
  const later = make("button", "fg-btn", "Not now");
  connect.type = later.type = "button";
  const buttons = make("span", "fg-play__askbuttons");
  buttons.append(connect, later);
  const bar = make("div", "fg-play__ask fg-play__board");
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "USB board");
  bar.append(title, text, buttons);
  bar.hidden = true;
  picture.append(bar);

  function showBar(sentence, { canConnect }) {
    text.textContent = sentence;
    connect.hidden = !canConnect;
    later.textContent = canConnect ? "Not now" : "OK";
    bar.hidden = false;
  }
  const hideBar = () => { bar.hidden = true; };
  later.addEventListener("click", hideBar);

  // ---- the port

  async function openPort(chosen) {
    await chosen.open({ baudRate: baudrate });
    port = chosen;
    writer = port.writable.getWriter();
    for (const bytes of queue) writer.write(bytes).catch(() => {});
    queue = [];
    hideBar();
    say(`Connected to the board at ${baudrate} baud.`, "running");
    pump(port);
  }

  // What the board sends goes to the sketch, until the port closes or the board is unplugged.
  async function pump(open) {
    reader = open.readable.getReader();
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value?.byteLength) tell({ type: "serial", action: "data", bytes: value });
      }
    } catch {
      if (port === open) {           // not closed by us: the board went away
        say("The board was disconnected. Plug it in and press Connect.", "warn");
        closeNow();
        if (baudrate) showBar("The board was disconnected. Plug it in and press Connect.", { canConnect: true });
      }
    } finally {
      try { reader?.releaseLock(); } catch { /* already released */ }
    }
  }

  async function closeNow() {
    const open = port;
    port = null;
    if (!open) return;
    try { await reader?.cancel(); } catch { /* the board went away */ }
    try { writer?.releaseLock(); } catch { /* the board went away */ }
    reader = writer = null;
    try { await open.close(); } catch { /* already closed */ }
  }

  // The sketch made a Serial: a port the browser remembers opens at once; otherwise the learner is asked.
  function wanted(rate) {
    baudrate = rate;
    chain = chain.then(async () => {
      if (port) await closeNow();     // a new run, or another baud rate
      const known = await serial.getPorts();
      if (known.length) {
        try { return await openPort(known[0]); } catch (error) { return showBar(busy(error), { canConnect: true }); }
      }
      showBar("Plug it in, press Connect and choose it in the list. Close Thonny first: one program at a time can use the board.", { canConnect: true });
    }).catch(() => {});
  }

  const busy = (error) => `The board did not open (${error?.message ?? error}). Close Thonny or any other program using it, then press Connect.`;

  connect.addEventListener("click", () => {
    const rate = baudrate;
    chain = chain.then(async () => {
      let chosen;
      try { chosen = await serial.requestPort(); } catch { return; }   // the learner closed the list
      if (!baudrate || baudrate !== rate) return;                      // the sketch stopped meanwhile
      try { await openPort(chosen); } catch (error) { showBar(busy(error), { canConnect: true }); }
    });
  });

  return {
    /** The preview is ready: say whether this browser can reach a board. */
    ready() {
      tell({ type: "serial", action: "status", available: Boolean(serial), reason: serial ? "" : NEEDS_CHROME });
    },
    /** A `serial` message from the preview. */
    message({ action, baudrate: rate, bytes }) {
      if (action === "open" && serial && Number.isFinite(rate)) wanted(rate);
      else if (action === "write" && bytes instanceof Uint8Array) {
        if (writer) writer.write(bytes).catch(() => {});
        else if (baudrate) queue.push(bytes);
      } else if (action === "close") this.finished();
      else if (action === "unavailable") showBar(NEEDS_CHROME, { canConnect: false });
    },
    /** The run ended or was stopped: the port closes, so another program can have it. */
    finished() {
      baudrate = 0;
      queue = [];
      hideBar();
      chain = chain.then(closeNow).catch(() => {});
    },
  };
}
