// walk_encounter_story.js -- walk an encounter that is a story (L-529,
// guided encounters; BepiColombo's arrival at Mercury) in the real page:
// the row under Mercury opens the card, the card opens the 3D view, and
// what the view draws is what the package and the orrery's rows say.
//
// It boots the real interactive.html with page_harness.js. The harness's
// Plotly records and draws nothing, so this walk adds stand-ins for the
// inner parts gallery/encounter_story.js reaches (the drawn traces, the
// camera). It measures the MECHANISM and the PLACES handed to be drawn;
// what a visitor sees is the phone's test. The gallery run runs it as its
// "Story walk" row, through run_walk.py:
//   node tools/headless/walk_encounter_story.js . <payload_solar_system.json> [planted encounter_story.js]
//
//   1. THE ROW: an Encounters fold under Mercury, its line, its name with
//      the two events' dates; the tap keeps the fold for Back.
//   2. THE NOTE on the i button comes first, over the card, and everything
//      waits until "Got it" or the i button is tapped; once in a browser.
//      THE CARD is there on a first visit, in the orrery's words, with
//      its two links and its chart; its button opens the 3D view; a second
//      visit opens on the 3D view; "The story" brings the card back.
//   3. THE DRAWING, at every picture: the sphere drawn is the package's size
//      for that moment, which is JPL's Sun distance times the row; the tail
//      points away from the Sun, starts at Mercury, runs past the picture's
//      edge and no farther than the longest measured, and nothing in it is
//      farther from its middle than the faint sides reach; the gold lies
//      where the craft was outside. Mercury and the dashed circles are the
//      rows' sizes, and the tail's width is the rows' at the distance
//      where it was measured.
//   4. THE PLAYER: 60 seconds at the start, with 40 and 90 to choose; it
//      zooms in by itself until told not to; + and - and Home; Pause.
//   5. THE BOXES: the orrery's words, a bullet to each sentence, and 19
//      lines at the most. THE X (L-615): a finger that goes down on it and
//      comes up a tenth of a second later closes the box, the story playing
//      or paused, and it stays closed while the story goes on, until its own
//      button opens it. The same press on a page whose X is made again with
//      the words, as until December 28, 2026, must find the box still open.
//   6. THE WORDS ON THE PICTURE, on a phone's screen of 390 by 664 with a
//      camera like the page's: at every picture no name is on another, on
//      the box or the buttons, or past the edge, and each of the four points
//      reached and in sight has its name; with the Hill sphere's box open
//      its three sizes are named. The same look at names not kept apart
//      must find them on one another. THE BALL (L-615): the Hill sphere is a
//      shaded blue ball seen through, and until the first pass the line
//      "This blue sphere is not the planet" stands just outside it at every
//      picture, on no name and not on the craft; gone after the pass, and
//      with the Hill sphere's box open. Planted: no line; a line on the craft.
//      THE TWO NAMES (L-529, December 29, 2026), at every picture, on the
//      phone's screen and on a computer's of 1280 by 720: "Mercury's tail of
//      sodium gas" stands on the tail's dots or right beside them, from the
//      opening on, where there is a free place; "Inside the Hill sphere" is
//      there while the eye of the picture is nearer the planet than the
//      sphere's edge at that moment, and at no other, a zoom by hand
//      included; neither is on another name, the craft, the planet, the box
//      or a button; both are gone while the Hill sphere's box is open.
//      Planted, on each screen: the tail not named, its name away from the
//      dots, the second name by the date.
//   7. BACK leads to Mercury, open at the fold.
//
// Role: check. Domain: gallery.
// Written December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529);
// part 6 the same day, on Tony's notes from his phone.
// Updated December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615): the X
// is pressed and released, not clicked, in part 5; the ball, in part 6.
// Updated December 29, 2026 with Anthropic's Claude Opus 5.6 (L-529): the two
// names, on two screens, in part 6.

