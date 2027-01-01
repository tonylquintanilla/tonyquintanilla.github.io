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
// Updated December 17, 2026 with Anthropic's Claude Opus 5.5 (L-593 and
// L-578, Build 2; the brief COORD_L593_five_controls_build_brief_20261217.md
// and Tony's rulings 1 to 5 on its Part 1): the starting body read from the
// address; World, Measured and Everything gone when the middle leaves it and
// back, World pressed, on Reset; Home to the starting body at the line's
// opening frame in Earth's, the planets' and the Pluto system's lines, the
// Sun-centred openings unchanged; the grid on in World; a shell around the
// middle framed at 1.92 times its reach, around another body at the room's
// margin; the count its own oval. Each broken once on a planted page (the
// grid on a planted config), caught by name.
// Updated December 18, 2026 with Anthropic's Claude Opus 5.5 (L-558 and
// L-593, Build 3; the brief COORD_L558_build3_planet_views_brief_20261218.md
// and Tony's rulings 1 to 6 of Dec 18 on its Part 1): a planet's line opens
// on its World view, its rows held to World's list typed here from Part 1
// (the planet, its surface, its rings, the moons R4 named), World pressed;
// the buttons leave on Center on another body and come back on Reset; a
// shared link keeps its rows, no view pressed; Center on a planet ticks
// its World rows with no buttons; Center on Earth draws its Sun line at
// 1.3, the cross framed, without the rotation axis; Earth's Sun Direction
// row in its fold everywhere, unticked. Each broken once on a planted page,
// caught by name; the runner's planted Nereid is in Neptune's World now,
// and the walk's own plant puts Jupiter's belts in Jupiter's World.
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597, the
// brief COORD_L597_press_and_guide_brief_20261219.md; Tony's rulings 1 to 3
// of Dec 18): on each of the nine lines, no box on arrival; a press on
// World, Measured and Everything, and on World again though pressed,
// opening the surface's box (its name typed here) in that view's words,
// the words not the same in all three; a tap on the picture closing it;
// Reset leaving no box. Three planted pages: a press opening no box, a box
// opened on arrival and Reset too, the surface read as the World step's
// last drawn key.
// Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-596, the
// brief COORD_L596_pluto_views_build_brief_20261222.md): the list button's
// two ovals on every line. The first always names the row or the group, its
// arrow after it, and a tap on it opens the list there, every time; the
// second reads "3 not drawn", "2 outside", or both, and a tap on it lands
// as before. Planted: the count back in the name's place, and the name's
// tap landing on the first body not drawn. The Pluto line opens on World;
// a press there opens the body's own box, since it has no surface; its
// three boxes and the i panel are held to the orrery's export to the
// letter (C.words). Planted: a World with no shell opening no box, World
// showing the box of no view, Everything without the orrery's sentence,
// and the panel printing a sentence twice.
//
// L-529, item 9a (Dec 26, 2026, with Anthropic's Claude Opus 5.6): Mercury's
// line opens on its globe with its sodium tail, "framed on the globe; the
// tail runs out of the picture" (C.tail). On arrival, after Everything,
// after Home, after Reset, and after Center on from the plain opening, the
// frame is the globe's, GLOBE_MOST surface radii at most; the tail is drawn
// and points away from the Sun; Go To the tail, and ticking it, frame it
// whole; Go To the Hill sphere holds its largest circle. Planted: a page
// where the tail sets the frame, a page that never frames it, and a config
// that serves the tail without sets_frame.
const fs = require("fs"), path = require("path");
const h = require("./page_harness.js");
const fails = []; let n = 0;
function ok(c, m) { n++; if (!c) { fails.push(m); console.log("  FAIL " + m); } return !!c; }

