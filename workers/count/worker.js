// funground-count: one cookie-free count of path-page opens.
//
// What is stored: the day (UTC), the path's name (one of five) and a number. One row per day and path.
// What is never read: the visitor's address, Cloudflare's guess at where they are, the browser's name, cookies,
// or any header except Origin. Nothing is logged.
// The request body must be exactly one of the five names. Anything else is dropped, so nobody can put free text
// into the database. Anyone can still send a valid request and raise a count: the numbers are a rough guide.

const SITE = "https://funground-hq.github.io";
const NAMES = ["learn", "learn/code", "learn/creative", "learn/ml", "learn/make"];
const MAX_BODY = 32;
const SQL = "INSERT INTO opens (day, path, n) VALUES (?1, ?2, 1) ON CONFLICT (day, path) DO UPDATE SET n = n + 1";

function answer(status) {
  return new Response(null, {
    status,
    headers: { "Access-Control-Allow-Origin": SITE, "Cache-Control": "no-store" },
  });
}

export async function handle(request, env, now = new Date()) {
  if (request.method === "OPTIONS") return answer(204);
  if (request.method !== "POST") return answer(405);
  try {
    if (new URL(request.url).pathname !== "/open") return answer(204);
    if (request.headers.get("Origin") !== SITE) return answer(204);
    const body = await request.text();
    if (body.length > MAX_BODY || !NAMES.includes(body)) return answer(204);
    const day = now.toISOString().slice(0, 10);
    await env.COUNTS.prepare(SQL).bind(day, body).run();
  } catch (error) {
    // The count is lost; the page never knows.
  }
  return answer(204);
}

export default {
  fetch(request, env) {
    return handle(request, env);
  },
};
