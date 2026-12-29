// walk_first_guide.js -- a first visit's guide (L-527), walked in a real
// browser: the five steps by the visitor's own actions, the ring on its
// body measured against Plotly 2.35.2's own placement, every card clear
// of its target, upright, and the setting's states; held sideways, the
// room's one line and the guide's paused card.
//
// Claude-only tooling (L-405), like the other walks, but in a REAL browser
// rather than jsdom: Playwright's Chromium with WebGL, the real page, the
// real served files, the real Plotly 2.35.2 (served from the npm package
// plotly.js-dist-min@2.35.2 in place of the CDN), and the room's real
// driver payload from run_room_driver.py handed over in place of Pyodide,
// as page_harness.js does. Its library has its own folder in the home
// folder, palomas_orrery_guide_walk (never palomas_orrery_walks, the
// jsdom walks' folder), pinned by tools/headless/guide_walk_library/
// (L-578, Dec 11, 2026, Tony's addition). Once, in PowerShell:
//   cd $HOME\palomas_orrery_guide_walk   (copy the two files there first)
//   $env:PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = "1"; npm ci
// then, from the gallery root, with
// NODE_PATH=<home>/palomas_orrery_guide_walk/node_modules and
// WALK_CHANNEL=chrome (the computer's Chrome; no browser is downloaded):
//   node tools/headless/walk_first_guide.js . <payload.json> [planted page]
// Given a planted copy of interactive.html as its third argument it walks
// that page instead; a copy that does not tell the guide a box opened
// must fail at step 2.
//
// What a visitor does is done as a visitor does it, with the mouse: a drag
// turns the picture; a click at the RING's centre must open Earth's box
// (and Halley's), which is the proof that the ring sits on the dot Plotly
// picks; the menu button, Center on Earth, the Moon's tick box and the
// card's buttons are clicked. The ring is also held to a Plotly scene
// annotation pinned at the same point, Plotly's own placement, within
// RING_TOLERANCE_PX. Its report names each step passed and whether the
// ring was drawn (the coordinating session's change of 2026-11-12).
// It is not the phone: a finger, the phone's own browser and Tony's eyes
// are the test of what a visitor sees.
//
// UPRIGHT ONLY, by Tony's ruling of 2026-11-12, 13:18 and 13:44 (L-527):
// the room is built and used upright, so the five steps are walked
// upright. Sideways the walk checks the ruling instead: the line "This
// room works best with your phone upright." at the top, letting the
// picture turn and zoom; the guide paused on "Turn your phone upright to
// continue.", no action counting; and, turned upright, the same step
// going on.
//
// Written November 12, 2026 with Anthropic's Claude Opus 5.5 (L-527).
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's second push: the library's own folder and pinned list,
// above; comments only).
// Updated December 12, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// third push: the front page walked as design A3 -- "Show me around" and
// "Everything in the orrery" with their notes, the Tutorial row only on a
// return, A3's order and ten worlds; Everything opens the list with no
// guide; a world's row on a first visit opens with no guide, finding A).
// Updated December 12, 2026 with Anthropic's Claude Opus 5.5 (L-578, push
// 4: a world's row opens its scene, scene=mars, centred on Mars; Halley
// sits in Closed orbits, the comets' two groups).
// Updated December 12, 2026, night, with Anthropic's Claude Opus 5.5 (L-578,
// push 5, R5: the ways in are walked under the Spacecraft line and above
// Sources).
// Updated December 13, 2026 with Anthropic's Claude Opus 5.5 (L-578, push
// 6): barWalk, the views bar at least 8 px clear of the list button at
// phone sizes in the Earth and Sun rooms, the count line gone; planted.
// Updated December 13, 2026 with Anthropic's Claude Opus 5.5 (L-578, push
// 7, Tony's ruling of Dec 13, 13:42): the guide's Center on Earth held to
// the Earth room's World view by name, the Moon held back, its row at the
// list's top; two planted pages caught (earthStepPlanted).
// Updated December 13, 2026, later (L-578 push 7, Tony's phone look of
// 15:17 and his "Yes, build it with those words"): the crust close up and
// left in view two seconds, the Moon's tick framed as the World view, the
// views card and Measured (earthStepDrive); six planted pages.
// Updated December 13, 2026, evening (Tony, before his commit): Take me
// there read by the page's events, not a clock allowed (watchArm, goRead,
// goFaults): the swing on time by the clock, the grid turned on once; the
// swing's length printed; two more planted pages.
// Updated December 13, 2026, night (Tony's ruling of 18:37, B): after the
// guide, his own case, zoomed in, the Moon and Mars unticked, the view
// kept; Mars ticked, reframed (untickCase); the old reframe planted.
// Updated December 17, 2026 with Anthropic's Claude Opus 5.5 (L-593, Build
// 2; the brief COORD_L593_five_controls_build_brief_20261217.md): the
// guide's Earth step shows the grid and it is never turned on again on the
// way to Halley (Tony's ruling 1 of Dec 17 on Part 1; goFaults, and a
// planted page with World's grid off); the list button's two ovals, one
// row, 8 px apart, the count whole, in both rooms' views at 320 to 375 px
// and at the longest name, a planted page with the bar a block caught.
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597 with
// L-595's item 2; the brief COORD_L597_press_and_guide_brief_20261219.md):
// step 4 in Tony's order of Dec 19 (earthStepDrive): the views card, no
// box on arrival; Measured opening the crust's box in its words; the Hill
// Sphere's card clear of that box, the list at its row, and at its row
// again when opened by its button; the tick taking the buttons away, the
// frame holding the Hill Sphere; the comet card. The Moon's card and its
// plant gone; five planted pages added (earthStepPlanted).
// Updated December 21, 2026 with Anthropic's Claude Opus 5.6 (L-595, brief
// COORD_L595_guide_and_front_page_brief_20261221.md): the whole guide walked
// twice at each size: from the room's own address to "Stay here", and from
// the front page's "Show me around" to "Take me where we started" (fullWalk,
// fromFront), in a browser that keeps the pages behind it. startWalk: the
// landing at the ways in and the Tutorial row, the page kept by the browser
// (pageshow, persisted) and loaded again, before and after the counts; a
// visitor who scrolls first left alone; Back after it; "Everything in the
// orrery" at the list's top; "Explore the solar system" as before. Ten
// planted pages (startPlanted). WALK_ONLY=start walks these alone.
// Updated December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615, the
// front page's new order): "Show me around" is read and pressed in its own
// block at the top (lobby-show-ways), "What to expect inside" under the
// lineup's heading; a browser that keeps nothing is landed at "Everything
// in the orrery", the first button of the block at the bottom.
// Updated December 28, 2026, later, with Anthropic's Claude Opus 5.6 (L-615,
// COORD_L615_repairs_brief_20261228.md): the card that waits for the Hill
// Sphere's box to be closed, clear of the box, a tap on the picture beside
// it, and the comet card with the whole sphere in sight; "Take me where we
// started" at the front page's top; four planted pages for the first, three
// of them at 375 x 667, where the faults were, and the landing's own.
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(process.argv[2] || ".");
const PAYLOAD = process.argv[3];
const PAGE = process.argv[4];
const BUNDLE = require.resolve("plotly.js-dist-min/plotly.min.js");
const ORIGIN = "https://palomasorrery.com/";
const RING_TOLERANCE_PX = 3;

const SIZES = [
  { name: "upright 390 x 844", w: 390, h: 844 },
  { name: "upright 375 x 667", w: 375, h: 667 },
];
// Each phone held sideways, and the same phone turned upright.
const SIDEWAYS = [
  { name: "sideways 844 x 390", w: 844, h: 390, upright: { width: 390, height: 844 } },
  { name: "sideways 667 x 375", w: 667, h: 375, upright: { width: 375, height: 667 } },
];
const LINE_WORDS = "This room works best with your phone upright.";
const PAUSED_WORDS = "Turn your phone upright to continue.";

let failed = 0, passed = 0;
const swingSeen = [];   // Take me there's swing as measured, size by size
const stepsPassed = [];
function ok(cond, what) {
  if (cond) { passed += 1; console.log("  ok   " + what); }
  else { failed += 1; console.log("  FAIL " + what); }
  return !!cond;
}

const PYODIDE_STUB = `
window.loadPyodide = async function () {
  const payload = await (await fetch("/__walk_payload.json")).text();
  return { FS: { mkdirTree: function () {}, writeFile: function () {} },
           globals: { set: function () {} },
           runPythonAsync: async function () { return payload; } };
};`;

