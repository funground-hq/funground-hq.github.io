// Measures what Play costs a visitor on the live site (S-377): the first load, the starter run, each model's download on the
// path "How machines learn", a second visit, and whether Play works offline once it has loaded.
//
//   node tools/measure_first_load.mjs [--runs 2] [--site https://funground-hq.github.io] [--out <folder>] [--work <folder>]
//
// Each run starts a new Chrome profile (empty HTTP cache and Cache Storage) in a folder under --work (default: the system's temporary
// folder). The script deletes only the folders it made. Chrome has a fake camera and microphone and nothing is installed.
// Bytes are "on the wire": the sum of encodedDataLength from Network.loadingFinished, in every target Chrome has (the page, the
// preview iframe on another origin, the workers and the service worker). MB means 1,000,000 bytes. Seconds depend on the connection.
// Needs playwright-core (tools/codemirror, npm install there) and Chrome, as tools/test_editor.mjs does.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:/Users/samirj/AppData/Local/Google/Chrome/Application/chrome.exe";
const { chromium } = await import("./codemirror/node_modules/playwright-core/index.mjs");

const after = (flag, fallback) => (process.argv.includes(flag) ? process.argv[process.argv.indexOf(flag) + 1] : fallback);
const RUNS = Number(after("--runs", 2));
const SITE = after("--site", "https://funground-hq.github.io");
const OUT = after("--out", null);
const WORK = after("--work", tmpdir());
const LIMIT = 300000;                       // a phase that takes longer than this (ms) stops the measurement
const PORT = 9333;

// The five models of "How machines learn" > "Meet a model", with the example each step opens.
const MODELS = [
  ["body (pose)", "models-01_stick_figure"],
  ["hand (finger)", "models-02_follow_your_finger"],
  ["speech (say a colour)", "models-04_say_a_colour"],
  ["sound (name that sound)", "models-05_name_that_sound"],
  ["teach by example", "models-06_teach_by_example"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MB = (bytes) => (bytes / 1e6).toFixed(1);

// ---- the meter: one connection to Chrome's DevTools port that follows every target

class Meter {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.nextId = 1;
    this.waiting = new Map();
    this.requests = new Map();            // sessionId + requestId -> {url, type}
    this.sessions = new Map();            // sessionId -> target type
    this.finished = [];                   // {url, bytes, phase, target, fromServiceWorker}
    this.cached = 0;
    this.failed = [];                     // {url, error, phase}
    this.offline = false;
    this.phase = "start";
    this.opened = new Promise((resolve) => this.ws.addEventListener("open", resolve));
    this.ws.addEventListener("message", (event) => this.onMessage(JSON.parse(event.data)));
  }
  send(method, params = {}, sessionId) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((resolve) => this.waiting.set(id, resolve));
  }
  async start() {
    await this.opened;
    await this.follow(undefined);
  }
  follow(sessionId) {                      // ask for the targets under this one (or all, at the browser)
    return this.send("Target.setAutoAttach", { autoAttach: true, waitForDebuggerOnStart: true, flatten: true }, sessionId);
  }
  onMessage(message) {
    if (message.id && this.waiting.has(message.id)) {
      this.waiting.get(message.id)(message.result);
      this.waiting.delete(message.id);
      return;
    }
    const { method, params, sessionId } = message;
    if (method === "Target.attachedToTarget") {
      const child = params.sessionId;
      this.sessions.set(child, params.targetInfo.type);
      this.send("Network.enable", {}, child);
      if (this.offline) this.cut(child, true);
      this.follow(child);
      this.send("Runtime.runIfWaitingForDebugger", {}, child);
    } else if (method === "Network.requestWillBeSent") {
      this.requests.set(sessionId + params.requestId, { url: params.request.url });
    } else if (method === "Network.responseReceived") {
      const known = this.requests.get(sessionId + params.requestId);
      if (known) known.fromServiceWorker = params.response.fromServiceWorker;
    } else if (method === "Network.requestServedFromCache") {
      this.cached++;
    } else if (method === "Network.loadingFailed") {
      const known = this.requests.get(sessionId + params.requestId);
      if (known && !/^(data|blob):/.test(known.url)) this.failed.push({ url: known.url, error: params.errorText, phase: this.phase });
    } else if (method === "Network.loadingFinished") {
      const known = this.requests.get(sessionId + params.requestId);
      if (!known || /^(data|blob):/.test(known.url)) return;
      this.finished.push({ url: known.url, bytes: params.encodedDataLength, phase: this.phase, target: this.sessions.get(sessionId) ?? "?",
        fromServiceWorker: !!known.fromServiceWorker });
    }
  }
  cut(session, offline) {
    return this.send("Network.emulateNetworkConditions", { offline, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }, session);
  }
  /** Switch the network off (or on) in every target: the page, the preview frame, the workers and the service worker. */
  setOffline(offline) {
    this.offline = offline;
    return Promise.all([...this.sessions.keys()].map((session) => this.cut(session, offline)));
  }
  mark(phase) { this.phase = phase; }
  of(phase) {
    const own = this.finished.filter((r) => r.phase === phase);
    return { bytes: own.reduce((sum, r) => sum + r.bytes, 0), requests: own.length,
      largest: [...own].sort((a, b) => b.bytes - a.bytes).slice(0, 5).map((r) => ({ url: r.url, bytes: r.bytes })) };
  }
  close() { this.ws.close(); }
}