// THE EXPECTED ANSWER, typed from the brief (R2, R4; R3 for the planets
// with no moons). Keys are the page's row keys; the Sun is always drawn
// besides and is not listed.
const EXPECT = {
  // R3: a planet's line draws its system; Mercury and Venus have no moons.
  // Build 3: a planet's line opens on its World view; world is what it
  // draws besides, typed from Part 1 (Tony's "Go ahead" of Dec 18): the
  // surface and the rings, by their shared-link keys.
  mercury: { centre: "mercury", rows: ["mercury"], world: ["mercury.crust", "mercury.sodium_tail"], outside: 1 },   // the tail: L-529
  venus: { centre: "venus", rows: ["venus"], world: ["venus.crust"] },
  // R4: "Mars, with no round moon, draws both."
  mars: { centre: "mars", rows: ["mars", "phobos", "deimos"], world: ["mars.crust"] },
  // R2: "the belt's cloud alone; the named asteroids, Ceres among them, in the list".
  belt: { group: "belt", rows: ["drawing:main_belt"], left: [9, "Dinkinesh"] },   // 9 since L-603 (Gaspra, Ida)
  // R4: "Jupiter: all eight; Callisto sets the frame."
  jupiter: { centre: "jupiter", rows: ["jupiter", "metis", "adrastea", "amalthea", "thebe",
                                       "io", "europa", "ganymede", "callisto"],
             world: ["jupiter.one_bar_level", "jupiter.halo_ring", "jupiter.main_ring",
                     "jupiter.amalthea_gossamer", "jupiter.thebe_gossamer"] },
  // R4: Pan to Titan; "Hyperion, Iapetus and Phoebe in the list".
  saturn: { centre: "saturn", rows: ["saturn", "pan", "prometheus", "pandora", "mimas", "enceladus",
                                     "tethys", "dione", "rhea", "titan"],
            world: ["saturn.one_bar_level", "saturn.d_ring", "saturn.c_ring", "saturn.b_ring",
                    "saturn.a_ring", "saturn.f_ring", "saturn.g_ring", "saturn.e_ring"],
            left: [3, "Hyperion"] },
  // R4: "Uranus: all seven."
  uranus: { centre: "uranus", rows: ["uranus", "portia", "mab", "miranda", "ariel", "umbriel",
                                     "titania", "oberon"], world: ["uranus.one_bar_level"] },
  // R4: "Despina, Galatea, Larissa, Proteus, Triton. Nereid in the list."
  neptune: { centre: "neptune", rows: ["neptune", "despina", "galatea", "larissa", "proteus", "triton"],
             world: ["neptune.one_bar_level"], left: [1, "Nereid"] },
  // R2: "the IAU's four dwarf planets beyond Neptune, the Pluto system,
  // Haumea, Makemake and Eris"; the Pluto system's mark without its fold
  // (Tony's change 3 of Dec 12).
  tno: { group: "tno", rows: ["pluto_barycenter", "haumea", "makemake", "eris"], foldShut: "pluto_barycenter",
         left: [13, "Ixion"] },
  // R4: "The Pluto system: Pluto and Charon, as ruled Dec 7."
  pluto: { centre: "pluto_barycenter", rows: ["pluto_barycenter", "pluto", "charon"], features: true,
           world: [],   // L-596: on World, which names no shell
           left: [4, "Styx"] },
  // R2: "Comets: Halley and Encke."
  comets_all: { group: "comets_all", rows: ["halley", "encke"], left: [25, "Tempel 2"] },
  // R2: "Spacecraft: Voyager 1 and Voyager 2."
  spacecraft_all: { group: "spacecraft_all", rows: ["voyager_1", "voyager_2"], left: [19, "New Horizons"] },
};
// L-578 push 5 (Tony's ruling of Dec 12, 22:35): where a scene leaves
// bodies out, its button counts them, "3 not drawn", since L-596 in an oval
// of its own beside the name's, and a tap on that oval opens the list at
// the first body not drawn, as the list shows it. `left` above is [the count, the first body's name], typed from his
// ruling (Hyperion, Dinkinesh, Ixion) and the counts he was shown that
// night, read off the served list of Dec 12; no `left`, the scene leaves
// nothing out and shows its name alone (Mercury, Venus, Mars, Jupiter,
// Uranus). A tap on the name opens the list at the planet's row, or the
// group's, on every line (L-596).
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
  let [root, payload, plantedCfg] = process.argv.slice(2);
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

  // The count's oval, "" when it is not shown.
  const countOn = (d) => { const c = d.getElementById("sun-drawer-outside");
    return c && c.style.display !== "none" ? c.textContent : ""; };
  const read = async (w) => {
    const E = (s) => w.eval(s), d = w.document;
    return {
      keys: E("sunGroups.filter(g => g.shown && g.key !== SolarSystemDrawer.SUN_KEY).map(g => g.key)"),
      names: E("sunGroups.filter(g => g.shown).map(g => g.name).join(', ')"),
      handle: d.getElementById("sun-drawer-label").textContent,
      count: countOn(d),
      arrowAfter: (function () { const c = d.getElementById("sun-drawer-chev"), l = d.getElementById("sun-drawer-label");
        return !!c && c.style.display !== "none" && !d.getElementById("sun-drawer-chev-lead") &&
               !!(l.compareDocumentPosition(c) & 4); })(),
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
    if (x.world) {
      // Build 3: the rows of the planet's fold whose shared-link keys World
      // names, every one of them found.
      const got = E(SSD + ".foldChildren(ssDrawer.rows, " + JSON.stringify(x.centre) + ")" +
        ".map(r => r.key).filter(kk => { const g = sunGroups[ssIndex(kk)]; return g && !!sceneShellKeyOf(g) && " +
        JSON.stringify(x.world) + ".indexOf(SceneAddress.rowKey(g.key, sceneShellKeyOf(g))) >= 0; })");
      const groupsOf = E("(function () { const a = sceneAddrRows(); return " + JSON.stringify(x.world) +
        ".map(function (k) { return (a[k] || []).length; }); })()");
      ok(groupsOf.every(c => c > 0), k + ": World names a row the room does not draw (" +
         x.world.filter((kk, i) => !groupsOf[i]).join(", ") + ")");
      want = want.concat(got);
      // The three buttons, World pressed.
      const pressedNow = (function () { const bt = w.document.querySelector("#room-views button[aria-pressed=\"true\"]");
        return bt ? bt.textContent : null; })();
      ok(w.document.body.classList.contains("room-views-on") && pressedNow === "World",
         k + ": its line opens with " + (pressedNow ? pressedNow + " pressed" : "no view pressed or no buttons") + ", not World");
    }
    if (x.features) {
      // L-558: but not a surface, which joins no scene.
      want = want.concat(E(SSD + ".foldChildren(ssDrawer.rows, " + JSON.stringify(x.centre) + ")" +
        ".map(r => r.key).filter(kk => { const g = sunGroups[ssIndex(kk)]; return g && !!sceneShellKeyOf(g) && " +
        JSON.stringify(SURFACES) + ".indexOf(SceneAddress.rowKey(g.key, sceneShellKeyOf(g))) < 0; })"));
    }
    const nameOf = (kk) => E("(sunGroups[ssIndex(" + JSON.stringify(kk) + ")] || {name: " + JSON.stringify(kk + " (no row)") + "}).name");
    // L-596: the name's oval, always the group or the body; the count's.
    const handleWant = x.group ? groupLabel[x.group] : nameOf(x.centre);
    // L-529: Mercury's tail runs out of its opening view, so it is counted.
    const countWant = x.left ? x.left[0] + " not drawn" : (x.outside ? x.outside + " outside" : "");
    // Where the next tap on the button scrolls the list: the row's name,
    // or the group's label (scrollIntoView recorded, jsdom having none).
    let hit = null;
    w.Element.prototype.scrollIntoView = function () { hit = this; };
    // L-596: a second tap on a body's name scrolls the list by where the
    // row stands (sunDrawerToFocus), not by scrollIntoView, so the row
    // the page measures to aim at is recorded too.
    const rectOf = w.Element.prototype.getBoundingClientRect;
    w.Element.prototype.getBoundingClientRect = function () {
      if (this.classList && this.classList.contains("sun-row") && !this.hidden) { hit = this; }
      return rectOf.call(this);
    };
    const hitName = () => !hit ? "nothing" : (hit.dataset && hit.dataset.k !== undefined
      ? E("sunGroups[" + Number(hit.dataset.k) + "].name")
      : (hit.dataset && hit.dataset.g ? groupLabel[hit.dataset.g] || hit.dataset.g : "an unnamed row"));
    // A tap on the oval named by id, the list shut again: where it landed.
    const land = async (id) => { hit = null; await click(w, id); const at = hitName();
      E("setSunDrawer(false)"); await settle(); return at; };
    const a = await read(w);
    console.log(k + " (" + q + "): " + a.names);
    const extra = a.keys.filter(kk => want.indexOf(kk) < 0).map(nameOf);
    const missing = want.filter(kk => a.keys.indexOf(kk) < 0).map(nameOf);
    ok(same(a.keys, want), k + ": drawn on arrival is not R2's and R4's list" +
       (extra.length ? "; drawn and not listed: " + extra.join(", ") : "") +
       (missing.length ? "; listed and not drawn: " + missing.join(", ") : ""));
    ok(!a.open, k + ": the list arrived open");
    ok(a.handle === handleWant, k + ": the list's button reads \"" + a.handle + "\", not \"" + handleWant + "\"");
    ok(a.arrowAfter, k + ": the list's arrow is not after the button's name");
    ok(a.count === countWant, k + ": the count's oval reads \"" + a.count + "\", not \"" + countWant + "\"");
    ok(a.mid === (x.centre || "center"), k + ": centred on " + a.mid + ", not " + (x.centre || "the Sun"));
    if (x.foldShut) {
      ok(a.folds.indexOf("body:" + x.foldShut) < 0,
         k + ": the Pluto system's fold is open in the list (" + a.folds.join(", ") + ")");
    }
    ok(h.errors.length === 0, k + ": errors on arrival: " + h.errors.join(" | "));
    // L-578 push 7 (Tony's "yes" of Dec 13): an untick takes the scene's
    // "N not drawn" off the button, as a tick does; Reset brings it back.
    // L-596: and where each oval's tap lands, the name's a second time too.
    const nameLands = await land("sun-drawer-btn"), again = await land("sun-drawer-btn");
    ok(nameLands === handleWant && again === handleWant, k + ": a tap on the name opens the list at " + nameLands +
       ", then " + again + ", not at " + handleWant);
    if (x.left) {
      const countLands = await land("sun-drawer-outside");
      ok(countLands === x.left[1], k + ": a tap on the count opens the list at " + countLands + ", not at " + x.left[1]);
      console.log("  the name's tap lands on " + nameLands + ", the count's on " + countLands);
    }
    if (x.left) {
      const gone = a.keys.filter(kk => kk !== x.centre && E("SolarSystemDrawer.tickable(" + JSON.stringify(kk) + ")")).slice(-1)[0];
      await E("ssTick(ssIndex(" + JSON.stringify(gone) + "), false)"); await settle();
      const u = await read(w);
      ok(!/not drawn/.test(u.count) && !/^\d+ not drawn/.test(u.handle),
         k + ": with " + nameOf(gone) + " unticked the button still reads \"" + u.handle + "\" and \"" + u.count + "\"");
      await click(w, "sun-drawer-all");
      const ur = await read(w);
      ok(ur.handle === handleWant && ur.count === countWant,
         k + ": after Reset the button reads \"" + ur.handle + "\" and \"" + ur.count + "\", not \"" + handleWant +
         "\" and \"" + countWant + "\" again");
      console.log("  " + nameOf(gone) + " unticked: the button reads " + u.handle + (u.count ? " and " + u.count : "") +
                  "; after Reset, " + ur.handle + " and " + ur.count);
      hit = null;
    }
    // Move the room away, then Reset.
    const ei = E("ssIndex('earth')");
    E("sunGroups[" + ei + "].shown = true; ssDrawer.order = SolarSystemDrawer.orderAdd(ssDrawer.order, 'earth')");
    await E("sunApplyVisibility(true, " + ei + ")"); await settle();
    // L-578 push 6: Earth ticked frames Earth, so the scene's far bodies may
    // now be outside the view and the button count them ("Earth \u25BC 3
    // outside"); a tap on the count then lands on the first of those in the
    // list's order. Where the scene's own row stays in focus, both counts
    // share the oval ("13 not drawn, 4 outside") and the landing is the
    // first, in the list's order, of the first body not drawn and the rows
    // outside. With no count, the name's tap is walked.
    const movedOut = E("ssOutsideNow.bodies.concat(ssOutsideNow.layers)");
    const movedOrder = E("SolarSystemDrawer.listOrder(ssDrawer.rows).map(r => r.key)");
    const movedLabel = w.document.getElementById("sun-drawer-label").textContent;
    const movedCount = countOn(w.document);
    const stillLeft = /^\d+ not drawn/.test(movedCount);
    const movedWords = (/(\d+ outside)$/.exec(movedCount) || [null, ""])[1];
    const movedKeys = (stillLeft ? [E("ssScene.firstLeft")] : []).concat(movedOut);
    const movedWant = movedKeys.length
      ? nameOf(movedKeys.slice().sort((p1, p2) => movedOrder.indexOf(p1) - movedOrder.indexOf(p2))[0]) : null;
    ok(movedOut.length ? movedWords === movedOut.length + " outside" : movedWords === "",
       k + ": with Earth ticked the button's outside count reads \"" + movedWords + "\", not " + movedOut.length);
    ok(!/^\d+ not drawn/.test(movedLabel), k + ": with Earth ticked the name's oval reads \"" + movedLabel + "\"");
    hit = null;
    await click(w, movedCount ? "sun-drawer-outside" : "sun-drawer-btn");
    ok(movedWant === null || hitName() === movedWant,
       k + ": with Earth ticked a tap on the count opens the list at " + hitName() + ", not at " + movedWant);
    console.log("  button: " + a.handle + " \u25BC" + (a.count ? " " + a.count : "") +
                "; with Earth ticked, " + movedLabel + " \u25BC" + (movedCount ? " " + movedCount : "") +
                ", and a tap opens the list at " + hitName());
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
    ok(b.handle === a.handle && b.count === a.count, k + ": after Reset the button reads \"" + b.handle + "\" and \"" +
       b.count + "\", not \"" + a.handle + "\" and \"" + a.count + "\"");
    const nameB = await land("sun-drawer-btn"), countB = x.left ? await land("sun-drawer-outside") : null;
    ok(nameB === handleWant && (!x.left || countB === x.left[1]),
       k + ": after Reset the name's tap opens the list at " + nameB + " and the count's at " + countB +
       ", not at " + handleWant + (x.left ? " and " + x.left[1] : ""));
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
    return d.getElementById("sun-drawer-label").textContent +
      (vis("sun-drawer-chev") ? " \u25BC" : "") +
      (vis("sun-drawer-outside") ? " " + d.getElementById("sun-drawer-outside").textContent : "");
  };
  // L-592 (Tony's "B", Dec 17): the count is its own target, so where one
  // is shown the tap is on the count ("N not drawn" too, since L-596).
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
    ok(outKeys.length > 0 && words === "Saturn \u25BC 3 not drawn, " + outKeys.length + " outside",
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
        caught = /^\d+ not drawn/.test(u.count) ? u.count : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "a planted page whose untick leaves the scene's words was not caught");
    console.log("planted untick (the words left): Saturn with Titan unticked reads " + caught + ", caught");
  }

  // L-596, planted: the count back in the name's place, and the name's tap
  // landing where the count's does. The belt's line, whose name is its
  // group's, must show each.
  for (const p of [
    ["the count back in the name's place", "document.getElementById(\"sun-drawer-label\").textContent = name;",
     "document.getElementById(\"sun-drawer-label\").textContent = left ? left + \" not drawn\" : name;"],
    ["the name's tap landing on the first body not drawn", "if (!ssDrawer || !onCount || !(ssButtonNow.left",
     "if (!ssDrawer || !(ssButtonNow.left"],
  ]) {
    const os = require("os");
    const page = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
    const tmp = path.join(os.tmpdir(), "walk_line_scenes_ovals_" + process.pid + ".html");
    let caught = null;
    if (ok(page.split(p[1]).length === 2, "L-596 planted (" + p[0] + "): its cut is not in the page once")) {
      fs.writeFileSync(tmp, page.replace(p[1], p[2]));
      try {
        const w = await h.boot(root, "solar-system", payload, Object.assign(opts("&scene=belt"), { page: tmp }));
        await settle();
        const label = w.document.getElementById("sun-drawer-label").textContent;
        let hit = null;
        w.Element.prototype.scrollIntoView = function () { hit = this; };
        await click(w, "sun-drawer-btn");
        const at = hit && hit.dataset ? (hit.dataset.g ? groupLabel[hit.dataset.g]
          : w.eval("sunGroups[" + Number(hit.dataset.k) + "].name")) : "nothing";
        if (label !== groupLabel.belt) { caught = "the name's oval reads \"" + label + "\""; }
        else if (at !== groupLabel.belt) { caught = "the name's tap lands on " + at; }
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "L-596: a planted page with " + p[0] + " was not caught");
    console.log("planted (" + p[0] + "): " + (caught || "NOT CAUGHT"));
  }

  // Build 3, planted: Jupiter's radiation belts added to Jupiter's World
  // (Measured's, not World's, by Part 1), in a copy of the config served
  // to the page. World's typed list must name them as drawn and not listed.
  {
    const os = require("os");
    const cfgText = fs.readFileSync(plantedCfg || path.join(root, "data", "objects_config.json"), "utf8");
    const cut = '"thebe_gossamer"], "guides"';
    const tmp = path.join(os.tmpdir(), "walk_line_scenes_world_" + process.pid + ".json");
    let caught = null;
    if (cfgText.split(cut).length === 2) {
      fs.writeFileSync(tmp, cfgText.replace(cut, '"thebe_gossamer", "radiation_belts"], "guides"'));
      try {
        const w = await h.boot(root, "solar-system", payload, { query: "&scene=jupiter", serve: { "data/objects_config.json": tmp } });
        await settle();
        const drawn = w.eval("sunGroups.filter(g => g.shown && sceneShellKeyOf(g)).map(g => " +
          "[SceneAddress.rowKey(g.key, sceneShellKeyOf(g)), g.name])");
        const hit = drawn.filter(d => EXPECT.jupiter.world.indexOf(d[0]) < 0).map(d => d[1]);
        caught = hit.length ? hit.join(", ") : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught && /Radiation Belt/.test(caught),
       "a planted config with Jupiter's radiation belts in Jupiter's World was not caught by name (" + caught + ")");
    console.log("planted World (Jupiter's radiation belts in its World): drawn and not listed, " + caught + ", caught");
  }

  // L-593, Build 2 (the brief COORD_L593_five_controls_build_brief_20261217.md;
  // Tony's rulings 1 to 5 of Dec 17 on its Part 1): the five controls, the
  // grid in World and a shell's wider frame, each walked on the real page,
  // then each rule broken once on a planted copy of the page (or of the
  // served config, for the grid), which must turn it red.
  const bc = await (async function () {
    const os = require("os");
    const pageText = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
    const R = (w) => w.eval("sunPlotDiv.layout.scene.xaxis.range[1]");
    const mid = (w) => w.eval("viewMid.key");
    const ticked = (w) => w.eval("Object.keys(ssShownByKey()).filter(function (k) { return ssShownByKey()[k]; }).sort().join(',')");
    const barOn = (w) => { const el = w.document.getElementById("room-views");
      return !!el && !el.hidden && w.document.body.classList.contains("room-views-on"); };
    const pressed = (w) => { const b = w.document.querySelector("#room-views button[aria-pressed=\"true\"]");
      return b ? b.textContent : null; };
    const gridOn = (w) => !w.document.body.classList.contains("room-view-bare") &&
      w.eval("sunPlotDiv.layout.scene.xaxis.visible") !== false;
    const homeBtn = async (w) => {
      const b = Array.from(w.document.querySelectorAll(".nav-btn")).filter(x => x.getAttribute("aria-label") === "Home")[0];
      if (!b) { return false; }
      b.dispatchEvent(new w.MouseEvent("click", { bubbles: true })); await settle(); await settle();
      return true;
    };
    const press = async (w, label) => {
      const b = Array.from(w.document.querySelectorAll("#room-views button")).filter(x => x.textContent === label)[0];
      if (b) { b.dispatchEvent(new w.MouseEvent("click", { bubbles: true })); await settle(); }
      return !!b;
    };
    const boot = async (room, q, page, serve) => {
      const o = Object.assign(opts(q), page ? { page: page } : {});
      if (serve) { o.serve = serve; }
      const w = await h.boot(root, room, payload, o);
      await settle();
      return w;
    };
    const centreOn = async (w, key) => { await w.eval("ssCentreOn(ssIndex(" + JSON.stringify(key) + "))"); await settle(); await settle(); };
    const shellIdx = (w, name) => w.eval("sunGroups.findIndex(function (g) { return g.name === " + JSON.stringify(name) + "; })");

    // Each case returns the first wrong thing it reads, or null; the real
    // page must give null, its planted page a sentence.
    const C = {};
    // 1. The starting body, read from the address.
    C.start = async (page) => {
      const want = [["earth", "", "earth"], ["sun", "", "center"], ["solar-system", "", "center"],
                    ["solar-system", "&scene=mars", "mars"], ["solar-system", "&scene=pluto", "pluto_barycenter"],
                    ["solar-system", "&scene=belt", "center"]];
      for (const c of want) {
        const w = await boot(c[0], c[1], page);
        const k = w.eval("ssStartKey");
        console.log("  starting body, " + c[0] + c[1] + ": " + k);
        if (k !== c[2]) { return c[0] + c[1] + " starts on " + k + ", not " + c[2]; }
      }
      return null;
    };
    // 8. The three buttons leave with the middle and do not come back.
    C.leave = async (page) => {
      const w = await boot("earth", "", page);
      if (!barOn(w)) { return "Earth's room opens with no views bar"; }
      const before = ticked(w);
      await centreOn(w, "mercury");
      console.log("  Earth's room, Center on Mercury: the bar " + (barOn(w) ? "shown" : "gone"));
      if (barOn(w)) { return "Center on Mercury left the views bar on Earth's room"; }
      // Read here: Center on Earth below ticks Earth's own opening rows, as
      // it did before this build (its rotation axis among them).
      const after = ticked(w).split(","), was = before.split(",");
      // Build 3 (Tony's rulings of Dec 18): Center on ticks the body's World
      // rows, Mercury's crust; nothing else may move.
      const worldRows = w.eval("(function () { const a = sceneAddrRows(); return RoomViews.worldKeys(roomViewsWorld('mercury'), 'mercury')" +
        ".reduce(function (o, k) { return o.concat(a[k] || []); }, []); })()");
      const moved = after.filter(k => was.indexOf(k) < 0 && k !== "mercury" && worldRows.indexOf(k) < 0)
        .concat(was.filter(k => after.indexOf(k) < 0).map(k => "-" + k));
      if (moved.length) { return "the bar leaving changed what is ticked: " + moved.join(", "); }
      await centreOn(w, "earth");
      if (barOn(w)) { return "Center on Earth again brought the views bar back"; }
      // Home brings the middle back and not the buttons (the brief's checks).
      await centreOn(w, "mercury");
      const t2 = ticked(w);
      await homeBtn(w);
      console.log("  Earth's room, then Home: centred on " + mid(w) + ", the bar " + (barOn(w) ? "shown" : "gone"));
      if (mid(w) !== "earth" || barOn(w)) { return "Home in Earth's room centred on " + mid(w) + (barOn(w) ? ", the bar back" : ""); }
      if (ticked(w) !== t2) { return "Home in Earth's room changed what is ticked"; }
      // Go To moves the middle too (Tony, Dec 17, 20:31, "1. Yes"): to a
      // moon of the starting body it stays; to Mars it leaves.
      const g = await boot("earth", "", page);
      await g.eval("ssGo(ssIndex('moon'))"); await settle(); await settle();
      console.log("  Earth's room, Go To the Moon: centred on " + mid(g) + ", the bar " + (barOn(g) ? "shown" : "gone"));
      if (!barOn(g)) { return "Go To the Moon took the views bar off Earth's room"; }
      await g.eval("ssGo(ssIndex('mars'))"); await settle(); await settle();
      console.log("  Earth's room, Go To Mars: centred on " + mid(g) + ", the bar " + (barOn(g) ? "shown" : "gone"));
      if (barOn(g)) { return "Go To Mars left the views bar on Earth's room"; }
      const s = await boot("sun", "", page);
      await centreOn(s, "earth");
      console.log("  the Sun's room, Center on Earth: the bar " + (barOn(s) ? "shown" : "gone"));
      if (barOn(s)) { return "Center on Earth left the views bar on the Sun's room"; }
      await homeBtn(s);
      console.log("  the Sun's room, then Home: centred on " + mid(s) + ", the bar " + (barOn(s) ? "shown" : "gone"));
      if (mid(s) !== "center" || barOn(s)) { return "Home in the Sun's room centred on " + mid(s) + (barOn(s) ? ", the bar back" : ""); }
      return null;
    };
    // 10. Reset: World pressed, whatever was pressed or none.
    C.reset = async (page) => {
      for (const room of ["earth", "sun"]) {
        const w = await boot(room, "", page);
        await press(w, "Everything");
        await click(w, "sun-drawer-all"); await settle();
        console.log("  " + room + ", Everything then Reset: " + (barOn(w) ? pressed(w) + " pressed" : "no bar"));
        if (!barOn(w) || pressed(w) !== "World") { return room + ": Reset after Everything shows " + (barOn(w) ? pressed(w) : "no bar") + ", not World"; }
        await centreOn(w, room === "earth" ? "mercury" : "earth");
        await click(w, "sun-drawer-all"); await settle();
        console.log("  " + room + ", the bar gone then Reset: " + (barOn(w) ? pressed(w) + " pressed" : "no bar"));
        if (!barOn(w) || pressed(w) !== "World") { return room + ": Reset after the bar left shows " + (barOn(w) ? pressed(w) : "no bar") + ", not World"; }
      }
      return null;
    };
    // 9. Home: to the starting body at the line's opening frame, nothing
    // ticked changed; the Sun-centred openings as before.
    C.home = async (page) => {
      for (const c of [["earth", ""], ["solar-system", "&scene=jupiter"], ["solar-system", "&scene=pluto"]]) {
        const w = await boot(c[0], c[1], page);
        const k0 = mid(w), r0 = R(w);
        await w.eval("ssTick(ssIndex('mars'), true)"); await settle();
        await centreOn(w, "mars");
        const t = ticked(w);
        if (!(await homeBtn(w))) { return "no Home button"; }
        console.log("  " + c[0] + c[1] + ", Mars ticked, Center on Mars, Home: centred on " + mid(w) + ", frame " + R(w).toPrecision(4) + " (opened " + r0.toPrecision(4) + ")");
        if (mid(w) !== k0) { return c[0] + c[1] + ": Home centred on " + mid(w) + ", not " + k0; }
        if (Math.abs(R(w) - r0) > 1e-9 * r0) { return c[0] + c[1] + ": Home's frame is " + R(w) + ", not the opening's " + r0; }
        if (ticked(w) !== t) { return c[0] + c[1] + ": Home changed what is ticked"; }
      }
      const w = await boot("solar-system", "&scene=belt", page);
      await centreOn(w, "mars");
      await homeBtn(w);
      console.log("  the belt's line, Center on Mars, Home: centred on " + mid(w));
      return mid(w) === "center" ? null : "the belt's line: Home centred on " + mid(w) + ", not the Sun";
    };
    // The grid in World (L-593 item 5).
    C.grid = async (page, serve) => {
      for (const room of ["earth", "sun"]) {
        const w = await boot(room, "", page, serve);
        console.log("  " + room + ", World: the grid " + (gridOn(w) ? "on" : "off"));
        if (pressed(w) !== "World" || !gridOn(w)) { return room + ": World opens with the grid off"; }
      }
      return null;
    };
    // 6. The wider frame: a shell around the middle at 1.92 times its
    // reach, the same shell around another body at the room's margin.
    C.shell = async (page) => {
      const w = await boot("sun", "", page);
      const ci = shellIdx(w, "Sun: Chromosphere");
      const ratio = R(w) / w.eval("sunGroupRadius(" + ci + ")");
      console.log("  the Sun's World: the frame is " + ratio.toFixed(4) + " times the chromosphere");
      if (Math.abs(ratio - 1.92) > 1e-6) { return "the Sun's World frames its chromosphere at " + ratio.toFixed(4) + " times, not 1.92"; }
      const e = await boot("earth", "", page);
      const ki = shellIdx(e, "Earth: Crust");
      const atEarth = e.eval("sunGroupMargin(" + ki + ")");
      await centreOn(e, "mercury");
      const away = e.eval("sunGroupMargin(" + ki + ")"), room = e.eval("sunFrameMargin()");
      console.log("  Earth's crust: margin " + atEarth.toFixed(2) + " around Earth, " + away.toFixed(2) + " with Mercury in the middle");
      if (Math.abs(atEarth - 1.92) > 1e-9) { return "Earth's crust around Earth takes " + atEarth + ", not 1.92"; }
      return Math.abs(away - room) > 1e-9 ? "Earth's crust with Mercury in the middle takes " + away + ", not the room's " + room : null;
    };
    // 7. Two ovals: the count its own button beside the name's.
    C.ovals = async (page) => {
      const w = await boot("earth", "", page);
      const d = w.document, c = d.getElementById("sun-drawer-outside"), b = d.getElementById("sun-drawer-btn");
      const two = !!c && c.tagName === "BUTTON" && !b.contains(c) && c.parentNode === b.parentNode;
      console.log("  the list button: " + (two ? "two ovals, the count its own button" : "one button"));
      if (!two) { return "the outside count is not an oval of its own beside the name's"; }
      await press(w, "Measured");
      const words = c.style.display !== "none" ? c.textContent : "";
      return words === "1 outside" ? null : "Earth's Measured count oval reads \"" + words + "\", not \"1 outside\"";
    };

    // L-558 and L-593, Build 3 (Tony's rulings 1 to 6 of Dec 18 on Part 1).
    const shown = (w, key) => w.eval("(function () { const i = ssIndex(" + JSON.stringify(key) + "); return i >= 0 && !!sunGroups[i].shown; })()");
    const shownName = (w, name) => w.eval("sunGroups.some(function (g) { return g.shown && g.name === " + JSON.stringify(name) + "; })");
    // The buttons on a planet's line: leave with the middle, back on Reset.
    C.line = async (page) => {
      const w = await boot("solar-system", "&scene=mars", page);
      const t0 = ticked(w), r0 = R(w);
      console.log("  Mars's line: " + (barOn(w) ? pressed(w) + " pressed" : "no bar"));
      if (!barOn(w) || pressed(w) !== "World") { return "Mars's line opens with " + (barOn(w) ? pressed(w) + " pressed" : "no buttons") + ", not World"; }
      await press(w, "Everything");
      await centreOn(w, "jupiter");
      console.log("  Mars's line, Center on Jupiter: the bar " + (barOn(w) ? "shown" : "gone"));
      if (barOn(w)) { return "Center on Jupiter left Mars's buttons on"; }
      await click(w, "sun-drawer-all"); await settle();
      console.log("  then Reset: " + (barOn(w) ? pressed(w) + " pressed" : "no bar") + ", centred on " + mid(w));
      if (!barOn(w) || pressed(w) !== "World") { return "Reset on Mars's line shows " + (barOn(w) ? pressed(w) : "no buttons") + ", not World"; }
      if (mid(w) !== "mars" || ticked(w) !== t0 || Math.abs(R(w) - r0) > 1e-9 * r0) {
        return "Reset on Mars's line does not put back its opening (centred on " + mid(w) + ")";
      }
      return null;
    };
    // A shared link from a planet's view: its rows kept, no view pressed.
    C.link = async (page) => {
      const w = await boot("solar-system", "&scene=mars&show=mars,mars.crust,phobos", page);
      const t = ticked(w);
      console.log("  Mars's line from a link naming mars, mars.crust, phobos: " + (barOn(w) ? (pressed(w) || "no view") + " pressed" : "no bar") +
                  "; Deimos " + (shown(w, "deimos") ? "drawn" : "not drawn"));
      if (!barOn(w)) { return "a shared link from Mars's view opens with no buttons"; }
      if (pressed(w) !== null) { return "a shared link from Mars's view presses " + pressed(w); }
      if (shown(w, "deimos") || !shown(w, "phobos")) { return "a shared link from Mars's view does not keep its rows (" + t + ")"; }
      return null;
    };
    // Center on a planet: its World rows, the globe included, no buttons.
    C.centre = async (page) => {
      const w = await boot("solar-system", "", page);
      await centreOn(w, "mars");
      const crust = shownName(w, "Mars: Crust"), moons = shown(w, "phobos") && shown(w, "deimos");
      console.log("  Explore, Center on Mars: Mars: Crust " + (crust ? "ticked" : "not ticked") + ", Phobos and Deimos " +
                  (moons ? "ticked" : "not both ticked") + ", the bar " + (barOn(w) ? "shown" : "gone"));
      if (!crust || !moons) { return "Center on Mars does not tick its World rows"; }
      if (barOn(w)) { return "Center on Mars shows the buttons"; }
      const j = await boot("solar-system", "&scene=mars", page);
      await centreOn(j, "jupiter");
      const all = EXPECT.jupiter.rows.every(k => shown(j, k)) && shownName(j, "Jupiter: 1 Bar Level") &&
        shownName(j, "Jupiter: Main Ring") && !shownName(j, "Jupiter: Inner Radiation Belt");
      console.log("  Mars's line, Center on Jupiter: Jupiter's World rows " + (all ? "ticked, its belts not" : "not as World draws them") +
                  "; Mars: Crust " + (shownName(j, "Mars: Crust") ? "still ticked" : "unticked"));
      if (!all) { return "Center on Jupiter does not tick Jupiter's World rows alone"; }
      if (!shownName(j, "Mars: Crust")) { return "Center on Jupiter unticked Mars's rows"; }
      return null;
    };
    // Center on Earth outside the guide: World's rows, the Sun line at 1.3
    // times the farthest thing drawn, its cross framed; no rotation axis.
    C.earth = async (page) => {
      const w = await boot("solar-system", "", page);
      await centreOn(w, "earth");
      const axis = shownName(w, "Earth: Rotation Axis and Equator"), dir = shownName(w, "Earth: Sun Direction");
      const past = w.eval("sunLinePast()"), len = w.eval("sunLineLen"), moon = w.eval("sunGroupRadius(ssIndex('moon'))");
      console.log("  Explore, Center on Earth: rotation axis " + (axis ? "ticked" : "not ticked") + ", Sun Direction " +
                  (dir ? "ticked" : "not ticked") + "; the line " + (len / moon).toFixed(4) + " times the Moon's reach" +
                  " (past " + past + "), the frame " + (R(w) / len).toFixed(3) + " times the line");
      if (axis) { return "Center on Earth draws the rotation axis"; }
      if (!dir || !shown(w, "moon")) { return "Center on Earth does not draw its World rows"; }
      if (!(Math.abs(len / moon - 1.3) < 1e-6)) { return "Center on Earth's Sun line is " + (len / moon).toFixed(4) + " times the Moon's reach, not 1.3"; }
      if (!(R(w) >= len)) { return "Center on Earth's frame does not hold the line's cross"; }
      return null;
    };
    // L-597 (Tony's rulings 1 to 3 of Dec 18): a press opens the surface's
    // box in the view's words, on all nine lines and, since L-596, on the
    // Pluto line, whose box is the body's own; nothing on arrival or
    // after Reset; a tap on the picture closes it. The surfaces' names are
    // typed here.
    C.press = async (page) => {
      const LINES = [["sun", "", "Sun: Photosphere"], ["earth", "", "Earth: Crust"],
                     ["solar-system", "&scene=mercury", "Mercury: Crust"], ["solar-system", "&scene=venus", "Venus: Crust"],
                     ["solar-system", "&scene=mars", "Mars: Crust"], ["solar-system", "&scene=jupiter", "Jupiter: 1 Bar Level"],
                     ["solar-system", "&scene=saturn", "Saturn: 1 Bar Level"], ["solar-system", "&scene=uranus", "Uranus: 1 Bar Level"],
                     ["solar-system", "&scene=neptune", "Neptune: 1 Bar Level"],
                     ["solar-system", "&scene=pluto", "Pluto system"]];
      const box = (w) => w.eval("(function () {" +
        " if (sunLabelGroup < 0 || !sunLabelApplied) { return null; }" +
        " const m = sunLabelMarker(sunLabelGroup), st = window.RoomViews.stepOf(roomViews, roomViewKey);" +
        " return { name: sunGroups[sunLabelGroup].name, words: roomViewBoxText(m)," +
        "          want: st ? window.RoomViews.boxText(m.text[0], m.meta, st.box) : null }; })()");
      const tapPicture = async (w) => {
        const gd = w.eval("sunPlotDiv");
        gd.dispatchEvent(new w.MouseEvent("pointerdown", { bubbles: true, clientX: 60, clientY: 60 }));
        w.dispatchEvent(new w.MouseEvent("pointerup", { bubbles: true, clientX: 60, clientY: 60 }));
        await settle(); await settle();
      };
      for (const [room, q, surface] of LINES) {
        const line = room === "solar-system" ? q.slice(7) + "'s line" : room + "'s room";
        const w = await boot(room, q, page);
        if (box(w) || w.eval("sunLabelGroup") >= 0) { return line + ": a box is open on arrival"; }
        const words = [];
        for (const label of ["World", "Measured", "Everything", "World"]) {
          if (!(await press(w, label))) { return line + ": no " + label + " button"; }
          const b = box(w);
          if (!b) { return line + ", " + label + ": the press opened no box"; }
          if (b.name !== surface) { return line + ", " + label + ": the press opened " + b.name + ", not " + surface; }
          if (b.words !== b.want) { return line + ", " + label + ": the box is not in " + label + "'s words"; }
          words.push(b.words);
        }
        if (words[0] === words[1] && words[1] === words[2]) { return line + ": the box's words are the same in all three views"; }
        await tapPicture(w);
        if (w.eval("sunLabelGroup") >= 0) { return line + ": a tap on the picture did not close the box"; }
        await press(w, "Measured");
        await click(w, "sun-drawer-all"); await settle();
        if (w.eval("sunLabelGroup") >= 0) { return line + ": Reset left the box " + w.eval("sunGroups[sunLabelGroup].name") + " open"; }
        if (pressed(w) !== "World") { return line + ": Reset shows " + (pressed(w) || "no view") + ", not World"; }
        console.log("  " + line + ": no box on arrival; each press opened " + surface + " in its view's words (" +
                    words.slice(0, 3).map(x => x.length).join(", ") + " characters); a tap closed it; Reset opened none");
      }
      return null;
    };
    // L-596: the Pluto system's three boxes and its i panel, held to the
    // orrery's export (data/objects_export.json) to the letter. World is
    // the description, a sentence to a bullet; Everything is
    // inferred_note; Measured ends with measured_note, after the lines the
    // box of no view prints for the distance, the period and the orbit.
    // The panel holds every sentence of the three once.
    C.words = async (page) => {
      const ex = JSON.parse(fs.readFileSync(path.join(root, "data", "objects_export.json"), "utf8")).objects.pluto_barycenter;
      const w = await boot("solar-system", "&scene=pluto", page);
      const E = (s) => w.eval(s);
      const plain = (s) => s.replace(/<br soft>/g, " ").replace(/&#8226; ?/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      const box = (v) => E("(function (v) { const keep = roomViewKey; roomViewKey = v;" +
        " const t = roomViewBoxText(sunLabelMarker(ssIndex('pluto_barycenter'))); roomViewKey = keep; return t; })(" +
        JSON.stringify(v) + ")").split("<br>").map(plain).filter(Boolean);
      const whole = box(null), said = E("GallerySources.sentences(" + JSON.stringify(ex.description) + ")");
      const facts = whole.filter(l => / au from the Sun /.test(l) || /^Orbital period: /.test(l) || /^Orbit: /.test(l));
      if (facts.length !== 3) { return "the box of no view prints " + facts.length + " of the distance, the period and the orbit"; }
      const want = { world: ["Pluto system"].concat(said), measured: ["Pluto system"].concat(facts, [ex.measured_note]),
                     everything: ["Pluto system", ex.inferred_note] };
      for (const v of Object.keys(want)) {
        const got = box(v);
        if (JSON.stringify(got) !== JSON.stringify(want[v])) {
          return "the Pluto system's " + v + " box reads \"" + got.join(" | ") + "\", not \"" + want[v].join(" | ") + "\"";
        }
      }
      E("renderSunInfo(sunGroups[ssIndex('pluto_barycenter')])");
      const panel = w.document.getElementById("sun-info-focus").textContent.replace(/\s+/g, " ");
      const all = said.concat(facts, [ex.measured_note, ex.inferred_note]);
      const off = all.filter(s => panel.split(s).length !== 2);
      if (off.length) { return "the i panel does not hold once: " + off.map(s => s + " (" + (panel.split(s).length - 1) + ")").join(" | "); }
      console.log("  the Pluto system's boxes, to the export's letter: World " + said.length + " sentences, Measured " +
                  (facts.length + 1) + " bullets, Everything 1; the i panel holds each of the " + all.length + " once");
      return null;
    };
    // Earth's Sun Direction row in its fold everywhere, unticked.
    C.direction = async (page) => {
      const w = await boot("solar-system", "&scene=mars", page);
      await w.eval("ssFoldBuild('earth')"); await settle();
      const i = w.eval("sunGroups.findIndex(function (g) { return g.name === 'Earth: Sun Direction'; })");
      const under = i >= 0 ? w.eval("(ssDrawer.rows.filter(function (r) { return r.key === sunGroups[" + i + "].key; })[0] || {}).under") : null;
      console.log("  Mars's line, Earth's fold drawn: Sun Direction " + (i < 0 ? "no row" : "under " + under + ", " +
                  (w.eval("sunGroups[" + i + "].shown") ? "ticked" : "unticked")));
      if (i < 0 || under !== "earth") { return "Earth's Sun Direction has no row in its fold on Mars's line"; }
      return w.eval("sunGroups[" + i + "].shown") ? "Earth's Sun Direction arrives ticked on Mars's line" : null;
    };

    // L-529, item 9a: Mercury's opening on its globe, the tail running out.
    const GLOBE_MOST = 3;
    C.tail = async (page, serve) => {
      const M = cfg.objects.filter(o => o.slug === "mercury")[0].features;
      const au = (node) => node["in"].au.value;
      const globe = au(M.interior.crust.radius), tail = au(M.sodium_tail.sodium_tail.length);
      const most = au(M.hill_sphere.hill_sphere.largest);
      const T = "mercury.sodium_tail", H = "mercury.hill_sphere";
      const boot1 = async (q) => { const o = { query: q }; if (page) { o.page = page; } if (serve) { o.serve = serve; }
        const w = await h.boot(root, "solar-system", payload, o); await settle(); return w; };
      const at = (w, a) => w.eval("(sceneAddrRows()[" + JSON.stringify(a) + "] || [])[0]");
      const index = (w, a) => { const v = at(w, a); return typeof v === "string" ? w.eval("ssIndex(" + JSON.stringify(v) + ")") : v; };
      const half = (w) => w.eval("(function () { const s = sunPlotDiv.layout.scene; return Math.max.apply(null, ['xaxis', 'yaxis', 'zaxis'].map(a => (s[a].range[1] - s[a].range[0]) / 2)); })()");
      const said = [];
      const onGlobe = (w, when) => { const x = half(w) / globe; said.push(when + " " + x.toFixed(2));
        return x >= 1 && x <= GLOBE_MOST ? null : when + ", the frame is " + x.toFixed(2) + " of Mercury's radii, not its globe"; };
      const w = await boot1("&scene=mercury");
      let bad = onGlobe(w, "on arrival"); if (bad) { return bad; }
      const ti = index(w, T), hi = index(w, H);
      if (!(ti >= 0) || !(hi >= 0)) { return "no row for the tail or the Hill sphere"; }
      const shown = (k) => w.eval("sunGroups[" + k + "].shown");
      const color = w.eval("sunGroups[" + ti + "].color");
      if (color !== M.sodium_tail.sodium_tail.color) { return "the tail's row and box are " + color + ", not its served color"; }
      if (!shown(ti) || shown(hi)) { return "on arrival the tail is " + (shown(ti) ? "" : "not ") + "drawn and the Hill sphere " + (shown(hi) ? "" : "not ") + "drawn"; }
      // Its dots, from Mercury's place, against the way to the Sun (the
      // Sun's own marks, in the same picture).
      const way = w.eval("(function () { const d = sunPlotDiv.data, g = sunGroups[" + ti + "];" +
        " const t = d[g.indices.filter(i => d[i].x && d[i].x.length > 10)[0]]; if (!t) { return null; }" +
        " const m = sunGroups[ssIndex('mercury')].indices.map(i => d[i]).filter(q => q.x && q.x.length === 1 && q.name === 'Mercury')[0];" +
        " const sg = sunGroups[ssIndex(SolarSystemDrawer.SUN_KEY)].indices.map(i => d[i]).filter(q => q.x && q.x.length === 1 && q.name === 'Sun')[0];" +
        " if (!m || !sg) { return null; } const c = [m.x[0], m.y[0], m.z[0]], s = [sg.x[0] - c[0], sg.y[0] - c[1], sg.z[0] - c[2]];" +
        " return { n: t.x.length, wrong: t.x.filter((v, i) => (t.x[i] - c[0]) * s[0] + (t.y[i] - c[1]) * s[1] + (t.z[i] - c[2]) * s[2] >= 0).length }; })()");
      if (!way || way.n < 100 || way.wrong) { return "the tail does not point away from the Sun: " + JSON.stringify(way); }
      await press(w, "Everything");
      if (!shown(hi)) { return "Everything does not draw the Hill sphere"; }
      bad = onGlobe(w, "after Everything"); if (bad) { return bad; }
      await homeBtn(w);
      bad = onGlobe(w, "after Home"); if (bad) { return bad; }
      await w.eval("ssGo(" + ti + ")"); await settle();
      if (half(w) < tail * 0.999) { return "Go To the tail does not frame it whole: " + (half(w) / tail).toFixed(3) + " of its length"; }
      said.push("Go To the tail " + (half(w) / tail).toFixed(2) + " of its length");
      await w.eval("ssGo(" + hi + ")"); await settle();
      if (half(w) < most * 0.999 || half(w) > most * 3) { return "Go To the Hill sphere does not frame its largest circle: " + (half(w) / most).toFixed(3); }
      said.push("Go To the Hill sphere " + (half(w) / most).toFixed(2) + " of its largest");
      await click(w, "sun-drawer-all"); await settle();
      bad = onGlobe(w, "after Reset"); if (bad) { return bad; }
      await w.eval("ssTick(" + ti + ", false)"); await settle();
      await w.eval("ssTick(" + ti + ", true)"); await settle();
      if (half(w) < tail * 0.999) { return "the tail ticked is not framed whole: " + (half(w) / tail).toFixed(3) + " of its length"; }
      said.push("ticked " + (half(w) / tail).toFixed(2) + " of its length");
      const c = await boot1("");
      await centreOn(c, "mercury");
      if (!c.eval("sunGroups[" + index(c, T) + "].shown")) { return "Center on Mercury does not draw the tail"; }
      bad = onGlobe(c, "after Center on"); if (bad) { return bad; }
      console.log("  Mercury's line, the frame in its radii: " + said.join(", ") + "; " + way.n + " dots of the tail, all away from the Sun");
      return null;
    };

    const order = ["tail", "start", "leave", "reset", "home", "grid", "shell", "ovals",
                   "line", "link", "centre", "earth", "direction", "press", "words"];
    for (const k of order) {
      console.log("L-593, " + k + ", the real page:");
      const wrong = await C[k](null);
      ok(wrong === null, "L-593 " + k + ": " + wrong);
    }

    // Each rule broken once.
    const PLANT = [
      // L-529.
      ["tail", "    const out = groups.filter(function (k) { return k === ticked || !sunGroupNoFrame(k); });", "    const out = groups;",
               "the tail setting the opening's frame"],
      ["tail", "    const framed = sunFramers(inFold, ticked);", "    const framed = sunFramers(inFold);",
               "a tail that is not framed when ticked"],
      ["start", "    if (EXHIBIT_ASKED === \"earth\") { key = \"earth\"; }", "    if (EXHIBIT_ASKED === \"earth\") { key = SSD.SUN_KEY; }", "the starting body read as the Sun on Earth's line"],
      ["leave", "    if (roomViewsLeaving(key)) {", "    if (roomViewsGuest && roomViewsLeaving(key)) {", "the bar left on when the middle leaves"],
      ["reset", "        return roomViewSet(roomViews.steps[0].key, true);", "        return roomViewSet(roomViews.steps[roomViews.steps.length - 1].key, true);", "Reset pressing the last view, not World"],
      ["home", "    if (ssDrawer && ssStartHomes()) { return ssHomeAtStart(); }", "", "Home going to the Sun in every line"],
      ["home", "            return viewFrame(ssStartFrameR > 0 ? ssStartFrameR", "            return viewFrame(ssStartFrameR > 0 ? ssStartFrameR * 1.6", "Home a zoom tap wider than the opening"],
      ["shell", "const SHELL_FRAME_MARGIN = SHELL_FRAME_BASE * NAV_ZOOM_FACTOR;", "const SHELL_FRAME_MARGIN = SHELL_FRAME_BASE;", "the shell's frame at Build 1's 20 percent"],
      ["shell", "    if (!ssDrawer || !ssDrawer.byKey) { return true; }\n    const SUN", "    return true;\n    const SUN", "every shell wide, around the middle or not"],
      ["line", "    if (world) { roomViewsLineBody = sc.centre; }\n", "", "a planet's line with no views"],
      ["line", "        : roomViewsLineBody\n        ? ssReset().then(function () { roomViewsGone = false; })\n", "", "Reset on a planet's line going to Earth"],
      ["link", "    ssScene.linkRows = !!(st && st.show);", "    ssScene.linkRows = false;", "a shared link's rows replaced by World"],
      ["centre", "        ? roomViewsWorld(key) : null;", "        ? null : null;", "Center on ticking the old opening, not World"],
      ["earth", "    return roomViewIsOpening() || ssCentreWorld === \"earth\";", "    return roomViewIsOpening();", "Center on Earth's Sun line at 1.1"],
      ["direction", "    const dropGroups = { center: true, moon: true };\n",
                    "    const dropGroups = { center: true, moon: true };\n    built.traces.forEach(function (t) { if (roomViewsBody() !== \"earth\" && t && t.meta && t.meta.sun_line) { dropGroups[t.legendgroup] = true; } });\n",
                    "Earth's Sun Direction dropped outside the Earth room"],
      ["ovals", "                    <span class=\"chev\" id=\"sun-drawer-chev\">&#9660;</span>\n                </button>",
                "                    <span class=\"chev\" id=\"sun-drawer-chev\">&#9660;</span>\n                    <span class=\"dcount\" id=\"sun-drawer-outside\" style=\"display: none;\"></span>\n                </button>",
                "the count back inside the name's button", ["id=\"sun-drawer-outside\"\n", "id=\"sun-drawer-outside-was\"\n"]],
      // L-597.
      ["press", "        .then(function () { return opening ? null : roomViewSurfaceShow(); });", "        .then(function () { return null; });",
                "a press opening no box, as before L-597"],
      ["press", "        .then(function () { return opening ? null : roomViewSurfaceShow(); });", "        .then(function () { return roomViewSurfaceShow(); });",
                "a box opened on arrival and Reset too"],
      ["press", "    const key = world && world.drawn && world.drawn[0];", "    const key = world && world.drawn && world.drawn[world.drawn.length - 1];",
                "the surface read as the World step's last drawn key"],
      // L-596.
      ["press", "        return i >= 0 ? sunLabelShow(i) : null;\n    }\n    const rows", "        return null;\n    }\n    const rows",
                "a World with no shell opening no box"],
      ["words", "    const ownRow = m.legendgroup === roomViewsBody() &&", "    const ownRow = false &&",
                "the Pluto system's box the same in every view"],
      ["words", "measure: [4, 6, 7, \"note\"], infer: [\"note\"] };\nconst OWN_PARTS_WARNED", "measure: [4, 6, 7, \"note\"], infer: [] };\nconst OWN_PARTS_WARNED",
                "Everything without the orrery's sentence"],
      ["words", "    const parts = window.RoomViews && RoomViews.hasOwnParts(t.meta) ? t.meta.box_parts : null;", "    const parts = null;",
                "the panel printing the description twice"],
    ];
    for (const p of PLANT) {
      const n1 = pageText.split(p[1]).length - 1;
      if (!ok(n1 === 1, "L-593 planted (" + p[3] + "): its cut is found " + n1 + " times in the page, not once")) { continue; }
      let text = pageText.replace(p[1], p[2]);
      if (p[4]) { text = text.replace(p[4][0], p[4][1]); }
      const tmp = path.join(os.tmpdir(), "walk_line_scenes_l593_" + process.pid + ".html");
      let wrong = null;
      try {
        fs.writeFileSync(tmp, text);
        console.log("L-593 planted, " + p[3] + ":");
        wrong = await C[p[0]](tmp);
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
      console.log("planted (" + p[3] + "): " + (wrong || "NOT CAUGHT"));
      ok(wrong !== null, "L-593: a planted page with " + p[3] + " was not caught");
    }
    // L-529: sets_frame is served with the shell, so its fault is planted
    // in the scene the driver hands over.
    {
      const text = fs.readFileSync(payload, "utf8"), cut = /"sets_frame": ?false/g;
      const tmp = path.join(os.tmpdir(), "walk_line_scenes_l529_" + process.pid + ".json");
      let wrong = null;
      if (ok((text.match(cut) || []).length > 0, "L-529 planted: no sets_frame in the scene")) {
        const keep = payload;
        try {
          fs.writeFileSync(tmp, text.replace(cut, '"sets_frame": true'));
          console.log("L-529 planted, the tail served as setting the frame:");
          payload = tmp;
          wrong = await C.tail(null);
        } finally { payload = keep; try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
        console.log("planted (the tail served as setting the frame): " + (wrong || "NOT CAUGHT"));
        ok(wrong !== null, "L-529: a tail served as setting the frame was not caught");
      }
    }
    // The grid is served, so its planted copy is of the config.
    {
      const cfgText = fs.readFileSync(plantedCfg || path.join(root, "data", "objects_config.json"), "utf8");
      const cut = "{\"key\": \"world\", \"label\": \"World\", \"drawn\": [\"crust\"]";
      const at = cfgText.indexOf(cut), stop = at >= 0 ? cfgText.indexOf("\"grid\": true", at) : -1;
      const tmp = path.join(os.tmpdir(), "walk_line_scenes_l593_grid_" + process.pid + ".json");
      let wrong = null;
      if (ok(at >= 0 && stop > at && stop - at < 400, "L-593 planted grid: Earth's World step not found in the config")) {
        try {
          fs.writeFileSync(tmp, cfgText.slice(0, stop) + "\"grid\": false" + cfgText.slice(stop + 12));
          console.log("L-593 planted, Earth's World served with the grid off:");
          wrong = await C.grid(null, { "data/objects_config.json": tmp });
        } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
        console.log("planted (Earth's World with the grid off): " + (wrong || "NOT CAUGHT"));
        ok(wrong !== null, "L-593: a config serving Earth's World with the grid off was not caught");
      }
    }
    return true;
  })();
  ok(bc === true, "L-593: the five controls' cases did not finish");

  if (fails.length) {
    console.log("LINE SCENES: " + fails.length + " of " + n + " checks FAIL");
    process.exit(1);
  }
  console.log("LINE SCENES: " + n + " checks, all pass");
})().catch(function (e) { console.log("WALK FAILED:", e.message); console.log(h.errors.join("\n").slice(0, 2000)); process.exit(1); });
