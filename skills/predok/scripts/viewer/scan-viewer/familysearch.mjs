// A FamilySearch scan brought to this computer through the user's own Chrome, for the viewer of a sheet (page.mjs)
// on a computer where an agent works (the skill of the Predok plugin). FamilySearch serves the deep-zoom tiles of a
// scan only to its own pages of a signed-in browser, so the tiles are loaded as images inside a tab of that Chrome
// (opened at the scan's page on FamilySearch) and their bytes are read through the DevTools protocol (CDP): the
// cookies never leave the browser. Chrome must listen for CDP (started with --remote-debugging-port, 9222 by
// default), as for the familysearch-scan helper of Imennyk. Plain ESM, no dependencies; the global WebSocket of
// Node 22 or newer (or one passed in).
//
// The tiles are written as `<dir>/<level>/<column>_<row>.jpg`, the layout the viewer's core reads from
// `image.tiles` of a sheet (256-pixel tiles, 1 pixel of overlap, the full size at level ceil(log2(max(w, h))).
import { familySearchTiles } from "./core.mjs";

export const TILE = 256;

/**
 * The grid of the deep-zoom tiles of a `width` × `height` image at `level`: by default one below the full size, as
 * the core lays them out, never below 8 or above the full size.
 */
export function tilePlan(width, height, level) {
  if (
    !Number.isInteger(width) ||
    width < 1 ||
    !Number.isInteger(height) ||
    height < 1
  )
    throw new Error(
      "the width and the height of the image must be positive integers",
    );
  const max = Math.ceil(Math.log2(Math.max(width, height)));
  const wanted = Number.isInteger(level) ? level : max - 1;
  const lvl = Math.min(max, Math.max(8, wanted));
  const factor = 2 ** (max - lvl);
  const cols = Math.ceil(width / (TILE * factor));
  const rows = Math.ceil(height / (TILE * factor));
  const names = [];
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++) names.push(`${String(c)}_${String(r)}`);
  return { max, level: lvl, factor, cols, rows, names };
}

/** The column and the row of a tile address of `level` (`…/image_files/<level>/<c>_<r>.jpg`), or null. */
export function tileOf(url, level) {
  const m = /\/image_files\/(\d+)\/(\d+)_(\d+)\.jpg(?:[?#].*)?$/.exec(
    String(url),
  );
  if (!m || Number(m[1]) !== level) return null;
  return `${m[2]}_${m[3]}`;
}

/**
 * A tab of a Chrome that listens for CDP at `endpoint` (http://127.0.0.1:9222): `send(method, params)` answers with
 * the result or throws the protocol error, `on(method, fn)` hears events, `close()` closes the tab.
 */
export async function openTab(endpoint, deps = {}) {
  const fetchFn = deps.fetch ?? globalThis.fetch;
  const Socket = deps.WebSocket ?? globalThis.WebSocket;
  if (typeof Socket !== "function")
    throw new Error(
      "this Node has no WebSocket: Node 22 or newer is needed to talk to Chrome",
    );
  const base = String(endpoint).replace(/\/+$/, "");
  if (!/^http:\/\/(127\.0\.0\.1|localhost|\[::1\]):\d+$/.test(base))
    throw new Error(
      "the Chrome endpoint must be http://127.0.0.1:<port> or http://localhost:<port>",
    );
  let tab;
  try {
    const answer = await fetchFn(`${base}/json/new?about:blank`, {
      method: "PUT",
    });
    if (!answer.ok) throw new Error(`HTTP ${String(answer.status)}`);
    tab = await answer.json();
  } catch (error) {
    throw new Error(
      `no Chrome listens at ${base} (${error instanceof Error ? error.message : String(error)}): start Chrome with --remote-debugging-port`,
      { cause: error },
    );
  }
  const ws = new Socket(tab.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", () => resolve(undefined));
    ws.addEventListener("error", () =>
      reject(new Error("could not connect to the tab of Chrome")),
    );
  });
  let id = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(String(e.data));
    if (m.id !== undefined && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) reject(new Error(`${String(m.error.message)}`));
      else resolve(m.result ?? {});
    } else if (m.method)
      for (const fn of listeners.get(m.method) ?? []) fn(m.params ?? {});
  });
  return {
    send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const i = ++id;
        pending.set(i, { resolve, reject });
        ws.send(JSON.stringify({ id: i, method, params }));
      });
    },
    on(method, fn) {
      listeners.set(method, [...(listeners.get(method) ?? []), fn]);
    },
    async close() {
      try {
        ws.close();
      } finally {
        await fetchFn(`${base}/json/close/${String(tab.id)}`).catch(
          () => undefined,
        );
      }
    },
  };
}