"use strict";
const fs = require("fs"), path = require("path");
const H = require("./page_harness.js");
const ROOT = path.resolve(process.argv[2] || "."), PAYLOAD = process.argv[3], PLANTED = process.argv[4] || null;
const ENC = "bepicolombo-mercury-2026", SITE = "https://palomasorrery.com/interactive.html";
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));
const pkg = read("data/encounters/bepicolombo_mercury_2026.json");
const words = read("data/objects_export.json").encounter_words.bepicolombo_arrival;
const rows = read("data/constants_export.json").rows, val = n => rows[n].value;
const KM = val("KM_PER_AU");
const results = [];
function want(ok, label, note) {
  results.push(!!ok);
  console.log("  " + (ok ? "ok  " : "FAIL") + " " + label + (note !== undefined ? "  [" + note + "]" : ""));
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const len = v => Math.hypot(v[0], v[1], v[2]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const close = (a, b, by) => Math.abs(a - b) <= by;
const radii = o => o.x.map((x, i) => Math.hypot(x, o.y[i], o.z[i]) * KM);

// Stand-ins for the inner parts of plotly.js the story reaches.
function drawnParts(w) {
  const real = w.Plotly.newPlot;
  w.Plotly.newPlot = function (gd, data, layout, config) {
    return real(gd, data, layout, config).then(function () {
      const traces = {};
      gd._fullData = data.map(function (t, i) {
        traces["u" + i] = { n: 0, update: function () { this.n++; } };
        return Object.assign({}, t, { uid: "u" + i, marker: Object.assign({}, t.marker) });
      });
      const cam = { now: layout.scene.camera }, gl = lens(w, cam, layout.scene.xaxis.range[1]);
      gd._fullLayout = { scene: { camera: cam.now, _scene: { traces: traces, dataScale: [1, 1, 1],
        getCamera: function () { return JSON.parse(JSON.stringify(cam.now)); },
        setViewport: function (s) { cam.now = s.camera; }, glplot: gl } } };
      return gd;
    });
  };
}
// A camera like plotly.js's (45 degrees from top to bottom, looking at the
// middle), and a phone's screen: where each part of the page stands on it.
function lens(w, cam, R) {
  const gl = { busy: false, again: false, onrender: null, redraw: function () {
    const e = cam.now.eye, n = Math.hypot(e.x, e.y, e.z), z = [e.x / n, e.y / n, e.z / n];
    const h = Math.hypot(z[0], z[1]), x = [-z[1] / h, z[0] / h, 0], f = 1 / Math.tan(Math.PI / 8), s = 1 / (2 * R);
    const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    gl.cameraParams = { model: [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1],
      view: [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, 0, 0, -n, 1],
      projection: [f * SCREEN.gd.b / SCREEN.w, 0, 0, 0, 0, f, 0, 0, 0, 0, -1, -1, 0, 0, -0.02, 0] };
    if (gl.busy) { gl.again = true; return; }
    gl.busy = true;
    for (let k = 0; k < 90; k++) { gl.again = false; if (gl.onrender) { gl.onrender(); } if (!gl.again) { break; } }
    gl.busy = false;
  } };
  const rect = (l, t, r, b) => ({ left: l, top: t, right: r, bottom: b, width: r - l, height: b - t });
  const d = w.document, P = w.HTMLElement.prototype, W = SCREEN.w;
  P.getBoundingClientRect = function () {
    if (this.id === "plotly-container") {
      const up = parseFloat((/translateY\(([-\d.]+)px/.exec(this.style.transform) || [0, 0])[1]);
      return rect(0, up, W, SCREEN.gd.b + up); }
    if (this.id === "enc-box") {
      const wide = this.className === "enc-words" ? 366 : 306, b = SCREEN.h - 170;
      return this.style.display === "none" ? rect(0, 0, 0, 0) : rect((W - wide) / 2, b - 20 - 20.3 * boxLines(d, this.innerHTML), (W + wide) / 2, b); }
    const at = SCREEN[this.id];
    return at ? rect(at.l, at.t, at.r, at.b) : rect(0, 0, W, SCREEN.h);
  };
  const longest = e => Math.max(...e.innerHTML.replace(/<b[ >].*?<\/b>/, "").split("<br>").map(s => s.replace(/<[^>]+>/g, "").length));
  Object.defineProperty(P, "offsetWidth", { configurable: true, get: function () {
    return this.className === "enc-lab" ? 6 + 6.6 * longest(this) + (/<b /.test(this.innerHTML) ? 23 : 0) : W; } });
  Object.defineProperty(P, "offsetHeight", { configurable: true, get: function () {
    return this.className === "enc-lab" ? (/<br>/.test(this.innerHTML) ? 32 : 20) : SCREEN.h; } });
  return gl;
}
let SCREEN = { w: 390, h: 602, gd: { b: 442 }, "enc-date": { l: 0, t: 10, r: 390, b: 31 }, "enc-sizes": { l: 0, t: 32, r: 390, b: 50 },
  "enc-zoom": { l: 12, t: 60, r: 58, b: 208 }, "enc-foot": { l: 0, t: 442, r: 390, b: 602 } };
const PHONE = SCREEN, COMPUTER = { w: 1280, h: 720, gd: { b: 560 }, "enc-date": { l: 0, t: 10, r: 1280, b: 31 }, "enc-sizes": { l: 0, t: 32, r: 1280, b: 50 },
  "enc-zoom": { l: 12, t: 60, r: 58, b: 208 }, "enc-foot": { l: 0, t: 560, r: 1280, b: 720 } };
// About 45 characters to a line at a phone's width, in 14 px type, 43 behind
// a bullet.
function boxLines(d, html) {
  const e = d.createElement("div"); e.innerHTML = html;
  return Array.from(e.querySelectorAll("h4,h5,li")).reduce((k, x) => k + Math.ceil(text(x).length / (x.tagName === "LI" ? 43 : 45)), 0);
}
async function story(opts) {
  // The stand-ins go in with the harness's Plotly (its opts.ready), before
  // the story asks for its picture.
  const w = await H.boot(ROOT, "x", PAYLOAD, Object.assign({ query: "&encounter=" + ENC, selfStart: true,
    scripts: PLANTED ? { "gallery/encounter_story.js": PLANTED } : {}, ready: drawnParts }, opts || {}));
  for (let k = 0; k < 80 && !w.encStory; k++) { await sleep(25); }
  return w;
}
// A finger down on what is at the X's place and up on what is there 100 ms
// later. A browser makes a click only when both are the same element, still
// on the page; element.click() asks for neither, and passed on a dead X.
async function pressX(w) {
  const at = () => w.document.getElementById("enc-box-x"), say = (e, t) => e.dispatchEvent(new w.MouseEvent(t, { bubbles: true, cancelable: true }));
  const down = at(); say(down, "pointerdown"); say(down, "mousedown");
  await sleep(100);
  const up = at() || w.document.body; say(up, "pointerup"); say(up, "mouseup");
  if (up === down && down.isConnected) { say(up, "click"); }
}
// The line beside the ball at every picture before the first pass, and at a
// few after it: what is wrong, or null.
function ballCase(w) {
  const S = w.encStory, d = w.document, n = S.scene.named, first = S.scene.points[0], t = d.getElementById("plotly-container")._fullData[n.hill];
  let before = 0, after = 0;
  for (let f = 0; f <= S.last && after < 10; f++) {
    const i = S.frameIndex(f); S.draw(f);
    const p = S.placed(), q = p.at.ball, say = "picture " + f + ": ";
    if (i >= first) { after++; if (q) { return say + "still there after the first pass"; } continue; }
    before++;
    if (!q) { return say + "no line beside the ball"; }
    // The names stand in the page's own frame, the places in the window's.
    const at = v => { const e = S.screenOf(...v); return [e[0] - p.free.left, e[1] - p.free.top]; };
    const c = at(S.scene.place(i)), m = at([0, 0, 0]);
    if (c[0] > q.l - 4 && c[0] < q.r + 4 && c[1] > q.t - 4 && c[1] < q.b + 4) { return say + "on the craft"; }
    if (Object.keys(p.at).some(k => k !== "ball" && !(p.at[k].l >= q.r || q.l >= p.at[k].r || p.at[k].t >= q.b || q.t >= p.at[k].b))) { return say + "on another name"; }
    let r = 0; for (let k = 0; k < t.x.length; k++) { const e = at([t.x[k], t.y[k], t.z[k]]); r = Math.max(r, Math.hypot(e[0] - m[0], e[1] - m[1])); }
    const off = Math.hypot(Math.max(q.l - m[0], 0, m[0] - q.r), Math.max(q.t - m[1], 0, m[1] - q.b)) - r;
    if (off < -2 || off > 30) { return say + Math.round(off) + " px from the ball's edge"; }
  }
  const said = Array.from(d.querySelectorAll(".enc-lab")).filter(e => e.innerHTML.replace(/<br>/g, " ").replace(/<[^>]+>/g, "") === "This blue sphere is not the planet").length;
  return said !== 1 ? "the line does not read as approved" : before < 100 || after < 10 ? "only " + before + " pictures looked at" : null;
}
// The tail's name and "Inside the Hill sphere" at every picture, the story
// zooming by itself: what is wrong first, or null, and how many show each.
// every: one picture in so many.
function namesCase(w, every) {
  const S = w.encStory, d = w.document, n = S.scene.named, gd = d.getElementById("plotly-container"), out = { bad: null, tail: 0, within: 0, pictures: 0 };
  const said = t => Array.from(d.querySelectorAll(".enc-lab")).filter(e => e.style.visibility === "visible" && e.innerHTML.replace(/<br>/g, " ").replace(/<[^>]+>/g, "") === t).length;
  const eyeKm = () => { const e = gd._fullLayout.scene.camera.eye; return Math.hypot(e.x, e.y, e.z) * 2 * gd.layout.scene.xaxis.range[1] * KM; };
  const one = function (say) {
    const p = S.placed(), i = S.frameIndex(S.state.f), at = v => { const e = S.screenOf(...v); return e ? [e[0] - p.free.left, e[1] - p.free.top] : [-9e3, -9e3]; };   // behind the view
    const c = at(S.scene.place(i)), m = at([0, 0, 0]), a = p.free.area, near = eyeKm() < pkg.hill_km[i];
    if (said("Mercury's tail of sodium gas") !== (p.at.tail ? 1 : 0)) { return say + "the tail's name does not read as approved"; }
    if (said("Inside the Hill sphere") !== (p.at.within ? 1 : 0)) { return say + "the second name does not read as approved"; }
    if (near !== !!p.at.within) { return say + (near ? "inside the sphere and not said" : "said inside, and the view is outside"); }
    for (const k of ["tail", "within"]) {
      const q = p.at[k]; if (!q) { continue; }
      const over = (x, y) => x > q.l && x < q.r && y > q.t && y < q.b, hit = b => q.l < b.r && b.l < q.r && q.t < b.b && b.t < q.b;
      if (over(...c) || over(...m)) { return say + k + " on the craft or the planet"; }
      if (Object.keys(p.at).some(o => o !== k && hit(p.at[o]))) { return say + k + " on another name"; }
      if (p.free.blocks.some(hit) || q.l < a.l || q.r > a.r || q.t < a.t || q.b > a.b) { return say + k + " on the box or a button, or past the edge"; }
    }
    if (p.at.tail) {
      const q = p.at.tail, t = gd._fullData[n.tail]; let off = Infinity;
      for (let k = 0; k < t.x.length && off > 20; k++) {
        const e = at([t.x[k], t.y[k], t.z[k]]); off = Math.min(off, Math.hypot(Math.max(q.l - e[0], 0, e[0] - q.r), Math.max(q.t - e[1], 0, e[1] - q.b)));
      }
      if (off > 20) { return say + "the tail's name is " + Math.round(off) + " px from its nearest dot"; }
    }
    return null;
  };
  if (!S.state.auto) { d.getElementById("enc-auto").click(); }
  for (let f = 0; f <= S.last && !out.bad; f += every) {
    S.draw(f); out.bad = one("picture " + f + ": "); out.pictures++;
    const p = S.placed().at; if (p.tail) { out.tail++; } if (p.within) { out.within++; }
    if (f === 0 && !p.tail) { out.bad = out.bad || "picture 0: the tail is not named"; }
  }
  // By hand: out at the story's end, in at its start.
  if (!out.bad) { d.getElementById("enc-home").click(); out.bad = one("at the end, zoomed out: "); if (S.placed().at.within) { out.bad = "at the end, zoomed out: still there"; } }
  if (!out.bad) {
    S.draw(0); for (let k = 0; k < 4; k++) { d.getElementById("enc-zin").click(); }
    out.bad = one("at the start, zoomed in: ") || (S.placed().at.within ? null : "at the start, zoomed in: not there");
  }
  if (!S.state.auto) { d.getElementById("enc-auto").click(); }
  return out;
}
// The craft's box open, the X pressed, the story playing or paused.
async function xCase(w, playing) {
  const S = w.encStory, $ = id => w.document.getElementById(id);
  if (S.state.box !== "craft") { $("enc-n-craft").click(); }
  S.draw(0); if (playing) { $("enc-story-play").click(); await sleep(120); }
  const f0 = S.state.f; await pressX(w); const closed = S.state.box === null && !shown($("enc-box"));
  await sleep(250); const still = S.state.box === null && !shown($("enc-box")), f1 = S.state.f, on = S.state.on;
  if (on) { $("enc-story-play").click(); }
  $("enc-n-craft").click();
  return { closed: closed, still: still, went: playing ? on && f1 > f0 : !on && f1 === f0, again: S.state.box === "craft" && shown($("enc-box")), f: f0 + " to " + f1 };
}
const shown = e => e && e.style.display !== "none";
const text = e => (e ? e.textContent : "").replace(/\s+/g, " ").trim();

async function main() {
  console.log("=== Story walk (L-529)" + (PLANTED ? ", with the planted " + path.basename(PLANTED) : "") + " ===");
  console.log(" 1. The row under Mercury");
  let w = await H.boot(ROOT, "solar-system", PAYLOAD, { query: "&scene=mercury" }), d = w.document;
  const fold = "encounters:mercury";
  const head = d.querySelector('.sun-row.sun-pics[data-pf="' + fold + '"]');
  want(head, "an Encounters fold under Mercury's row");
  let kept = null;
  if (head) {
    w.eval("setSunDrawer(true); ssPicFold('" + fold + "')"); await H.done();
    const a = d.querySelector('a.sun-pic[data-pf="' + fold + '"]');
    want(text(d.querySelector('.sun-pics-line[data-pf="' + fold + '"]')) === w.PictureFolds.WORDS.storiesLine, "its line is a story's");
    want(a && text(a).replace(/\u2192/, "").trim() === "BepiColombo's arrival 26 October and 21 November 2026",
         "its name, with the two events' dates and not 2021's", text(a));
    want(a && a.getAttribute("href") === "interactive.html?encounter=" + ENC, "it opens its own address");
    const earth = d.querySelector('.sun-pics-line[data-pf="encounters:earth"]');
    want(!earth || text(earth) === w.PictureFolds.WORDS.encountersLine, "Earth's fold keeps its own line");
    if (a) {
      a.addEventListener("click", ev => ev.preventDefault()); a.click();
      kept = w.sessionStorage.getItem(w.PictureFolds.RETURN_KEY);
      want(kept && JSON.parse(kept).fold === fold, "the tap keeps the fold for Back");
    }
    const found = w.PictureFolds.foldsFrom ? w.eval("JSON.stringify(ssDrawer.pictures.byKey['" + fold + "'].map(function (e) { return e.title; }))") : "";
    want(/BepiColombo's arrival/.test(found), "Find reads its name");
  }
  w.close();

  console.log(" 2. The card");
  w = await story(); d = w.document;
  const $ = id => d.getElementById(id);
  want(w.encStory && text($("loading-status")) === "Ready", "the encounter opens", text($("loading-status")));
  if (!w.encStory) { return finish(); }
  want(!w.__pyGlobals && $("consent-gate").classList.contains("hidden"), "with no Pyodide and no consent gate");
  const hint = $("info-hint"), up = () => hint.classList.contains("show"), HINT = "enc-hint-seen:" + ENC;
  want(up() && $("enc-hold") && text(hint.querySelector(".box span")) === w.EncounterStory.WORDS.hint,
       "it starts with the note on the i button, over the rest");
  $("enc-hold").click(); want(up() && $("enc-hold") && !w.localStorage.getItem(HINT), "a tap elsewhere does not put it away");
  $("info-hint-ok").click();
  want(!up() && !$("enc-hold") && w.localStorage.getItem(HINT) === "1", "\"Got it\" does, and it is remembered");
  want(shown($("enc-card")), "a first visit opens on the card");
  const c = words.card, items = Array.from(d.querySelectorAll("#enc-card li span")).map(text);
  want(text($("enc-card-title")) === c.title && text(d.querySelector(".enc-card-open")) === c.opening &&
       JSON.stringify(items) === JSON.stringify(c.items) && text($("enc-card")).indexOf(c.sources_line) >= 0 &&
       text(d.querySelector(".enc-card-named")) === c.named &&
       text($("enc-card-go")) === c.button, "every sentence is the orrery's");
  const links = Array.from(d.querySelectorAll(".enc-card-open a"));
  want(links.length === c.links.length && links.every((a, k) => a.href === c.links[k].url && a.target === "_blank"),
       "its links, each in a new tab", links.map(text).join(", "));
  const svg = d.querySelector(".enc-chart-phone"), chart = Array.from(svg.querySelectorAll("text")).map(text);
  want(["Oct 26", "Nov 6", "Nov 21", "Dec 9"].every(t => chart.indexOf(t) >= 0) && chart.join(" ").indexOf(c.chart[1]) >= 0 &&
       chart.join(" ").indexOf(c.chart[2]) >= 0, "its chart, the four days from the package");
  $("enc-card-go").click();
  want(!shown($("enc-card")) && w.localStorage.getItem("enc-card-seen:" + ENC) === "1", "its button opens the 3D view");
  $("enc-n-story").click(); want(shown($("enc-card")), "\"The story\" brings it back"); $("enc-card-go").click();
  const info = text($("info-panel")), told = [];
  ["hill_sphere", "sodium_tail"].forEach(k => ["see", "measure", "infer"].forEach(p => told.push(...words.features[k].panel[p])));
  const parts2 = [words.panel.mission, words.panel.arrival];
  told.push(...c.items, c.opening, c.named, ...[].concat(...parts2.map(p => [p.title, ...p.lines])));
  want(info.indexOf(parts2[0].title) >= 0 && info.indexOf(parts2[0].title) < info.indexOf(parts2[1].title), "the i panel starts with the two missions");
  want(told.every(s => info.indexOf(s) >= 0), "the i panel holds every approved sentence", told.length);
  want(words.features.sodium_tail.sources.concat(words.features.hill_sphere.sources, c.sources, ...parts2.map(p => p.sources)).every(s =>
       Array.from(d.querySelectorAll("#info-panel a")).some(a => a.getAttribute("href") === s.url)), "and a link to every source");
  want(!/\[\d+\]/.test(info) && !d.querySelector("#info-panel ol") && parts2.every(p => p.sources.every(s => info.indexOf(s.text) >= 0)),
       "each source by its name, none by a number");
  want(info.indexOf("About Paloma's Orrery") >= 0, "and ends with the About line");

  console.log(" 3. The drawing, at every picture");
  const S = w.encStory, gd = $("plotly-container"), T = gd._fullData, n = S.scene.named;
  const rb = radii(T[0]);
  want(close(Math.max(...rb), val("MERCURY_RADIUS_KM"), 0.1), "Mercury's ball is its row's size", Math.max(...rb).toFixed(1));
  const r1 = radii(T[1])[0], r2 = radii(T[2])[0];
  want(close(r1, val("MERCURY_HILL_SPHERE_LARGEST_KM"), 1) && close(r2, val("MERCURY_HILL_SPHERE_SMALLEST_KM"), 1) &&
       T[1].line.dash === "dash" && T[2].line.dash === "dash", "the dashed circles are the rows' sizes", Math.round(r1) + ", " + Math.round(r2));
  const worst = { hill: 0, ring: 0, jpl: 0, turn: 1, gold: 0, craft: 0, side: 0, least: Infinity, most: 0 };
  const side = val("MERCURY_SODIUM_TAIL_SIDE_KM"), factor = val("MERCURY_HILL_SPHERE_PER_SUN_DISTANCE");
  const start = pkg.crossings.filter(x => x.way === "out")[0].index, stop = pkg.crossings.filter(x => x.way === "in").pop().index;
  let pictures = 0;
  for (let f = 0; f <= S.last; f++) {
    const i = S.frameIndex(f), p = S.scene.at(i, 1), sun = pkg.sun.pos_km[i], away = sun.map(v => -v / len(sun));
    pictures++;
    worst.hill = Math.max(worst.hill, Math.abs(Math.hypot(p[0].x[600], p[0].y[600], p[0].z[600]) * KM - pkg.hill_km[i]));
    worst.ring = Math.max(worst.ring, Math.abs(Math.hypot(p[1].x[30], p[1].y[30], p[1].z[30]) * KM - pkg.hill_km[i]));
    worst.jpl = Math.max(worst.jpl, Math.abs(len(sun) * factor - pkg.hill_km[i]));
    const mean = [0, 0, 0]; let far = 0;
    for (let k = 0; k < p[4].x.length; k++) {
      const q = [p[4].x[k] * KM, p[4].y[k] * KM, p[4].z[k] * KM], along = dot(q, away);
      mean[0] += q[0]; mean[1] += q[1]; mean[2] += q[2]; far = Math.max(far, along);
      worst.side = Math.max(worst.side, Math.sqrt(Math.max(0, dot(q, q) - along * along)));
    }
    worst.turn = Math.min(worst.turn, dot(mean, away) / len(mean)); worst.least = Math.min(worst.least, far); worst.most = Math.max(worst.most, far);
    // The gold: the outside moments up to now, after the story's start.
    let count = 0; for (let k = 0; k < p[3].x.length; k++) { if (p[3].x[k] !== null) { count++; } }
    let should = pkg.craft.outside[0]; if (i >= start) { should += Math.min(i, stop - 1) - start + 1; }
    worst.gold = Math.max(worst.gold, Math.abs(count - should));
    worst.craft = Math.max(worst.craft, Math.abs(p[5].x[0] * KM - pkg.craft.pos_km[i][0]));
  }
  want(pictures === pkg.moments.frame.filter(Boolean).length, "every picture was looked at", pictures);
  want(worst.hill < 1 && worst.ring < 1, "the sphere drawn is the package's size", worst.hill.toFixed(3) + " km off at most");
  want(worst.jpl < 0.2, "which is JPL's Sun distance times the row", worst.jpl.toFixed(3) + " km off at most");
  want(worst.turn > 0.998, "the tail points away from the Sun", "cosine " + worst.turn.toFixed(4) + " at worst");
  want(worst.least > gd.layout.scene.xaxis.range[1] * KM && worst.most <= val("MERCURY_SODIUM_TAIL_LONGEST_KM"),
       "the tail runs past the picture's box, no farther than the longest measured", Math.round(worst.least) + " km");
  want(worst.side <= side + 1, "nothing in it is past where the faint sides reach", Math.round(worst.side) + " km");
  const at = val("MERCURY_SODIUM_TAIL_WIDTH_AT_KM"), W = s => w.EncounterStory.tailWidthKm(pkg, s);
  want(close(W(at), val("MERCURY_SODIUM_TAIL_WIDTH_KM"), 1) && W(4 * at) > 1.99 * W(at) && W(1e7) === side,
       "its width is the rows' where it was measured, and widens", Math.round(W(at)) + " km");
  want(worst.gold === 0, "the gold lies where the craft was outside, crossing to crossing");
  want(worst.craft < 0.1, "the craft is where JPL has it");
  S.draw(S.last);
  want(S.scene.moving.every(m => T[m].x.length > 0 && gd.data[m].x === T[m].x && gd._fullLayout.scene._scene.traces["u" + m].n > 1),
       "each moving piece is handed to the drawing, and kept in gd.data");

  console.log(" 4. The player");
  w.requestAnimationFrame = cb => w.setTimeout(cb, 5);
  want(Array.from($("enc-speed").options).map(o => o.value).join() === "40,60,90" && $("enc-speed").value === "60" && S.state.secs === 60,
       "60 seconds at the start, with 40 and 90 to choose");
  want(text($("enc-auto")) === "Animation zoom: on", "the zoom's button says it is on");
  S.draw(0); const z0 = S.zoomNow(); S.draw(S.last); const z1 = S.zoomNow();
  want(S.state.auto && close(z0, 1, 0.01) && z1 > 10, "it zooms in by itself", z0.toFixed(1) + " to " + z1.toFixed(1));
  $("enc-auto").click(); const z2 = S.zoomNow(); S.draw(S.last - 5);
  want(text($("enc-auto")) === "Animation zoom: off" && !S.state.auto && close(z2, 1, 0.01) && close(S.zoomNow(), 1, 0.01), "until its button turns that off");
  $("enc-zin").click(); $("enc-zin").click(); const z3 = S.zoomNow(); $("enc-zout").click(); const z4 = S.zoomNow(); $("enc-home").click();
  want(close(z3, 2.56, 0.01) && close(z4, 1.6, 0.01) && close(S.zoomNow(), 1, 0.01), "+ and - step it, Home puts it back");
  S.draw(0); const day0 = text($("enc-date")); $("enc-story-play").click(); await sleep(700); $("enc-story-play").click();
  const f1 = S.state.f; await sleep(150);
  want(f1 > 3 && S.state.f === f1 && !S.state.on && text($("enc-date")) !== day0, "Play moves it and Pause holds it", day0 + " to " + text($("enc-date")));
  want(Math.abs(f1 - 0.7 * 1410 / 60) < 12, "on the clock: 0.7 s of 60 is about 16 hours", f1);

  console.log(" 5. The boxes");
  ["hill_sphere", "sodium_tail"].forEach(function (k) {
    if (S.state.box !== null) { $("enc-box-x").click(); }
    $(k === "hill_sphere" ? "enc-n-hill" : "enc-n-tail").click();
    const said = text($("enc-box")), f = words.features[k];
    want(["see", "measure", "infer"].every(p => f.box[p].every(s => said.indexOf(s) >= 0)) && said.indexOf(f.title) === 0, f.title + ": the orrery's words");
    const cuts = [].concat(...["see", "measure", "infer"].map(p => [].concat(...f.box[p].map(s => w.GallerySources.sentences(s)))));
    want(JSON.stringify(Array.from(d.querySelectorAll("#enc-box li")).map(text)) === JSON.stringify(cuts), "a bullet to each sentence", cuts.length);
    const h = boxLines(d, w.EncounterStory.featureBoxHtml(words, k)); want(h <= 19, "in 19 lines at the most", h);
  });
  if (S.state.box !== null) { $("enc-box-x").click(); }
  $("enc-n-craft").click(); S.draw(0); const b0 = text($("enc-box"));
  S.draw(S.last); const b1 = text($("enc-box"));
  want(/BepiColombo, inside/.test(b1) && b1.indexOf(words.craft_box.gold) >= 0 && b0.indexOf(words.craft_box.gold) < 0 &&
       /from Mercury's center/.test(b1) && /Hill sphere's edge: /.test(b1), "the craft's box: inside or outside, both distances, and the gold's sentence once there is gold");
  want(/BepiColombo, at the edge/.test(b0) && b0.indexOf(words.craft_box.start) >= 0 && b1.indexOf(words.craft_box.start) < 0,
       "at the start it is at the edge, and says where the arrival began");
  let twice = 0, edges = 0;
  for (let f = 0; f <= S.last; f++) {
    const km = w.EncounterStory.craftBoxHtml(pkg, words, S.frameIndex(f)).match(/[\d,]+ km/g);
    if (/at the edge/.test(w.EncounterStory.craftBoxHtml(pkg, words, S.frameIndex(f)))) { edges++; }
    if (km.length > 1 && km[0] === km[1]) { twice++; }
  }
  for (const playing of [true, false]) {
    const x = await xCase(w, playing);
    want(x.closed && x.still && x.went && x.again, "the X pressed and released with the story " + (playing ? "playing" : "paused") +
         " closes the box, which stays closed until its button opens it", "picture " + x.f);
  }
  want(twice === 0 && edges > 3 && edges < 20, "at no picture does it print one distance twice", edges + " pictures at the edge");

  console.log(" 6. The words on the picture");
  if (S.state.box !== "craft") { $("enc-n-craft").click(); }
  if (!S.state.auto) { $("enc-auto").click(); }
  const E = w.EncounterStory, four = E.fourPoints(pkg);
  want(JSON.stringify(four.map(i => pkg.moments.utc[i].slice(0, 10))) === JSON.stringify(["2026-10-26", "2026-11-06", "2026-11-21", "2026-12-09"]),
       "the four points stand at the chart's four days");
  want(four.every((i, k) => gd.data[S.scene.named.craft + 1 + k].marker.color === (k === 1 ? "#e0b94f" : "#e8e6e3")), "in the chart's colors, 2 in gold");
  const hits = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  const seen = { pictures: 0, names: 0, on: 0, box: 0, off: 0, bare: 0, first: "" };
  const look = function (say) {
    const p = S.placed(), ks = Object.keys(p.at), a = p.free.area; seen.pictures++; seen.names += ks.length;
    ks.forEach(function (k, n) {
      const q = p.at[k];
      if (ks.slice(n + 1).some(m => hits(q, p.at[m]))) { seen.on++; seen.first = seen.first || say + " " + k; }
      if (p.free.blocks.some(b => hits(q, b))) { seen.box++; }
      if (q.l < 0 || q.r > SCREEN.w || q.t < a.t || q.b > a.b) { seen.off++; }
    });
    return p;
  };
  const watch = function (every) {
    for (let f = 0; f <= S.last; f += every) {
      S.draw(f); const p = look("picture " + f), i = S.frameIndex(f), a = p.free.area;
      four.forEach(function (at, k) {
        if (i < at || p.at["p" + k]) { return; }
        const q = S.screenOf(...S.scene.place(at));
        if (q && q[0] > a.l && q[0] < a.r && q[1] > a.t && q[1] < a.b && !p.free.blocks.some(b => q[0] > b.l && q[0] < b.r && q[1] > b.t && q[1] < b.b)) {
          seen.bare++; seen.first = seen.first || "picture " + f + ": point " + (k + 1) + " has no name"; }
      });
    }
  };
  watch(1);
  want(seen.on === 0 && seen.names > 3 * seen.pictures, "no name is on another", seen.names + " names in " + seen.pictures + " pictures" + (seen.first ? "; " + seen.first : ""));
  want(seen.box === 0 && seen.off === 0, "none behind the box or the buttons, none past the edge");
  want(seen.bare === 0, "every point reached and in sight has its name", seen.first || undefined);
  want(four.every((i, k) => text(Array.from(d.querySelectorAll(".enc-lab")).find(e => text(e).charAt(0) === String(k + 1))).replace(/[^A-Za-z0-9]/g, "") ===
       ((k + 1) + words.points[k]).replace(/[^A-Za-z0-9]/g, "")), "in the orrery's words, with the chart's numbers");
  const hue = gd._fullData[S.scene.named.hill], rgb = [1, 3, 5].map(k => parseInt(String(hue.color).slice(k, k + 2), 16));
  want(rgb[2] > 1.4 * rgb[1] && rgb[1] > rgb[0] && hue.opacity > 0.15 && hue.opacity < 0.3 && hue.lighting && hue.lighting.ambient < 0.5 && hue.lightposition,
       "the Hill sphere is a shaded blue ball, seen through", hue.color + " at " + hue.opacity);
  const lineBad = ballCase(w);
  want(lineBad === null, "until the first pass the line beside it says it is not the planet, on no name and not on the craft", lineBad || undefined);
  // The Hill sphere's box, at a picture a day.
  let ballToo = 0, twoToo = 0, sphere = 0, right = 0, inside = 0, small = Infinity; const before = Object.assign({}, seen);
  S.draw(0); $("enc-n-hill").click();
  for (let f = 0; f <= S.last; f += 24) {
    S.draw(f); const p = look("Hill sphere, picture " + f), i = S.frameIndex(f), all = Array.from(d.querySelectorAll(".enc-lab"));
    sphere++;
    if (p.at.ball) { ballToo++; } if (p.at.tail || p.at.within) { twoToo++; }
    const shown2 = all.filter(e => e.style.visibility === "visible").map(e => e.textContent).join("|").replace(/\s/g, "");
    if (["now", "most", "least"].every(k => p.at[k]) && shown2.indexOf(("Onthisdate:" + E.kmWords(pkg.hill_km[i])).replace(/\s/g, "")) >= 0 &&
        /Smallest:175,000km/.test(shown2) && /Largest:266,000km/.test(shown2)) { right++; }
    const t = gd._fullData[S.scene.named.most], q = []; for (let k = 0; k < 96; k += 4) { q.push(S.screenOf(t.x[k], t.y[k], t.z[k])); }
    const top = Math.min(...q.map(x => x[1])), low = Math.max(...q.map(x => x[1])), box = $("enc-box").getBoundingClientRect();
    if (top > SCREEN["enc-date"].b && low < box.top) { inside++; } small = Math.min(small, low - top);
  }
  want(right === sphere, "with the Hill sphere's box open, its three sizes are named, the date's own among them", right + " of " + sphere);
  want(seen.on === before.on && seen.box === before.box && seen.off === before.off, "none on another, none behind the box");
  want(ballToo === 0, "the line beside the ball gives way to them", ballToo || undefined);
  want(twoToo === 0, "and so do the tail's name and \"Inside the Hill sphere\"", twoToo || undefined);
  want(inside === sphere && small > 45, "and the largest circle stands whole above the box", inside + " of " + sphere + ", " + Math.round(small) + " px tall at the least");
  $("enc-n-hill").click(); $("enc-n-craft").click();
  want($("plotly-container").style.transform === "" && S.zoomNow() > 10, "the picture goes back when it closes");
  // The look itself: names that are not kept apart must be found out.
  const src = PLANTED ? fs.readFileSync(PLANTED, "utf8") : fs.readFileSync(path.join(ROOT, "gallery/encounter_story.js"), "utf8");
  const keep = "taken.some(function (o) { return !apart(q, o, 3); })", parts = src.split(keep);
  const at0 = { l: 4, t: 52, r: 386, b: 440 }, two = [{ key: "a", w: 80, h: 20, ats: [[200, 200]] }, { key: "b", w: 80, h: 20, ats: [[202, 201]] }];
  const loose = {}; new Function("window", parts.join("false"))(loose);
  const g1 = E.labelPlaces(two, at0, [], [], null), g2 = loose.EncounterStory.labelPlaces(two, at0, [], [], null);
  want(parts.length === 2 && !hits(g1.a, g1.b) && hits(g2.a, g2.b), "names not kept apart are found on one another");

  // The press itself: an X made again at every picture must be found out.
  const fill = '$("enc-box-in").innerHTML = ', cut = src.indexOf(fill), end = src.indexOf(";\n", cut) + 1;
  const tmp = path.join(fs.mkdtempSync(path.join(require("os").tmpdir(), "po_story_x_")), "encounter_story.js");
  fs.writeFileSync(tmp, src.slice(0, end) + '\n    var x = $("enc-box-x"), y = x.cloneNode(true); y.onclick = x.onclick; x.parentNode.replaceChild(y, x);' + src.slice(end));
  const w2 = await story({ scripts: { "gallery/encounter_story.js": tmp }, local: { ["enc-card-seen:" + ENC]: "1", ["enc-hint-seen:" + ENC]: "1" } });
  w2.requestAnimationFrame = cb => w2.setTimeout(cb, 5);
  const dead = w2.encStory ? await xCase(w2, true) : null, live = w2.encStory ? await xCase(w2, false) : null;
  want(cut > 0 && end > cut && src.indexOf(fill, end) < 0 && dead && !dead.closed && live && live.closed,
       "an X made again at every picture is found dead with the story playing, and alive paused");
  w2.close();
  const sites = [["no line beside the ball", "if (i < scene.points[0]) {", "if (false) {"],
                 ["on the craft", "placed = labelPlaces(items, free.area, free.blocks, soft, placed);",
                  "placed = labelPlaces(items, free.area, free.blocks, soft, placed); if (placed.ball) { Object.assign(placed.ball, { l: here[0] - 40, r: here[0] + 40, t: here[1] - 10, b: here[1] + 10 }); }"]];
  for (const s of sites) {
    fs.writeFileSync(tmp, src.split(s[1]).join(s[2]));
    const w3 = await story({ scripts: { "gallery/encounter_story.js": tmp }, local: { ["enc-card-seen:" + ENC]: "1", ["enc-hint-seen:" + ENC]: "1" } });
    const got = w3.encStory ? ballCase(w3) : "the page did not open"; w3.close();
    want(src.split(s[1]).length === 2 && got && got.indexOf(s[0]) >= 0, "planted, " + s[0] + ": caught", got);
  }
  // The two names: every picture with the craft's box open, as the story
  // starts, and one in ten with it closed.
  const known = { ["enc-card-seen:" + ENC]: "1", ["enc-hint-seen:" + ENC]: "1" };
  const faults = [["the tail is not named", 'item("tail", ', 'if (false) item("tail", '],
                  ["px from its nearest dot", "dots, { gap: 5, far: 14,", "dots, { gap: 60, far: 14,"],
                  ["the view is outside", "if (eyeWithin(i)) {", "if (i > scene.points[1]) {"]];
  for (const [name, screen] of [["an upright phone", PHONE], ["a computer", COMPUTER]]) {
    SCREEN = screen;
    const w4 = await story({ local: known }), S4 = w4.encStory;
    for (const open of [true, false]) {
      if ((S4.state.box === "craft") !== open) { w4.document.getElementById("enc-n-craft").click(); }
      const every = open ? 1 : 10, r = namesCase(w4, every);
      want(!r.bad && r.pictures === Math.floor(S4.last / every) + 1, "on " + name + ", the craft's box " + (open ? "open" : "closed") + ", the tail is named on its dots and the view inside the sphere is said",
           r.bad || "the tail in " + r.tail + " of " + r.pictures + " pictures, inside in " + r.within);
    }
    w4.close();
    for (const s of faults) {
      fs.writeFileSync(tmp, src.split(s[1]).join(s[2]));
      const w5 = await story({ scripts: { "gallery/encounter_story.js": tmp }, local: known });
      const got = w5.encStory ? namesCase(w5, 7).bad : "the page did not open"; w5.close();
      want(src.split(s[1]).length === 2 && got && got.indexOf(s[0]) >= 0, "planted on " + name + ", " + s[1].split(",")[0] + ": caught", got);
    }
  }
  SCREEN = PHONE;
  fs.rmSync(path.dirname(tmp), { recursive: true, force: true });

  console.log(" 7. Back, and a second visit");
  const back = $("enc-back");
  want(back && text(back) === "Back to Mercury" && back.getAttribute("href") === "interactive.html?scene=mercury", "Back to Mercury, by its front-page line's address");
  want(read("gallery/gallery_config.json").lobby.lineup.some(l => l.room === "mercury" && l.address === back.getAttribute("href")),
       "which is the one the front page opens");
  w.close();
  w = await story({ local: { ["enc-card-seen:" + ENC]: "1" } });
  want(w.encStory && !shown(w.document.getElementById("enc-card")), "a second visit opens on the 3D view");
  w.document.getElementById("info-toggle").click();
  want(!w.document.getElementById("enc-hold") && w.document.getElementById("info-panel").classList.contains("open"),
       "the i button puts the note away too, and opens the panel");
  w.close();
  w = await story({ local: { ["enc-card-seen:" + ENC]: "1", ["enc-hint-seen:" + ENC]: "1" } });
  want(w.encStory && !w.document.getElementById("enc-hold"), "once seen, the note does not come again");
  w.close();
  if (kept) {
    // The room wrote its own address after it opened (L-518); the browser's
    // Back opens that one, so the walk does too.
    w = await H.boot(ROOT, "solar-system", PAYLOAD, { address: JSON.parse(kept).url, session: { po_room_return: kept } });
    const h2 = w.document.querySelector('.sun-row.sun-pics[data-pf="' + fold + '"]');
    want(h2 && h2.getAttribute("aria-expanded") === "true", "the room opens again at the fold");
    w.close();
  }
  finish();
}
function finish() {
  const bad = results.filter(r => !r).length;
  console.log(bad ? "=== FAIL: " + bad + " of " + results.length + " ===" : "=== PASS: " + results.length + " of " + results.length + " ===");
  process.exit(bad ? 1 : 0);
}
main().catch(function (e) {
  console.log("FAIL the walk stopped: " + (e.stack || e.message));
  console.log(H.errors.join("\n---\n").slice(0, 2000));
  process.exit(1);
});
