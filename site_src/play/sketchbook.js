// The sketchbook in Play (S-239): sign in to GitHub, open a sketch from your sketchbook repository, save the sketch back.
// The sign-in is the GitHub App flow of spike S-238 (research.md there): the App, PKCE, and the exchange Worker that holds the
// client secret. The token lives in sessionStorage (this tab only); only the repository's name is kept in localStorage.
// play.js gives this file what it needs (hooks) and puts the three menu items in the File menu.

const CLIENT_ID = "Iv23limVsNiPj9pOVmOM";                           // the GitHub App's client ID (public)
const APP_SLUG = "funground-play";                                  // github.com/apps/<slug>
const EXCHANGE_URL = "https://funground-token.samir-01a.workers.dev";
const SKETCH_DIR = "sketches";                                      // the sketchbook template's folder
const TEMPLATE_OWNER = "funground-hq";                              // the sketchbook template: github.com/funground-hq/sketchbook
const TEMPLATE_NAME = "sketchbook";
const API = "https://api.github.com";

const AUTH_KEY = "fg-play-github";                                  // sessionStorage: { token, refresh, expires, login }
const PENDING_KEY = "fg-play-github-pending";                       // sessionStorage: { state, verifier } during the redirect
const TEXT_KEY = "fg-play-github-sketch";                           // sessionStorage: the sketch's text across the redirect
const QUERY_KEY = "fg-play-github-query";                           // sessionStorage: the page's own ?query across the redirect
const REPO_KEY = "funground.play.sketchbook";                       // localStorage: "owner/name"
const INSTALL_KEY = "fg-play-github-install";                       // sessionStorage: "1" while the learner is away connecting the sketchbook

const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const randomString = () => b64url(crypto.getRandomValues(new Uint8Array(32)));
const toBase64 = (text) => {
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
};
const fromBase64 = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, "")), (c) => c.charCodeAt(0)));
const encodePath = (path) => path.split("/").map(encodeURIComponent).join("/");       // each part, keeping the slashes

function store(area, name, value) {
  try {
    if (value === undefined) area.removeItem(name);
    else area.setItem(name, typeof value === "string" ? value : JSON.stringify(value));
  } catch { /* private window or no room: it lasts only until the page goes */ }
}
function fetchStored(area, name, parse = true) {
  try {
    const text = area.getItem(name);
    return text === null ? null : parse ? JSON.parse(text) : text;
  } catch {
    return null;
  }
}

// GitHub sends the learner back to the callback address (after signing in) or the Setup URL (after connecting the sketchbook,
// funground #28), which have no ?query: put back the page's own (?example=, ?guide=, ?preview= when testing), with GitHub's
// own parameters. This runs when the module loads, before Play reads its address.
function restoreQuery() {
  const returned = new URLSearchParams(location.search);
  if (!returned.has("code") && !returned.has("setup_action")) return;
  const kept = fetchStored(sessionStorage, QUERY_KEY, false);
  store(sessionStorage, QUERY_KEY, undefined);
  if (!kept) return;
  const params = new URLSearchParams(kept);
  for (const [name, value] of returned) params.set(name, value);
  history.replaceState(null, "", location.pathname + "?" + params + location.hash);
}
restoreQuery();

function make(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) node.setAttribute(name, value);
  node.append(...children);
  return node;
}

/**
 * hooks: { getText(), getName(), setText(text), openSketch(name, text) -> the name it was given, say(text) }.
 * Returns { items: [buttons for the File menu], finish() }: call finish() once the page has opened its sketch.
 */
