// page_harness.js -- boot interactive.html headlessly: the real page, the
// real served files, a room's real driver payload (from
// tools/headless/run_room_driver.py), and a stand-in Plotly that records
// what it is asked to do. No WebGL and no Pyodide: it measures the
// chrome's MECHANISM -- drawer rows, ticks, focus, frames, Home -- never
// what a visitor sees. Tony's phone is that test.
//
// It needs jsdom, which the gallery does not carry. Since L-545
// (2026-11-26) the two walks the gallery run carries ("Drawer walk",
// "Clock walk") run through tools/headless/run_walk.py, which installs the
// library once, every package pinned by
// tools/headless/walks_library/package-lock.json, into the folder
// palomas_orrery_walks in the home folder (`run_walk.py --install`), and
// hands it over with NODE_PATH. A session running another walk by hand
// uses the same: NODE_PATH=<home>/palomas_orrery_walks/node_modules. From
// the gallery root:
//   node tools/headless/page_harness.js . solar-system /tmp/payload.json
// prints the drawer as the room opens. compare_rooms.js and every walk
// require it.
//
// Written October 2, 2026 with Anthropic's Claude Opus 5.5.
// Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515 step
// 2a: boot's fourth argument, {session}, opens the page with
// sessionStorage already holding those items, as a tab would after an
// earlier page kept them.)
// Updated November 7, 2026, night, with Anthropic's Claude Opus 5.5 (L-515
// part 4: boot's {query} adds to the address, "&freeze=1" say, and what
// the page hands Pyodide -- EPOCH_ISO among it -- is kept on
// window.__pyGlobals for a walk to read.)
// Updated November 8, 2026 with Anthropic's Claude Opus 5.5 (L-517 part 1:
// boot's {page} opens a planted copy of interactive.html in place of the
// real one, and {width} gives the window a phone's width.)
// Updated November 9, 2026 with Anthropic's Claude Opus 5.5 (L-519:
// boot's {serve} hands the page another file for a path it fetches,
// {"gallery/gallery_metadata.json": "<a copy holding scenes>"}.)
// Updated November 20, 2026 with Anthropic's Claude Opus 5.5 (L-529:
// boot's {selfStart} waits for a page that starts itself, an encounter,
// and the stand-in Plotly answers update.)
// Updated November 26, 2026 with Anthropic's Claude Opus 5.5 (L-545: the
// header says where the library lives and who runs the walks now.)
// Updated December 23, 2026 with Anthropic's Claude Opus 5.6 (L-588: a walk may
// load a planted copy of one of the page's own scripts, opts.scripts.)
// Updated December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529: opts.ready
// is handed the window as soon as the stand-in Plotly is in it, before the
// page draws; opts.local fills localStorage as opts.session does the other; opts.address
// opens the page at that whole address, as the browser's Back does.)
const fs = require("fs"), path = require("path");
const { JSDOM, ResourceLoader, VirtualConsole } = require("jsdom");

const PLOTLY_STUB = `
window.__calls = [];
function setPath(obj, key, val) {
  const parts = key.split(".");
  let o = obj;
  for (let i = 0; i < parts.length - 1; i++) { o[parts[i]] = o[parts[i]] || {}; o = o[parts[i]]; }
  o[parts[parts.length - 1]] = val;
}
window.Plotly = {
  newPlot: function (gd, data, layout) {
    gd.data = data; gd.layout = layout; gd._ev = gd._ev || {};
    gd.on = function (ev, fn) { (gd._ev[ev] = gd._ev[ev] || []).push(fn); };
    __calls.push(["newPlot"]); return Promise.resolve(gd);
  },
  restyle: function (gd, upd, idx) {
    (idx || []).forEach(function (ti, j) {
      Object.keys(upd).forEach(function (k) { const v = upd[k]; gd.data[ti][k] = Array.isArray(v) ? v[j] : v; });
    });
    __calls.push(["restyle", JSON.parse(JSON.stringify(upd))]); return Promise.resolve(gd);
  },
  relayout: function (gd, upd) {
    Object.keys(upd).forEach(function (k) { setPath(gd.layout, k, upd[k]); });
    __calls.push(["relayout", Object.keys(upd)]);
    (gd._ev && gd._ev.plotly_relayout || []).forEach(function (fn) { fn(upd); });
    return Promise.resolve(gd);
  },
  // L-529: an encounter applies each frame with one update (restyle and
  // relayout together).
  update: function (gd, upd, lay, idx) {
    window.Plotly.restyle(gd, upd || {}, idx);
    return window.Plotly.relayout(gd, lay || {});
  },
  addTraces: function (gd, t) { gd.data = gd.data.concat(t); __calls.push(["addTraces"]); return Promise.resolve(gd); },
  deleteTraces: function (gd) { return Promise.resolve(gd); },
  Fx: { unhover: function () {} },
  purge: function () {}
};`;