// A fresh browser profile serving the site from ROOT; urls lists every
// page of the site asked for, address and all (the front page's ways in
// are read there before the room takes guide out of its address).
async function makeContext(browser, size, opts) {
  opts = opts || {};
  const urls = [];
  const context = await browser.newContext({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: 1 });
  await context.route("**/*", function (route) {
    const url = route.request().url();
    if (url.startsWith(ORIGIN) && /\.html(\?|#|$)/.test(url)) { urls.push(url); }
    if (url.indexOf("cdn.plot.ly/plotly-") >= 0) {
      return route.fulfill({ status: 200, contentType: "application/javascript", body: fs.readFileSync(BUNDLE) });
    }
    if (url.indexOf("cdn.jsdelivr.net/pyodide/") >= 0 && url.endsWith("pyodide.js")) {
      return route.fulfill({ status: 200, contentType: "application/javascript", body: PYODIDE_STUB });
    }
    if (url.startsWith(ORIGIN)) {
      const rel = decodeURIComponent(url.slice(ORIGIN.length).split("?")[0].split("#")[0]);
      if (rel === "__walk_payload.json") {
        return route.fulfill({ status: 200, contentType: "application/json", body: fs.readFileSync(PAYLOAD) });
      }
      const own = opts.page || PAGE;   // L-578 push 6: a step may serve its own planted page
      const file = rel === "interactive.html" && own ? own :
        rel === "index.html" && opts.front ? opts.front : path.join(ROOT, rel);
      // L-595: the counts held back until the walk lets them go.
      if (rel === "data/objects_config.json" && opts.hold && opts.hold.on) {
        opts.hold.asked = true;
        return opts.hold.gate.then(function () {
          return route.fulfill({ status: 200, contentType: "application/json", body: fs.readFileSync(file) });
        });
      }
      if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        const type = rel.endsWith(".js") ? "application/javascript" : rel.endsWith(".json") ? "application/json" :
          rel.endsWith(".html") ? "text/html" : rel.endsWith(".jpg") ? "image/jpeg" : "application/octet-stream";
        return route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(file) });
      }
      return route.fulfill({ status: 404, body: "" });
    }
    return route.abort();
  });
  await context.addInitScript(function (o) {
    try {
      window.localStorage.setItem("palomas_orrery_pyodide_consent", "yes");
      Object.keys(o.local || {}).forEach(function (k) { window.localStorage.setItem(k, o.local[k]); });
    } catch (e) { /* a storage that refuses */ }
    // A browser that keeps nothing: every write refused and nothing read
    // back but the consent of this visit. (A storage that THROWS on every
    // read stops the page's own consent check before the room opens -- as
    // it did before this build; recorded, not chased.)
    if (o.blocked) {
      const own = Storage.prototype.getItem;
      Storage.prototype.getItem = function (k) {
        return k === "palomas_orrery_pyodide_consent" ? own.call(this, k) : null;
      };
      Storage.prototype.setItem = function () { throw new Error("blocked"); };
    }
  }, { local: opts.local || {}, blocked: !!opts.blocked });
  // L-595: whether the browser showed this page again without loading it.
  await context.addInitScript(function () {
    window.addEventListener("pageshow", function (e) { window.__walkKept = e.persisted; });
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", function (e) { errors.push(String(e && e.message || e)); });
  return { page: page, context: context, errors: errors, urls: urls };
}

async function open(browser, size, opts) {
  opts = opts || {};
  const { page, context, errors } = await makeContext(browser, size, opts);
  await page.goto(ORIGIN + "interactive.html?exhibit=solar-system" + (opts.query || ""));
  await page.waitForFunction(function () {
    const o = document.getElementById("loading-overlay");
    return o && o.classList.contains("hidden");
  }, null, { timeout: 60000 });
  await page.waitForTimeout(600);
  return { page: page, context: context, errors: errors };
}

function cardId(page) {
  return page.evaluate(function () {
    const el = document.getElementById("guide-card");
    return el && el.classList.contains("show") ? el.getAttribute("data-card") : null;
  });
}
async function waitCard(page, id, ms) {
  try {
    await page.waitForFunction(function (want) {
      const el = document.getElementById("guide-card");
      return el && el.classList.contains("show") && el.getAttribute("data-card") === want;
    }, id, { timeout: ms || 6000 });
    return true;
  } catch (e) { return false; }
}
function rect(page, sel) {
  return page.evaluate(function (s) {
    const el = typeof s === "string" ? document.querySelector(s) : null;
    if (!el) { return null; }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 ? { left: r.left, top: r.top, right: r.right, bottom: r.bottom } : null;
  }, sel);
}
function overlaps(a, b) {
  return !!(a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom);
}
async function cardClearOf(page, targetRect, what) {
  const c = await rect(page, "#guide-card");
  const vp = page.viewportSize();
  const inView = c && c.left >= 0 && c.top >= 0 && c.right <= vp.width + 0.5 && c.bottom <= vp.height + 0.5;
  const at = await page.evaluate(function () { return document.getElementById("guide-card").getAttribute("data-place"); });
  return ok(c && inView && !overlaps(c, targetRect),
            "the card is on screen and clear of " + what + " (card " + fmt(c) + " at " + at + ", target " + fmt(targetRect) + ")");
}
// A click where a finger would land: at the element's centre, with no
// scrolling first (Playwright's own click scrolls the element into view,
// which a finger never does and which once scrolled the picture's area).
// Fails if the element is not on screen, or the picture's area scrolled.
// drive: when the element is not on screen, the page's own function a tap
// would reach, so the steps after it are still measured; said as "driven,
// not tapped", and the failure to see it stays counted.
async function tap(page, sel, drive) {
  const r = await rect(page, sel);
  const vp = page.viewportSize();
  const seen = r && r.left >= 0 && r.top >= 0 && r.right <= vp.width + 0.5 && r.bottom <= vp.height + 0.5;
  if (!ok(seen, "  " + sel + " is on screen to tap " + fmt(r))) {
    if (drive) { console.log("       driven, not tapped: " + drive); await page.evaluate(drive); await page.waitForTimeout(100); }
    return false;
  }
  await page.mouse.click((r.left + r.right) / 2, (r.top + r.bottom) / 2);
  await page.waitForTimeout(100);
  const st = await page.evaluate(function () { return document.querySelector(".viz-area").scrollTop; });
  return ok(st === 0, "  the picture's area is not scrolled (" + st + ")");
}
// A tap at the ring's centre, and if that opens nothing, a tap 4 px off
// it, up to four, as a finger lands a little off and taps again. Measured
// 2026-11-12 at 375 x 667: Plotly picks one pixel, and a line drawn
// through the dot's centre (hidden, the click opened Earth) can take that
// pixel, at some angles of the view; 4 px up then opened Earth's box.
// Each retry is said, with where it landed.
async function tapRing(page, key) {
  const offsets = [[0, 0], [0, -4], [4, 0], [0, 4], [-4, 0]];
  for (let i = 0; i < offsets.length; i++) {
    const rr = await rect(page, "#guide-ring");
    if (!rr) { return; }
    const at = [(rr.left + rr.right) / 2 + offsets[i][0], (rr.top + rr.bottom) / 2 + offsets[i][1]];
    if (i > 0) {
      const seen = await page.evaluate(function () { return guideBoxSeen.slice(); });
      console.log("       a tap " + offsets[i].join(",") + " px off the ring's centre (boxes opened so far: " +
                  (seen.join(", ") || "none") + ")");
      await page.mouse.move(at[0], at[1], { steps: 3 });
      await page.waitForTimeout(300);
    }
    await page.mouse.click(at[0], at[1]);
    await page.waitForTimeout(400);
    if ((await page.evaluate(function () { return guideBoxSeen.slice(); })).indexOf(key) >= 0) { return; }
  }
}
// A row of the menu a visitor can see: inside the list's own visible box.
function rowSeen(page, sel) {
  return page.evaluate(function (s) {
    const el = document.querySelector(s), list = document.getElementById("sun-drawer-list");
    if (!el || !list) { return false; }
    const r = el.getBoundingClientRect(), l = list.getBoundingClientRect();
    return r.height > 0 && r.top >= l.top - 0.5 && r.bottom <= l.bottom + 0.5 && r.bottom <= window.innerHeight + 0.5;
  }, sel);
}
// L-597: a row taller than the list's room, at the list's top, its tick
// box wholly in the list and on screen.
function rowStarts(page, sel) {
  return page.evaluate(function (s) {
    const el = document.querySelector(s), box = el && el.querySelector(".pick .box");
    const list = document.getElementById("sun-drawer-list");
    if (!el || !box || !list) { return false; }
    const r = el.getBoundingClientRect(), b = box.getBoundingClientRect(), l = list.getBoundingClientRect();
    return r.height > 0 && Math.abs(r.top - l.top) <= 2 && b.top >= l.top - 0.5 && b.bottom <= l.bottom + 0.5 &&
      b.bottom <= window.innerHeight + 0.5;
  }, sel);
}
// L-578 push 7 (Tony's ruling of Dec 13, 13:42): what the guide's Center
// on Earth shows, read by name -- Earth's own rows drawn, the Moon, the
// views bar's pressed view, the grid, the frame. L-597 (Dec 19): the box
// open and where it is, the buttons still there, and where the Hill
// Sphere's row sits in the list (px below the list's top; 0 is the top).
function earthStepRead(page) {
  return page.evaluate(function () {
    const hi = sunGroups.findIndex(function (g) { return sceneShellKeyOf(g) === "earth.hill_sphere"; });
    const el = hi < 0 ? null : document.querySelector('#sun-drawer-list .sun-row[data-k="' + hi + '"]');
    const list = document.getElementById("sun-drawer-list");
    const r = el && el.getBoundingClientRect(), l = list && list.getBoundingClientRect();
    const bar = document.getElementById("room-views");
    const mi = ssIndex("moon");
    let boxRect = null;
    sunPlotDiv.querySelectorAll("g.annotation").forEach(function (a) {
      if ((a.textContent || "").trim() === "palomasorrery.com") { return; }
      const b = a.getBoundingClientRect();
      if (b.width > 0 && b.height > 0) { boxRect = { left: b.left, top: b.top, right: b.right, bottom: b.bottom }; }
    });
    return {
      earthRows: sunGroups.filter(function (g) { return g.shown && /^Earth: /.test(g.name); })
        .map(function (g) { return g.name; }).sort(),
      moon: mi >= 0 && !!sunGroups[mi].shown,
      view: !bar || bar.hidden ? "" : Array.from(bar.querySelectorAll("button"))
        .filter(function (b) { return b.getAttribute("aria-pressed") === "true"; })
        .map(function (b) { return b.textContent; }).join(),
      // L-597: the three buttons mounted (the list hides them while open).
      buttons: !!bar && !bar.hidden,
      // L-593: the grid as drawn, Plotly's axes visible unless set false
      // (World no longer sets them, its grid on from the start).
      grid: sunPlotDiv.layout.scene.xaxis.visible !== false &&
            !document.body.classList.contains("room-view-bare"),
      r: sunPlotDiv.layout.scene.xaxis.range[1],
      crustR: (function () {
        const c = sunGroups.filter(function (g) { return g.name === "Earth: Crust"; })[0];
        return c ? sunGroupRadius(sunGroups.indexOf(c)) : null;
      })(),
      hillR: hi >= 0 ? sunGroupRadius(hi) : null,
      hill: hi >= 0 && !!sunGroups[hi].shown,
      box: sunLabelGroup >= 0 && sunGroups[sunLabelGroup] ? sunGroups[sunLabelGroup].name : null,
      boxRect: sunLabelGroup >= 0 ? boxRect : null,
      open: document.body.classList.contains("sun-drawer-open"),
      card: (function () {
        const c = document.getElementById("guide-card");
        return c && c.classList.contains("show") ? c.getAttribute("data-card") : null;
      })(),
      hillTop: r && l && r.height > 0 ? Math.round(r.top - l.top) : null
    };
  });
}
// The front page's Earth line, read at the same size: the Earth room.
async function earthRoomRead(browser, size) {
  const { page, context } = await makeContext(browser, size, { local: { paloma_orrery_guide: "off" } });
  try {
    await page.goto(ORIGIN + "interactive.html?exhibit=earth");
    await page.waitForFunction(function () {
      const o = document.getElementById("loading-overlay");
      return o && o.classList.contains("hidden");
    }, null, { timeout: 60000 });
    await page.waitForTimeout(600);
    return await earthStepRead(page);
  } finally { await context.close(); }
}
// The guide's Earth step held to the Earth room. At the views card: Earth's
// rows by name as the Earth line draws them, the Moon as it draws it, World
// pressed, the grid as the room has it; framed as the Earth room opens
// (L-597, Tony's ruling 9 of Dec 19, 22:05: "Drop it: the guide opens
// framed on the Moon's orbit, like any Center on Earth."; until then
// Earth's crust close up, the Moon held back); no box open (L-597:
// nothing opens on arrival).
function earthStepFaults(g, ref) {
  const out = [];
  if (g.earthRows.join(", ") !== ref.earthRows.join(", ")) {
    out.push("Earth's rows drawn are " + (g.earthRows.join(", ") || "none") + ", not the Earth line's " + ref.earthRows.join(", "));
  }
  if (g.moon !== ref.moon) {
    out.push("the Moon is " + (g.moon ? "" : "not ") + "ticked at the guide's Earth step; the Earth line " +
             (ref.moon ? "draws" : "does not draw") + " it");
  }
  if (g.view !== ref.view) { out.push("the views bar shows " + (g.view || "nothing pressed or no bar") + ", not " + ref.view); }
  if (g.grid !== ref.grid) { out.push("the grid is " + (g.grid ? "on" : "off") + ", not as the Earth room has it"); }
  // L-593 item 5 (Tony's ruling 1 of Dec 17, 2026): the Earth step shows the grid.
  if (!g.grid) { out.push("the grid is off at the guide's Earth step, not on as World has it since Dec 17"); }
  // L-597: framed as the Earth line opens, on the Moon's orbit, within 5
  // percent (the two rooms' pictures differ a little in shape).
  if (!(ref.r > 0 && Math.abs(g.r - ref.r) <= 0.05 * ref.r)) {
    out.push("the frame is " + g.r + " AU, not the Earth line's " + ref.r + " AU, framed on the Moon's orbit");
  }
  if (g.box) { out.push("the box " + g.box + " is open at the guide's Earth step; nothing opens on arrival"); }
  return out;
}
// The Earth step as the walk drives it, the guide's cards in turn (L-597,
// Tony's order of Dec 19): the crust left in view at least
// EARTH_LOOK_MIN_MS from the view arriving at Earth (the guide's "centre"
// signal) to the views card (timed in the page); the views card's faults
// and its place just above the bar; Measured pressed, the crust's box open
// in Measured's words, the Moon drawn; the Hill Sphere's card clear of
// that box, the list open with the row at its top; the list closed and
// opened by its own button, at the row again, the buttons still there; the
// Hill Sphere ticked, the buttons gone, the frame holding it; L-597 (Tony's
// rulings of Dec 19, 21:56 to 23:18): no box open after the tick,
// the list opened by its button scrolled to the row in view (not opening
// there), the Go To card, Go To opening the Hill Sphere's box, the comet
// card; since L-615 the card for closing the box before it. Returns the
// first fault met, by name, or null. drive.centre, .press, .closeList,
// .openList, .tick, .goto and .beside do the visitor's actions.
const EARTH_LOOK_MIN_MS = 2500;
async function earthStepDrive(page, ref, drive) {
  await page.evaluate(function () {
    window.__guideAt = {};
    const sig = window.guideSignal, show = window.guideRender;
    window.guideSignal = function (a, b, c) {
      if (a === "centre" && !window.__guideAt.centre) { window.__guideAt.centre = performance.now(); }
      return sig(a, b, c);
    };
    window.guideRender = function (card, paused) {
      if (card && card.id === "views" && !window.__guideAt.views) { window.__guideAt.views = performance.now(); }
      return show(card, paused);
    };
  });
  const words = async function (key) {
    const on = await page.textContent("#guide-words");
    const said = await page.evaluate(function (k) { return window.GalleryGuide.WORDS[k]; }, key);
    return on === said ? null : "the " + key + " card reads \"" + on + "\", not \"" + said + "\"";
  };
  await drive.centre();
  if (!(await waitCard(page, "views", 10000))) { return "the views card did not come up after Center on Earth"; }
  const look = await page.evaluate(function () { return window.__guideAt.views - window.__guideAt.centre; });
  if (!(look >= EARTH_LOOK_MIN_MS)) {
    return "the views card came " + Math.round(look) + " ms after the view reached Earth, over the close-up, not " +
           EARTH_LOOK_MIN_MS + " ms or more";
  }
  await page.waitForTimeout(800);
  const f = earthStepFaults(await earthStepRead(page), ref);
  if (f.length) { return f[0]; }
  let card = await rect(page, "#guide-card");
  const bar = await rect(page, "#room-views");
  if (!card || !bar || overlaps(card, bar) || card.bottom > bar.top + 0.5) {
    return "the views card is not just above the views bar (" + fmt(card) + " over " + fmt(bar) + ")";
  }
  let w = await words("views");
  if (w) { return w; }
  // A press opens the words (L-597, ruling 1; the guide included, Dec 19).
  await drive.press();
  await page.waitForTimeout(600);
  const p = await earthStepRead(page);
  if (p.view !== "Measured") { return "the view pressed is " + (p.view || "none") + ", not Measured"; }
  if (p.box !== "Earth: Crust" || !p.boxRect) {
    return "the press on Measured opened " + (p.box || "no box") + ", not Earth's crust box";
  }
  const cut = await page.evaluate(function () {
    const m = sunLabelMarker(sunLabelGroup);
    const step = window.RoomViews.stepOf(roomViews, "measured");
    return roomViewBoxText(m) === window.RoomViews.boxText(m.text[0], m.meta, step.box);
  });
  if (!cut) { return "the crust's box is not in Measured's words"; }
  if (!p.moon) { return "Measured does not draw the Moon"; }
  if (!(await waitCard(page, "hill", 6000))) { return "the Hill Sphere's card did not come up after Measured"; }
  await page.waitForTimeout(800);
  const h = await earthStepRead(page);
  w = await words("hill");
  if (w) { return w; }
  if (!h.open) { return "the list is not open at the Hill Sphere's card"; }
  if (h.hillTop === null || Math.abs(h.hillTop) > 2) {
    return "the Hill Sphere's row is " + (h.hillTop === null ? "not shown" : h.hillTop + " px below the list's top") + ", not at the top";
  }
  if (!h.boxRect) { return "the crust's box closed when the Hill Sphere's card came up"; }
  card = await rect(page, "#guide-card");
  if (!card || overlaps(card, h.boxRect)) {
    return "the Hill Sphere's card " + fmt(card) + " covers the crust's box " + fmt(h.boxRect);
  }
  const dr = await rect(page, "#sun-drawer");
  if (overlaps(card, dr)) { return "the Hill Sphere's card " + fmt(card) + " covers the open list " + fmt(dr); }
  // L-595 item 2: the list closed, then opened by its own button, lands on
  // the card's row; opening the list keeps the buttons.
  await drive.closeList();
  await page.waitForTimeout(500);
  const c = await earthStepRead(page);
  if (c.open) { return "the list did not close"; }
  if (!c.buttons || c.view !== "Measured") { return "closing the list took the buttons away"; }
  await drive.openList();
  // L-597 (Tony, Dec 19, 23:18: "have the guide visibly scroll the list to
  // that row"): just opened, the list is where it lands with no card, not
  // yet at the row; then the guide scrolls it there.
  await page.waitForTimeout(150);
  const early = await earthStepRead(page);
  if (early.open && early.hillTop !== null && Math.abs(early.hillTop) <= 2) {
    return "the list opened already at the Hill Sphere's row, not scrolled there in view";
  }
  await page.waitForTimeout(1600);
  const o = await earthStepRead(page);
  if (!o.open) { return "the list's button did not open the list"; }
  if (o.hillTop === null || Math.abs(o.hillTop) > 2) {
    return "the list opened by its button lands with the Hill Sphere's row " +
           (o.hillTop === null ? "not shown" : o.hillTop + " px below the list's top") + ", not at the top";
  }
  if (!o.buttons) { return "opening the list took the buttons away"; }
  // The tick takes the buttons away (L-597, ruling 2; the guide the same).
  await drive.tick();
  if (!(await waitCard(page, "goto", 6000))) { return "the Hill Sphere's tick did not bring the Go To card"; }
  await page.waitForTimeout(600);
  const t = await earthStepRead(page);
  if (!t.hill) { return "the Hill Sphere is not ticked"; }
  if (t.buttons) { return "the three buttons are still there after the Hill Sphere's tick"; }
  // No box is open after the tick. (The list was closed by a tap outside
  // it above, which closes the crust's box too, so a tick closing the
  // view's box is held by the drawer walk's section 50, not here.)
  if (t.box) { return "the box " + t.box + " is still open after the tick took the buttons away"; }
  if (!(t.hillR > 0 && t.r >= t.hillR)) { return "the frame " + t.r + " AU does not hold the Hill Sphere's reach " + t.hillR; }
  w = await words("goto");
  if (w) { return w; }
  // Go To on the same row opens its box, which ends the card.
  await drive.goto();
  // L-615 (Tony, Dec 28, 2026: "we never see the hill sphere"): the card for
  // closing the box, which waits, clear of the box, with picture to tap
  // beside it; a tap there closes it; the comet card, the sphere in sight.
  if (!(await waitCard(page, "close", 6000))) { return "Go To on the Hill Sphere's row did not bring the card for closing the box"; }
  await page.waitForTimeout(2500);
  const g2 = await earthStepRead(page);
  if (!/Hill Sphere/.test(g2.box || "")) { return "Go To opened " + (g2.box || "no box") + ", not the Hill Sphere's"; }
  if (g2.card !== "close") { return "the card for closing the box did not wait: " + (g2.card || "no card") + " came with the box open"; }
  w = await words("close");
  if (w) { return w; }
  card = await rect(page, "#guide-card");
  if (!card || overlaps(card, g2.boxRect)) { return "the card for closing the box " + fmt(card) + " covers the box " + fmt(g2.boxRect); }
  const spots = await besideBox(page, g2.boxRect);
  if (spots.length < 6) { return "the picture beside the box can be tapped in " + spots.length + " places, not 6 or more"; }
  await drive.beside(spots[Math.floor(spots.length / 2)]);
  if (!(await waitCard(page, "comet", 6000))) { return "a tap beside the box did not bring the comet card"; }
  await page.waitForTimeout(600);
  const g3 = await earthStepRead(page);
  if (g3.box) { return "the box " + g3.box + " is open at the comet card"; }
  w = await words("comet");
  if (w) { return w; }
  card = await rect(page, "#guide-card");
  const ball = await hillOnScreen(page), vp = page.viewportSize();
  if (!ball || ball.left < 0 || ball.top < 0 || ball.right > vp.width || ball.bottom > vp.height || ball.bottom - ball.top < 100) {
    return "the Hill Sphere is not whole on the screen (" + fmt(ball) + ")";
  }
  if (overlaps(card, ball)) { return "the comet card " + fmt(card) + " covers the Hill Sphere " + fmt(ball); }
  return null;
}
// L-615: the places beside the box, at its height, where a finger lands on
// the picture itself and not on the card or a button, every 24 px.
function besideBox(page, box) {
  return page.evaluate(function (b) {
    const out = [];
    [[0, b.left], [b.right, window.innerWidth]].forEach(function (s) {
      for (let y = b.top + 6; y < b.bottom - 4; y += 24) {
        for (let x = s[0] + 14; x < s[1] - 10; x += 24) {
          const e = document.elementFromPoint(x, y);
          if (e && e.closest("#plotly-container")) { out.push([x, y]); }
        }
      }
    });
    return out;
  }, box);
}
// L-615: where the Hill Sphere is drawn on the screen, every point of its
// traces by Plotly's own camera; worked out here, not by the page's rule.
function hillOnScreen(page) {
  return page.evaluate(function () {
    const g = sunGroups.filter(function (x) { return sceneShellKeyOf(x) === "earth.hill_sphere"; })[0];
    if (!g || !g.shown) { return null; }
    const sc = sunPlotDiv._fullLayout.scene._scene, b = sc.container.getBoundingClientRect();
    const r = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
    g.indices.forEach(function (i) {
      const t = sunPlotDiv.data[i];
      for (let j = 0; j < (t.x || []).length; j++) {
        if (t.x[j] === null) { continue; }
        const p = window.GalleryGuide.screenOf(sc.glplot.cameraParams, sc.dataScale, [t.x[j], t.y[j], t.z[j]], b.width, b.height);
        if (!p) { continue; }
        r.left = Math.min(r.left, b.left + p.x); r.right = Math.max(r.right, b.left + p.x);
        r.top = Math.min(r.top, b.top + p.y); r.bottom = Math.max(r.bottom, b.top + p.y);
      }
    });
    return r;
  });
}
// Tony's ruling of Dec 13, 18:37 (B): an untick keeps the visitor's view,
// the camera and the zoom as they are; only a tick reframes. His case,
// from his phone look of push 7: after the guide's Halley view, zoomed in
// on Earth, the Moon unticked, the view jumped back out to Halley's orbit;
// the same with Mars. untickCase drives it on a page already in Halley's
// view or not: the Moon, Mars and Halley ticked (no change where they
// are); zoomed in, as a pinch moves the camera (its eye halfway to its
// centre) and as the + button narrows the frame (navFrameZoom(-1), twice);
// the Moon unticked, then Mars, the view read after each; Mars ticked.
// Returns { views, fault }: the first fault by name, or null.
async function untickView(page) {
  return page.evaluate(function () {
    const gd = sunPlotDiv, sc = gd.layout.scene, c = sunLiveCamera(gd) || {};
    const r = function (a) { return sc[a].range.slice(); };
    return JSON.stringify({ x: r("xaxis"), y: r("yaxis"), z: r("zaxis"),
                            eye: c.eye, center: c.center, up: c.up });
  });
}
async function untickCase(page) {
  await page.evaluate(async function () {
    for (const k of ["moon", "mars", "halley"]) {
      const i = ssIndex(k);
      if (i >= 0 && !sunGroups[i].shown) { await ssTick(i, true); }
    }
    setSunDrawer(false);
  });
  await page.waitForTimeout(600);
  await page.evaluate(async function () {
    const gd = sunPlotDiv, c = JSON.parse(JSON.stringify(sunLiveCamera(gd)));
    const ctr = c.center || { x: 0, y: 0, z: 0 };
    ["x", "y", "z"].forEach(function (a) { c.eye[a] = ctr[a] + (c.eye[a] - ctr[a]) * 0.5; });
    await Plotly.relayout(gd, { "scene.camera": c });
    await navFrameZoom(-1);
    await navFrameZoom(-1);
  });
  await page.waitForTimeout(600);
  const views = { zoomed: await untickView(page) };
  await page.evaluate(function () { return ssTick(ssIndex("moon"), false); });
  await page.waitForTimeout(600);
  views.moonOff = await untickView(page);
  await page.evaluate(function () { return ssTick(ssIndex("mars"), false); });
  await page.waitForTimeout(600);
  views.marsOff = await untickView(page);
  await page.evaluate(function () { return ssTick(ssIndex("mars"), true); });
  await page.waitForTimeout(600);
  views.marsOn = await untickView(page);
  const r1 = function (v) { return JSON.parse(v).x[1]; };
  let fault = null;
  if (views.moonOff !== views.zoomed) {
    fault = "unticking the Moon moved the view: the frame " + r1(views.zoomed) + " -> " + r1(views.moonOff) + " AU";
  } else if (views.marsOff !== views.zoomed) {
    fault = "unticking Mars moved the view: the frame " + r1(views.zoomed) + " -> " + r1(views.marsOff) + " AU";
  } else if (views.marsOn === views.marsOff) {
    fault = "ticking Mars did not reframe";
  }
  return { views: views, fault: fault, zoomedR: r1(views.zoomed), tickR: r1(views.marsOn) };
}
// The old reframe on untick, planted: caught by untickCase, by name.
async function untickPlanted(browser) {
  console.log("\n== An untick keeps the view, planted (Tony's ruling of Dec 13, 18:37)");
  const src = fs.readFileSync(path.join(ROOT, "interactive.html"), "utf8");
  const cut = "    const done = !on ? sunApplyVisibilityKeepView(true)\n";
  let caught = null;
  if (src.split(cut).length === 2) {
    const tmp = path.join(require("os").tmpdir(), "walk_untick_planted_" + process.pid + ".html");
    fs.writeFileSync(tmp, src.replace(cut, "    const done = false ? null\n"));
    const { page, context } = await open(browser, SIZES[0], { local: { paloma_orrery_guide: "off" }, page: tmp });
    try { caught = (await untickCase(page)).fault; }
    finally { await context.close(); try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
  }
  if (ok(caught !== null, "planted, the old reframe on an untick: caught" + (caught ? " (" + caught + ")" : ""))) {
    stepsPassed.push("an untick keeps the view, planted: " + caught);
  }
}

// The page's own events, watched, not a clock allowed (Tony, Dec 13,
// before his commit): the grid turned on (roomViewGrid(true)), and
// Take me there's swing, its start, its end and each camera step's
// redraw (Plotly.relayout while guideSwingTo runs). Armed before Center
// on Earth; read after Take me there.
async function watchArm(page) {
  await page.evaluate(function () {
    if (window.__watch) { return; }
    const w = window.__watch = { gridOn: 0, swing: null };
    const grid = window.roomViewGrid;
    window.roomViewGrid = function (on) { if (on) { w.gridOn += 1; } return grid.apply(this, arguments); };
    const swing = window.guideSwingTo;
    window.guideSwingTo = function () {
      const sw = w.swing = { called: performance.now(), start: 0, end: 0, steps: [], at: [] };
      const rel = Plotly.relayout;
      Plotly.relayout = function () {
        const t = performance.now(), r = rel.apply(this, arguments);
        if (!sw.start) { sw.start = t; }
        Promise.resolve(r).then(function () { sw.steps.push(performance.now() - t); sw.at.push([t, performance.now()]); });
        return r;
      };
      return Promise.resolve(swing.apply(this, arguments)).then(function (v) {
        Plotly.relayout = rel; sw.end = performance.now(); return v;
      });
    };
  });
}
// Take me there, then the events: the swing ended (a failsafe of 60 s,
// for a swing that never ends, not a bound), Halley's card right after.
// Returns { swingMs (the first camera step to the last's end), setupMs
// (the sums before the first step), afterMs (the readout's update after
// the last step), steps, longest, gapMs, wantMs,
// gridOn, card }.
async function goRead(page, tapIt) {
  await tapIt();
  let ended = true;
  try {
    await page.waitForFunction(function () { return !!(window.__watch.swing && window.__watch.swing.end); }, null, { timeout: 60000 });
  } catch (e) { ended = false; }
  const card = ended && await waitCard(page, "halley", 2000);
  return page.evaluate(function (o) {
    const w = window.__watch, sw = w.swing;
    return { ended: o.ended, card: o.card, gridOn: w.gridOn,
             // The motion: the first camera step's start to the last's end.
             swingMs: sw && sw.end && sw.at.length ? Math.round(sw.at[sw.at.length - 1][1] - sw.start) : null,
             // Then the readout (sunHudUpdate) before guideSwingTo returns.
             afterMs: sw && sw.end && sw.at.length ? Math.round(sw.end - sw.at[sw.at.length - 1][1]) : null,
             setupMs: sw && sw.start ? Math.round(sw.start - sw.called) : null,
             steps: sw ? sw.steps.length : 0,
             each: sw ? sw.at.map(function (a) { return Math.round(a[0] - sw.start) + "-" + Math.round(a[1] - sw.start); }).join(" ") +
                   " returned " + Math.round(sw.end - sw.start) : "",
             longest: sw && sw.steps.length ? Math.round(Math.max.apply(null, sw.steps)) : 0,
             wantMs: GUIDE_SWING_MS, gapMs: GUIDE_SWING_GAP_MS };
  }, { ended: ended, card: card });
}
// The swing ends on time: within the longest step (its redraw and its
// breath) and 50 ms of GUIDE_SWING_MS, either side; the grid never turned
// on from Center on Earth to Halley, since it shows all the way (L-593,
// Tony's ruling 1 of Dec 17, 2026: World has the grid, so the Earth step
// shows it; until then once, by Measured); Halley's card at the swing's end.
function goFaults(r) {
  if (!r.ended) { return "the swing never ended"; }
  if (r.gridOn !== 0) { return "the grid was turned on " + r.gridOn + " times, not never (it shows all the way since L-593)"; }
  const slack = r.longest + r.gapMs + 50;
  if (r.swingMs > r.wantMs + slack || r.swingMs < r.wantMs - slack) {
    return "the swing took " + r.swingMs + " ms in " + r.steps + " steps, not " + r.wantMs +
           " ms within one step (" + slack + " ms); its steps, ms from the first: " + r.each;
  }
  if (!r.card) { return "Halley's card did not come up as the swing ended"; }
  return null;
}

// Planted pages, each driven through the Earth step (earthStepDrive): the
// guide's Center on Earth left as a plain Center on; the list's scroll put
// back to "just in view"; the pause back to 1.2 s; the close-up left out;
// the views bar's tap not told to the guide; World's grid off. L-597: a
// press opening no box; the card free to cover the box; the list's button
// opening at the highlighted body; a row told to the guide by its own key;
// a tick leaving the buttons. Each must be caught by name.
async function earthStepPlanted(browser) {
  console.log("\n== The guide's Earth step, planted (L-578 push 7)");
  const size = SIZES[0];
  const refs = {};
  for (const s of SIZES) { refs[s.name] = await earthRoomRead(browser, s); }
  const src = fs.readFileSync(path.join(ROOT, "interactive.html"), "utf8");
  const plants = [
    // L-597: Center on as Build 3 built it, no buttons, the guide's too.
    { what: "Center on Earth bringing no buttons, as before L-597",
      cut: "    const guestNow = !!visitor && !linkTicks",
      put: "    const guestNow = false && !!visitor && !linkTicks" },
    { what: "the card's row scrolled just into view, as before push 7",
      cut: "    list.scrollTop += (r.top - lr.top);\n}",
      put: "    if (r.top < lr.top) { list.scrollTop -= (lr.top - r.top); }\n" +
           "    else if (r.bottom > lr.bottom) { list.scrollTop += Math.min(r.bottom - lr.bottom, r.top - lr.top); }\n}" },
    { what: "the pause before the views card back to 1.2 s",
      cut: "const GUIDE_EARTH_LOOK_MS = 3000;", put: "const GUIDE_EARTH_LOOK_MS = 1200;" },
    { what: "the World view framed three times wider",
      cut: "            return viewFrame(Math.max(r, roomViewLineR()), true);",
      put: "            return viewFrame(3 * Math.max(r, roomViewLineR()), true);" },
    { what: "the views bar's tap not told to the guide",
      cut: "guideSignal(\"view\", s.key, ", put: "void (\"view\", s.key, " },
    // L-593 item 5: World with the grid off, as before Build 2.
    { what: "World's grid left off, as before Dec 17",
      cut: "return (!!step.grid === !bare) ? null : roomViewGrid(step.grid);",
      put: "return roomViewGrid(step.key === \"world\" ? false : step.grid);" },
    // L-597 (Tony's rulings of Dec 18 and 19).
    { what: "a press opening no box, as before L-597",
      cut: ".then(function () { return opening ? null : roomViewSurfaceShow(); });",
      put: ".then(function () { return null; });" },
    { what: "the card free to cover an open box, as before L-597",
      cut: "    if (box) { box.soft = 3; out.push(box); }", put: "" },
    // L-615 (Dec 28, 2026), the last three at the smaller size, where each fault was.
    { what: "a box closed not told to the guide",
      cut: "    guideSignal(\"closed\");   // L-615: the text box closed, by any way\n", put: "" },
    { what: "the title kept clear before an open box, as before L-615", size: SIZES[1],
      cut: "    if (box) { box.soft = 3; out.push(box); }", put: "    if (box) { box.soft = 1; out.push(box); }" },
    { what: "the comet card free to cover the sphere", size: SIZES[1],
      cut: "    if (card.sight) { return guideShellRect(card.sight, viz); }\n", put: "" },
    { what: "the card for closing the box free to cover it", size: SIZES[1],
      cut: "    if (card.place === \"box\") { return guideBoxRect(viz); }", put: "" },
    { what: "the list's button opening at the highlighted body, as before L-595 item 2",
      cut: "    if (guideRow && guideFoldsTo(guideRow)) {", put: "    if (false && guideRow && guideFoldsTo(guideRow)) {" },
    { what: "a row told to the guide by its own key, not its address key",
      cut: 'guide.signal(signal, typeof key === "string" ? guideKeyOf(key) : key, on)', put: "guide.signal(signal, key, on)" },
    { what: "a tick leaving the buttons, as before L-597",
      cut: "    roomViewsTickLeave();   // L-597: the buttons leave on a new tick\n", put: "" },
    // L-597, Dec 19 night (Tony's rulings of 21:56 to 23:18).
    { what: "the list opened already at the card's row, not scrolled there in view",
      cut: "        guideScrollTimer = setTimeout(function () { guideScrollSmooth(guideRow); }, GUIDE_SETTLE_MS);",
      put: "        guideScrollTo(guideRow);" }
  ];
  let good = true;
  const said = [];
  for (const pl of plants) {
    let caught = null;
    if (src.split(pl.cut).length === 2) {
      const tmp = path.join(require("os").tmpdir(), "walk_earth_step_planted_" + process.pid + ".html");
      fs.writeFileSync(tmp, src.replace(pl.cut, pl.put));
      const at = pl.size || size;
      const { page, context } = await open(browser, at, { local: { paloma_orrery_guide: "on" }, page: tmp });
      try {
        await page.evaluate(function () { guide.next(); guide.next(); guide.next(); });
        caught = await earthStepDrive(page, refs[at.name], earthDriven(page));
      } finally { await context.close(); try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    good = ok(caught !== null, "planted, " + pl.what + ": caught" + (caught ? " (" + caught + ")" : "")) && good;
    said.push(pl.what + ": " + caught);
  }
  if (good) { stepsPassed.push("the guide's Earth step, planted (push 7): " + said.join("; ")); }
  // Take me there's swing and the grid, planted (Tony, Dec 13): the swing
  // timed by its count of steps, as before; the grid turned on again on
  // leaving Earth. Each driven to Halley's card and caught by goFaults.
  const goPlants = [
    { what: "the swing timed by 18 steps of 50 ms, as before",
      cuts: [["        s = (now + last >= GUIDE_SWING_MS) ? 1 : now / GUIDE_SWING_MS;",
              "        s = Math.min(1, Math.round(s * 18 + 1) / 18);"],
             ["        if (s < 1) { await guideWait(GUIDE_SWING_GAP_MS); }", "        await guideWait(50);"]] },
    { what: "the grid turned on again on leaving Earth",
      cuts: [['    return document.body.classList.contains("room-view-bare") ? roomViewGrid(true) : Promise.resolve();',
              "    return roomViewGrid(true);"]] }
  ];
  const goSaid = [];
  let goGood = true;
  for (const pl of goPlants) {
    let caught = null;
    let planted = src;
    const fits = pl.cuts.every(function (c) { return planted.split(c[0]).length === 2 && (planted = planted.replace(c[0], c[1])); });
    if (fits) {
      const tmp = path.join(require("os").tmpdir(), "walk_go_planted_" + process.pid + ".html");
      fs.writeFileSync(tmp, planted);
      const { page, context } = await open(browser, size, { local: { paloma_orrery_guide: "on" }, page: tmp });
      try {
        await page.evaluate(function () { guide.next(); guide.next(); guide.next(); });
        await watchArm(page);
        const d = earthDriven(page);
        await d.centre();
        await waitCard(page, "views", 10000);
        await d.press();
        await waitCard(page, "hill", 6000);
        await d.tick();
        await waitCard(page, "goto", 6000);
        await d.goto();
        await waitCard(page, "close", 6000);
        await d.beside();
        await waitCard(page, "comet", 6000);
        const r = await goRead(page, function () { return page.evaluate(function () { guideGo(); }); });
        caught = goFaults(r);
      } finally { await context.close(); try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    goGood = ok(caught !== null, "planted, " + pl.what + ": caught" + (caught ? " (" + caught + ")" : "")) && goGood;
    goSaid.push(pl.what + ": " + caught);
  }
  if (goGood) { stepsPassed.push("Take me there, planted (push 7): " + goSaid.join("; ")); }
}

// The Earth step's actions done by the page's own functions, for a
// planted page (L-597).
function earthDriven(page) {
  return {
    // A visitor's Center on (L-597), as the row's link calls it.
    centre: function () { return page.evaluate(function () { ssCentreOn(ssIndex("earth"), false, true); }); },
    press: function () { return page.evaluate(function () { document.querySelectorAll("#room-views button")[1].click(); }); },
    closeList: function () { return page.evaluate(function () { document.getElementById("sun-scrim").click(); }); },
    openList: function () { return page.evaluate(function () { document.getElementById("sun-drawer-btn").click(); }); },
    tick: function () {
      return page.evaluate(function () {
        return ssTick(sunGroups.findIndex(function (g) { return sceneShellKeyOf(g) === "earth.hill_sphere"; }), true);
      });
    },
    goto: function () {
      return page.evaluate(function () {
        const k = sunGroups.findIndex(function (g) { return sceneShellKeyOf(g) === "earth.hill_sphere"; });
        document.querySelector('#sun-drawer-list .sun-row[data-k="' + k + '"] .go').click();
      });
    },
    beside: function () { return page.evaluate(function () { return sunLabelClose(); }); }
  };
}

function fmt(r) { return r ? "[" + [r.left, r.top, r.right, r.bottom].map(function (v) { return Math.round(v); }).join(",") + "]" : "none"; }

// The ring's centre, and where Plotly itself pins a scene annotation at
// the same body's point.
async function ringAgainstPlotly(page, key) {
  return page.evaluate(async function (key) {
    const ring = document.getElementById("guide-ring");
    if (!ring || !ring.classList.contains("show")) { return { drawn: false }; }
    const rr = ring.getBoundingClientRect();
    const ringAt = { x: rr.left + rr.width / 2, y: rr.top + rr.height / 2 };
    const m = sunLabelMarker(ssIndex(key));
    const gd = sunPlotDiv;
    const before = (gd.layout.scene && gd.layout.scene.annotations) || [];
    await Plotly.relayout(gd, sunKeepCamera(gd, { "scene.annotations": [{
      x: m.x[0], y: m.y[0], z: m.z[0], text: "WALKPIN", showarrow: false,
      xanchor: "center", yanchor: "middle", font: { size: 10 } }] }));
    let pin = null;
    gd.querySelectorAll(".annotation-text-g").forEach(function (g) {
      if ((g.textContent || "").indexOf("WALKPIN") >= 0) {
        const b = g.getBoundingClientRect(); pin = { x: b.left + b.width / 2, y: b.top + b.height / 2 };
      }
    });
    await Plotly.relayout(gd, sunKeepCamera(gd, { "scene.annotations": before }));
    return { drawn: true, ring: ringAt, pin: pin };
  }, key);
}

async function fullWalk(browser, size, fromFront) {
  console.log("\n== The five steps, " + size.name + (fromFront ? ", from the front page's Show me around" : ""));
  const { page, context, errors } = fromFront ? await showMeAround(browser, size) : await open(browser, size);
  const tag = function (s) { stepsPassed.push(size.name + (fromFront ? ", from the front page" : "") + ": " + s); };
  let ringNote = [];
  try {
    // Every box the page opens, by row key, kept for the checks below.
    await page.evaluate(function () {
      window.guideBoxSeen = [];
      const own = window.sunLabelShow;
      window.sunLabelShow = function (k, ti, by) {
        if (sunGroups[k]) { window.guideBoxSeen.push(sunGroups[k].key); }
        return own(k, ti, by);
      };
    });
    const q = await page.evaluate(function () { return window.location.search; });
    ok(q.indexOf("guide=") < 0, "the address carries no guide= (" + q + ")");
    ok(await page.evaluate(function () { return !document.getElementById("info-hint").classList.contains("show"); }),
       "the i note waits while the guide runs");

    // Step 1: a drag turns it.
    let good = ok(await waitCard(page, "turn"), "step 1's card is up");
    good = ok((await page.textContent("#guide-label")) === "Step 1 of 5", "it says Step 1 of 5") && good;
    good = (await cardClearOf(page, await rect(page, "#plotly-container .g-gtitle"), "the title")) && good;
    const vp = page.viewportSize();
    await page.mouse.move(vp.width * 0.5, vp.height * 0.55);
    await page.mouse.down();
    // Spread over time, as a hand moves: Plotly's turntable turns on moves
    // it sees between frames, and eight moves at once turned nothing.
    for (let i = 1; i <= 20; i++) {
      await page.mouse.move(vp.width * 0.5 + i * 6, vp.height * 0.55);
      await page.waitForTimeout(20);
    }
    await page.mouse.up();
    good = ok(await waitCard(page, "earth"), "a drag turned it; step 2's card came up") && good;
    if (good) { tag("step 1, turn it"); }

    // Step 2: the ring on Earth; a click at its centre opens Earth's box.
    await page.waitForTimeout(300);
    const r2 = await ringAgainstPlotly(page, "earth");
    ringNote.push("Earth: " + (r2.drawn ? "drawn" : "NOT drawn"));
    good = ok(r2.drawn, "the ring is drawn on Earth");
    if (r2.drawn) {
      const d = r2.pin ? Math.hypot(r2.ring.x - r2.pin.x, r2.ring.y - r2.pin.y) : Infinity;
      good = ok(d <= RING_TOLERANCE_PX, "the ring sits where Plotly pins Earth's point (" + d.toFixed(2) + " px off)") && good;
      // Plotly redraws its pick after the walk's pin is taken away; a
      // visitor's tap comes a moment after any redraw too.
      await page.waitForTimeout(600);
      good = (await cardClearOf(page, await rect(page, "#guide-ring"), "the ring")) && good;
      await tapRing(page, "earth");
    }
    await page.waitForTimeout(300);   // the page opens a tapped box out of Plotly's event (L-278)
    const seen_earth = await page.evaluate(function () { return guideBoxSeen.slice(); });
    good = ok(seen_earth.indexOf("earth") >= 0,
              "a click at the ring's centre opened Earth's box (boxes opened: " + seen_earth.join(", ") + ")") && good;
    good = ok(await waitCard(page, "menu"), "step 3's first card came up") && good;
    if (good) { tag("step 2, tap Earth"); }

    // Step 3: the menu, Center on Earth, the Moon.
    good = (await cardClearOf(page, await rect(page, "#sun-drawer-btn"), "the menu button"));
    const c3 = await rect(page, "#guide-card"), b3 = await rect(page, "#sun-drawer-btn");
    good = ok(c3 && b3 && c3.bottom <= b3.top + 0.5, "the menu card sits above the menu button") && good;
    await tap(page, "#sun-drawer-btn");
    good = ok(await waitCard(page, "centre"), "the menu opened; its card came up") && good;
    const earthRow = await page.evaluate(function () { return ssIndex("earth"); });
    await page.waitForTimeout(500);
    good = ok(await rowSeen(page, '#sun-drawer-list .sun-row[data-k="' + earthRow + '"]'), "Earth's row is in view in the menu") && good;
    good = (await cardClearOf(page, await rect(page, "#sun-drawer"), "the open menu")) && good;
    // L-578 push 7 (Tony's ruling of Dec 13, 13:42, his phone look of
    // 15:17 and his "Yes, build it with those words"): Center on Earth opens
    // the Earth line's World view, Earth's crust close up and left in view.
    // L-597 (Tony's order of Dec 19): the views card; Measured, the crust's
    // box; the Hill Sphere's card clear of it, the list at its row, again
    // when opened by its button; its tick, the buttons gone; the comet card.
    const ref = await earthRoomRead(browser, size);
    const hillSel = function () {
      return page.evaluate(function () {
        return '#sun-drawer-list .sun-row[data-k="' +
          sunGroups.findIndex(function (g) { return sceneShellKeyOf(g) === "earth.hill_sphere"; }) + '"]';
      });
    };
    await watchArm(page);
    const fault = await earthStepDrive(page, ref, {
      centre: function () { return tap(page, '#sun-drawer-list a.enter[data-centre="earth"]', 'ssCentreOn(ssIndex("earth"))'); },
      press: function () { return tap(page, '#room-views button[data-view="measured"]', 'document.querySelectorAll("#room-views button")[1].click()'); },
      closeList: function () { return page.evaluate(function () { document.getElementById("sun-scrim").click(); }); },
      openList: function () { return tap(page, "#sun-drawer-btn", 'document.getElementById("sun-drawer-btn").click()'); },
      tick: async function () {
        // The row's long name wraps to five lines, taller than what is left
        // of the list at 375 x 667 (125 px of 92 shown, Dec 19), so the row
        // is held at the list's top with its tick box on screen, and the
        // finger taps the box.
        const sel = await hillSel();
        good = ok(await rowSeen(page, sel) || await rowStarts(page, sel),
                  "the Hill Sphere's row is in view, or at the list's top with its tick box shown") && good;
        good = (await cardClearOf(page, await rect(page, "#sun-drawer"), "the open menu and the Hill Sphere's row")) && good;
        return tap(page, sel + " .pick .box", 'ssTick(sunGroups.findIndex(function (g) { return sceneShellKeyOf(g) === "earth.hill_sphere"; }), true)');
      },
      // L-597: the Go To card; the finger taps the row's GO TO.
      goto: async function () {
        const sel = await hillSel();
        return tap(page, sel + " .go", 'document.querySelector(' + JSON.stringify(sel + " .go") + ').click()');
      },
      // L-615: a tap on the picture beside the box.
      beside: function (at) { return page.mouse.click(at[0], at[1]); }
    });
    good = ok(fault === null, "Center on Earth: the Earth line's World view, framed on the Moon's orbit, 2.5 s and " +
              "more, no box; the views card above the bar; Measured, the crust's box in Measured's words; the Hill Sphere's " +
              "card clear of the box, the list at its row, scrolled there in view when opened by its button; its tick, the " +
              "buttons and the box gone, the frame holding it; the Go To card, Go To opening its box; the card for closing it, " +
              "waiting, clear of the box; a tap beside it; the comet card, the whole sphere in sight" +
              (fault ? ": " + fault : "")) && good;
    good = ok(await page.evaluate(function () { return viewMid.key === "earth"; }), "the view is centred on Earth") && good;
    good = ok(await page.evaluate(function () { return !document.body.classList.contains("sun-drawer-open"); }),
              "the menu is out of the way to see the Hill Sphere") && good;
    if (good) { tag("step 3, the menu and Center on Earth, the crust close up; step 4, Measured, the Hill Sphere, the buttons gone"); }

    // Step 4's Take me there, then step 5, Halley.
    good = ok((await page.textContent("#guide-go")) === "Take me there", "the card's button reads Take me there");
    await tap(page, "#guide-go");
    try {
      await page.waitForFunction(function () { return document.body.classList.contains("sun-drawer-open"); }, null, { timeout: 5000 });
    } catch (e) { /* measured below */ }
    await page.waitForTimeout(300);
    const shown = await page.evaluate(function () {
      const h = ssIndex("halley");
      const row = document.querySelector('#sun-drawer-list .sun-row[data-k="' + h + '"]');
      const r = row && row.getBoundingClientRect();
      return { open: document.body.classList.contains("sun-drawer-open"),
               folds: !!(ssDrawer.folds.comets_all && ssDrawer.folds.comets_closed),
               row: !!(r && r.height > 0), mid: viewMid.key, sun: window.SolarSystemDrawer.SUN_KEY,
               ticked: sunGroups[h].shown,
               moon: sunGroups[ssIndex("moon")].shown };
    });
    good = ok(shown.open && shown.folds && shown.row, "the menu is shown folded open at Comets, Closed orbits, Halley " +
              JSON.stringify(shown)) && good;
    good = ok(await page.evaluate(function () { return document.querySelector(".viz-area").scrollTop === 0; }),
              "the picture's area is not scrolled") && good;
    good = ok(shown.mid === shown.sun && shown.ticked && shown.moon, "back in the Sun's view, Halley ticked, the Moon still ticked") && good;
    // Events, not a clock allowed (Tony, Dec 13): the swing's end, then
    // Halley's card; the swing on time; the grid never turned on (L-593).
    const go = await goRead(page, function () { return null; });
    const goFault = goFaults(go);
    good = ok(goFault === null, "the swing took " + go.swingMs + " ms in " + go.steps + " steps, after " + go.setupMs +
              " ms of sums (the longest redraw " +
              go.longest + " ms; " + go.wantMs + " ms by design; then " + go.afterMs + " ms for the readout); the grid turned on " + go.gridOn +
              " time; Halley's card came up as it ended" + (goFault ? ": " + goFault : "")) && good;
    swingSeen.push(size.name + ": " + go.swingMs + " ms in " + go.steps + " steps, the longest redraw " + go.longest +
                   " ms, after " + go.setupMs + " ms of sums; then " + go.afterMs + " ms for the readout (sunHudUpdate)");
    good = ok(await page.evaluate(function () { return !document.body.classList.contains("sun-drawer-open"); }), "the menu is closed") && good;
    await page.waitForTimeout(300);
    // The swing (Tony's phone look of 2026-11-12, evening): the view
    // straight down on Halley's orbit, the far end up, the whole orbit on
    // screen by Plotly's own camera and clear of the card.
    const sw = await page.evaluate(function () {
      const gd = sunPlotDiv, G = window.GalleryGuide, h = ssIndex("halley");
      let orbit = null;
      sunGroups[h].indices.forEach(function (i) {
        const t = gd.data[i];
        if (t && String(t.mode || "").indexOf("lines") >= 0 && (t.x || []).length > 3 && (!orbit || t.x.length > orbit.x.length)) { orbit = t; }
      });
      if (!orbit) { return null; }
      const pts = orbit.x.map(function (x, i) { return [x, orbit.y[i], orbit.z[i]]; });
      const face = G.faceOn(pts);
      const cam = sunLiveCamera(gd), c = cam.center || { x: 0, y: 0, z: 0 };
      const e = [cam.eye.x - c.x, cam.eye.y - c.y, cam.eye.z - c.z], el = Math.hypot(e[0], e[1], e[2]);
      const fl = gd._fullLayout, sc = fl.scene._scene, box = sc.container.getBoundingClientRect();
      const viz = document.querySelector(".viz-area").getBoundingClientRect();
      let top = Infinity, bottom = -Infinity, left = Infinity, right = -Infinity;
      pts.forEach(function (q) {
        const p = G.screenOf(sc.glplot.cameraParams, sc.dataScale, q, box.width, box.height);
        if (!p) { return; }
        const y = box.top - viz.top + p.y, x = box.left - viz.left + p.x;
        top = Math.min(top, y); bottom = Math.max(bottom, y); left = Math.min(left, x); right = Math.max(right, x);
      });
      const hp = G.screenOf(sc.glplot.cameraParams, sc.dataScale, [sunLabelMarker(h).x[0], sunLabelMarker(h).y[0], sunLabelMarker(h).z[0]], box.width, box.height);
      const sp = G.screenOf(sc.glplot.cameraParams, sc.dataScale, [0, 0, 0], box.width, box.height);
      const card = document.getElementById("guide-card").getBoundingClientRect();
      return { cos: (e[0] * face.normal[0] + e[1] * face.normal[1] + e[2] * face.normal[2]) / el,
               orbit: { left: left, top: top, right: right, bottom: bottom },
               farUp: hp && sp ? hp.y < sp.y : false,
               view: { w: viz.width, h: viz.height },
               card: { left: card.left - viz.left, top: card.top - viz.top, right: card.right - viz.left, bottom: card.bottom - viz.top } };
    });
    good = ok(sw && sw.cos > 0.9999, "Take me there swung the view straight down on Halley's orbit (cos " + (sw ? sw.cos.toFixed(6) : "none") + ")") && good;
    if (sw) {
      const o = sw.orbit;
      good = ok(o.top >= 0 && o.left >= 0 && o.right <= sw.view.w && o.bottom <= sw.view.h && !overlaps(o, sw.card) &&
                o.bottom - o.top >= 0.3 * sw.view.h && o.right - o.left >= 30 && sw.farUp,
                "the whole orbit on screen, " + Math.round(o.right - o.left) + " x " + Math.round(o.bottom - o.top) +
                " px " + fmt(o) + " in a picture " + Math.round(sw.view.w) + " x " + Math.round(sw.view.h) +
                ", Halley above the Sun, clear of the card " + fmt(sw.card)) && good;
    }
    if (process.env.WALK_SHOTS) {
      await page.screenshot({ path: path.join(process.env.WALK_SHOTS, "walk_halley_" + size.w + "x" + size.h + ".png") }).catch(function () {});
    }
    const r4 = await ringAgainstPlotly(page, "halley");
    ringNote.push("Halley: " + (r4.drawn ? "drawn" : "NOT drawn"));
    good = ok(r4.drawn, "the ring is drawn on Halley") && good;
    if (r4.drawn) {
      const d = r4.pin ? Math.hypot(r4.ring.x - r4.pin.x, r4.ring.y - r4.pin.y) : Infinity;
      good = ok(d <= RING_TOLERANCE_PX, "the ring sits where Plotly pins Halley's point (" + d.toFixed(2) + " px off; ring " +
                JSON.stringify(r4.ring) + ", Plotly " + JSON.stringify(r4.pin) + ")") && good;
      // Plotly redraws its pick after the walk's pin is taken away; a
      // visitor's tap comes a moment after any redraw too.
      await page.waitForTimeout(600);
      good = (await cardClearOf(page, await rect(page, "#guide-ring"), "the ring")) && good;
      await tapRing(page, "halley");
    }
    await page.waitForTimeout(300);
    const seen_halley = await page.evaluate(function () { return guideBoxSeen.slice(); });
    good = ok(seen_halley.indexOf("halley") >= 0,
              "a click at the ring's centre opened Halley's box (boxes opened: " + seen_halley.join(", ") + ")") && good;
    good = ok(await waitCard(page, "end"), "the end card came up") && good;
    if (good) { tag("step 4's Take me there, the view swung to Halley's orbit; step 5, tap Halley"); }

    // The end card.
    good = ok((await page.textContent("#guide-label")) === "The end", "it says The end");
    good = ok((await page.$$eval("#guide-dots span.on", function (s) { return s.length; })) === 5, "all five dots") && good;
    const endFault = await endCardFault(page);
    good = ok(endFault === null, "its button \"" + END_BACK + "\" and its link \"" + END_STAY + "\", both on screen" +
              (endFault ? ": " + endFault : "")) && good;
    if (fromFront) {
      // tap() reads the room after its click, and this one leaves the room.
      const g = await rect(page, "#guide-go");
      await page.mouse.click((g.left + g.right) / 2, (g.top + g.bottom) / 2);
      const l = await landed(page);
      good = ok(l.fault === null, "Take me where we started: the front page " + (l.kept ? "kept by the browser" : "loaded again") +
                ", " + l.said + (l.fault ? ": " + l.fault : "")) && good;
      good = ok(l.kept === true, "  and it was the browser's kept page (pageshow, persisted)") && good;
      const b = await backAfter(page);
      good = ok(b === null, "  the phone's Back after it does not bring the guide up again" + (b ? ": " + b : "")) && good;
      if (good) { tag("the whole guide, then the end card, Take me where we started: the front page at its top, the switch off"); }
      ok(errors.length === 0, "no page error" + (errors.length ? ": " + errors.join(" | ").slice(0, 300) : ""));
      return ringNote;
    }
    const halleyView = await viewRead(page);
    await tap(page, "#guide-skip");
    await page.waitForTimeout(300);
    good = ok((await viewRead(page)) === halleyView, "Stay here: the view left at Halley, as it was (" + halleyView.slice(0, 90) + "...)") && good;
    const after = await page.evaluate(function () {
      return { card: document.getElementById("guide-card").classList.contains("show"),
               setting: window.localStorage.getItem("paloma_orrery_guide"),
               note: document.getElementById("info-hint").classList.contains("show") };
    });
    good = ok(!after.card && after.setting === "off", "Stay here: the guide gone, the setting off") && good;
    good = ok(after.note, "and the i note shows, once, as for any first visit") && good;
    if (good) { tag("the end card, Stay here"); }
    // Tony's ruling of Dec 13, 18:37 (B), his own case, after the guide.
    const un = await untickCase(page);
    good = ok(un.fault === null, "after the guide's Halley view, zoomed in (the frame " + un.zoomedR +
              " AU): unticking the Moon, then Mars, keeps the camera and the zoom; ticking Mars reframes (" +
              un.tickR + " AU)" + (un.fault ? ": " + un.fault : ""));
    if (good) { tag("an untick keeps the view, a tick reframes (Tony's ruling of Dec 13, 18:37)"); }
    ok(errors.length === 0, "no page error" + (errors.length ? ": " + errors.join(" | ").slice(0, 300) : ""));
    console.log("  ring: " + ringNote.join("; "));
  } finally {
    await context.close();
  }
  return ringNote;
}

// A drag across the picture, as a hand moves.
async function drag(page) {
  const vp = page.viewportSize();
  await page.mouse.move(vp.width * 0.5, vp.height * 0.55);
  await page.mouse.down();
  for (let i = 1; i <= 20; i++) {
    await page.mouse.move(vp.width * 0.5 + i * 6, vp.height * 0.55);
    await page.waitForTimeout(20);
  }
  await page.mouse.up();
  await page.waitForTimeout(300);
}
function camera(page) {
  return page.evaluate(function () {
    const c = sunLiveCamera(sunPlotDiv);
    return c && c.eye ? [c.eye.x, c.eye.y, c.eye.z] : null;
  });
}
function moved(a, b) {
  return !!(a && b && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-4);
}
function card(page) {
  return page.evaluate(function () {
    const el = document.getElementById("guide-card");
    const skip = document.getElementById("guide-skip"), go = document.getElementById("guide-go");
    return { shown: el.classList.contains("show"), id: el.getAttribute("data-card"),
             paused: el.getAttribute("data-paused") === "1",
             label: document.getElementById("guide-label").textContent,
             words: document.getElementById("guide-words").textContent,
             skip: !skip.hidden, go: !go.hidden,
             ring: document.getElementById("guide-ring").classList.contains("show") };
  });
}
// The room's one line, held sideways: shown at the top with its words,
// letting every touch through; hidden upright.
async function lineCheck(page, sideways) {
  const l = await page.evaluate(function () {
    const el = document.getElementById("upright-line");
    if (!el) { return null; }
    const r = el.getBoundingClientRect(), v = document.querySelector(".viz-area").getBoundingClientRect();
    const over = [];
    [["the title", document.querySelector("#plotly-container .g-gtitle")], ["Tap to update", document.getElementById("scene-update")]]
      .forEach(function (p) {
        if (!p[1]) { return; }
        const b = p[1].getBoundingClientRect();
        if (b.height > 0 && r.left < b.right && b.left < r.right && r.top < b.bottom && b.top < r.bottom) { over.push(p[0]); }
      });
    return { shown: r.width > 0 && r.height > 0, text: el.textContent,
             top: r.top - v.top, third: v.height / 3, left: r.left, right: r.right, bottom: r.bottom, over: over,
             through: getComputedStyle(el).pointerEvents === "none",
             // Tony's phone look of 2026-11-12, 15:55: the cards' yellow.
             colour: getComputedStyle(el).backgroundColor + " / " + getComputedStyle(el).color,
             cardColour: getComputedStyle(document.getElementById("guide-card")).backgroundColor + " / " +
                         getComputedStyle(document.getElementById("guide-card")).color };
  });
  if (!sideways) { return ok(l && !l.shown, "upright: the line is gone"); }
  const vp = page.viewportSize();
  return ok(l && l.shown && l.text === LINE_WORDS && l.through && l.top < l.third && !l.over.length &&
            l.colour === l.cardColour && l.left >= 0 && l.right <= vp.width,
            "sideways: the line \"" + (l && l.text) + "\" at the top of the picture, under the title (" +
            (l ? Math.round(l.left) + "-" + Math.round(l.right) + " px across, " + Math.round(l.top) +
                 " px into the picture, covering " + (l.over.join(", ") || "nothing") + "; " + l.colour +
                 (l.colour === l.cardColour ? ", the cards' yellow" : ", not the cards' " + l.cardColour) : "none") +
            "), letting touches through");
}
async function pausedCheck(page, id, step, what) {
  const c = await card(page);
  const good = ok(c.shown && c.id === id && c.paused && c.words === PAUSED_WORDS && c.label === "Step " + step + " of 5" &&
                  c.skip && !c.go && !c.ring,
                  "sideways, " + what + ": the guide paused (" + c.label + ", \"" + c.words + "\", Skip " +
                  (c.skip ? "shown" : "hidden") + ", " + (c.go ? "a button" : "no button") + ", ring " +
                  (c.ring ? "drawn" : "not drawn") + ")");
  const cr = await rect(page, "#guide-card"), lr = await rect(page, "#upright-line");
  return ok(cr && lr && !overlaps(cr, lr), "  the paused card clear of the line (card " + fmt(cr) + ", line " + fmt(lr) + ")") && good;
}
async function resumedCheck(page, id, step, what) {
  try {
    await page.waitForFunction(function (want) {
      const el = document.getElementById("guide-card");
      return el && el.classList.contains("show") && el.getAttribute("data-card") === want &&
             el.getAttribute("data-paused") === "0";
    }, id, { timeout: 4000 });
  } catch (e) { /* counted below */ }
  const c = await card(page);
  return ok(c.shown && c.id === id && !c.paused && c.words !== PAUSED_WORDS && c.label === "Step " + step + " of 5",
            "turned upright, " + what + ": the same step goes on (" + c.label + ", \"" + c.words.slice(0, 40) + "...\")");
}
async function sidewaysWalk(browser, size) {
  console.log("\n== Held sideways, " + size.name + ", then upright");
  const { page, context, errors } = await open(browser, size);
  const tag = function (s) { stepsPassed.push(size.name + ": " + s); };
  try {
    await page.waitForTimeout(400);
    let good = await lineCheck(page, true);
    good = (await pausedCheck(page, "turn", 1, "step 1")) && good;
    const c0 = await camera(page);
    await drag(page);
    const c1 = await camera(page);
    good = ok(moved(c0, c1), "sideways, the picture still turns under a drag") && good;
    const vp = page.viewportSize();
    await page.mouse.move(vp.width * 0.5, vp.height * 0.55);
    await page.mouse.wheel(0, -400);
    await page.waitForTimeout(500);
    const c2 = await camera(page);
    const far = function (c) { return c ? Math.hypot(c[0], c[1], c[2]) : 0; };
    good = ok(c1 && c2 && Math.abs(far(c2) - far(c1)) > 1e-4,
              "sideways, the picture still zooms under the wheel (eye " + far(c1).toFixed(3) + " to " + far(c2).toFixed(3) + ")") && good;
    const after = await card(page);
    good = ok(after.id === "turn" && after.paused, "  and the turn did not count: still paused on step 1") && good;
    if (good) { tag("sideways, the line shown and the guide paused on step 1; the picture turns and zooms"); }

    await page.setViewportSize(size.upright);
    await page.waitForTimeout(500);
    good = await lineCheck(page, false);
    good = (await resumedCheck(page, "turn", 1, "step 1")) && good;
    await drag(page);
    good = ok(await waitCard(page, "earth"), "upright, a drag now ends step 1; step 2's card came up") && good;
    if (good) { tag("turned upright: the line gone, step 1 goes on, a drag ends it"); }

    await page.waitForTimeout(300);
    await page.setViewportSize({ width: size.w, height: size.h });
    await page.waitForTimeout(500);
    good = await lineCheck(page, true);
    good = (await pausedCheck(page, "earth", 2, "step 2")) && good;
    await page.setViewportSize(size.upright);
    await page.waitForTimeout(800);
    good = (await resumedCheck(page, "earth", 2, "step 2")) && good;
    good = ok((await card(page)).ring, "  and the ring is back on Earth") && good;
    if (good) { tag("sideways again at step 2, paused; upright, step 2 and its ring back"); }
    ok(errors.length === 0, "no page error" + (errors.length ? ": " + errors.join(" | ").slice(0, 300) : ""));
  } finally {
    await context.close();
  }
}

async function settingWalk(browser) {
  const size = SIZES[0];
  console.log("\n== The setting's states, " + size.name);
  const cases = [
    { what: "no setting yet, the plain opening: the guide runs", opts: {}, card: true },
    { what: "the setting off: no guide, the i note as today", opts: { local: { paloma_orrery_guide: "off" } }, card: false, note: true },
    { what: "the setting off, the test address ?guide=1: the guide runs", opts: { local: { paloma_orrery_guide: "off" }, query: "&guide=1" }, card: true },
    { what: "?guide=0 (Explore on my own): no guide", opts: { query: "&guide=0" }, card: false, note: true },
    { what: "a shared link (&show=earth,moon): no guide", opts: { local: { paloma_orrery_guide: "on" }, query: "&show=earth,moon" }, card: false },
    { what: "a browser that keeps no storage: the guide runs", opts: { blocked: true }, card: true },
    { what: "the old i note seen before: still the guide, once", opts: { local: { paloma_orrery_info_hint_seen: "yes" } }, card: true },
  ];
  for (const c of cases) {
    const { page, context, errors } = await open(browser, size, c.opts);
    try {
      const id = await cardId(page);
      const note = await page.evaluate(function () { return document.getElementById("info-hint").classList.contains("show"); });
      const q = await page.evaluate(function () { return window.location.search; });
      let good = ok(c.card ? id === "turn" : id === null, c.what + " (card: " + (id || "none") + ")");
      if (c.note !== undefined) { good = ok(note === c.note, "  the i note " + (c.note ? "shows" : "waits")) && good; }
      good = ok(q.indexOf("guide=") < 0, "  the address carries no guide=") && good;
      good = ok(errors.length === 0, "  no page error") && good;
      if (good) { stepsPassed.push("setting: " + c.what); }
    } finally { await context.close(); }
  }
  // Skip, on step 1.
  const { page, context } = await open(browser, size);
  try {
    await waitCard(page, "turn");
    await tap(page, "#guide-skip");
    await page.waitForTimeout(200);
    const s = await page.evaluate(function () {
      return { card: document.getElementById("guide-card").classList.contains("show"),
               setting: window.localStorage.getItem("paloma_orrery_guide"),
               note: document.getElementById("info-hint").classList.contains("show") };
    });
    if (ok(!s.card && s.setting === "off" && s.note, "Skip: the guide gone, the setting off, the i note shows")) {
      stepsPassed.push("setting: Skip");
    }
  } finally { await context.close(); }
}

// ---- the front page's way in (Part 3) ----
const FRONT_LINES = ["An orrery is a model of the solar system that moves.",
  "This one shows the Sun, the planets, moons, comets and spacecraft where they are today, from JPL's (NASA) data, updated every night."];
const TUTORIAL_ON = "On. The short guide runs the next time you tap Explore the solar system.";
const TUTORIAL_OFF = "Off. Turn it on to see the short guide again the next time you tap Explore the solar system.";
function front(page) {
  return page.evaluate(function () {
    const q = function (s) { return document.querySelector(s); };
    const all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    const sw = q("#lobby-tutorial"), box = q("#lobby-tutorial-box"), lobby = q(".lobby");
    const order = function (el) { return el ? all(".lobby *").indexOf(el) : -1; };
    const featured = all(".lobby-heading").filter(function (h) { return h.textContent === "Featured"; })[0] || null;
    let kept = null;
    try { kept = window.localStorage.getItem("paloma_orrery_guide"); } catch (e) { kept = "(refused)"; }
    return {
      lines: all(".lobby .welcome-text .lobby-line").map(function (e) { return e.textContent; }),
      also: q(".lobby-also") && q(".lobby-also").textContent,
      ways: all("#lobby-show-ways [data-way], #lobby-start-ways [data-way]").map(function (e) {
        const r = e.getBoundingClientRect();
        return { way: e.getAttribute("data-way"), words: e.textContent.trim(), h: Math.round(r.height), gold: e.classList.contains("lobby-start-enter") };
      }),
      notes: all("#lobby-show-ways .lobby-way-note, #lobby-start-ways .lobby-way-note").map(function (e) { return e.textContent; }),
      tutorialShown: !!(box && !box.hidden && box.getBoundingClientRect().height > 0),
      switchOn: sw ? sw.getAttribute("aria-checked") : null,
      line: q("#lobby-tutorial-line") && q("#lobby-tutorial-line").textContent,
      showAt: order(q("#lobby-show-ways [data-way='show']")), nowAt: order(q(".lobby-now")),
      headingAt: order(q(".lobby-lineup-title")), worldsAt: order(q("a.lobby-world")),
      waysAt: order(q("#lobby-start-ways")), tutorialAt: order(box), featuredAt: order(featured),
      paloma: order(q(".lobby-note")), expectAt: order(q(".lobby-expect")), lineupAt: order(q("#lobby-lineup")),
      spacecraftAt: order(q("#lobby-lineup a.lobby-traveller[data-group='spacecraft_all']")),
      sourcesAt: order(q(".lobby-sources")),
      worlds: all("#lobby-lineup a.lobby-world").map(function (a) { return a.getAttribute("href"); }),
      kept: kept, wide: lobby ? document.documentElement.scrollWidth <= window.innerWidth : false
    };
  });
}
async function frontOpen(browser, size, opts) {
  const c = await makeContext(browser, size, opts);
  await c.page.goto(ORIGIN + "index.html");
  await c.page.waitForSelector("#lobby-start-ways [data-way]", { timeout: 20000 });
  await c.page.waitForTimeout(300);
  return c;
}
async function roomOpened(page) {
  await page.waitForURL(/interactive\.html/, { timeout: 20000 });
  await page.waitForFunction(function () {
    const o = document.getElementById("loading-overlay");
    return o && o.classList.contains("hidden");
  }, null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  return page.evaluate(function () {
    const el = document.getElementById("guide-card");
    let kept = null;
    try { kept = window.localStorage.getItem("paloma_orrery_guide"); } catch (e) { kept = "(refused)"; }
    return { guide: !!(el && el.classList.contains("show")), card: el && el.getAttribute("data-card"),
             search: window.location.search, kept: kept,
             drawer: document.body.classList.contains("sun-drawer-open") };
  });
}
async function backToFront(page) {
  await page.goBack();
  await page.waitForSelector("#lobby-start-ways [data-way]", { timeout: 20000 });
  await page.waitForTimeout(400);
  return front(page);
}
function lastUrl(urls) { return urls.filter(function (u) { return u.indexOf("interactive.html") >= 0; }).slice(-1)[0] || ""; }
const WAY_WORDS = { show: "Show me around", all: "Everything in the orrery", again: "Explore the solar system" };
const NOTE_WORDS = ["Opens the Solar System with a short guided tour.", "The full list of every body in the orrery."];
function waysAre(f, first) {
  return f.ways.length === 2 && f.ways[0].words === WAY_WORDS[first] && f.ways[0].gold &&
         f.ways[1].words === WAY_WORDS.all && !f.ways[1].gold && f.ways.every(function (w) { return w.h >= 44; });
}
async function frontWalk(browser) {
  const size = SIZES[0];
  console.log("\n== The front page (design A3, L-578), " + size.name + ": a first visitor, then a returning one");
  // A first visitor (a fresh profile, as a private window is).
  let c = await frontOpen(browser, size);
  try {
    let f = await front(c.page);
    let good = ok(JSON.stringify(f.lines) === JSON.stringify(FRONT_LINES), "the two lines under the name: " + JSON.stringify(f.lines));
    good = ok(f.also === "Also here: Earth's changing climate, measured, and our nearest stars.", "the Also here line: " + f.also) && good;
    good = ok(waysAre(f, "show") && JSON.stringify(f.notes) === JSON.stringify(NOTE_WORDS),
              "a first visit: the gold \"Show me around\" and its note, then \"Everything in the orrery\" and its line, each 44 px tall or more (" +
              f.ways.map(function (w) { return w.words + " " + w.h + " px"; }).join(", ") + "; " + f.notes.join(" / ") + ")") && good;
    good = ok(!f.tutorialShown, "no Tutorial row on a first visit") && good;
    // L-615 (Tony, Dec 27): Show me around at the top, then the cards of
    // Happening now where there are any, the lineup's heading with What to
    // expect inside under it, the worlds; the ways in at the bottom sit
    // under the Spacecraft line and above Sources (R5), for every visitor.
    good = ok(f.featuredAt < 0 && f.paloma >= 0 && f.showAt > f.paloma && (f.nowAt < 0 || f.nowAt > f.showAt) &&
              f.headingAt > Math.max(f.showAt, f.nowAt) && f.expectAt > f.headingAt && f.worldsAt > f.expectAt &&
              f.spacecraftAt > f.worldsAt && f.waysAt > f.spacecraftAt && f.sourcesAt > f.waysAt,
              "the order (L-615): the line about Paloma, Show me around, Happening now" + (f.nowAt < 0 ? " (no card today)" : "") +
              ", the lineup's heading, What to expect inside, the worlds to the Spacecraft line, " +
              "Everything in the orrery, Sources; no Featured") && good;
    good = ok(f.worlds.length === 10, "ten worlds in the lineup (" + f.worlds.join(", ") + ")") && good;
    good = ok(f.wide, "no sideways scroll on the front page") && good;
    good = ok(f.kept === null, "nothing kept before a choice") && good;
    if (good) { stepsPassed.push("front page, a first visit: the two lines and Also here, Show me around and Everything with their notes, no Tutorial row, Show me around at the top and Everything under the Spacecraft line (L-615), ten worlds"); }
    if (process.env.WALK_SHOTS) {
      await c.page.screenshot({ path: path.join(process.env.WALK_SHOTS, "walk_front_first.png") }).catch(function () {});
    }

    await c.page.click("#lobby-show-ways [data-way='show']");
    let r = await roomOpened(c.page);
    good = ok(/[?&]guide=1(&|$)/.test(lastUrl(c.urls)), "Show me around opens " + lastUrl(c.urls).slice(ORIGIN.length));
    good = ok(r.guide && r.card === "turn" && r.kept === "on" && r.search.indexOf("guide") < 0,
              "the room with the guide at step 1, the setting on, the address without guide (" + r.search + ")") && good;
    await c.page.click("#guide-skip");
    await c.page.waitForTimeout(400);
    f = await backToFront(c.page);
    good = ok(f.kept === "off" && waysAre(f, "again") && f.tutorialShown && f.tutorialAt > f.waysAt &&
              f.switchOn === "false" && f.line === TUTORIAL_OFF,
              "Skip, then Back: \"" + (f.ways[0] && f.ways[0].words) + "\" and Everything, the Tutorial row under them, the switch off, its line \"" + f.line + "\"") && good;
    if (good) { stepsPassed.push("front page: Show me around runs the guide; Skip, and the front page shows the returning button and the Tutorial row, the switch off"); }

    await c.page.click("#lobby-tutorial");
    await c.page.waitForTimeout(200);
    f = await front(c.page);
    good = ok(f.kept === "on" && f.switchOn === "true" && f.line === TUTORIAL_ON && waysAre(f, "again"),
              "the switch turned on: the setting on, its line \"" + f.line + "\", still the returning button");
    await c.page.click("#lobby-start-ways [data-way='again']");
    r = await roomOpened(c.page);
    good = ok(r.guide && r.card === "turn", "Explore the solar system, Tutorial on: the guide runs (" + lastUrl(c.urls).slice(ORIGIN.length) + ")") && good;
    await c.page.click("#guide-skip");
    await c.page.waitForTimeout(400);
    f = await backToFront(c.page);
    await c.page.click("#lobby-start-ways [data-way='again']");
    r = await roomOpened(c.page);
    good = ok(!r.guide && /[?&]guide=0(&|$)/.test(lastUrl(c.urls)), "Explore the solar system, Tutorial off: no guide (" +
              lastUrl(c.urls).slice(ORIGIN.length) + ")") && good;
    // L-595 (Tony, Dec 21, 15:42): that opening as it was, the three held
    // together: the inner planets, the list closed, its button "Earth".
    const ex = await exploreRead(c.page);
    good = ok(exploreFault(ex) === null, "  and it opens as before: " + ex.ticked.join(", ") + " drawn, the list closed, its button \"" +
              ex.button + "\"" + (exploreFault(ex) ? ": " + exploreFault(ex) : "")) && good;
    if (good) { stepsPassed.push("front page: the Tutorial switch decides what Explore the solar system opens"); }
    ok(c.errors.length === 0, "no page error" + (c.errors.length ? ": " + c.errors.join(" | ").slice(0, 300) : ""));
  } finally { await c.context.close(); }

  // Everything in the orrery, from a fresh profile: the list, no guide,
  // nothing kept, and the address without open or guide.
  c = await frontOpen(browser, size);
  try {
    await c.page.click("#lobby-start-ways [data-way='all']");
    const r = await roomOpened(c.page);
    let good = ok(!r.guide && r.drawer && r.kept === null && /[?&]open=list(&|$)/.test(lastUrl(c.urls)) &&
                  r.search.indexOf("guide") < 0 && r.search.indexOf("open=") < 0,
                  "Everything in the orrery: the room with the list open, no guide, nothing kept (" +
                  lastUrl(c.urls).slice(ORIGIN.length) + " -> " + r.search + ")");
    // L-595 item 5: the list at its top; by its own button, at Earth.
    const lt = await listTopFault(c.page);
    good = ok(lt.fault === null, "  the list opens with " + lt.first + " first; closed and opened by its button, " + lt.again +
              " first" + (lt.fault ? ": " + lt.fault : "")) && good;
    const f = await backToFront(c.page);
    good = ok(waysAre(f, "show") && !f.tutorialShown, "Back: still a first visit's ways in") && good;
    if (good) { stepsPassed.push("front page: Everything in the orrery opens the list with no guide and keeps nothing"); }
  } finally { await c.context.close(); }

  // A world's row on a first visit (finding A): Mars opens on Mars, with no
  // guide's card over it.
  c = await frontOpen(browser, size);
  try {
    await c.page.click("#lobby-lineup a.lobby-world[data-room='mars']");
    const r = await roomOpened(c.page);
    // L-578 push 4: the line opens Mars's scene (scene=mars), centred on Mars.
    if (ok(!r.guide && r.kept === null && /[?&]scene=mars(&|$)/.test(r.search) && /[?&]centre=mars(&|$)/.test(r.search),
           "a first visit's tap on Mars: Mars's scene, centred on Mars, no guide (" + r.search + ")")) {
      stepsPassed.push("front page: a world's row on a first visit opens its room with no guide (finding A)");
    }
  } finally { await c.context.close(); }

  // A browser that keeps nothing: Show me around still runs the guide, and
  // nothing is remembered.
  c = await frontOpen(browser, size, { blocked: true });
  try {
    await c.page.click("#lobby-show-ways [data-way='show']");
    const r = await roomOpened(c.page);
    let good = ok(r.guide && r.card === "turn", "a browser that keeps nothing: Show me around runs the guide");
    const f = await backToFront(c.page);
    good = ok(waysAre(f, "show"), "and Back shows the first visit's ways in again") && good;
    if (good) { stepsPassed.push("front page, a browser that keeps nothing: Show me around runs the guide, nothing remembered"); }
  } finally { await c.context.close(); }
}

// ---- L-595: the guide's last card, and the front page it leads back to ----
const END_BACK = "Take me where we started", END_STAY = "Stay here";
// The end card's button and link: their words, shown, on screen.
async function endCardFault(page) {
  const vp = page.viewportSize();
  for (const [sel, words] of [["#guide-go", END_BACK], ["#guide-skip", END_STAY]]) {
    const r = await rect(page, sel), t = await page.textContent(sel);
    if (!r) { return "\"" + words + "\" is not shown"; }
    if (t !== words) { return "it reads \"" + t + "\", not \"" + words + "\""; }
    if (r.left < 0 || r.top < 0 || r.right > vp.width + 0.5 || r.bottom > vp.height + 0.5) { return "\"" + words + "\" is off the screen " + fmt(r); }
  }
  return null;
}
// What the room shows: its middle, trail, frame, camera and rows drawn.
function viewRead(page) {
  return page.evaluate(function () {
    return JSON.stringify([document.getElementById("sun-trail").textContent, viewMid.key, sunPlotDiv.layout.scene.xaxis.range,
                           sunLiveCamera(sunPlotDiv), sunGroups.filter(function (g) { return g.shown; }).map(function (g) { return g.key; })],
      // To nine decimals: Plotly's own sums move the seventeenth on a redraw.
      function (k, v) { return typeof v === "number" ? Number(v.toFixed(9)) : v; });
  });
}
// The front page, its "Show me around" tapped, and the room it opens. The
// page behind is kept by a browser launched to keep it (launchKeeping).
// opts.low: the front page is at its foot as it is left (L-615), so a page
// kept there shows whether "Take me where we started" puts it at its top.
async function showMeAround(browser, size, opts) {
  const c = await frontOpen(browser, size, opts);
  if (opts && opts.low) {
    await c.page.evaluate(function () {
      window.addEventListener("pagehide", function () { const v = document.getElementById("vizContainer"); v.scrollTop = v.scrollHeight; });
    });
  }
  await c.page.click("#lobby-show-ways [data-way='show']");
  await c.page.waitForURL(/interactive\.html/, { timeout: 20000 });
  await roomReady(c.page);
  return c;
}
async function roomReady(page) {
  await page.waitForFunction(function () {
    const o = document.getElementById("loading-overlay");
    return o && o.classList.contains("hidden");
  }, null, { timeout: 60000 });
  await page.waitForTimeout(600);
}
// The guide moved to its last card by its own steps, not walked: the whole
// guide is fullWalk's.
async function toEndCard(page) {
  await page.evaluate(function () { while (guide.card().id !== "end") { guide.next(); } guideShow(); });
  await page.waitForTimeout(300);
}
// A page the browser kept fires no load, so nothing here waits for one.
async function onPage(page, re) {
  for (let i = 0; i < 100 && !re.test(page.url()); i++) { await page.waitForTimeout(100); }
  await page.waitForTimeout(400);
  return re.test(page.url());
}
// Where the front page stands (L-615: at its top, its name on the screen;
// until Dec 28, 2026 at the ways in, near its foot): what is at the top, and
// the ways in and the Tutorial switch as they read, wherever they are.
function landRead(page) {
  return page.evaluate(function () {
    const q = function (s) { return document.querySelector(s); };
    const pg = q("#vizContainer"), v = pg.getBoundingClientRect(), bottom = Math.min(v.bottom, window.innerHeight);
    const seen = function (el) {
      if (!el) { return false; }
      const r = el.getBoundingClientRect();
      return r.height > 0 && r.top >= v.top - 0.5 && r.bottom <= bottom + 0.5;
    };
    const first = q("#lobby-start-ways [data-way]"), show = q("#lobby-show-ways"), name = q("#welcomeState .welcome-title");
    const box = q("#lobby-tutorial-box");
    const line = q("#lobby-lineup a.lobby-traveller .lobby-world-line");
    return { words: first && first.textContent.trim(), name: seen(name), called: name && name.textContent.trim(),
             show: !!show && !show.hidden, row: !!box && !box.hidden,
             on: q("#lobby-tutorial").getAttribute("aria-checked"), said: q("#lobby-tutorial-line").textContent,
             top: Math.round(pg.scrollTop), room: Math.round(pg.scrollHeight - pg.clientHeight),
             counts: !!line, kept: window.__walkKept === true, hash: window.location.hash };
  });
}
function landFault(l, noRow) {
  if (!(l.room > 300)) { return "the page is too short to scroll (" + l.room + " px), so the case was not tried"; }
  if (l.top !== 0) { return "the page is at " + l.top + " px, not at its top"; }
  if (!l.name) { return "the page's name is not on screen"; }
  if (l.show !== !!noRow) { return "\"Show me around\" is " + (l.show ? "" : "not ") + "at the top"; }
  if (l.row === !!noRow) { return "the Tutorial row is " + (l.row ? "" : "not ") + "shown"; }
  if (l.words !== (noRow ? WAY_WORDS.all : WAY_WORDS.again)) { return "the first button reads \"" + l.words + "\""; }
  if (!noRow && (l.on !== "false" || l.said !== TUTORIAL_OFF)) { return "the switch reads " + l.on + ", \"" + l.said + "\""; }
  if (l.hash) { return "the address keeps " + l.hash; }
  return null;
}
async function landed(page, noRow) {
  if (!(await onPage(page, /index\.html/))) { return { fault: "the front page did not open (" + page.url() + ")", said: "", kept: null }; }
  try { await page.waitForFunction(function () { return !!document.querySelector("#lobby-lineup a.lobby-traveller .lobby-world-line"); }, null, { timeout: 10000 }); }
  catch (e) { return { fault: "the counts never came", said: "", kept: null }; }
  await page.waitForTimeout(300);
  const l = await landRead(page);
  return { fault: landFault(l, noRow), kept: l.kept, said: "at the top, \"" + l.called + "\" on screen, " +
           (noRow ? "\"Show me around\" there" : "no \"Show me around\", the Tutorial switch off") };
}
// Back, as the phone's button: never the room with its guide up.
async function backAfter(page) {
  await page.evaluate(function () { setTimeout(function () { window.history.back(); }, 0); });
  await page.waitForTimeout(2500);
  return /interactive\.html/.test(page.url()) ? "Back opened " + page.url().slice(ORIGIN.length) : null;
}
function exploreRead(page) {
  return page.evaluate(function () {
    return { ticked: sunGroups.filter(function (g) { return g.shown; }).map(function (g) { return g.key; }).sort(),
             open: document.body.classList.contains("sun-drawer-open"),
             button: document.getElementById("sun-drawer-label").textContent };
  });
}
function exploreFault(r) {
  if (r.ticked.join() !== "center,earth,mars,mercury,venus") { return "drawn: " + r.ticked.join(", ") + ", not the Sun and the inner planets"; }
  if (r.open) { return "the list is open"; }
  if (r.button !== "Earth") { return "the list's button reads \"" + r.button + "\", not Earth"; }
  return null;
}
// The row at the list's top as it stands, then with the list closed and
// opened by its own button.
function listFirst(page) {
  return page.evaluate(function () {
    const l = document.getElementById("sun-drawer-list"), t = l.getBoundingClientRect().top;
    const r = Array.from(l.querySelectorAll(".sun-row")).filter(function (e) {
      const b = e.getBoundingClientRect(); return b.height > 0 && b.bottom > t + 8;
    })[0];
    const k = r ? Number(r.getAttribute("data-k")) : -1;
    return { row: sunGroups[k] ? sunGroups[k].key : "(no row)", at: r ? Math.round(r.getBoundingClientRect().top - t) : null };
  });
}
async function listTopFault(page) {
  const a = await listFirst(page);
  await page.evaluate(function () { setSunDrawer(false); });
  await page.waitForTimeout(500);
  await page.click("#sun-drawer-btn");
  await page.waitForTimeout(900);
  const b = await listFirst(page);
  const fault = a.row !== "center" || a.at < 0 || a.at > 8 ? "the list opened at " + a.row + " (" + a.at + " px), not the Sun's row" :
    b.row !== "earth" || Math.abs(b.at) > 8 ? "its button opened it at " + b.row + " (" + b.at + " px), not Earth's row" : null;
  return { fault: fault, first: a.row, again: b.row };
}
function gate() {
  const h = { on: false, asked: false };
  h.gate = new Promise(function (r) { h.go = r; });
  return h;
}
// A browser that keeps the page behind it, as a phone's does: Playwright
// turns that off for its own browser.
function launchKeeping(launch) {
  return chromium.launch(Object.assign({}, launch, { ignoreDefaultArgs: ["--disable-back-forward-cache"] }));
}
// Each case returns its fault, or null; the planted pages run them too.
// "Take me where we started", the browser having kept the front page.
async function keptCase(keeping, size, o) {
  const { page, context, errors } = await showMeAround(keeping, size, Object.assign({ low: true }, o || {}));
  try {
    await toEndCard(page);
    await page.click("#guide-go");
    const l = await landed(page);
    if (l.fault) { return { fault: l.fault, said: l.said }; }
    if (!l.kept) { return { fault: "the browser did not keep the front page, so the case was not tried", said: "" }; }
    const b = await backAfter(page);
    return { fault: b || (errors.length ? "page error: " + errors[0] : null), said: l.said };
  } finally { await context.close(); }
}
// The same, the front page loaded again, its counts held back: at the top
// before they come, and after.
async function loadedCase(browser, size, o) {
  const hold = gate();
  const { page, context, errors } = await showMeAround(browser, size, Object.assign({ hold: hold }, o || {}));
  try {
    await toEndCard(page);
    hold.on = true;
    await page.click("#guide-go");
    if (!(await onPage(page, /index\.html/))) { return { fault: "the front page did not open", said: "" }; }
    await page.waitForSelector("#lobby-start-ways [data-way]");
    await page.waitForTimeout(500);
    const a = await landRead(page);
    if (a.kept || a.counts || !hold.asked) { return { fault: "the counts were not held back, so the case was not tried", said: "" }; }
    if (landFault(a)) { return { fault: "before the counts: " + landFault(a), said: "" }; }
    hold.go();
    const l = await landed(page);
    if (l.fault) { return { fault: "after the counts: " + l.fault, said: "" }; }
    const b = await backAfter(page);
    return { fault: b || (errors.length ? "page error: " + errors[0] : null), said: "before the counts and after them " + l.said };
  } finally { hold.go(); await context.close(); }
}
// A visitor who scrolls after the landing and before the counts is not
// taken back to the top when they come: the page's own scroll stays.
async function scrolledCase(browser, size, o, by) {
  const hold = gate();
  hold.on = true;
  const { page, context } = await makeContext(browser, size, Object.assign({ hold: hold, local: { paloma_orrery_guide: "off" } }, o || {}));
  try {
    await page.goto(ORIGIN + "index.html#start");
    await page.waitForSelector("#lobby-start-ways [data-way]");
    // Chrome holds a reader's place by itself in some cases; a phone's
    // browser may not, so the page is asked to do it alone.
    await page.addStyleTag({ content: "* { overflow-anchor: none !important; }" });
    await page.waitForTimeout(500);
    const a = await landRead(page);
    if (a.counts || !hold.asked || landFault(a)) { return { fault: "no landing before the counts, so the case was not tried: " + landFault(a), said: "" }; }
    await page.mouse.move(size.w / 2, size.h / 2);
    await page.mouse.wheel(0, by);
    await page.waitForTimeout(700);
    const s = await landRead(page);
    if (Math.abs(s.top - a.top) < 40) { return { fault: "the wheel did not scroll the page", said: "" }; }
    hold.go();
    await page.waitForFunction(function () { return !!document.querySelector("#lobby-lineup a.lobby-traveller .lobby-world-line"); }, null, { timeout: 10000 });
    await page.waitForTimeout(500);
    const e = await landRead(page);
    const still = Math.abs(e.top - s.top) <= 2;
    const said = "landed at " + a.top + " px, scrolled to " + s.top + ", after the counts " + e.top;
    return { fault: still ? null : "the page was moved: " + said, said: said };
  } finally { hold.go(); await context.close(); }
}
// The room opened by its own address, or by a browser that keeps nothing:
// the front page in the room's place.
async function placeCase(browser, size, o, blocked) {
  const { page, context } = await makeContext(browser, size, Object.assign({ blocked: !!blocked }, o || {}));
  try {
    await page.goto(ORIGIN + "interactive.html");
    await roomReady(page);
    await toEndCard(page);
    await page.click("#guide-go");
    const l = await landed(page, blocked);
    return { fault: l.fault || (await backAfter(page)), said: l.said };
  } finally { await context.close(); }
}
async function endCardCase(browser, size, o) {
  const { page, context } = await open(browser, size, o);
  try { await toEndCard(page); return { fault: await endCardFault(page) }; } finally { await context.close(); }
}
async function everythingCase(browser, size, o) {
  const c = await frontOpen(browser, size, o);
  try {
    await c.page.click("#lobby-start-ways [data-way='all']");
    await roomOpened(c.page);
    return await listTopFault(c.page);
  } finally { await c.context.close(); }
}
async function exploreCase(browser, size, o) {
  const c = await frontOpen(browser, size, Object.assign({ local: { paloma_orrery_guide: "off" } }, o || {}));
  try {
    await c.page.click("#lobby-start-ways [data-way='again']");
    await roomOpened(c.page);
    const r = await exploreRead(c.page);
    return { fault: exploreFault(r), read: r };
  } finally { await c.context.close(); }
}
async function startWalk(browser, keeping) {
  console.log("\n== Take me where we started (L-595, L-615): the front page at its top");
  const said = [];
  let good = true;
  const hold = function (what, r) {
    good = ok(r.fault === null, what + ": " + (r.fault || r.said)) && good;
    said.push(what);
  };
  for (const size of SIZES) {
    hold(size.name + ", the front page kept by the browser (pageshow, persisted)", await keptCase(keeping, size));
    hold(size.name + ", the front page loaded again, the counts late", await loadedCase(browser, size));
    for (const by of [60, 300]) {
      hold(size.name + ", a visitor who scrolls " + by + " px before the counts", await scrolledCase(browser, size, null, by));
    }
  }
  hold("the room opened by its own address", await placeCase(browser, SIZES[1]));
  hold("a browser that keeps nothing, at the first visit's top", await placeCase(browser, SIZES[1], null, true));
  if (good) { stepsPassed.push("Take me where we started (L-595): " + said.join("; ")); }
}
async function startPlanted(browser, keeping) {
  console.log("\n== Take me where we started, planted (L-595)");
  const size = SIZES[1];
  const FRONT_FILE = "index.html", ROOM_FILE = "interactive.html";
  const plants = [
    { what: "no landing on a page the browser kept", file: FRONT_FILE, run: function (o) { return keptCase(keeping, size, o); },
      cut: "if (ev.persisted && startAsk()) startLand();", put: "" },
    { what: "a kept page still showing its Show me around", file: FRONT_FILE, run: function (o) { return keptCase(keeping, size, o); },
      cut: "window.addEventListener('pageshow', guideViewsRefresh);", put: "" },
    { what: "the landing at the ways in, near the foot, as before L-615, the page kept", file: FRONT_FILE, run: function (o) { return keptCase(keeping, size, o); },
      cut: "document.getElementById('vizContainer').scrollTop = 0;", put: "document.getElementById('lobby-start-ways').scrollIntoView();" },
    { what: "the same, the page loaded again", file: FRONT_FILE, run: function (o) { return loadedCase(browser, size, o); },
      cut: "document.getElementById('vizContainer').scrollTop = 0;", put: "document.getElementById('lobby-start-ways').scrollIntoView();" },
    { what: "a visitor who scrolled taken back to the top by the counts", file: FRONT_FILE, run: function (o) { return scrolledCase(browser, size, o, 300); },
      cut: "                if (box) box.innerHTML = lobbyLineupHtml();\n",
      put: "                if (box) box.innerHTML = lobbyLineupHtml();\n                startLand();\n" },
    { what: "the front page opened forward, the room left behind it", file: ROOM_FILE, run: function (o) { return loadedCase(browser, size, o); },
      cut: "    if (back) { window.history.back(); } else { window.location.replace(\"index.html#start\"); }",
      put: "    window.location.href = \"index.html#start\";" },
    { what: "the last card with no link, as before", file: ROOM_FILE, run: function (o) { return endCardCase(browser, size, o); },
      cut: "    skip.textContent = (!paused && card.id === \"end\") ? G.WORDS.stay : G.WORDS.skip;\n",
      put: "    skip.textContent = G.WORDS.skip; skip.hidden = !paused && card.id === \"end\";\n" },
    { what: "Stay here moving the view", file: ROOM_FILE, run: async function (o) {
        const { page, context } = await open(browser, size, o);
        try {
          await toEndCard(page);
          const a = await viewRead(page);
          await page.click("#guide-skip");
          await page.waitForTimeout(800);
          return { fault: (await viewRead(page)) === a ? null : "the view moved" };
        } finally { await context.close(); }
      },
      cut: "function guideSkip() { guideClose(); }", put: "function guideSkip() { guideClose(); navFrameZoom(-1); }" },
    { what: "Everything opening the list at the highlighted body, as before", file: ROOM_FILE, run: function (o) { return everythingCase(browser, size, o); },
      cut: "    if (OPEN_ASKED === \"list\") { document.getElementById(\"sun-drawer-list\").scrollTop = 0; }\n", put: "" },
    { what: "Explore the solar system opening the list", file: ROOM_FILE, run: function (o) { return exploreCase(browser, size, o); },
      cut: "    if (!OPEN_ASKED || !ssDrawer) { return false; }", put: "    if (!ssDrawer) { return false; }" }
  ];
  let good = true;
  const said = [];
  for (const pl of plants) {
    const src = fs.readFileSync(path.join(ROOT, pl.file), "utf8");
    let caught = null;
    if (src.split(pl.cut).length === 2) {
      const tmp = path.join(require("os").tmpdir(), "walk_start_planted_" + process.pid + ".html");
      fs.writeFileSync(tmp, src.replace(pl.cut, function () { return pl.put; }));
      try { caught = (await pl.run(pl.file === FRONT_FILE ? { front: tmp } : { page: tmp })).fault; }
      finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    // A case that could not be tried is not a fault caught.
    good = ok(caught !== null && caught.indexOf("not tried") < 0, "planted, " + pl.what + ": caught (" + caught + ")") && good;
    said.push(pl.what + ": " + caught);
  }
  // Explore's other two readings, each turned wrong in a copy of a true one.
  const r = (await exploreCase(browser, size)).read;
  const noMars = exploreFault(Object.assign({}, r, { ticked: r.ticked.filter(function (k) { return k !== "mars"; }) }));
  const other = exploreFault(Object.assign({}, r, { button: "Mars" }));
  good = ok(exploreFault(r) === null && noMars !== null && other !== null, "Explore the solar system without Mars, or its button reading Mars: caught (" +
            noMars + "; " + other + ")") && good;
  if (good) { stepsPassed.push("Take me where we started, planted (L-595): " + said.join("; ")); }
}

// L-578 push 6 (Tony's phone look of Dec 13: the views bar overlapped what
// sat on its left): in the Earth and Sun rooms, at phone sizes 320 to 375
// px wide, in each of the three views, the views bar and the list button
// never overlap and stand at least BAR_GAP px apart, and the count line,
// retired, is not on the page. Only a real browser lays the page out, so
// this lives here, not in the night's walks. Planted: the bar back at push
// 5's 48 px, which stood 1 px clear of the button.
const BAR_SIZES = [{ w: 320, h: 640 }, { w: 360, h: 740 }, { w: 375, h: 667 }, { w: 375, h: 812 }];
const BAR_GAP = 8;
async function barMeasure(browser, size, room, planted) {
  const { page, context } = await makeContext(browser, size, { local: { paloma_orrery_guide: "off" }, page: planted });
  try {
    await page.goto(ORIGIN + "interactive.html?exhibit=" + room);
    await page.waitForFunction(function () {
      const o = document.getElementById("loading-overlay");
      return o && o.classList.contains("hidden");
    }, null, { timeout: 60000 });
    await page.waitForTimeout(600);
    const labels = await page.evaluate(function () {
      return Array.from(document.querySelectorAll("#room-views button")).map(function (b) { return b.textContent; });
    });
    const out = [];
    for (const label of labels) {
      await page.evaluate(function (l) {
        Array.from(document.querySelectorAll("#room-views button")).filter(function (b) { return b.textContent === l; })[0].click();
      }, label);
      await page.waitForTimeout(500);
      const bar = await rect(page, "#room-views"), btn = await rect(page, "#sun-drawer-btn");
      const line = await page.evaluate(function () { return !!document.getElementById("ss-outside"); });
      out.push({ label: label, bar: bar, btn: btn, line: line, gap: bar && btn ? Math.round(btn.top - bar.bottom) : null,
                 ovals: await ovalsRead(page) });
    }
    // L-593 item 7: the longest name a row has, on the name's oval, with
    // the count showing (the last view pressed, Everything, has one).
    await page.evaluate(function () {
      const names = sunGroups.map(function (g) { return g.name; });
      document.getElementById("sun-drawer-label").textContent =
        names.reduce(function (a, b) { return b.length > a.length ? b : a; }, "");
    });
    await page.waitForTimeout(100);
    out.longest = await ovalsRead(page);
    return out;
  } finally { await context.close(); }
}
// L-593 item 7 (Tony, Dec 17, 2026: "two ovals one with the name and a
// second if there are outside objects"): the name's oval and the count's,
// read where both show. Returns null where the count does not show.
async function ovalsRead(page) {
  return page.evaluate(function () {
    const n = document.getElementById("sun-drawer-btn"), c = document.getElementById("sun-drawer-outside");
    if (!n || !c || c.style.display === "none") { return null; }
    const a = n.getBoundingClientRect(), b = c.getBoundingClientRect();
    return { name: [a.left, a.top, a.right, a.bottom], count: [b.left, b.top, b.right, b.bottom],
             words: c.textContent, own: c.tagName === "BUTTON" && !n.contains(c),
             countCut: c.scrollWidth > c.clientWidth + 1, width: window.innerWidth };
  });
}
// The two ovals' faults: one row, apart, the count whole and on the page.
function ovalsFaults(o) {
  if (!o) { return null; }
  if (!o.own) { return "the count is not an oval of its own"; }
  const midA = (o.name[1] + o.name[3]) / 2, midB = (o.count[1] + o.count[3]) / 2;
  if (Math.abs(midA - midB) > 2) { return "the ovals are not on one row (" + Math.round(midA) + " and " + Math.round(midB) + " px down)"; }
  if (o.count[0] - o.name[2] < BAR_GAP - 0.5) { return "the ovals are " + Math.round(o.count[0] - o.name[2]) + " px apart, not " + BAR_GAP; }
  if (o.countCut) { return "the count \"" + o.words + "\" is cut short"; }
  if (o.count[2] > o.width) { return "the count runs off the page (" + Math.round(o.count[2]) + " of " + o.width + " px)"; }
  return null;
}
async function barWalk(browser) {
  console.log("\n== The views bar and the list button (L-578 push 6), phones 320 to 375 px wide");
  let good = true, least = Infinity, where = "", ovalsSeen = 0;
  for (const size of BAR_SIZES) {
    for (const room of ["earth", "sun"]) {
      const m = await barMeasure(browser, size, room);
      good = ok(m.length >= 3, room + " at " + size.w + " x " + size.h + ": the views bar has three views (" + m.length + ")") && good;
      for (const x of m) {
        const at = room + " at " + size.w + " x " + size.h + ", " + x.label;
        good = ok(x.bar && x.btn && !overlaps(x.bar, x.btn) && x.gap >= BAR_GAP,
                  at + ": the views bar and the list button do not overlap, " + x.gap + " px apart (at least " + BAR_GAP + ")") && good;
        good = ok(!x.line, at + ": no count line on the page") && good;
        if (x.gap !== null && x.gap < least) { least = x.gap; where = at; }
        if (x.ovals) {
          const f = ovalsFaults(x.ovals);
          good = ok(f === null, at + ": the list button's two ovals" + (f ? ": " + f : ", " + x.ovals.words + " beside the name")) && good;
          good = ok(!overlaps(x.bar, { left: x.ovals.count[0], top: x.ovals.count[1], right: x.ovals.count[2], bottom: x.ovals.count[3] }),
                    at + ": the views bar and the count's oval overlap") && good;
          ovalsSeen++;
        }
      }
      const lf = ovalsFaults(m.longest);
      good = ok(!!m.longest && lf === null, room + " at " + size.w + " x " + size.h + ", the longest name: the two ovals" +
                (lf ? ": " + lf : (m.longest ? ", the name's oval " + Math.round(m.longest.name[2] - m.longest.name[0]) + " px, the count's " +
                 Math.round(m.longest.count[2] - m.longest.count[0]) + " px" : ": the count did not show"))) && good;
    }
  }
  const src = fs.readFileSync(path.join(ROOT, "interactive.html"), "utf8");
  const cut = "bottom: calc(56px + env(safe-area-inset-bottom));";
  let caught = null;
  if (src.split(cut).length === 2) {
    const tmp = path.join(require("os").tmpdir(), "walk_bar_planted_" + process.pid + ".html");
    fs.writeFileSync(tmp, src.replace(cut, "bottom: calc(48px + env(safe-area-inset-bottom));"));
    try {
      const m = await barMeasure(browser, { w: 375, h: 667 }, "earth", tmp);
      const close = m.filter(function (x) { return x.gap === null || x.gap < BAR_GAP; });
      caught = close.length ? close[0].gap : null;
    } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
  }
  good = ok(caught !== null, "the bar planted at push 5's 48 px is caught (" + caught + " px apart)") && good;
  console.log("  the least gap: " + least + " px (" + where + "); planted at 48 px: " + caught + " px, caught");
  // L-593 planted: the list's bar a block again, as the rooms' chrome rule
  // made it before Build 2; the ovals must then fail at 320 px.
  const ocut = "display: flex; justify-content: flex-start; gap: 8px;";
  let ocaught = null;
  if (src.split(ocut).length === 2) {
    const tmp = path.join(require("os").tmpdir(), "walk_ovals_planted_" + process.pid + ".html");
    fs.writeFileSync(tmp, src.replace(ocut, "display: block;"));
    try {
      const m = await barMeasure(browser, BAR_SIZES[0], "earth", tmp);
      ocaught = m.map(function (x) { return ovalsFaults(x.ovals); }).concat([ovalsFaults(m.longest)])
        .filter(function (f) { return f !== null; })[0] || null;
    } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
  }
  good = ok(ocaught !== null, "the list's bar planted as a block, as before Build 2, is caught (" + ocaught + ")") && good;
  good = ok(ovalsSeen >= 16, "the two ovals read in " + ovalsSeen + " views, of the 16 with a count (Measured and Everything, two rooms, four sizes)") && good;
  console.log("  the two ovals read in " + ovalsSeen + " views and at the longest name; planted as a block: " + ocaught + ", caught");
  if (good) {
    stepsPassed.push("the views bar and the list button (push 6): never overlapping, at least " + BAR_GAP +
                     " px apart at 320 to 375 px in both rooms' three views, the least " + least +
                     " px; the count line gone; the bar at push 5's 48 px planted, caught at " + caught + " px; the list button's two" +
                     " ovals on one row, 8 px apart, the count whole, in " + ovalsSeen + " views and at the longest name, planted as a" +
                     " block, caught (" + ocaught + ")");
  }
}

async function main() {
  if (!PAYLOAD) { console.log("usage: node tools/headless/walk_first_guide.js . <payload.json> [planted page]"); process.exit(2); }
  // The browser: Playwright's own Chromium, or with WALK_CHANNEL=chrome (or msedge) the
  // computer's own browser, on a fresh profile of its own (Playwright's Chromium
  // would not start on Tony's computer on 2026-11-12).
  const launch = { args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] };
  // An installed browser has dropped the old headless mode Playwright
  // 1.48 asks for (Edge 157 would not start, 2026-11-12, evening), so a
  // channel runs in the new one.
  if (process.env.WALK_CHANNEL) {
    launch.channel = process.env.WALK_CHANNEL;
    launch.headless = false;
    launch.args.unshift("--headless=new");
  }
  const browser = await chromium.launch(launch);
  const keeping = await launchKeeping(launch);   // L-595
  const rings = [];
  try {
    // WALK_ONLY=front walks the front page alone, for work on it.
    if (process.env.WALK_ONLY === "front") { await frontWalk(browser); }
    else if (process.env.WALK_ONLY === "bar") { await barWalk(browser); }
    else if (process.env.WALK_ONLY === "start") { await startWalk(browser, keeping); await startPlanted(browser, keeping); }
    else if (process.env.WALK_ONLY === "guide") {
      for (const size of SIZES) { rings.push(size.name + ": " + (await fullWalk(keeping, size, true)).join("; ")); }
    }
    else if (process.env.WALK_ONLY === "earth") {
      rings.push(SIZES[0].name + ": " + (await fullWalk(browser, SIZES[0])).join("; "));
      await earthStepPlanted(browser);
      await untickPlanted(browser);
    }
    else {
    for (const size of (PAGE ? SIZES.slice(0, 1) : SIZES)) { rings.push(size.name + ": " + (await fullWalk(browser, size)).join("; ")); }
    if (!PAGE) { for (const size of SIZES) { rings.push(size.name + ", from the front page: " + (await fullWalk(keeping, size, true)).join("; ")); } }
    if (!PAGE) { for (const size of SIDEWAYS) { await sidewaysWalk(browser, size); } }
    if (!PAGE) { await settingWalk(browser); }
    if (!PAGE) { await frontWalk(browser); }
    if (!PAGE) { await startWalk(browser, keeping); }
    if (!PAGE) { await startPlanted(browser, keeping); }
    if (!PAGE) { await barWalk(browser); }
    if (!PAGE) { await earthStepPlanted(browser); }
    if (!PAGE) { await untickPlanted(browser); }
    }
  } finally { await browser.close(); await keeping.close(); }
  console.log("\nSteps passed (" + stepsPassed.length + "):");
  stepsPassed.forEach(function (s) { console.log("  - " + s); });
  console.log("Take me there's swing, measured in this browser:");
  swingSeen.forEach(function (s) { console.log("  - " + s); });
  console.log("The ring:");
  rings.forEach(function (s) { console.log("  - " + s); });
  console.log("FIRST GUIDE WALK: " + (failed ? "FAIL" : "ok") + " -- " + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
}

main().catch(function (e) { console.log("FIRST GUIDE WALK: FAIL -- " + e.stack); process.exit(1); });