export function createSketchbook(hooks) {
  let auth = fetchStored(sessionStorage, AUTH_KEY);            // { token, refresh, expires, login } or null
  const paths = new Map();                                     // a sketch's name in Play -> the path it came from
  const shas = new Map();                                      // a path -> the sha of the version we last read or wrote

  const signInItem = make("button", { class: "fg-play__minebtn", type: "button", title: "Keep your sketches in your own GitHub sketchbook" });
  const openItem = make("button", { class: "fg-play__minebtn", type: "button", title: "Open a sketch from your sketchbook on GitHub" }, "Open from sketchbook…");
  const saveItem = make("button", { class: "fg-play__minebtn", type: "button", title: "Save this sketch to your sketchbook on GitHub" }, "Save to sketchbook");

  function showState() {
    signInItem.textContent = auth ? `Signed in as ${auth.login} · Sign out` : "Sign in to GitHub";
    openItem.hidden = saveItem.hidden = !auth;
  }

  // ---- talking to GitHub

  function keep() { store(sessionStorage, AUTH_KEY, auth ?? undefined); }
  function setAuth(data, login) {
    auth = {
      token: data.access_token,
      refresh: data.refresh_token || null,
      expires: data.expires_in ? Date.now() + (data.expires_in - 60) * 1000 : null,
      login: login ?? auth?.login ?? "",
    };
    keep();
  }
  function forget() {
    auth = null;
    store(sessionStorage, AUTH_KEY, undefined);
    store(sessionStorage, PENDING_KEY, undefined);
    showState();
  }

  // A refresh token works once: the answer replaces both tokens.
  async function refresh() {
    if (!auth?.refresh) return false;
    try {
      const response = await fetch(`${EXCHANGE_URL}/refresh`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: auth.refresh }),
      });
      const data = await response.json().catch(() => ({}));
      if (data.access_token) { setAuth(data); return true; }
    } catch { /* offline: fall through */ }
    forget();
    hooks.say("Your GitHub sign-in ran out. Please sign in again.");
    return false;
  }

  async function github(method, path, body) {
    if (auth?.expires && Date.now() > auth.expires) await refresh();
    if (!auth) return null;
    const send = () => fetch(API + path, {
      method,
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${auth.token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    let response = await send();
    if (response.status === 401 && auth?.refresh && (await refresh())) response = await send();
    return response;
  }

  // ---- signing in and out

  const redirectUri = () => location.origin + location.pathname;

  async function startSignIn() {
    const state = randomString();
    const verifier = randomString();
    const challenge = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
    store(sessionStorage, PENDING_KEY, { state, verifier });
    store(sessionStorage, TEXT_KEY, hooks.getText());          // the page goes to GitHub and back: keep what the learner has typed
    store(sessionStorage, QUERY_KEY, location.search || undefined);   // and the address's own settings
    const url = new URL("https://github.com/login/oauth/authorize");
    url.search = new URLSearchParams({
      client_id: CLIENT_ID, redirect_uri: redirectUri(), state, code_challenge: challenge, code_challenge_method: "S256",
    });
    location.assign(url);
  }

  async function signOut() {
    const old = auth;
    forget();
    hooks.say("Signed out of GitHub.");
    if (old) {
      try {
        await fetch(`${EXCHANGE_URL}/revoke`, {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ access_token: old.token }),
        });
      } catch { /* the token still runs out by itself */ }
    }
  }

  // The address carries ?code=... when GitHub sends the learner back from signing in, and ?installation_id=...&setup_action=...
  // from connecting the sketchbook (the App's Setup URL is Play). They are taken out of the address at once. installation_id
  // can be made up by anyone, so it is never used: coming back from GitHub is only a reason to ask GitHub again.
  const params = new URLSearchParams(location.search);
  const returned = params.get("code") ? { code: params.get("code"), state: params.get("state") } : null;
  const backFromConnecting = params.has("setup_action") || fetchStored(sessionStorage, INSTALL_KEY, false) === "1";
  store(sessionStorage, INSTALL_KEY, undefined);
  if (returned || params.has("setup_action")) {
    for (const name of ["code", "state", "iss", "installation_id", "setup_action"]) params.delete(name);   // iss: GitHub names itself as the issuer (RFC 9207)
    const rest = params.toString();
    history.replaceState(null, "", location.pathname + (rest ? "?" + rest : "") + location.hash);
  }

  async function finishSignIn() {
    const pending = fetchStored(sessionStorage, PENDING_KEY);
    store(sessionStorage, PENDING_KEY, undefined);
    if (!pending || returned.state !== pending.state) {
      hooks.say("GitHub sign-in was stopped because the answer did not match. Please try again.");
      return;
    }
    let data = {};
    try {
      const response = await fetch(`${EXCHANGE_URL}/token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: returned.code, redirect_uri: redirectUri(), code_verifier: pending.verifier }),
      });
      data = await response.json().catch(() => ({}));
    } catch { /* offline */ }
    if (!data.access_token) {
      hooks.say("GitHub did not sign you in. Please try again.");
      return;
    }
    setAuth(data, "");
    const me = await github("GET", "/user");
    if (!me?.ok) {
      forget();
      hooks.say("GitHub did not sign you in. Please try again.");
      return;
    }
    auth.login = (await me.json()).login;
    keep();
    showState();
    hooks.say(`Signed in to GitHub as ${auth.login}.`);
    return true;
  }

  // After the page has opened its sketch: finish a sign-in, and give the learner back the text they had before it.
  async function finish() {
    showState();
    const kept = fetchStored(sessionStorage, TEXT_KEY, false);
    if (kept !== null) {
      store(sessionStorage, TEXT_KEY, undefined);
      if (kept !== hooks.getText()) hooks.setText(kept);
    }
    // Just signed in: if Play cannot see a sketchbook yet, say the one more step now, not when the learner first opens it
    // (funground #28). Just back from connecting it: open it.
    const signedIn = returned ? await finishSignIn() : false;
    if (!auth) {
      if (backFromConnecting) hooks.say("Sign in to GitHub (File menu) to open your sketchbook.");
      return;
    }
    if (backFromConnecting) await openFromSketchbook();
    else if (signedIn) {
      const repos = await listRepos();
      if (repos && !repos.length) await openFromSketchbook();
    }
  }

  // ---- the sketchbook repository

  const chosenRepo = () => fetchStored(localStorage, REPO_KEY, false);

  // The repositories the learner gave the App: "owner/name" for each, or null if GitHub would not say.
  async function listRepos() {
    const installs = await github("GET", "/user/installations");
    if (!installs?.ok) return null;
    const names = [];
    for (const install of (await installs.json()).installations) {
      const repos = await github("GET", `/user/installations/${install.id}/repositories`);
      if (repos?.ok) for (const repo of (await repos.json()).repositories) names.push(repo.full_name);
    }
    return names;
  }

  // A sketch's file name in the sketchbook: letters, digits and _, as the template's sketches have.
  const pathOf = (name) => paths.get(name) ?? `${SKETCH_DIR}/${name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "sketch"}.py`;

  // ---- Open from sketchbook: a small dialog with the repository and the list of sketches

  const dialogTitle = make("h2", {}, "Your sketchbook");
  const repoSelect = make("select", { "aria-label": "Sketchbook repository" });
  const repoRow = make("label", { class: "fg-play__bookrepo" }, "Sketchbook ", repoSelect);
  const bookList = make("div", { class: "fg-play__booklist" });
  const bookNote = make("p", { class: "fg-play__booknote", role: "status" });
  const closeButton = make("button", { class: "fg-play__minebtn", type: "button" }, "Close");
  const dialog = make("dialog", { class: "fg-play__bookdialog", "aria-label": "Your sketchbook" }, dialogTitle, repoRow, bookNote, bookList, closeButton);
  document.body.append(dialog);
  closeButton.addEventListener("click", () => dialog.close());

  function note(text, ...extra) {
    bookNote.replaceChildren(text, ...extra);
  }

  async function showSketches(repo) {
    bookList.replaceChildren();
    note("Looking in your sketchbook…");
    const response = await github("GET", `/repos/${repo}/contents/${SKETCH_DIR}`);
    if (!response) return dialog.close();
    if (!response.ok) {
      note(response.status === 404 ? `There is no sketches folder in ${repo}.` : `GitHub would not show ${repo} (${response.status}).`);
      return;
    }
    const names = (await response.json()).filter((item) => item.type === "file" && item.name.endsWith(".py"));
    note(names.length ? "Choose a sketch to open." : "There are no sketches in this sketchbook yet. Save one to start.");
    for (const item of names) {
      const button = make("button", { class: "fg-play__minebtn", type: "button" }, item.name);
      button.addEventListener("click", () => openOne(repo, item.path));
      bookList.append(button);
    }
  }

  async function openOne(repo, path) {
    note(`Opening ${path}…`);
    const response = await github("GET", `/repos/${repo}/contents/${encodePath(path)}`);
    if (!response?.ok) {
      note("GitHub would not open that sketch. Please try again.");
      return;
    }
    const file = await response.json();
    dialog.close();
    const name = await hooks.openSketch(path.split("/").pop().replace(/\.py$/, ""), fromBase64(file.content).replace(/\r\n?/g, "\n"));
    paths.set(name, path);
    shas.set(path, file.sha);
    hooks.say(`Opened ${path} from your sketchbook.`);
  }

  // Signed in, but Play can see no sketchbook (funground #28). Signing in only says who the learner is: Play sees a repository
  // only once the App is installed on it ("connected"), and a new account may have no sketchbook at all. If Play can find the
  // learner's sketchbook (one of their public repositories made from the template), it names it and asks for the one step;
  // otherwise it gives both. Connecting happens in this tab: GitHub sends the learner back to Play (the App's Setup URL),
  // which opens the sketchbook. Making a sketchbook opens in a new tab; when the learner comes back to this one, Play asks again.
  let settingUp = false;

  // The learner's sketchbook made from the template, "owner/name", or null. Public repositories only, and only a few asked about.
  async function findOwnSketchbook() {
    const list = await github("GET", `/users/${encodeURIComponent(auth.login)}/repos?per_page=100&sort=updated`);
    if (!list?.ok) return null;
    const repos = (await list.json()).filter((repo) => !repo.fork);
    const likely = [...repos.filter((repo) => /sketch/i.test(repo.name)), ...repos.filter((repo) => !/sketch/i.test(repo.name))].slice(0, 5);
    for (const repo of likely) {
      const one = await github("GET", `/repos/${repo.full_name}`);
      if (one?.ok && (await one.json()).template_repository?.full_name === `${TEMPLATE_OWNER}/${TEMPLATE_NAME}`) return repo.full_name;
    }
    return null;
  }

  function connect() {
    store(sessionStorage, INSTALL_KEY, "1");
    store(sessionStorage, TEXT_KEY, hooks.getText());              // the page goes to GitHub and back: keep what the learner has typed
    store(sessionStorage, QUERY_KEY, location.search || undefined); // and the address's own settings
    location.assign(`https://github.com/apps/${APP_SLUG}/installations/new`);
  }

  async function showSetUp() {
    settingUp = true;
    note("Looking for your sketchbook…");
    const own = await findOwnSketchbook();
    if (!settingUp) return;                                          // the learner closed the dialog meanwhile
    const connectButton = make("button", { class: "fg-btn fg-play__bookconnect", type: "button" }, "Connect your sketchbook");
    connectButton.addEventListener("click", connect);
    const again = make("button", { class: "fg-play__minebtn fg-play__bookagain", type: "button" }, "Look again");
    again.addEventListener("click", openFromSketchbook);
    const howTo = (name) => make("p", { class: "fg-play__booknote" },
      `On GitHub, choose Only select repositories, pick ${name}, then press Install. GitHub brings you back here.`);
    if (own) {
      note(`One more step: let Play use your sketchbook, ${own}.`);
      bookList.replaceChildren(connectButton, howTo(own.split("/")[1]), again);
      return;
    }
    const link = make("a", { href: `https://github.com/new?template_owner=${TEMPLATE_OWNER}&template_name=${TEMPLATE_NAME}`,
      target: "_blank", rel: "noopener" }, "Make your sketchbook");
    note("Play cannot see a sketchbook yet.");
    bookList.replaceChildren(make("ol", { class: "fg-play__booksteps" },
      make("li", {}, link, ` on GitHub, if you have not yet: press Create repository. A name such as ${TEMPLATE_NAME} is fine.`),
      make("li", {}, "Let Play use it: ", connectButton, " ", howTo("your sketchbook"))), again);
  }
  dialog.addEventListener("close", () => { settingUp = false; });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && settingUp && dialog.open) openFromSketchbook();
  });
  // Back from GitHub with the browser's Back button, the page may come back as it was, without loading again: open the sketchbook.
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted || fetchStored(sessionStorage, INSTALL_KEY, false) !== "1") return;
    store(sessionStorage, INSTALL_KEY, undefined);
    if (auth) openFromSketchbook();
  });

  async function openFromSketchbook() {
    if (!dialog.open) dialog.showModal();                      // "Look again" asks from inside the open dialog
    bookList.replaceChildren();
    repoRow.hidden = true;
    settingUp = false;
    note("Looking for your sketchbook…");
    const repos = await listRepos();
    if (repos === null) {
      note("GitHub would not say which sketchbooks you have. Please sign in again.");
      return;
    }
    if (!repos.length) {
      await showSetUp();
      return;
    }
    const wanted = chosenRepo();
    const repo = repos.includes(wanted) ? wanted : repos[0];
    repoSelect.replaceChildren(...repos.map((name) => make("option", { value: name }, name)));
    repoSelect.value = repo;
    repoRow.hidden = repos.length < 2;
    store(localStorage, REPO_KEY, repo);
    await showSketches(repo);
  }
  repoSelect.addEventListener("change", () => {
    store(localStorage, REPO_KEY, repoSelect.value);
    showSketches(repoSelect.value);
  });

  // ---- Save to sketchbook

  async function save() {
    let repo = chosenRepo();
    if (!repo) {
      const repos = await listRepos();
      if (!repos?.length) {
        if (repos) await openFromSketchbook();                           // it says how to connect the sketchbook
        else hooks.say("GitHub would not say which sketchbooks you have. Please sign in again.");
        return;
      }
      repo = repos[0];
      store(localStorage, REPO_KEY, repo);
    }
    const name = hooks.getName();
    const path = pathOf(name);
    const url = `/repos/${repo}/contents/${encodePath(path)}`;
    hooks.say(`Saving ${path}…`);
    const now = await github("GET", url);
    if (!now) return;
    let sha = null;
    if (now.ok) {
      sha = (await now.json()).sha;
      if (sha !== shas.get(path) && !confirm(`${path} is already in your sketchbook and is different from the one you opened. Save over it?`)) {
        hooks.say("Not saved. Your sketchbook is as it was.");
        return;
      }
    } else if (now.status !== 404) {
      hooks.say(`GitHub would not let this sketch be saved (${now.status}).`);
      return;
    }
    const put = (withSha) => github("PUT", url, {
      message: `Save ${name} from Play`,
      content: toBase64(hooks.getText()),
      ...(withSha ? { sha: withSha } : {}),
    });
    let result = await put(sha);
    if (result && (result.status === 409 || result.status === 422)) {
      // Changed on GitHub since we looked: read its sha again and ask before writing over it.
      const again = await github("GET", url);
      if (again?.ok) {
        sha = (await again.json()).sha;
        if (!confirm(`${path} changed on GitHub just now. Save over it?`)) {
          hooks.say("Not saved. Your sketchbook is as it was.");
          return;
        }
        result = await put(sha);
      }
    }
    if (!result?.ok) {
      hooks.say(`GitHub would not let this sketch be saved${result ? ` (${result.status})` : ""}.`);
      return;
    }
    const saved = await result.json();
    paths.set(name, path);
    shas.set(path, saved.content.sha);
    hooks.say(`Saved ${path} to your sketchbook (${repo}).`);
  }

  signInItem.addEventListener("click", () => (auth ? signOut() : startSignIn()));
  openItem.addEventListener("click", openFromSketchbook);
  saveItem.addEventListener("click", save);
  showState();

  return { items: [signInItem, openItem, saveItem], finish };
}
