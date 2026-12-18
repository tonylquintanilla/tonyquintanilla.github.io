// walk_line_scenes.js -- every line of the front page opens its own scene
// (L-578 push 4; Tony's rulings of Dec 12, 2026, R1 to R4 of the orrery's
// documentation/BRIEF_L578_push4_scenes_and_comets_20261212.md), and Reset
// in a scene puts that scene back (Tony's ruling of Dec 12, 16:06).
//
// For each line of the front page (gallery/gallery_config.json's lobby:
// the lineup, then the Comets and Spacecraft lines), the walk opens the
// real interactive.html at the line's own address and reads, from the
// page after it has opened:
//   - the rows drawn, printed by name, against the lists typed HERE from
//     the brief's R2 and R4 (not read from the served scenes, so a wrong
//     entry in the served list is caught: a moon added, a row left out);
//     a planet's line also draws every feature served in its fold (R4:
//     "the planet's served features are drawn too");
//   - the list closed, and its button naming the line's group (R1), for a
//     planet the planet;
//   - the body the view is centred on (a planet's line, the Pluto
//     system's), or the Sun;
//   - for the Kuiper belt's line, the Pluto system's mark ticked with its
//     fold shut (Tony's change 3 of Dec 12): Pluto and Charon not drawn,
//     the fold not open in the list.
// Then it moves the room away (Earth ticked, the list opened) and presses
// Reset, and reads the same again: the rows by name, the list, the
// button, the centre and the frame must be as the scene opened. The
// plain opening's Reset is walked too: it still puts back the inner four.
//
// It also prints by name the rows the served config marks
// description_first (R7, Tony's ruling of Dec 12: the dwarf planets'
// words "first in the i panel; do not rewrite them") against the brief's
// ten, and holds each one's i panel to that order: the description, then
// the class line, then the row's own sentence (Orcus's).
//
// Claude-only tooling (L-405); needs jsdom (see page_harness.js).
//   node tools/headless/walk_line_scenes.js . <payload>
//   node tools/headless/walk_line_scenes.js . <payload> <planted config>
// prints "LINE SCENES: N checks, all pass", or each failure. Given a
// planted copy of data/objects_config.json as its third argument, it
// serves that copy to the page and must fail; the gallery run's "Scene
// walk" row plants Nereid in Neptune's scene at every run
// (tools/headless/run_walk.py scene).
//
// Written December 12, 2026 with Anthropic's Claude Opus 5.5 (L-578, push 4).
// Updated December 12, 2026, night, with Anthropic's Claude Opus 5.5 (L-578,
// push 5; Tony's ruling of 22:35): each scene's list button, by its words
// and the arrow's place, and the row one tap opens the list at, by name,
// on arrival and after Reset; the planted Nereid also takes Neptune's
// "1 not drawn" away, caught by name.
// Updated December 13, 2026 with Anthropic's Claude Opus 5.5 (L-578 push
// 6, Tony's ruling of Dec 13, 09:55): the list button's outside count and
// its tap's landing row in the Earth and Sun rooms' three views, by name;
// both counts in Saturn's scene zoomed in; a planted landing by the
// count's own order caught.
// Updated December 13, 2026, later (L-578 push 7, Tony's "yes" on
// unticking): each scene that leaves bodies out, a drawn row unticked,
// the words gone, and Reset bringing them back; a planted page whose
// untick leaves them caught by name.
// Updated December 16, 2026 with Anthropic's Claude Opus 5.5 (L-558, the
// website's half of seven planets' surfaces; the brief's Part 2): a
// planet's surface, the members of its served "interior" group, joins no
// scene, so the rule "every feature served in its fold" leaves them out
// (surfaceAddrs); a planted copy of the config with Jupiter's 1 Bar Level
// added to Jupiter's scene is caught by name.
const fs = require("fs"), path = require("path");
const h = require("./page_harness.js");
const fails = []; let n = 0;
function ok(c, m) { n++; if (!c) { fails.push(m); console.log("  FAIL " + m); } return !!c; }