class Loader extends ResourceLoader {
  constructor(root, scripts) { super(); this.root = root; this.scripts = scripts || {}; }
  fetch(url, options) {
    const ROOT = this.root;
    if (url.indexOf("plot.ly") >= 0) { return Promise.resolve(Buffer.from(PLOTLY_STUB)); }
    if (url.startsWith("https://palomasorrery.com/")) {
      const rel = url.replace("https://palomasorrery.com/", "").split("?")[0];
      // L-588: a walk may load a planted copy of one of the page's own
      // scripts ({scripts: {"gallery/room_views.js": <its path>}}).
      const p = this.scripts[rel] || path.join(ROOT, rel);
      if (fs.existsSync(p)) { return Promise.resolve(fs.readFileSync(p)); }
    }
    return Promise.resolve(Buffer.from(""));
  }
}
function done() {
  return new Promise(function (res) { setTimeout(res, 30); });
}
async function boot(ROOT, EXHIBIT, PAYLOAD, OPTS) {
errors.length = 0;
const vc = new VirtualConsole();
vc.on("jsdomError", function (e) { errors.push("jsdomError: " + (e.stack || e.message)); });
vc.on("error", function (e) { errors.push("console.error: " + e); });
vc.on("warn", function (m) { if (String(m).indexOf(EXHIBIT) === 0) { errors.push("warn: " + m); } });

// L-517: a walk may boot a planted copy of the page ({page}) to show it
// can fail, and a phone's width ({width}).
const html = fs.readFileSync((OPTS && OPTS.page) || path.join(ROOT, "interactive.html"), "utf8");
const dom = new JSDOM(html, {
  url: (OPTS && OPTS.address) || "https://palomasorrery.com/interactive.html?exhibit=" + EXHIBIT + ((OPTS && OPTS.query) || ""),
  runScripts: "dangerously", resources: new Loader(ROOT, OPTS && OPTS.scripts), virtualConsole: vc,
  pretendToBeVisual: true,
  beforeParse: function (win) {
    const payload = fs.readFileSync(PAYLOAD, "utf8");
    // L-515 step 2a: a walk may open the page with sessionStorage already
    // holding what an earlier page in the same tab kept (the root's ticks).
    if (OPTS && OPTS.width) {
      Object.defineProperty(win, "innerWidth", { value: OPTS.width, configurable: true });
    }
    const session = (OPTS && OPTS.session) || {};
    Object.keys(session).forEach(function (k) { win.sessionStorage.setItem(k, session[k]); });
    const local = (OPTS && OPTS.local) || {};
    Object.keys(local).forEach(function (k) { win.localStorage.setItem(k, local[k]); });
    if (OPTS && OPTS.ready) {
      Object.defineProperty(win, "Plotly", { configurable: true, set: function (v) {
        Object.defineProperty(win, "Plotly", { value: v, writable: true, configurable: true });
        OPTS.ready(win);
      } });
    }
    const serve = (OPTS && OPTS.serve) || {};
    win.fetch = function (url) {
      const rel = String(url).replace("https://palomasorrery.com/", "").split("?")[0];
      const p = serve[rel] || path.join(ROOT, rel);
      if (!fs.existsSync(p)) { return Promise.resolve({ ok: false, status: 404, text: function () { return Promise.resolve(""); }, json: function () { return Promise.resolve({}); } }); }
      const body = fs.readFileSync(p, "utf8");
      return Promise.resolve({ ok: true, status: 200, text: function () { return Promise.resolve(body); }, json: function () { return Promise.resolve(JSON.parse(body)); } });
    };
    win.loadPyodide = function () {
      return Promise.resolve({
        FS: { mkdirTree: function () {}, writeFile: function () {} },
        globals: { set: function (k, v) { (win.__pyGlobals = win.__pyGlobals || {})[k] = v; } },
        runPythonAsync: function () { return Promise.resolve(payload); }
      });
    };
  }
});
const w = dom.window;
w.requestAnimationFrame = function () { return 0; };


  await new Promise(function (res) { w.addEventListener("load", res); });
  if (errors.length) { throw new Error("page script failed on load"); }
  // L-529: an encounter starts itself (no consent gate, no Pyodide), so
  // the harness waits for it to say Ready instead of starting it again.
  if (OPTS && OPTS.selfStart) {
    for (let k = 0; k < 200; k++) {
      const s = w.document.getElementById("loading-status").textContent;
      if (s === "Ready" || /^Failed/.test(s)) { break; }
      await new Promise(function (r) { setTimeout(r, 25); });
    }
  } else {
    await w.eval("initSunExhibit()");
  }
  await done();
  return w;
}
const errors = [];
module.exports = { boot: boot, errors: errors, done: done };

if (require.main === module) {
  boot(process.argv[2], process.argv[3] || "solar-system", process.argv[4]).catch(function (e) { console.log("BOOT FAILED:", e.message); console.log(errors.join("\n---\n").slice(0, 3000)); process.exit(1); }).then(function (w) {
    const st = document => document.getElementById("loading-status").textContent;
    console.log("status:", st(w.document));
    console.log("errors:", errors);
    const rows = w.document.querySelectorAll("#sun-drawer-list > *");
    rows.forEach(function (r) { console.log((r.hidden ? "  [hidden] " : "  ") + r.className + " | " + r.textContent.trim().replace(/\s+/g, " ")); });
    console.log("count:", w.document.getElementById("sun-drawer-count").textContent,
                "handle:", w.document.getElementById("sun-drawer-label").textContent);
  });
}
