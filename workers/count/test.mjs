// node --test workers/count/test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { handle } from "./worker.js";

const SITE = "https://funground-hq.github.io";
const NOW = new Date("2026-11-30T23:59:59Z");

function fakeD1({ fail = false } = {}) {
  const rows = new Map();
  const calls = [];
  return {
    rows, calls,
    COUNTS: {
      prepare(sql) {
        return {
          bind(...args) {
            return {
              async run() {
                if (fail) throw new Error("D1 is down");
                calls.push({ sql, args });
                const key = args.join("|");
                rows.set(key, (rows.get(key) ?? 0) + 1);
              },
            };
          },
        };
      },
    },
  };
}

function req(body, headers = { Origin: SITE }, method = "POST", url = "https://funground-count.example.workers.dev/open") {
  return new Request(url, { method, body: method === "POST" ? body : undefined, headers });
}

for (const name of ["learn", "learn/code", "learn/creative", "learn/ml", "learn/make"]) {
  test(`counts ${name} once with the UTC date`, async () => {
    const env = fakeD1();
    const res = await handle(req(name), env, NOW);
    assert.equal(res.status, 204);
    assert.deepEqual([...env.rows], [[`2026-11-30|${name}`, 1]]);
    assert.deepEqual(env.calls[0].args, ["2026-11-30", name]);
  });
}

test("a second open the same day increments", async () => {
  const env = fakeD1();
  await handle(req("learn/ml"), env, NOW);
  await handle(req("learn/ml"), env, NOW);
  assert.equal(env.rows.get("2026-11-30|learn/ml"), 2);
});

test("the statement is one upsert", async () => {
  const env = fakeD1();
  await handle(req("learn"), env, NOW);
  assert.equal(env.calls[0].sql,
    "INSERT INTO opens (day, path, n) VALUES (?1, ?2, 1) ON CONFLICT (day, path) DO UPDATE SET n = n + 1");
});

const dropped = {
  "unknown name": () => req("learn/other"),
  "empty body": () => req(""),
  "long body": () => req("learn/ml" + " ".repeat(40)),
  "wrong origin": () => req("learn", { Origin: "https://example.com" }),
  "missing origin": () => req("learn", {}),
  "GET": () => req("learn", { Origin: SITE }, "GET"),
  "another path": () => req("learn", { Origin: SITE }, "POST", "https://x.example/other"),
};
for (const [label, make] of Object.entries(dropped)) {
  test(`${label}: nothing stored`, async () => {
    const env = fakeD1();
    await handle(make(), env, NOW);
    assert.equal(env.rows.size, 0);
  });
}

test("GET answers 405, OPTIONS answers 204 with the origin header", async () => {
  assert.equal((await handle(req("", { Origin: SITE }, "GET"), fakeD1(), NOW)).status, 405);
  const res = await handle(req("", { Origin: SITE }, "OPTIONS"), fakeD1(), NOW);
  assert.equal(res.status, 204);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), SITE);
});

test("D1 throwing still gives 204", async () => {
  const res = await handle(req("learn"), fakeD1({ fail: true }), NOW);
  assert.equal(res.status, 204);
});

test("the response has no body and the two headers", async () => {
  const res = await handle(req("learn"), fakeD1(), NOW);
  assert.equal(res.body, null);
  assert.equal(await res.text(), "");
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), SITE);
  assert.equal(res.headers.get("Cache-Control"), "no-store");
});

test("the source never reads what identifies a person", () => {
  const source = readFileSync(fileURLToPath(new URL("./worker.js", import.meta.url)), "utf8").toLowerCase();
  for (const word of ["cf-connecting-ip", "request.cf", "user-agent", "console."]) {
    assert.ok(!source.includes(word), word);
  }
});