// THE EXPECTED ANSWER, typed from the brief (R2, R4; R3 for the planets
// with no moons). Keys are the page's row keys; the Sun is always drawn
// besides and is not listed.
const EXPECT = {
  // R3: a planet's line draws its system; Mercury and Venus have no moons.
  mercury: { centre: "mercury", rows: ["mercury"], features: true },
  venus: { centre: "venus", rows: ["venus"], features: true },
  // R4: "Mars, with no round moon, draws both."
  mars: { centre: "mars", rows: ["mars", "phobos", "deimos"], features: true },
  // R2: "the belt's cloud alone; the named asteroids, Ceres among them, in the list".
  belt: { group: "belt", rows: ["drawing:main_belt"], left: [7, "Dinkinesh"] },
  // R4: "Jupiter: all eight; Callisto sets the frame."
  jupiter: { centre: "jupiter", rows: ["jupiter", "metis", "adrastea", "amalthea", "thebe",
                                       "io", "europa", "ganymede", "callisto"], features: true },
  // R4: Pan to Titan; "Hyperion, Iapetus and Phoebe in the list".
  saturn: { centre: "saturn", rows: ["saturn", "pan", "prometheus", "pandora", "mimas", "enceladus",
                                     "tethys", "dione", "rhea", "titan"], features: true,
            left: [3, "Hyperion"] },
  // R4: "Uranus: all seven."
  uranus: { centre: "uranus", rows: ["uranus", "portia", "mab", "miranda", "ariel", "umbriel",
                                     "titania", "oberon"], features: true },
  // R4: "Despina, Galatea, Larissa, Proteus, Triton. Nereid in the list."
  neptune: { centre: "neptune", rows: ["neptune", "despina", "galatea", "larissa", "proteus", "triton"],
             features: true, left: [1, "Nereid"] },
  // R2: "the IAU's four dwarf planets beyond Neptune, the Pluto system,
  // Haumea, Makemake and Eris"; the Pluto system's mark without its fold
  // (Tony's change 3 of Dec 12).
  tno: { group: "tno", rows: ["pluto_barycenter", "haumea", "makemake", "eris"], foldShut: "pluto_barycenter",
         left: [13, "Ixion"] },
  // R4: "The Pluto system: Pluto and Charon, as ruled Dec 7."
  pluto: { centre: "pluto_barycenter", rows: ["pluto_barycenter", "pluto", "charon"], features: true,
           left: [4, "Styx"] },
  // R2: "Comets: Halley and Encke."
  comets_all: { group: "comets_all", rows: ["halley", "encke"], left: [25, "Tempel 2"] },
  // R2: "Spacecraft: Voyager 1 and Voyager 2."
  spacecraft_all: { group: "spacecraft_all", rows: ["voyager_1", "voyager_2"], left: [19, "New Horizons"] },
};
// L-578 push 5 (Tony's ruling of Dec 12, 22:35): where a scene leaves
// bodies out, its button reads "3 not drawn" after the list's arrow, and
// one tap opens the list at the first body not drawn, as the list shows
// it. `left` above is [the count, the first body's name], typed from his
// ruling (Hyperion, Dinkinesh, Ixion) and the counts he was shown that
// night, read off the served list of Dec 12; no `left`, the scene leaves
// nothing out and keeps its button (Mercury, Venus, Mars, Jupiter,
// Uranus) and its tap (the planet's row, or the group's).
// R7: the rows whose description comes first, the IAU's five and the
// candidates the words name (Part 1's build of Dec 12).
const LEAD_ROWS = ["ceres", "pluto_barycenter", "haumea", "makemake", "eris",
                   "orcus", "gonggong", "quaoar", "sedna", "tno_2026_ed138"];
// The lines that keep their own rooms (R3: the Sun's and Earth's).
const OWN_ROOMS = { sun: "?exhibit=sun", earth: "?exhibit=earth" };