// ---- the page, as a learner uses it

const statusOf = (page) => page.locator(".play-status").innerText().catch(() => "");
const runDisabled = (page) => page.evaluate(() => document.querySelector(".fg-btn--run")?.disabled !== false);

async function until(what, test, limit = LIMIT, every = 400) {
  const start = Date.now();
  for (;;) {
    const found = await test();
    if (found) return found;
    if (Date.now() - start > limit) throw new Error(`${what}: not done after ${Math.round(limit / 1000)} s`);
    await sleep(every);
  }
}
const quiet = async (meter, ms = 2500) => {          // wait until nothing new has finished for a while
  let seen = -1;
  while (seen !== meter.finished.length) { seen = meter.finished.length; await sleep(ms); }
};

async function openPlay(page, query, limit = LIMIT) {
  await page.goto(`${SITE}/play/${query}`, { waitUntil: "commit", timeout: limit });
  // Play starts the sketch by itself once Python is ready (the starter, or the example in the address), so "ready" is Run enabled.
  await until("Play ready", async () => !(await runDisabled(page)), limit);
}
async function runStarter(page, limit = LIMIT) {
  await page.locator(".fg-btn--run").click();
  await sleep(300);
  await until("sketch running", async () => (await statusOf(page)).startsWith("Running"), limit);
}
/** Run the open sketch and accept the model ask. Returns what happened and the last status. */
async function runModel(page, limit = LIMIT) {
  // The example has already started by itself when Python was ready: it shows the ask (or runs, if the model is stored).
  let asked = false, sawModel = false, last = "";
  const start = Date.now();
  let calm = 0, calmSince = 0;
  while (Date.now() - start < limit) {
    await sleep(500);
    if (await page.locator(".fg-play__ask:not([hidden]) .fg-play__askdownload").isVisible().catch(() => false)) {
      await page.locator(".fg-play__askdownload").click();
      asked = true; calm = 0;
      continue;
    }
    last = await statusOf(page);
    if (/model/i.test(last) && /Downloading|Starting the/.test(last)) { sawModel = true; calm = 0; continue; }
    if (/could not|failed|can't run|Python stopped/i.test(last)) return { asked, status: last, ok: false };
    // Running and no model line for 6 s in a row, after the ask (or after 20 s if none came): the model has started.
    if (last.startsWith("Running") && (asked || sawModel || Date.now() - start > 20000)) { if (!calm) calmSince = Date.now(); calm++; } else calm = 0;
    // `seconds` is when the model line went and the sketch was running again, without the 6 s this script then waits to be sure.
    if (calm >= 12) return { asked, status: last, ok: true, seconds: (calmSince - start) / 1000 };
  }
  throw new Error(`model sketch: not done after ${Math.round(limit / 1000)} s (status "${last}")`);
}

async function timed(meter, phase, work) {
  meter.mark(phase);
  const start = Date.now();
  const result = await work();
  const seconds = result?.seconds ?? (Date.now() - start) / 1000;
  await quiet(meter);
  return { phase, seconds, ...meter.of(phase), result };
}

// ---- one cold run, then the warm reload and the offline checks in the same profile

async function oneRun(number) {
  const dir = mkdtempSync(path.join(WORK, `profile-${number}-`));
  const context = await chromium.launchPersistentContext(dir, { executablePath: CHROME, headless: true,
    args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", `--remote-debugging-port=${PORT}`] });
  const rows = [];
  let meter, page;
  try {
    const version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
    meter = new Meter(version.webSocketDebuggerUrl);
    await meter.start();
    page = context.pages()[0] ?? await context.newPage();
    rows.push(await timed(meter, "1 open Play until Run is ready", () => openPlay(page, "")));
    rows.push(await timed(meter, "2 run the starter sketch", () => runStarter(page)));
    for (const [name, id] of MODELS) {
      const open = await timed(meter, `3 ${name}: open`, () => openPlay(page, `?example=${id}`));
      const run = await timed(meter, `3 ${name}: run + model`, () => runModel(page));
      rows.push(open, run);
    }
    rows.push(await timed(meter, "5 reload Play (warm)", () => openPlay(page, "")));
    // Offline: the same profile, the network switched off.
    await context.setOffline(true);
    await meter.setOffline(true);
    const offline = [];
    meter.mark("6 offline");
    const attempt = async (what, work) => {
      try { offline.push({ what, ok: true, ...(await work()) }); }
      catch (error) { offline.push({ what, ok: false, status: await statusOf(page), error: String(error.message).split("\n")[0] }); }
    };
    // A check that the network really is off for the page: a fetch that no stored copy can answer.
    const fresh = await page.evaluate(async (site) => fetch(`${site}/play/?nocache=${Date.now()}`, { cache: "no-store" }).then((r) => `answered ${r.status}`, () => "failed (offline)"), SITE).catch((e) => `error ${e.message}`);
    await attempt("Play ready", async () => { await openPlay(page, "", 60000); return { status: await statusOf(page) }; });
    await attempt("starter runs", async () => { await runStarter(page, 60000); return { status: await statusOf(page) }; });
    for (const [name, id] of MODELS) {
      await attempt(`${name} sketch runs`, async () => {
        await openPlay(page, `?example=${id}`, 60000);
        const outcome = await runModel(page, 60000);
        if (outcome.asked) throw new Error(`Play asked to download the model; status "${outcome.status}"`);
        if (!outcome.ok) throw new Error(`status "${outcome.status}"`);
        return { status: outcome.status };
      });
    }
    const failed = meter.failed.filter((f) => f.phase === "6 offline");
    await meter.setOffline(false);
    await context.setOffline(false);
    return { failedOffline: failed.length, failedSample: failed.slice(0, 5), run: number, rows, offline, freshFetchOffline: fresh, offlineNetwork: meter.of("6 offline"), allFinished: meter.finished,
      targets: [...new Set(meter.sessions.values())], servedFromCache: meter.cached,
      serviceWorkerRequests: meter.finished.filter((r) => r.target === "service_worker").length,
      fromServiceWorker: meter.finished.filter((r) => r.fromServiceWorker).length };
  } catch (error) {                                       // keep what was measured so far, and say where it stopped
    const status = page ? await statusOf(page) : "";
    return { run: number, rows, offline: [], offlineNetwork: { bytes: 0, requests: 0 }, freshFetchOffline: "not reached", allFinished: meter?.finished ?? [],
      targets: [...new Set(meter?.sessions.values() ?? [])], failure: `${String(error.message).split(String.fromCharCode(10))[0]}; status "${status}"` };
  } finally {
    meter?.close();
    await context.close().catch(() => {});
    rmSync(dir, { recursive: true, force: true });       // only the folder this run made
  }
}

// ---- the report

const runs = [];
for (let n = 1; n <= RUNS; n++) {
  console.log(`cold run ${n} of ${RUNS} ...`);
  runs.push(await oneRun(n));
  await sleep(2000);
}
const lines = [`MB = 1,000,000 bytes on the wire (encodedDataLength). Site ${SITE}. ${new Date().toISOString()}`];
for (const r of runs) {
  lines.push("", `Run ${r.run}: phase | MB | requests | seconds`);
  if (r.failure) lines.push(`  STOPPED: ${r.failure}`);
  for (const row of r.rows) lines.push(`  ${row.phase} | ${MB(row.bytes)} | ${row.requests} | ${row.seconds.toFixed(1)}`);
  lines.push(`  total of phases 1-3: ${MB(r.rows.filter((x) => /^[123]/.test(x.phase)).reduce((s, x) => s + x.bytes, 0))} MB`);
  lines.push(`  offline: fresh fetch ${r.freshFetchOffline}; bytes on the wire while offline ${MB(r.offlineNetwork.bytes)} MB in ${r.offlineNetwork.requests} requests`);
  for (const o of r.offline) lines.push(`  offline ${o.what}: ${o.ok ? "yes" : "NO"} | status "${o.status ?? ""}"${o.error ? ` | ${o.error}` : ""}`);
  if (r.failedOffline !== undefined) lines.push(`  requests that failed while offline: ${r.failedOffline}${r.failedSample.length ? `, e.g. ${r.failedSample.map((f) => `${f.error} ${f.url.slice(0, 90)}`).join(" ; ")}` : ""}`);
  lines.push(`  targets seen: ${r.targets.join(", ")}; service-worker requests ${r.serviceWorkerRequests}; answered by a service worker ${r.fromServiceWorker}`);
  const bigs = new Map();
  const nameOf = (url) => decodeURIComponent(/filename%3D%22([^%]+)%22/.exec(url)?.[1] ?? url.split("?")[0]);
  for (const f of r.allFinished) if (f.phase !== "6 offline") bigs.set(nameOf(f.url), (bigs.get(nameOf(f.url)) ?? 0) + f.bytes);
  lines.push("  5 largest downloads overall:", ...[...bigs].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([u, b]) => `    ${MB(b)} MB ${u}`));
}
console.log(lines.join("\n"));
if (OUT) {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(path.join(OUT, "measure.json"), JSON.stringify(runs, null, 1));
  writeFileSync(path.join(OUT, "measure.txt"), lines.join("\n"));
}
process.exit(0);
