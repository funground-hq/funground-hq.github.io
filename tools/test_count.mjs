// Tests the path pages' count (S-379, site_src/javascripts/count.js) in headless Chrome.
//
//   node tools/test_count.mjs
//
// No network is used: every page and the Worker's address are answered by the test. Needs playwright-core and Chrome
// (the paths are below; change them for another computer).
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = (await import("file:///C:/Projects/funground-hq.github.io-bf14/tools/codemirror/node_modules/playwright-core/index.js")).default;

const CHROME = "C:/Users/samirj/AppData/Local/Google/Chrome/Application/chrome.exe";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = readFileSync(path.join(HERE, "..", "site_src", "javascripts", "count.js"), "utf8");
const SITE = "https://funground-hq.github.io";
const WORKER = "https://funground-count.samir-01a.workers.dev/open";
const PAGE = "<!doctype html><title>t</title><p>page</p><script src=\"/count.js\"></script>";

let passed = 0, failed = 0;
function check(name, ok, detail = "") {
  if (ok) passed++; else failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : " " + detail}`);
}

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

// Opens `url` on a fresh page. `workerAnswer` is "ok" or "never" (the request hangs, then is aborted at the end).
async function visit(url, { gpc = false, workerAnswer = "ok" } = {}) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const sent = [];
  const errors = [];
  const hanging = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  if (gpc) await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { value: true }));
  await page.route(WORKER, async (route) => {
    const request = route.request();
    sent.push({ body: request.postData(), headers: await request.allHeaders(), method: request.method() });
    if (workerAnswer === "never") hanging.push(route);
    else await route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": SITE } });
  });
  // The last route added is tried first, so the general one goes first.
  await page.route(`${SITE}/**`, (route) => route.fulfill({ contentType: "text/html", body: PAGE }));
  await page.route(`${SITE}/count.js`, (route) => route.fulfill({ contentType: "text/javascript", body: SCRIPT }));
  let loaded = true;
  try { await page.goto(url, { waitUntil: "load", timeout: 5000 }); } catch (error) { loaded = false; }
  await page.waitForTimeout(500);
  const result = { sent, errors, loaded };
  for (const route of hanging) await route.abort().catch(() => {});
  await context.close();
  return result;
}

const ml = await visit(`${SITE}/learn/ml/`);
check("the ML page sends exactly one request", ml.sent.length === 1, String(ml.sent.length));
check("its body is learn/ml", ml.sent[0]?.body === "learn/ml", String(ml.sent[0]?.body));
check("it is a POST", ml.sent[0]?.method === "POST");
check("it carries no cookie header", ml.sent[0] && !("cookie" in ml.sent[0].headers));
check("it carries no referer header", ml.sent[0] && !("referer" in ml.sent[0].headers));

const index = await visit(`${SITE}/learn/code/index.html`);
check("index.html counts as the path", index.sent.length === 1 && index.sent[0].body === "learn/code");

const other = await visit(`${SITE}/guide/01_hello/`);
check("another page sends nothing", other.sent.length === 0, String(other.sent.length));

const gpc = await visit(`${SITE}/learn/ml/`, { gpc: true });
check("Global Privacy Control sends nothing", gpc.sent.length === 0, String(gpc.sent.length));

const down = await visit(`${SITE}/learn/ml/`, { workerAnswer: "never" });
check("with the Worker silent, the page still loads", down.loaded);
check("with the Worker silent, nothing throws", down.errors.length === 0, down.errors.join("; "));

await browser.close();
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