function lineKey(e) { return e.room || e.band || e.group || null; }
// L-558: a planet's surface rows by their shared-link keys,
// "<planet>.<member>", from the served "interior" group. No scene draws
// them (the brief's schema step 5: unticked everywhere).
function surfaceAddrs(cfg) {
  const out = [];
  (cfg.objects || []).forEach(function (o) {
    const g = o && o.features && o.features.interior;
    if (!g || typeof g !== "object") { return; }
    Object.keys(g).forEach(function (m) {
      if (m !== "planet_radius" && g[m] && typeof g[m] === "object") { out.push(o.slug + "." + m); }
    });
  });
  return out;
}
function sorted(a) { return a.slice().sort(); }
function same(a, b) { return JSON.stringify(sorted(a)) === JSON.stringify(sorted(b)); }

(async () => {
  const [root, payload, plantedCfg] = process.argv.slice(2);
  const opts = (q) => plantedCfg ? { query: q, serve: { "data/objects_config.json": plantedCfg } } : { query: q };
  const cfg = JSON.parse(fs.readFileSync(plantedCfg || path.join(root, "data", "objects_config.json"), "utf8"));
  const lobby = JSON.parse(fs.readFileSync(path.join(root, "gallery", "gallery_config.json"), "utf8")).lobby;
  const lines = (lobby.lineup || []).concat(lobby.travellers || []).filter(lineKey);
  const SURFACES = surfaceAddrs(cfg);
  ok(SURFACES.length === 7, "the served surfaces are " + SURFACES.length + ", not seven: " + SURFACES.join(", "));
  const groupLabel = {};
  (((cfg.rooms || {})["solar-system"] || {}).drawer || {}).rows.forEach(function (r) {
    if (r && r.group) { groupLabel[r.group] = r.label; }
  });

  const read = async (w) => {
    const E = (s) => w.eval(s), d = w.document;
    return {
      keys: E("sunGroups.filter(g => g.shown && g.key !== SolarSystemDrawer.SUN_KEY).map(g => g.key)"),
      names: E("sunGroups.filter(g => g.shown).map(g => g.name).join(', ')"),
      handle: d.getElementById("sun-drawer-label").textContent,
      arrowFirst: d.getElementById("sun-drawer-chev-lead").style.display !== "none" &&
                  d.getElementById("sun-drawer-chev").style.display === "none",
      open: d.body.classList.contains("sun-drawer-open"),
      mid: E("(viewMid && viewMid.key) || SolarSystemDrawer.SUN_KEY"),
      r: E("sunPlotDiv.layout.scene.xaxis.range[1]"),
      folds: E("Object.keys(ssDrawer.folds).filter(k => ssDrawer.folds[k])"),
    };
  };
  const settle = async () => { for (let i = 0; i < 15; i++) { await h.done(); } };
  const click = async (w, id) => { w.document.getElementById(id).dispatchEvent(new w.MouseEvent("click", { bubbles: true })); await settle(); };
  const seen = {};

  for (const e of lines) {
    const k = lineKey(e);
    const addr = String(e.address || "");
    const q = addr.indexOf("?") < 0 ? "" : addr.slice(addr.indexOf("?"));
    if (OWN_ROOMS[k]) {
      ok(q === OWN_ROOMS[k], k + ": its line keeps its room (" + OWN_ROOMS[k] + "), not " + q);
      console.log(k + ": its own room, " + q);
      continue;
    }
    const x = EXPECT[k];
    if (!ok(!!x, k + ": a front-page line the brief's R2 and R4 do not list (" + addr + ")")) { continue; }
    seen[k] = true;
    if (!ok(/^\?scene=[a-z0-9_]+$/.test(q), k + ": its address opens no scene (" + addr + ")")) { continue; }
    const w = await h.boot(root, "solar-system", payload, opts("&" + q.slice(1)));
    await settle();
    const E = (s) => w.eval(s);
    const SSD = "SolarSystemDrawer";
    // What is expected, in the page's keys: the brief's rows, and for a
    // planet's line every feature served in its fold.
    let want = x.rows.slice();
    if (x.features) {
      // L-558: but not a surface, which joins no scene.
      want = want.concat(E(SSD + ".foldChildren(ssDrawer.rows, " + JSON.stringify(x.centre) + ")" +
        ".map(r => r.key).filter(kk => { const g = sunGroups[ssIndex(kk)]; return g && !!sceneShellKeyOf(g) && " +
        JSON.stringify(SURFACES) + ".indexOf(SceneAddress.rowKey(g.key, sceneShellKeyOf(g))) < 0; })"));
    }
    const nameOf = (kk) => E("(sunGroups[ssIndex(" + JSON.stringify(kk) + ")] || {name: " + JSON.stringify(kk + " (no row)") + "}).name");
    const handleWant = x.left ? x.left[0] + " not drawn" : (x.group ? groupLabel[x.group] : nameOf(x.centre));
    // Where the next tap on the button scrolls the list: the row's name,
    // or the group's label (scrollIntoView recorded, jsdom having none).
    let hit = null;
    w.Element.prototype.scrollIntoView = function () { hit = this; };
    const hitName = () => !hit ? "nothing" : (hit.dataset && hit.dataset.k !== undefined
      ? E("sunGroups[" + Number(hit.dataset.k) + "].name")
      : (hit.dataset && hit.dataset.g ? groupLabel[hit.dataset.g] || hit.dataset.g : "an unnamed row"));
    const tapWant = x.left ? x.left[1] : (x.group ? groupLabel[x.group] : nameOf(x.centre));
    const a = await read(w);
    console.log(k + " (" + q + "): " + a.names);
    const extra = a.keys.filter(kk => want.indexOf(kk) < 0).map(nameOf);
    const missing = want.filter(kk => a.keys.indexOf(kk) < 0).map(nameOf);
    ok(same(a.keys, want), k + ": drawn on arrival is not R2's and R4's list" +
       (extra.length ? "; drawn and not listed: " + extra.join(", ") : "") +
       (missing.length ? "; listed and not drawn: " + missing.join(", ") : ""));
    ok(!a.open, k + ": the list arrived open");
    ok(a.handle === handleWant, k + ": the list's button reads \"" + a.handle + "\", not \"" + handleWant + "\"");
    ok(a.arrowFirst === !!x.left, k + ": the list's arrow is " + (a.arrowFirst ? "before" : "after") +
       " the button's words, not " + (x.left ? "before" : "after") + " them");
    ok(a.mid === (x.centre || "center"), k + ": centred on " + a.mid + ", not " + (x.centre || "the Sun"));
    if (x.foldShut) {
      ok(a.folds.indexOf("body:" + x.foldShut) < 0,
         k + ": the Pluto system's fold is open in the list (" + a.folds.join(", ") + ")");
    }
    ok(h.errors.length === 0, k + ": errors on arrival: " + h.errors.join(" | "));
    // L-578 push 7 (Tony's "yes" of Dec 13): an untick takes the scene's
    // "N not drawn" off the button, as a tick does; Reset brings it back.
    if (x.left) {
      const gone = a.keys.filter(kk => kk !== x.centre && E("SolarSystemDrawer.tickable(" + JSON.stringify(kk) + ")")).slice(-1)[0];
      await E("ssTick(ssIndex(" + JSON.stringify(gone) + "), false)"); await settle();
      const u = await read(w);
      ok(!/^\d+ not drawn/.test(u.handle) && !u.arrowFirst,
         k + ": with " + nameOf(gone) + " unticked the button still reads \"" + u.handle + "\"");
      await click(w, "sun-drawer-all");
      const ur = await read(w);
      ok(ur.handle === handleWant && ur.arrowFirst,
         k + ": after Reset the button reads \"" + ur.handle + "\", not \"" + handleWant + "\" again");
      console.log("  " + nameOf(gone) + " unticked: the button reads " + u.handle + "; after Reset, " + ur.handle);
      hit = null;
    }
    // Move the room away, then Reset.
    const ei = E("ssIndex('earth')");
    E("sunGroups[" + ei + "].shown = true; ssDrawer.order = SolarSystemDrawer.orderAdd(ssDrawer.order, 'earth')");
    await E("sunApplyVisibility(true, " + ei + ")"); await settle();
    // L-578 push 6: Earth ticked frames Earth, so the scene's far bodies may
    // now be outside the view and the button count them ("Earth \u25BC 3
    // outside"); its tap then lands on the first of those in the list's
    // order, else where the scene's own tap does.
    // Where the scene's own row stays in focus, both counts share one line
    // after the arrow ("13 not drawn, 4 outside") and the landing is the
    // first, in the list's order, of the first body not drawn and the rows
    // outside.
    const movedOut = E("ssOutsideNow.bodies.concat(ssOutsideNow.layers)");
    const movedOrder = E("SolarSystemDrawer.listOrder(ssDrawer.rows).map(r => r.key)");
    const movedLabel = w.document.getElementById("sun-drawer-label").textContent;
    const movedSpan = w.document.getElementById("sun-drawer-outside");
    const stillLeft = /^\d+ not drawn/.test(movedLabel);
    const movedWords = stillLeft ? (/, (\d+ outside)$/.exec(movedLabel) || [null, ""])[1]
      : (movedSpan.style.display !== "none" ? movedSpan.textContent : "");
    const movedKeys = (stillLeft ? [E("ssScene.firstLeft")] : []).concat(movedOut);
    const movedWant = movedKeys.length
      ? nameOf(movedKeys.slice().sort((p1, p2) => movedOrder.indexOf(p1) - movedOrder.indexOf(p2))[0]) : tapWant;
    ok(movedOut.length ? movedWords === movedOut.length + " outside" : movedWords === "",
       k + ": with Earth ticked the button's outside count reads \"" + movedWords + "\", not " + movedOut.length);
    await click(w, "sun-drawer-btn");
    ok(hitName() === movedWant, k + ": with Earth ticked one tap opens the list at " + hitName() + ", not at " + movedWant);
    console.log("  button: " + (a.arrowFirst ? "\u25BC " : "") + a.handle + (a.arrowFirst ? "" : " \u25BC") +
                "; with Earth ticked, the button reads " + (stillLeft ? "\u25BC " + movedLabel :
                movedLabel + " \u25BC" + (movedWords ? " " + movedWords : "")) + ", and a tap opens the list at " + hitName());
    ok((await read(w)).keys.indexOf("earth") >= 0, k + ": the walk did not move the room (Earth not ticked)");
    await click(w, "sun-drawer-all");
    const b = await read(w);
    console.log("  after Reset: " + b.names);
    const extraB = b.keys.filter(kk => want.indexOf(kk) < 0).map(nameOf);
    const missingB = want.filter(kk => b.keys.indexOf(kk) < 0).map(nameOf);
    ok(same(b.keys, want), k + ": drawn after Reset is not R2's and R4's list" +
       (extraB.length ? "; drawn and not listed: " + extraB.join(", ") : "") +
       (missingB.length ? "; listed and not drawn: " + missingB.join(", ") : ""));
    ok(!b.open, k + ": the list is open after Reset");
    ok(b.handle === a.handle, k + ": after Reset the button reads \"" + b.handle + "\", not \"" + a.handle + "\"");
    hit = null;
    await click(w, "sun-drawer-btn");
    ok(hitName() === tapWant, k + ": after Reset one tap opens the list at " + hitName() + ", not at " + tapWant);
    ok(b.mid === a.mid, k + ": after Reset centred on " + b.mid + ", not " + a.mid);
    ok(Math.abs(b.r - a.r) <= 1e-9 * Math.abs(a.r), k + ": after Reset the frame is " + b.r + ", not the scene's " + a.r);
    ok(same(b.folds, a.folds), k + ": after Reset the list's folds are " + b.folds.join(", ") + ", not " + a.folds.join(", "));
    ok(h.errors.length === 0, k + ": errors after Reset: " + h.errors.join(" | "));
  }
  Object.keys(EXPECT).forEach(function (k) { ok(!!seen[k], k + ": the brief's line is not on the front page"); });

  // The plain opening's Reset is unchanged: the inner four.
  {
    const w = await h.boot(root, "solar-system", payload, opts(""));
    await settle();
    const E = (s) => w.eval(s);
    const a = await read(w);
    const ji = E("ssIndex('jupiter')");
    E("sunGroups[" + ji + "].shown = true"); await E("sunApplyVisibility(true, " + ji + ")"); await settle();
    await click(w, "sun-drawer-all");
    const b = await read(w);
    console.log("plain opening: " + a.names + "; after Reset: " + b.names);
    ok(same(a.keys, ["mercury", "venus", "earth", "mars"]) && same(b.keys, a.keys) && b.mid === "center",
       "the plain opening's Reset no longer puts back the inner four: " + b.keys.join(", "));
  }

  // R7: the rows marked description_first, by name, and each one's panel.
  {
    const rows = (((cfg.rooms || {})["solar-system"] || {}).drawer || {}).rows;
    const marked = rows.filter(r => r && r.description_first === true).map(r => r.slug);
    const w = await h.boot(root, "solar-system", payload, opts(""));
    await settle();
    const E = (s) => w.eval(s);
    const names = marked.map(s => E("(sunGroups[ssIndex(" + JSON.stringify(s) + ")] || {name: " + JSON.stringify(s) + "}).name"));
    console.log("description first (" + marked.length + "): " + names.join(", "));
    ok(same(marked, LEAD_ROWS), "the rows marked description_first are not R7's ten: " + names.join(", "));
    const bySlug = {};
    (cfg.objects || []).forEach(o => { if (o && o.slug) { bySlug[o.slug] = o; } });
    const first = (s) => String(s || "").split(/(?<=\.)\s/)[0];
    for (const s of marked) {
      const text = E("(function () { const i = ssIndex(" + JSON.stringify(s) + "); renderSunInfo(sunGroups[i]);" +
                     " return document.getElementById('sun-info-focus').textContent; })()");
      const row = rows.filter(r => r && r.slug === s)[0] || {};
      const lead = first(bySlug[s] && bySlug[s].description);
      const cls = row["in"] ? first((rows.filter(r => r && r.group === row["in"])[0] || {}).about) : null;
      const own = row.about ? first(row.about) : null;
      const at = [lead, cls, own].filter(Boolean).map(p => text.indexOf(p));
      ok(lead && at.every(i => i >= 0) && at.every((i, j) => j === 0 || i > at[j - 1]),
         s + ": its panel is not the description, then the class line, then its own sentence (at " + at.join(", ") + ")");
    }
  }

  // L-578 push 6 (Tony's ruling of Dec 13, 09:55; his option A): the list
  // button also counts what is outside the view, "Earth \u25BC 1 outside",
  // and one tap opens the list at the first row either count refers to, in
  // the list's order. Typed here from the words Tony was shown on Dec 13,
  // read off the served list that day: the room, the view, the button's
  // words, the row a tap lands on.
  const OUTSIDE = [
    ["earth", "World", "Earth \u25BC", null],
    ["earth", "Measured", "Earth \u25BC 1 outside", "Earth: Magnetotail"],
    ["earth", "Everything", "Earth \u25BC 2 outside", "Earth: Magnetotail"],
    ["sun", "World", "Sun \u25BC", null],
    ["sun", "Measured", "Sun \u25BC 6 outside", "Sun: Corona"],
    ["sun", "Everything", "Sun \u25BC 13 outside", "Sun: Corona"],
  ];
  const buttonWords = (w) => {
    const d = w.document, vis = (id) => d.getElementById(id).style.display !== "none";
    return (vis("sun-drawer-chev-lead") ? "\u25BC " : "") + d.getElementById("sun-drawer-label").textContent +
      (vis("sun-drawer-chev") ? " \u25BC" : "") +
      (vis("sun-drawer-outside") ? " " + d.getElementById("sun-drawer-outside").textContent : "");
  };
  // L-592 (Tony's "B", Dec 17): where the button names a row and shows
  // "N outside" beside it, the count is its own target, so the tap is on
  // the count; a button that leads with "N not drawn" is tapped whole.
  const tapLands = async (w) => {
    let hit = null;
    w.Element.prototype.scrollIntoView = function () { hit = this; };
    const countShown = w.document.getElementById("sun-drawer-outside").style.display !== "none";
    await click(w, countShown ? "sun-drawer-outside" : "sun-drawer-btn");
    const name = hit && hit.dataset && hit.dataset.k !== undefined && !hit.hidden
      ? w.eval("sunGroups[" + Number(hit.dataset.k) + "].name") : null;
    w.eval("setSunDrawer(false)"); await settle();
    return name;
  };
  const viewsCase = async (room, page) => {
    const o = Object.assign(opts(""), page ? { page: page } : {});
    const w = await h.boot(root, room, payload, o);
    await settle();
    const out = [];
    for (const c of OUTSIDE.filter(c => c[0] === room)) {
      const b = Array.from(w.document.querySelectorAll("#room-views button")).filter(x => x.textContent === c[1])[0];
      if (!ok(!!b, room + ": no " + c[1] + " button on the views bar")) { continue; }
      b.dispatchEvent(new w.MouseEvent("click", { bubbles: true })); await settle();
      out.push({ c: c, words: buttonWords(w), lands: await tapLands(w) });
    }
    return out;
  };
  for (const room of ["earth", "sun"]) {
    for (const r of await viewsCase(room)) {
      const c = r.c;
      console.log(room + ", " + c[1] + ": the button reads " + r.words + "; a tap lands on " + (r.lands || "no row of its own"));
      ok(r.words === c[2], room + ", " + c[1] + ": the list button reads \"" + r.words + "\", not \"" + c[2] + "\"");
      if (c[3]) { ok(r.lands === c[3], room + ", " + c[1] + ": one tap lands on " + r.lands + ", not on " + c[3]); }
    }
  }
  // Both counts: Saturn's scene zoomed in three taps, Titan's side of the
  // system past the view. The outside count is the page's own (the drawer
  // walk holds it to its own working-out); the landing is the first, in
  // the list's order, of Hyperion and the rows outside.
  {
    const w = await h.boot(root, "solar-system", payload, opts("&scene=saturn"));
    await settle();
    for (let z = 0; z < 3; z++) { await w.eval("navFrameZoom(-1)"); await settle(); }
    const E = (s) => w.eval(s);
    const outKeys = E("ssOutsideNow.bodies.concat(ssOutsideNow.layers)");
    const order = E("SolarSystemDrawer.listOrder(ssDrawer.rows).map(r => r.key)");
    const want = ["hyperion"].concat(outKeys).sort((a, b) => order.indexOf(a) - order.indexOf(b))[0];
    const wantName = E("sunGroups[ssIndex(" + JSON.stringify(want) + ")].name");
    const words = buttonWords(w), lands = await tapLands(w);
    console.log("saturn, zoomed in three taps: the button reads " + words + "; a tap lands on " + lands);
    ok(outKeys.length > 0 && words === "\u25BC 3 not drawn, " + outKeys.length + " outside",
       "saturn zoomed in: the list button reads \"" + words + "\", not both counts (" + outKeys.length + " outside)");
    ok(lands === wantName, "saturn zoomed in: one tap lands on " + lands + ", not on " + wantName + ", the first in the list");
  }
  // Planted: the tap takes the first row in the count's own order, not the
  // list's. The Sun's Measured view must then land off Sun: Corona.
  {
    const os = require("os");
    const page = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
    const cut = "if (i >= 0 && i < at) { at = i; best = k; }";
    const tmp = path.join(os.tmpdir(), "walk_line_scenes_landing_" + process.pid + ".html");
    let caught = null;
    if (page.split(cut).length === 2) {
      fs.writeFileSync(tmp, page.replace(cut, "if (i >= 0 && best === null) { at = i; best = k; }"));
      try {
        const r = (await viewsCase("sun", tmp)).filter(r => r.c[1] === "Measured")[0];
        caught = r && r.lands !== "Sun: Corona" ? r.lands : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "a planted page that lands by the count's order, not the list's, was not caught");
    console.log("planted landing (the count's order): the Sun's Measured tap lands on " + caught + ", caught");
  }
  // Planted: an untick that leaves the scene's words. Saturn's scene, Titan
  // unticked, must still read "3 not drawn" on the planted page.
  {
    const os = require("os");
    const page = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
    const cut = "if (!grp || !SSD.tickable(grp.key)) { return Promise.resolve(); }\n    ssSceneChanged();";
    const tmp = path.join(os.tmpdir(), "walk_line_scenes_untick_" + process.pid + ".html");
    let caught = null;
    if (page.split(cut).length === 2) {
      fs.writeFileSync(tmp, page.replace(cut, "if (!grp || !SSD.tickable(grp.key)) { return Promise.resolve(); }"));
      try {
        const w = await h.boot(root, "solar-system", payload, Object.assign(opts("&scene=saturn"), { page: tmp }));
        await settle();
        await w.eval("ssTick(ssIndex('titan'), false)"); await settle();
        const u = await read(w);
        caught = /^\d+ not drawn/.test(u.handle) ? u.handle : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "a planted page whose untick leaves the scene's words was not caught");
    console.log("planted untick (the words left): Saturn with Titan unticked reads " + caught + ", caught");
  }

  // L-558, planted: Jupiter's 1 Bar Level added to Jupiter's served
  // scene, in a copy of the config served to the page. The narrowed rule
  // must name it as drawn and not listed.
  {
    const os = require("os");
    const cfgText = fs.readFileSync(plantedCfg || path.join(root, "data", "objects_config.json"), "utf8");
    const cut = '"jupiter.radiation_belts"] }';
    const tmp = path.join(os.tmpdir(), "walk_line_scenes_surface_" + process.pid + ".json");
    let caught = null;
    if (cfgText.split(cut).length === 2) {
      fs.writeFileSync(tmp, cfgText.replace(cut, '"jupiter.radiation_belts", "jupiter.one_bar_level"] }'));
      try {
        const w = await h.boot(root, "solar-system", payload, { query: "&scene=jupiter", serve: { "data/objects_config.json": tmp } });
        await settle();
        const drawn = w.eval("sunGroups.filter(g => g.shown && sceneShellKeyOf(g)).map(g => " +
          "[SceneAddress.rowKey(g.key, sceneShellKeyOf(g)), g.name])");
        const hitSurface = drawn.filter(d => SURFACES.indexOf(d[0]) >= 0).map(d => d[1]);
        caught = hitSurface.length ? hitSurface.join(", ") : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(caught === "Jupiter: 1 Bar Level",
       "a planted config with Jupiter's 1 Bar Level in Jupiter's scene was not caught by name (" + caught + ")");
    console.log("planted surface (Jupiter's 1 Bar Level in its scene): drawn and not listed, " + caught + ", caught");
  }

  if (fails.length) {
    console.log("LINE SCENES: " + fails.length + " of " + n + " checks FAIL");
    process.exit(1);
  }
  console.log("LINE SCENES: " + n + " checks, all pass");
})().catch(function (e) { console.log("WALK FAILED:", e.message); console.log(h.errors.join("\n").slice(0, 2000)); process.exit(1); });