const sleepFor = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Downloads the tiles of the FamilySearch image `apid` (3:1:…) of `width` × `height` at `level` (one below the full
 * size by default) into `dir`, through a tab of the Chrome at `endpoint` opened at `page` (the scan's address on
 * FamilySearch, so the tab is FamilySearch's own and signed in). `write(path, bytes)` saves a tile.
 * Answers `{ level, cols, rows, saved, missing }`; throws when Chrome cannot be reached or no tile came (most often:
 * nobody is signed in to FamilySearch in that Chrome).
 */
export async function downloadTiles(
  {
    apid,
    width,
    height,
    level,
    page,
    dir,
    endpoint = "http://127.0.0.1:9222",
    timeoutMs = 90_000,
  },
  deps,
) {
  const plan = tilePlan(width, height, level);
  const base = familySearchTiles(apid);
  if (
    typeof page !== "string" ||
    !/^https:\/\/(www\.)?familysearch\.org\//.test(page)
  )
    throw new Error(
      "the page of the scan must be an address on familysearch.org",
    );
  const sleep = deps.sleep ?? sleepFor;
  const tab = await openTab(endpoint, deps);
  const requests = new Map();
  const done = new Map();
  tab.on("Network.responseReceived", (p) => {
    const name = tileOf(p.response?.url, plan.level);
    if (name) requests.set(p.requestId, { name, status: p.response.status });
  });
  tab.on("Network.loadingFinished", (p) => done.set(p.requestId, true));
  tab.on("Network.loadingFailed", (p) => done.set(p.requestId, false));
  try {
    await tab.send("Network.enable");
    await tab.send("Network.setCacheDisabled", { cacheDisabled: true });
    await tab.send("Page.enable");
    await tab.send("Page.navigate", { url: page });
    await sleep(deps.settleMs ?? 3000);
    const urls = plan.names.map((n) => `${base}${String(plan.level)}/${n}.jpg`);
    await tab.send("Runtime.evaluate", {
      expression: `(()=>{window.__predokTiles=${JSON.stringify(urls)}.map(u=>{const i=new Image();i.src=u;return i});return true})()`,
      returnByValue: true,
    });
    const step = deps.stepMs ?? 500;
    for (let waited = 0; waited < timeoutMs; waited += step) {
      const ended = [...requests.keys()].filter((k) => done.has(k)).length;
      if (ended >= plan.names.length) break;
      await sleep(step);
    }
    const saved = new Set();
    let refused = 0;
    for (const [requestId, { name, status }] of requests) {
      if (saved.has(name) || done.get(requestId) !== true) continue;
      if (status === 401 || status === 403) {
        refused++;
        continue;
      }
      if (status !== 200) continue;
      const body = await tab.send("Network.getResponseBody", { requestId });
      const bytes = body.base64Encoded
        ? Buffer.from(body.body, "base64")
        : Buffer.from(String(body.body), "binary");
      await deps.write(`${dir}/${String(plan.level)}/${name}.jpg`, bytes);
      saved.add(name);
    }
    if (saved.size === 0)
      throw new Error(
        refused > 0
          ? "FamilySearch refused the scan: sign in to FamilySearch in this Chrome and run again"
          : "no tile of the scan came from FamilySearch: sign in to FamilySearch in this Chrome and run again",
      );
    const missing = plan.names.filter((n) => !saved.has(n));
    return {
      level: plan.level,
      cols: plan.cols,
      rows: plan.rows,
      saved: saved.size,
      missing,
    };
  } finally {
    await tab.close();
  }
}
