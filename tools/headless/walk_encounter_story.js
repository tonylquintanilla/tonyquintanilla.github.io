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
//   2. THE CARD comes first on a first visit, in the orrery's words, with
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
//   5. THE BOXES: the orrery's words, and 19 lines at the most.
//   6. BACK leads to Mercury, open at the fold.
//
// Role: check. Domain: gallery.
// Written December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529).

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
      const cam = { now: layout.scene.camera };
      gd._fullLayout = { scene: { camera: cam.now, _scene: { traces: traces, dataScale: [1, 1, 1],
        getCamera: function () { return JSON.parse(JSON.stringify(cam.now)); },
        setViewport: function (s) { cam.now = s.camera; }, glplot: { redraw: function () {} } } } };
      return gd;
    });
  };
}
async function story(opts) {
  // The stand-ins go in with the harness's Plotly (its opts.ready), before
  // the story asks for its picture.
  const w = await H.boot(ROOT, "x", PAYLOAD, Object.assign({ query: "&encounter=" + ENC, selfStart: true,
    scripts: PLANTED ? { "gallery/encounter_story.js": PLANTED } : {}, ready: drawnParts }, opts || {}));
  for (let k = 0; k < 80 && !w.encStory; k++) { await sleep(25); }
  return w;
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
  want(shown($("enc-card")), "a first visit opens on the card");
  const c = words.card, items = Array.from(d.querySelectorAll("#enc-card li span")).map(text);
  want(text($("enc-card-title")) === c.title && text(d.querySelector(".enc-card-open")) === c.opening &&
       JSON.stringify(items) === JSON.stringify(c.items) && text($("enc-card")).indexOf(c.sources_line) >= 0 &&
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
  want(told.concat(c.items).every(s => info.indexOf(s) >= 0), "the i panel holds every approved sentence", told.length + c.items.length);
  want(words.features.sodium_tail.sources.concat(words.features.hill_sphere.sources, c.sources).every(s =>
       Array.from(d.querySelectorAll("#info-panel a")).some(a => a.getAttribute("href") === s.url)), "and a link to every source");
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
  S.draw(0); const z0 = S.zoomNow(); S.draw(S.last); const z1 = S.zoomNow();
  want(S.state.auto && close(z0, 1, 0.01) && z1 > 10, "it zooms in by itself", z0.toFixed(1) + " to " + z1.toFixed(1));
  $("enc-auto").click(); const z2 = S.zoomNow(); S.draw(S.last - 5);
  want(!S.state.auto && close(z2, 1, 0.01) && close(S.zoomNow(), 1, 0.01), "until its button turns that off");
  $("enc-zin").click(); $("enc-zin").click(); const z3 = S.zoomNow(); $("enc-zout").click(); const z4 = S.zoomNow(); $("enc-home").click();
  want(close(z3, 2.56, 0.01) && close(z4, 1.6, 0.01) && close(S.zoomNow(), 1, 0.01), "+ and - step it, Home puts it back");
  S.draw(0); const day0 = text($("enc-date")); $("enc-story-play").click(); await sleep(700); $("enc-story-play").click();
  const f1 = S.state.f; await sleep(150);
  want(f1 > 3 && S.state.f === f1 && !S.state.on && text($("enc-date")) !== day0, "Play moves it and Pause holds it", day0 + " to " + text($("enc-date")));
  want(Math.abs(f1 - 0.7 * 1410 / 60) < 12, "on the clock: 0.7 s of 60 is about 16 hours", f1);

  console.log(" 5. The boxes");
  // About 45 characters to a line at a phone's width, in 14 px type.
  const lines = html => { const e = d.createElement("div"); e.innerHTML = html;
    return Array.from(e.children).reduce((k, x) => k + Math.ceil(text(x).length / 45), 0); };
  ["hill_sphere", "sodium_tail"].forEach(function (k) {
    if (S.state.box !== null) { $("enc-box-x").click(); }
    $(k === "hill_sphere" ? "enc-n-hill" : "enc-n-tail").click();
    const said = text($("enc-box")), f = words.features[k];
    want(["see", "measure", "infer"].every(p => f.box[p].every(s => said.indexOf(s) >= 0)) && said.indexOf(f.title) === 0, f.title + ": the orrery's words");
    const h = lines(w.EncounterStory.featureBoxHtml(words, k)); want(h <= 19, "in 19 lines at the most", h);
  });
  if (S.state.box !== null) { $("enc-box-x").click(); }
  $("enc-n-craft").click(); S.draw(0); const b0 = text($("enc-box"));
  S.draw(S.last); const b1 = text($("enc-box"));
  want(/BepiColombo, inside/.test(b1) && b1.indexOf(words.craft_box.gold) >= 0 && b0.indexOf(words.craft_box.gold) < 0 &&
       /from Mercury's center/.test(b1) && /Hill sphere's edge: /.test(b1), "the craft's box: inside or outside, both distances, and the gold's sentence once there is gold");

  console.log(" 6. Back, and a second visit");
  const back = $("enc-back");
  want(back && text(back) === "Back to Mercury" && back.getAttribute("href") === "interactive.html?scene=mercury", "Back to Mercury, by its front-page line's address");
  want(read("gallery/gallery_config.json").lobby.lineup.some(l => l.room === "mercury" && l.address === back.getAttribute("href")),
       "which is the one the front page opens");
  w.close();
  w = await story({ local: { ["enc-card-seen:" + ENC]: "1" } });
  want(w.encStory && !shown(w.document.getElementById("enc-card")), "a second visit opens on the 3D view");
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
