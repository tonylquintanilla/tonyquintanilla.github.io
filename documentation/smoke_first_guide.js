// smoke_first_guide.js -- a first visit's guide (L-527): each card ends
// only on its own action; the setting and the address decide whether it
// runs; the ring's sum is Plotly 2.35.2's own, and the page loads 2.35.2;
// a card never covers its target; the words are the ones ruled.
//
// node documentation/smoke_first_guide.js
//
// WHY THIS EXISTS. Tony's rulings of 2026-11-11 and 12 (L-527, in the
// orrery's ledger) settled four steps in the Solar System room, each card
// asking for one action and waiting for it, and one setting in the
// visitor's browser that the front page and the room both read.
// gallery/first_guide.js holds the steps, the words, the setting, where a
// card sits and the ring's sum; the page tells it when an action is done.
//
// THE RING'S CHECK CAN FAIL (the coordinating session's change of
// 2026-11-12). The ring is put on its body by Plotly 2.35.2's own sum for
// a pinned point, read from its source. So this check (1) reads the
// Plotly version from interactive.html's script line and is red, naming
// both versions, if it is not the one the sum was read from; and (2) holds
// the guide's sum to Plotly 2.35.2's own code, copied in
// documentation/fixture_plotly_2_35_2_placement.js, on 2,000 cameras and
// points. The walk (tools/headless/walk_first_guide.js) measures it again
// against the real Plotly 2.35.2 drawing a point in a browser.
//
// HELD SIDEWAYS (Tony's ruling of 2026-11-12, 13:18 and 13:44): the room
// is built and used upright. This check holds the sideways test, the
// room's one line and the paused card's words to the ruling, and the
// page's CSS and wiring to the file's test and words.
//
// THE FRONT PAGE (Part 3): its two served lines, the start card's title and
// sentence, the ways in (a first visit's "Show me around" and "Explore on
// my own", then one button), each carrying the choice into the room's
// address, and the Tutorial row under Featured, all drawn from the one
// setting through the file. Since Dec 12, 2026 (L-578, design A3): a first
// visit's "Show me around" with its note, or a return's one button and the
// Tutorial row under it (hidden on a first visit); "Everything in the
// orrery" for both, the list opened with no guide; the line about Paloma
// above the ways in; no Featured; and finding A, a centre's or the list's
// link is not the room's plain opening.
//
// A SELF-TEST runs first and breaks the real file twenty-two ways, and plants
// a page on another Plotly, three pages whose sideways line is wrong, and a
// front page five ways; each must be caught. Then the worked cases on
// the real file, the words, and the page's wiring. Gates: any failure,
// each named, exits 1.
//
// Written November 12, 2026 with Anthropic's Claude Opus 5.5 (L-527).
// Updated December 12, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// front page A3 and finding A; and push 4: a front-page line's scene,
// scene=, runs no guide, and the break that shows it).
// Updated December 12, 2026, night, with Anthropic's Claude Opus 5.5
// (L-578 push 5, R5): the front page's order is the line about Paloma,
// What to expect inside, the lineup, the ways in, the Tutorial row, then
// Sources; the old order (the ways in above the lineup) planted.
// Updated December 13, 2026 with Anthropic's Claude Opus 5.5 (L-578 push
// 7): step 4's views card, its words, its "view" signal, the bar telling
// the guide; a view already shown planted uncounted.
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597):
// step 4 in Tony's order of Dec 19, the views card first, then the Hill
// Sphere's tick (keyed earth.hill_sphere), then Take me there, in his
// words approved Dec 19, 14:06; the page's wiring for a card's row named
// by its address key, a card kept clear of an open box, and the list
// opened during a card landing on its row.
// Updated December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615): Show
// me around is drawn by showWaysHtml, in its own block at the top.
// Updated December 28, 2026, later, with Anthropic's Claude Opus 5.6 (L-615,
// COORD_L615_repairs_brief_20261228.md): the card that waits for the box to
// be closed, and its words, the Hill Sphere's and the comet's as approved
// that day; a card gives up the title's place before an open box's; the
// guide's last button lands at the front page's top.
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }

const EXPECT_PLOTLY = "2.35.2";
const SRC = read("gallery/first_guide.js");
const PLOTLY = require("./fixture_plotly_2_35_2_placement.js");
function load(src) {
  const g = {};
  new Function("window", src + "\n//# sourceURL=first_guide.js")(g);
  return g.GalleryGuide;
}

// The words, as the brief and Tony's rulings give them
// (documentation/COORD_L527_guide_brief_20261112.md in the orrery).
const WORDS = {
  turn: "This is the inner solar system today, seen from above. Drag with one finger to turn it.",
  earth: "Find our home planet: tap Earth, the blue dot in the ring.",
  menu: "Open the menu, bottom left.",
  centre: "This is the menu. On Earth's row, tap Center on Earth to fly in.",
  // L-578 push 7, Tony's "Yes, build it with those words" (Dec 13).
  views: "These three buttons show Earth three ways: World, Measured and Everything. Tap Measured.",
  // L-597, Tony's "Approved" (Dec 19, 14:06).
  // L-615, Tony's approval of Dec 28, 2026, 21:08: this one, close and comet.
  hill: "Now tick Earth's Hill Sphere: about as far out as Earth's gravity can hold a moon.",
  // L-597, Tony's "Otherwise approved" (Dec 19, 21:56): Go To, a card of
  // its own.
  goto: "Your tick put the buttons away. Now tap GO TO on the same row to see it and read about it.",
  close: "To close a text box, tap the picture beside it.",
  comet: "That's Earth's Hill Sphere. Next, a comet.",
  go: "Take me there",
  halley: "That long orbit is Halley's comet. Tap Halley, in the ring, to see where it is today.",
  end: "That's the orrery: the solar system as it is today, drawn from JPL's (NASA) data, updated every night. Explore on your own, or turn on Tutorial on the front page to see this again.",
  // L-595 (Tony, Dec 18, 2026): the end card's button and its link.
  explore: "Take me where we started",
  stay: "Stay here",
  skip: "Skip the guide",
  theEnd: "The end",
  sideways: "This room works best with your phone upright.",
  upright: "Turn your phone upright to continue.",
};
const EXPECT_SIDEWAYS = "(orientation: landscape) and (max-height: 500px)";
// The front page's way in (Part 3), as the brief gives it: the start
// card's buttons and the Tutorial row (gallery/first_guide.js, FRONT), and
// the served words (Tony, Nov 12, 09:56: "yes").
const FRONT = {
  show: "Show me around",
  // L-578 (Tony's approval of the words, Dec 11, 2026).
  showNote: "Opens the Solar System with a short guided tour.",
  all: "Everything in the orrery",
  allNote: "The full list of every body in the orrery.",
  again: "Explore the solar system",
  tutorial: "Tutorial",
  tutorialOn: "On. The short guide runs the next time you tap Explore the solar system.",
  tutorialOff: "Off. Turn it on to see the short guide again the next time you tap Explore the solar system.",
};
const SERVED = {
  sentence: "An orrery is a model of the solar system that moves.",
  sentence_more: "This one shows the Sun, the planets, moons, comets and spacecraft where they are today, from JPL's (NASA) data, updated every night.",
  title: "Today's solar system",
  description: "Turn it, tap a planet, fly to the Moon.",
  // Tony's phone look of 2026-11-12, evening: its first sentence repeated
  // the new line under the name.
  name_note: "I built this digital orrery for my daughter Paloma, whose name is Spanish for dove.",
};
const LIVE = "interactive.html?exhibit=solar-system";

// A storage that keeps, one that keeps nothing, one that throws.
function store(init) {
  const m = Object.assign({}, init || {});
  return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); },
           removeItem: (k) => { delete m[k]; }, _m: m };
}
const THROWS = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };

// A seeded random number, so a failure repeats.
function rng(seed) {
  let s = seed >>> 0;
  return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function cases(G) {
  const f = [];
  const eq = (got, want, what) => { if (got !== want) { f.push(what + ": got " + JSON.stringify(got) + ", wanted " + JSON.stringify(want)); } };

  // ---- the steps, in order, each ended only by its own action ----
  eq(G.STEPS.map((s) => s.id).join(","), "turn,earth,menu,centre,views,hill,goto,close,comet,halley,end", "the cards in order");
  const g = G.create();
  eq(g.card().id, "turn", "the guide opens on step 1");
  eq(G.label(g.card()), "Step 1 of 5", "step 1's label");
  eq(G.dots(g.card()), 1, "step 1 lights one dot");
  eq(g.signal("box", "earth"), false, "step 1: Earth's box is not a turn");
  eq(g.signal("drawer", null, true), false, "step 1: the menu is not a turn");
  eq(g.card().id, "turn", "step 1 stays after something else, and does not repeat");
  eq(g.signal("turn"), true, "step 1 ends on a turn");
  eq(g.card().id, "earth", "then step 2");
  eq(g.signal("box", "mars"), false, "step 2: Mars's box is not Earth's");
  eq(g.signal("turn"), false, "step 2: another turn does nothing");
  eq(g.signal("box", "earth"), true, "step 2 ends when Earth's box opens");
  eq(g.card().id, "menu", "then the menu");
  eq(G.label(g.card()), "Step 3 of 5", "the menu's label");
  eq(g.signal("drawer", null, false), false, "the menu closing is not opening it");
  eq(g.signal("drawer", null, true), true, "the menu card ends when it opens");
  eq(g.signal("centre", "jupiter"), false, "Center on Jupiter is not Center on Earth");
  eq(g.signal("centre", "earth"), true, "Center on Earth ends its card");
  // L-578 push 7: the views card, step 4, ended by a view other than World;
  // first since L-597 (Tony's order of Dec 19).
  eq(g.card().id, "views", "then the views card, step 4's first");
  eq(G.label(g.card()), "Step 4 of 5", "the views card is step 4");
  eq(g.signal("view", "world", false), false, "World, the view already shown, does not end it");
  eq(g.signal("tick", "earth.hill_sphere", true), false, "a tick does not end the views card");
  eq(g.signal("view", "measured", true), true, "Measured ends the views card");
  eq(G.doneBy(G.STEPS[4], { viewed: true }), true, "a view other than World already shown");
  eq(G.doneBy(G.STEPS[4], { viewed: false }), false, "World still shown: the views card waits");
  // L-597: the Hill Sphere's tick, named by its address key.
  eq(g.card().id, "hill", "then the Hill Sphere's card");
  eq(G.label(g.card()), "Step 4 of 5", "the Hill Sphere's tick is still step 4");
  eq(g.card().row, "earth.hill_sphere", "its card points at the Hill Sphere's row");
  eq(g.signal("tick", "earth.hill_sphere", false), false, "the Hill Sphere unticked is not ticked");
  eq(g.signal("tick", "moon", true), false, "the Moon ticked is not the Hill Sphere");
  eq(g.signal("view", "everything", true), false, "a view does not end the Hill Sphere's card");
  eq(g.signal("tick", "earth.hill_sphere", true), true, "the Hill Sphere ticked ends its card");
  // L-597: Go To on the same row, its own card, ended by the row's box.
  eq(g.card().id, "goto", "then the Go To card");
  eq(G.label(g.card()), "Step 4 of 5", "Go To is still step 4");
  eq(g.card().row, "earth.hill_sphere", "the Go To card points at the Hill Sphere's row");
  eq(g.signal("tick", "earth.hill_sphere", true), false, "another tick does not end the Go To card");
  eq(g.signal("box", "earth"), false, "Earth's box is not the Hill Sphere's");
  eq(g.signal("box", "earth.hill_sphere"), true, "the Hill Sphere's box ends the Go To card");
  eq(G.doneBy(G.STEPS[6], { box: "earth.hill_sphere" }), true, "the Hill Sphere's box already open");
  eq(G.doneBy(G.STEPS[6], { box: null }), false, "no box: the Go To card waits");
  // L-615: a card that waits for that box to be closed, however it closes.
  eq(g.card().id, "close", "then the card for closing the box");
  eq(G.label(g.card()), "Step 4 of 5", "closing the box is still step 4");
  eq(g.card().place, "box", "its card keeps clear of the box");
  eq(g.signal("box", "earth"), false, "another box opened does not end it");
  eq(g.signal("go"), false, "nor does Take me there, not on it");
  eq(g.settle({ box: "earth.hill_sphere", ticked: {} }), 0, "the box still open: it waits");
  eq(g.signal("closed"), true, "the box closed ends it");
  eq(G.doneBy(G.STEPS[7], { box: null }), true, "the box already closed");
  eq(g.card().id, "comet", "then step 4's Take me there card");
  eq(g.card().sight, "earth.hill_sphere", "which keeps clear of the sphere");
  eq(G.label(g.card()), "Step 4 of 5", "Take me there is still step 4");
  eq(g.card().button, "go", "Take me there has its button");
  eq(g.signal("box", "halley"), false, "Halley's box before Take me there does nothing");
  eq(g.signal("go"), true, "Take me there ends it");
  eq(G.label(g.card()), "Step 5 of 5", "Halley is step 5, a step of its own");
  eq(G.dots(g.card()), 5, "Halley lights all five dots");
  eq(g.signal("box", "earth"), false, "Halley's card: Earth's box does nothing");
  eq(g.signal("box", "halley"), true, "Halley's box ends step 5");
  eq(g.card().id, "end", "then the end card");
  eq(G.label(g.card()), "The end", "the end card's label");
  eq(G.dots(g.card()), 5, "the end card lights all five dots");
  eq(g.signal("explore"), true, "Take me where we started ends the guide");
  eq(g.finished(), true, "and it is finished");
  eq(g.card(), null, "no card after the end");

  // ---- a card whose action is already done moves on ----
  const s = G.create();
  s.signal("turn");
  eq(s.settle({ box: "earth", drawer: true, mid: "sun", ticked: {} }), 2, "Earth's box and the menu already open: two cards passed");
  eq(s.card().id, "centre", "and the card is Center on Earth");
  eq(s.settle({ box: null, drawer: false, mid: "sun", ticked: { "earth.hill_sphere": true } }), 0, "not centred: nothing passed");
  eq(G.doneBy(G.STEPS[0], { box: "earth", drawer: true, mid: "earth", ticked: { "earth.hill_sphere": true } }), false, "a turn is never already done");
  eq(G.doneBy(G.STEPS[5], { ticked: { "earth.hill_sphere": true } }), true, "the Hill Sphere already ticked");
  eq(G.doneBy(G.STEPS[5], { ticked: { moon: true } }), false, "the Moon ticked: the Hill Sphere's card waits");
  const n = G.create(); n.next();
  eq(n.card().id, "earth", "next() passes one card");

  // ---- the setting ----
  eq(G.KEY, "paloma_orrery_guide", "the setting's key");
  eq(G.read(store()), null, "no setting yet reads as none");
  eq(G.isOn(null), true, "none counts as on");
  eq(G.isOn("off"), false, "off is off");
  eq(G.read(store({ paloma_orrery_guide: "off" })), "off", "off reads off");
  eq(G.read(store({ paloma_orrery_guide: "maybe" })), null, "a value it did not write reads as none");
  eq(G.read(store({ paloma_orrery_info_hint_seen: "yes" })), null, "the old i note's key does not count");
  eq(G.read(THROWS), null, "a storage that throws reads as none");
  eq(G.read(null), null, "no storage reads as none");
  const st = store();
  eq(G.write(st, "off"), true, "writing off");
  eq(st._m.paloma_orrery_guide, "off", "off is kept");
  eq(G.write(st, "yes"), false, "a value other than on or off is refused");
  eq(G.write(THROWS, "off"), false, "a storage that throws keeps nothing, and says so");

  // ---- whether it runs ----
  const run = (q, v) => G.shouldRun(q, v);
  eq(run("?exhibit=solar-system", null), true, "the plain opening, no setting yet: runs");
  eq(run("", null), true, "no exhibit named is the Solar System room: runs");
  eq(run("?exhibit=solar-system", "on"), true, "the setting on: runs");
  eq(run("?exhibit=solar-system", "off"), false, "the setting off: does not run");
  eq(run("?exhibit=solar-system&guide=1", "off"), true, "?guide=1 runs whatever the setting");
  eq(run("?exhibit=solar-system&guide=0", "on"), false, "?guide=0 never runs");
  eq(run("?exhibit=solar-system&show=earth,moon", "on"), false, "a shared link's rows: no guide");
  eq(run("?exhibit=solar-system&at=2026-11-08T21:14Z", "on"), false, "a shared link's minute: no guide");
  eq(run("?exhibit=solar-system&show=earth&guide=1", "on"), false, "a shared link with guide=1: still no guide");
  eq(run("?exhibit=earth", "on"), false, "?exhibit=earth (a scene inside the room): no guide");
  eq(run("?exhibit=sun", "on"), false, "?exhibit=sun: no guide");
  // L-578, finding A: a world's row on the front page, or the list.
  eq(run("?centre=mars", null), false, "a world's link (?centre=mars), no setting yet: no guide");
  eq(run("?exhibit=solar-system&centre=pluto_barycenter", "on"), false, "a centre with the setting on: no guide");
  eq(run("?open=belt", null), false, "the list at a group (?open=belt): no guide");
  eq(run("?exhibit=solar-system&open=list&guide=1", "on"), false, "the list, even with guide=1: no guide");
  // L-578 push 4: every line of the front page opens a scene (scene=).
  eq(run("?scene=jupiter", null), false, "a front-page line's scene (?scene=jupiter), no setting yet: no guide");
  eq(run("?exhibit=solar-system&scene=tno&guide=1", "on"), false, "a scene, even with guide=1: no guide");
  eq(run("?exhibit=solar-system&freeze=1&guide=1", "off"), true, "a Mode 5 knob beside ?guide=1 still runs");
  eq(G.withoutGuide("?exhibit=solar-system&guide=1&freeze=1"), "?exhibit=solar-system&freeze=1", "guide= leaves the address, the rest stays");
  eq(G.withoutGuide("?guide=0"), "", "guide= alone leaves an empty address");
  eq(G.withoutGuide("?exhibit=solar-system"), "?exhibit=solar-system", "an address without guide= is left as it is");

  // ---- step 1's turn ----
  const cam = (x, y, z) => ({ eye: { x: x, y: y, z: z }, center: { x: 0, y: 0, z: 0 } });
  eq(G.turned(cam(0, 0, 2), cam(0, 0, 2), 5), false, "no move is no turn");
  eq(G.turned(cam(0, 0, 2), cam(0, 0, 3), 5), false, "a zoom alone is no turn");
  eq(G.turned(cam(0, 0.05, 2), cam(0, 0.1, 2), 5), false, "a nudge under 5 degrees is no turn");
  eq(G.turned(cam(0, 0, 2), cam(0.5, 0, 2), 5), true, "14 degrees is a turn");
  eq(G.turned(null, cam(1, 0, 0), 5), false, "no camera yet is no turn");

  // ---- the ring's sum, against Plotly 2.35.2's own ----
  const ident = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const centre = G.screenOf({ model: ident, view: ident, projection: ident }, [1, 1, 1], [0, 0, 0], 400, 300);
  eq(centre && centre.x + "," + centre.y, "200,150", "the origin with no camera sits in the box's middle");
  const behind = ident.slice(); behind[15] = -1;
  eq(G.screenOf({ model: ident, view: ident, projection: behind }, [1, 1, 1], [0, 0, 0], 400, 300), null, "a point behind the camera: no ring");
  eq(G.screenOf(null, [1, 1, 1], [0, 0, 0], 400, 300), null, "no camera: no ring");
  const r = rng(527);
  let worst = 0, compared = 0, bad = 0;
  for (let i = 0; i < 2000; i++) {
    const m = () => Array.from({ length: 16 }, () => r() * 4 - 2);
    const cp = { model: m(), view: m(), projection: m() };
    const ds = [r() * 2 + 0.01, r() * 2 + 0.01, r() * 2 + 0.01];
    const pt = [r() * 80 - 40, r() * 80 - 40, r() * 20 - 10];
    const w = 300 + r() * 600, h = 300 + r() * 600;
    const theirs = PLOTLY.place(cp, ds, pt, w, h);
    const ours = G.screenOf(cp, ds, pt, w, h);
    if (!(theirs.w > 0)) { if (ours !== null) { bad += 1; } continue; }
    compared += 1;
    if (!ours) { bad += 1; continue; }
    const d = Math.hypot(ours.x - theirs.x, ours.y - theirs.y) / Math.max(1, Math.hypot(theirs.x, theirs.y));
    worst = Math.max(worst, d);
  }
  if (bad || worst > 1e-9) {
    f.push("the ring's sum disagrees with Plotly " + PLOTLY.VERSION + "'s own placement: " + bad +
           " cases differ in kind, the worst relative distance " + worst.toExponential(2));
  }
  cases.ringCompared = compared;
  eq(G.inBox([0, 0, 0], [[-1, 1], [-1, 1], [-1, 1]]), true, "a point in the box");
  eq(G.inBox([2, 0, 0], [[-1, 1], [-1, 1], [-1, 1]]), false, "a point outside the box: no ring");

  // ---- where a card goes: never over its target ----
  const card = { w: 358, h: 110 };
  const up = { w: 390, h: 780 };
  const upBlock = [
    { left: 120, top: 8, right: 270, bottom: 60 },     // the title
    { left: 300, top: 8, right: 382, bottom: 120 },    // the arrow cross
    { left: 0, top: 700, right: 390, bottom: 760 },    // the frame row
    { left: 8, top: 730, right: 150, bottom: 772 },    // the menu button
  ];
  const ringAt = (x, y) => ({ left: x - 28, top: y - 28, right: x + 28, bottom: y + 28 });
  const fits = (p, sz, tgt, blk) => {
    const rr = { left: p.left, top: p.top, right: p.left + sz.w, bottom: p.top + sz.h };
    return !G.overlaps(rr, tgt) && !blk.some((b) => G.overlaps(rr, b));
  };
  let p = G.place(up, card, upBlock, null, "top");
  eq(p.at === "top" && p.top >= 128 && fits(p, card, null, upBlock), true, "step 1 upright: at the top, under the arrow cross");
  p = G.place(up, card, upBlock, ringAt(200, 200), "away");
  eq(p.at === "bottom" && fits(p, card, ringAt(200, 200), upBlock), true, "a ring in the top half: the card in the bottom half");
  p = G.place(up, card, upBlock, ringAt(200, 520), "away");
  eq(p.at === "top" && fits(p, card, ringAt(200, 520), upBlock), true, "a ring in the bottom half: the card at the top");
  p = G.place(up, card, upBlock, upBlock[3], "menu");
  eq(p.at === "bottom" && p.top + card.h <= 692 && fits(p, card, upBlock[3], upBlock), true, "the menu card: just above the frame row and the menu button");
  const drawer = { left: 0, top: 470, right: 390, bottom: 780 };
  p = G.place(up, card, upBlock.slice(0, 2).concat([drawer]), { left: 0, top: 520, right: 390, bottom: 564 }, "drawer");
  eq(p.at === "bottom" && p.top + card.h <= 462, true, "a row card: just above the open menu");
  const inTheWay = { left: 100, top: 140, right: 300, bottom: 190 };
  p = G.place(up, card, upBlock, inTheWay, "top");
  eq(p.at === "bottom" && fits(p, card, inTheWay, upBlock), true, "a target where the first place would be: the card takes the other");
  const side = { w: 844, h: 340 };
  const sideCard = { w: 320, h: 96 };
  const sideBlock = [
    { left: 300, top: 6, right: 540, bottom: 40 },     // the title
    { left: 760, top: 6, right: 836, bottom: 150 },    // the zoom buttons
    { left: 0, top: 290, right: 844, bottom: 336 },    // the frame row
  ];
  p = G.place(side, sideCard, sideBlock, ringAt(420, 120), "away");
  eq(p.left + sideCard.w <= 828 && fits(p, sideCard, ringAt(420, 120), sideBlock), true, "sideways: at the right, clear of the ring and the buttons");
  const sideDrawer = { left: 0, top: 204, right: 844, bottom: 340 };
  p = G.place(side, sideCard, sideBlock.slice(0, 2).concat([sideDrawer]), { left: 0, top: 230, right: 844, bottom: 274 }, "drawer");
  eq(p.top + sideCard.h <= 196, true, "sideways, a row card: above the open menu");
  // Sideways, the zoom buttons and the arrow cross fill the right side
  // above the open menu (measured in the walk, 2026-11-12): the card
  // takes the left side, still above the menu and on screen.
  const tallButtons = { left: 760, top: 6, right: 836, bottom: 200 };
  p = G.place(side, sideCard, [sideBlock[0], tallButtons, sideDrawer], null, "drawer");
  eq(p.at === "bottom left" && p.left === 16 && p.top >= 0 && p.top + sideCard.h <= 196, true,
     "sideways, the right side full: the card at the left, above the open menu (" + p.at + ", " + p.left + ", " + p.top + ")");

  // A sideways phone, 667 x 375, its picture 315 px tall, as measured in
  // the walk: the title, the zoom buttons at the left, the frame row 90 px
  // tall across the bottom, the menu button. No place clears the frame row,
  // so the card gives it up, never the ring (Halley's, in the middle).
  const small = { w: 667, h: 315 }, smallCard = { w: 267, h: 120 };
  const smallBlock = [
    { left: 270, top: 7, right: 397, bottom: 54 },
    { left: 12, top: 12, right: 156, bottom: 256 },
    { left: 10, top: 177, right: 657, bottom: 267, soft: true },
    { left: 12, top: 268, right: 116, bottom: 303 },
  ];
  const halleyRing = { left: 315, top: 139, right: 371, bottom: 195 };
  p = G.place(small, smallCard, smallBlock, halleyRing, "away");
  eq(p.ok === true && fits(p, smallCard, halleyRing, smallBlock.filter((b) => !b.soft)), true,
     "a sideways phone, nothing clears the frame row: the card gives up the frame row, not the ring (" + p.at + ")");
  p = G.place(up, card, upBlock.concat([{ left: 0, top: 690, right: 390, bottom: 700, soft: true }]), null, "top");
  eq(p.ok === true && fits(p, card, null, upBlock.concat([{ left: 0, top: 690, right: 390, bottom: 700 }])), true,
     "with room for it, a card clears the soft blockers too");
  // L-615, at 375 x 667 as measured Dec 28, 2026: the Hill Sphere's card,
  // the open menu, the title, and the crust's box between them. The card
  // gives up the title's place, never the box's while the title's is free.
  const phone = { w: 375, h: 604 }, hillCard = { w: 343, h: 131 };
  const title = { left: 73, top: 14, right: 202, bottom: 66, soft: 2 };
  const crust = { left: 85, top: 161, right: 290, bottom: 456, soft: 3 };
  const list = { left: 0, top: 362, right: 375, bottom: 604 };
  p = G.place(phone, hillCard, [title, crust, list], { left: 0, top: 517, right: 375, bottom: 642 }, "drawer");
  eq(p.ok === true && fits(p, hillCard, null, [crust, list]), true,
     "the smaller phone: the card over the title, not over the open box (" + p.at + ", " + p.top + ")");
  p = G.place(phone, { w: 343, h: 170 }, [title, crust, list], { left: 0, top: 517, right: 375, bottom: 642 }, "drawer");
  eq(p.ok === true && fits(p, { w: 343, h: 170 }, null, [list]), true, "no place clear of the box: the box gives way last (" + p.at + ")");

  // ---- the words, each as ruled ----
  Object.keys(WORDS).forEach(function (k) { eq(G.WORDS[k], WORDS[k], "the words \"" + k + "\""); });
  eq(G.WORDS.stepOf(2), "Step 2 of 5", "the step label");
  eq(G.COUNTED, 5, "five steps counted, five dots");
  eq(G.SIDEWAYS, EXPECT_SIDEWAYS, "the test for a phone held sideways");

  // ---- Take me there: Halley's orbit seen face-on ----
  // A Halley-like orbit, drawn as the room draws one: a = 17.8, e = 0.967,
  // tilted 162 degrees (it goes round the other way), turned 59 and 112
  // degrees. Made here only to test the sums, not to print.
  const A = 17.8, E = 0.967, B = A * Math.sqrt(1 - E * E);
  const rad = Math.PI / 180;
  function rot(v, ax, t) {
    const c = Math.cos(t), s = Math.sin(t);
    if (ax === "x") { return [v[0], c * v[1] - s * v[2], s * v[1] + c * v[2]]; }
    return [c * v[0] - s * v[1], s * v[0] + c * v[1], v[2]];
  }
  function toSky(v) { return rot(rot(rot(v, "z", 112 * rad), "x", 162 * rad), "z", 59 * rad); }
  const orbitPts = [];
  for (let i = 0; i <= 360; i++) {
    const M = i * rad, Ecc = (function () { let x = M; for (let j = 0; j < 60; j++) { x = x - (x - E * Math.sin(x) - M) / (1 - E * Math.cos(x)); } return x; })();
    orbitPts.push(toSky([A * (Math.cos(Ecc) - E), B * Math.sin(Ecc), 0]));
  }
  const trueN = toSky([0, 0, 1]), north = trueN[2] < 0 ? trueN.map((x) => -x) : trueN;
  const aph = toSky([-1, 0, 0]);
  const face = G.faceOn ? G.faceOn(orbitPts) : null;
  const dotv = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const near = (a, b, tol) => Math.abs(a - b) <= tol;
  eq(!!face, true, "the face of a drawn orbit");
  if (face) {
    eq(dotv(face.normal, north) > 0.99999, true, "seen straight down on the orbit's plane, from the north (cos " + dotv(face.normal, north).toFixed(6) + ")");
    eq(dotv(face.up, aph) > 0.9999, true, "the long axis up the screen, the far end at the top (cos " + dotv(face.up, aph).toFixed(6) + ")");
    eq(near(face.halfLong, A, 0.01) && near(face.halfAcross, B, 0.05), true,
       "the orbit's half-lengths " + face.halfLong.toFixed(3) + " and " + face.halfAcross.toFixed(3) + ", for " + A + " and " + B.toFixed(3));
    eq(near(dotv(face.mid, face.up), A * E, 0.01), true, "the middle of the orbit, a times e from the Sun toward the far end");
    // The camera, through a perspective of the room's kind: the orbit's
    // long axis from FACE_FIT.at - long/2 to at + long/2 of the height.
    const span = 85.54, scale = { mid: [0, 0, 0], k: [1 / span, 1 / span, 1 / span] };
    const f5 = 1 / Math.tan(Math.PI / 8), f0 = f5 * (680 / 390);
    const cam = G.cameraFor(face, scale, f5, f0);
    eq(!!cam, true, "a camera for the face");
    if (cam) {
      const e = [cam.eye.x, cam.eye.y, cam.eye.z], c = [cam.center.x, cam.center.y, cam.center.z];
      const fw = (function () { const d = [c[0] - e[0], c[1] - e[1], c[2] - e[2]]; const l = Math.sqrt(dotv(d, d)); return d.map((x) => x / l); })();
      const up = [cam.up.x, cam.up.y, cam.up.z];
      const right = [fw[1] * up[2] - fw[2] * up[1], fw[2] * up[0] - fw[0] * up[2], fw[0] * up[1] - fw[1] * up[0]];
      let top = 1, bottom = -1, wide = 0;
      orbitPts.forEach(function (q) {
        const r = [q[0] / span - e[0], q[1] / span - e[1], q[2] / span - e[2]], z = dotv(r, fw);
        const y = dotv(r, up) * f5 / z, x = dotv(r, right) * f0 / z;
        top = Math.min(top, (1 - y) / 2); bottom = Math.max(bottom, (1 - y) / 2); wide = Math.max(wide, Math.abs(x));
      });
      const F = G.FACE_FIT;
      eq(near(top, F.at - F.long / 2, 0.002) && near(bottom, F.at + F.long / 2, 0.002) && wide <= F.across,
         true, "the orbit drawn from " + top.toFixed(3) + " to " + bottom.toFixed(3) + " of the height, " +
         wide.toFixed(3) + " of the half-width at most");
    }
  }
  eq(G.faceOn ? G.faceOn([[1, 0, 0], [2, 0, 0]]) : 0, null, "two points have no face");

  // ---- the i note's mark, cleared by the Tutorial switch ----
  eq(G.NOTE_KEY, "paloma_orrery_info_hint_seen", "the i note's key");
  const noteStore = store({ paloma_orrery_info_hint_seen: "yes", paloma_orrery_guide: "on" });
  eq(G.clearNote(noteStore), true, "the mark cleared");
  eq(noteStore.getItem("paloma_orrery_info_hint_seen"), null, "and the note shows again");
  eq(noteStore.getItem("paloma_orrery_guide"), "on", "the setting untouched");
  eq(G.clearNote(THROWS), false, "a storage that throws: nothing cleared, nothing thrown");

  // ---- the front page's way in ----
  Object.keys(FRONT).forEach(function (k) { eq(G.FRONT && G.FRONT[k], FRONT[k], "the front page's words \"" + k + "\""); });
  eq(G.frontView(null), "first", "no choice yet: the two ways in");
  eq(G.frontView("on"), "returning", "Show me around chosen: the one button");
  eq(G.frontView("off"), "returning", "the guide skipped or the switch off: the one button");
  eq(G.keeps("show"), "on", "Show me around keeps on");
  eq(G.keeps("all"), null, "Everything in the orrery keeps nothing");
  eq(G.keeps("again"), null, "the returning button keeps nothing");
  eq(G.roomAddress(LIVE, "show", null), LIVE + "&guide=1", "Show me around's address");
  eq(G.roomAddress(LIVE, "all", null), LIVE + "&open=list&guide=0", "Everything in the orrery's address: the list, no guide");
  // Every way, every setting: the room does what the front page offered,
  // and the address it keeps carries no guide.
  [null, "on", "off"].forEach(function (value) {
    [["show", true], ["all", false], ["again", G.isOn(value)]].forEach(function (w) {
      const at = G.roomAddress(LIVE, w[0], value);
      const search = at.slice(at.indexOf("?"));
      eq(G.shouldRun(search, value), w[1], "the room from " + w[0] + " with the setting " + value);
      eq(G.shouldRun(search, null), w[1], "the room from " + w[0] + " in a browser that keeps nothing (" + value + " on the front page)");
      eq(G.withoutGuide(search), w[0] === "all" ? "?exhibit=solar-system&open=list" : "?exhibit=solar-system",
         "the room's address after " + w[0]);
    });
  });
  return f;
}

// The front page: the served words, the start card's title, and its
// wiring to the file. front is index.html's text, cfg and meta the served
// gallery_config.json and gallery_metadata.json.
function frontFails(front, cfg, meta) {
  const f = [];
  if (cfg.sentence !== SERVED.sentence) { f.push("the first line under the name (gallery_config.json \"sentence\") is " + JSON.stringify(cfg.sentence)); }
  if (cfg.name_note !== SERVED.name_note) { f.push("the line about Paloma (\"name_note\") is " + JSON.stringify(cfg.name_note)); }
  if (cfg.sentence_more !== SERVED.sentence_more) { f.push("the second line under the name (\"sentence_more\") is " + JSON.stringify(cfg.sentence_more)); }
  const card = (meta.visualizations || []).filter((v) => v.id === "solar_system")[0] || {};
  if (card.title !== SERVED.title) { f.push("the start card's served title is " + JSON.stringify(card.title)); }
  if (card.description !== SERVED.description) { f.push("the start card's sentence is " + JSON.stringify(card.description)); }
  const fb = front.match(/var LOBBY_DEFAULT_SENTENCE = '((?:[^'\\]|\\.)*)';/);
  if (!fb || fb[1] !== SERVED.sentence) { f.push("the first line's words when the config cannot be read are not the served ones"); }
  if (front.indexOf("'This one shows the Sun, the planets, moons, comets and ' +\n            'spacecraft where they are today, from JPL\\'s (NASA) data, updated every night.'") < 0) {
    f.push("the second line's words when the config cannot be read are not the served ones");
  }
  const fn = (name) => bodyOf(front, name);
  const need = [
    ["loads the file", '<script src="gallery/first_guide.js"></script>', ""],
    ["the top block asks the file what to offer", "G.frontView(guideValue()) !== 'first'", "showWaysHtml"],
    ["and so does the bottom one", "G.frontView(guideValue()) !== 'first'", "startWaysHtml"],
    ["a first visit: Show me around", "escapeHtml(G.FRONT.show)", "showWaysHtml"],
    ["a first visit: the tour's note", "escapeHtml(G.FRONT.showNote)", "showWaysHtml"],
    ["the top block drawn from the setting", "top.innerHTML = showWaysHtml();", "guideViewsRefresh"],
    ["both visits: Everything in the orrery", "escapeHtml(G.FRONT.all)", "startWaysHtml"],
    ["and its line", "escapeHtml(G.FRONT.allNote)", "startWaysHtml"],
    ["the Tutorial row hidden on a first visit", "box.hidden = G.frontView(guideValue()) === 'first';", "guideViewsRefresh"],
    ["a returning visit: the one button", "escapeHtml(G.FRONT.again)", "startWaysHtml"],
    ["a way in keeps its choice", "var kept = G.keeps(way);", "startGo"],
    ["a way in carries the choice in the address", "G.roomAddress(item.live, way, guideValue())", "startGo"],
    ["the setting read with the file's reader", "G.read(guideStore())", "guideValue"],
    ["the setting written with the file's writer", "G.write(guideStore(), value);", "guideKeep"],
    ["the switch drawn from the setting", "var on = G.isOn(guideValue());", "guideViewsRefresh"],
    ["the switch's lines", "line.textContent = on ? G.FRONT.tutorialOn : G.FRONT.tutorialOff;", "guideViewsRefresh"],
    ["the card's ways drawn from the setting", "ways.innerHTML = startWaysHtml();", "guideViewsRefresh"],
    ["drawn again when Back shows the page", "window.addEventListener('pageshow', guideViewsRefresh);", ""],
    // L-595: back from the guide's last card, at the top of the page (L-615).
    ["a page the browser kept lands at the top", "if (ev.persisted && startAsk()) startLand();", ""],
    ["a page loaded lands at the top", "if (startAsk()) startLand();", "renderLobby"],
    ["the landing is the page's top", "document.getElementById('vizContainer').scrollTop = 0;", "startLand"],
    ["the switch turns the setting", "guideKeep(turnOn ? 'on' : 'off');", "renderLobby"],
    ["the switch turned on clears the i note's mark", "if (turnOn) G.clearNote(guideStore());", "renderLobby"],
    ["the two served lines", "escapeHtml(cfgMore || LOBBY_DEFAULT_MORE)", "renderLobby"],
  ];
  need.forEach(function (n) {
    const where = n[2] ? fn(n[2]) : front;
    if (!where) { f.push("the front page: function " + n[2] + " not found"); return; }
    if (where.indexOf(n[1]) < 0) { f.push("the front page: " + n[0] + " (" + n[1] + (n[2] ? ", in " + n[2] : "") + ") not found"); }
  });
  // The order since L-615 (Tony, Dec 27, 2026): the line about Paloma, a
  // first visit's Show me around, the lineup ("What to expect inside" is
  // drawn within it) down to the Spacecraft line, the ways in, the Tutorial
  // row, then Sources; no Featured on the lobby. The page as drawn, part by
  // part, is smoke_front_page.js's.
  const lobby = fn("renderLobby");
  const a = lobby.indexOf("var cfgNote"), d = lobby.indexOf("showWaysHtml()"),
        l = lobby.indexOf("lobbyLineupHtml()"), b = lobby.indexOf("startWaysHtml()"),
        c = lobby.indexOf("html += tutorialHtml();"), e = lobby.indexOf("lobbySourcesHtml()");
  if (!(a >= 0 && d > a && l > d && b > l && c > b && e > c)) {
    f.push("the front page: not the line about Paloma, Show me around, the lineup, the ways in, the Tutorial row, then Sources");
  }
  if (lobby.indexOf("Featured") >= 0 && lobby.indexOf("lobby-heading\">Featured") >= 0) {
    f.push("the front page: Featured is back on the lobby");
  }
  return f;
}
// From "function <name>(" to the next named function, at any indent.
function bodyOf(page, name) {
  const m = new RegExp("\\n[ \\t]*(async )?function " + name + "\\(").exec(page);
  if (!m) { return ""; }
  const from = m.index + m[0].length;
  const next = page.slice(from).search(/\n[ \t]*(async )?function [A-Za-z_]+\(/);
  return next < 0 ? page.slice(m.index) : page.slice(m.index, from + next);
}

// The page's Plotly against the version the ring's sum was read from.
function plotlyVersionFails(page, G) {
  const f = [];
  const m = page.match(/<script src="https:\/\/cdn\.plot\.ly\/plotly-([0-9.]+)\.min\.js"/);
  const got = m ? m[1] : "(no Plotly script line found)";
  if (got !== EXPECT_PLOTLY || G.PLOTLY_VERSION !== EXPECT_PLOTLY || PLOTLY.VERSION !== EXPECT_PLOTLY) {
    f.push("Plotly: the page loads " + got + "; the ring's sum was read and checked against " +
           EXPECT_PLOTLY + " (gallery/first_guide.js says " + G.PLOTLY_VERSION + ", the copied code " +
           PLOTLY.VERSION + "). Read the new version's src/plots/gl3d/project.js and scene.js, copy " +
           "them into a new fixture, and hold the ring to it before moving the script line.");
  }
  return f;
}

// The room's sideways line: shown by the page's CSS under the file's own
// sideways test, in the room only, letting every touch through, with the
// file's words; hidden otherwise.
function uprightFails(page, G) {
  const f = [];
  const line = page.match(/<div class="upright-line" id="upright-line"[^>]*>([^<]*)<\/div>/);
  if (!line) { f.push("the sideways line: no #upright-line on the page"); }
  else if (line[1] !== G.WORDS.sideways) {
    f.push("the sideways line says " + JSON.stringify(line[1]) + "; the ruled words are " + JSON.stringify(G.WORDS.sideways));
  }
  if (page.indexOf(".upright-line { display: none; }") < 0) { f.push("the sideways line: not hidden upright"); }
  const at = page.indexOf("@media " + G.SIDEWAYS + " {\n            body.sun-exhibit .upright-line {");
  if (at < 0) { f.push("the sideways line: not shown under the file's sideways test (" + G.SIDEWAYS + ") in the room"); }
  else {
    const rule = page.slice(at, page.indexOf("}", at + 60));
    if (rule.indexOf("display: block;") < 0) { f.push("the sideways line: its sideways rule does not show it"); }
    if (rule.indexOf("pointer-events: none;") < 0) { f.push("the sideways line: it would take the picture's touches"); }
    // Tony's phone look of 2026-11-12, 15:55: the cards' yellow.
    if (rule.indexOf("background: var(--accent); color: var(--bg-deep);") < 0) {
      f.push("the sideways line: not in the cards' yellow (background var(--accent), text var(--bg-deep))");
    }
  }
  return f;
}

// ---- self-test: break the real file (the list below), and plant another Plotly ----
const breaks = [
  ["any signal moves the guide on", "if (!ends(g.card(), signal, key, on)) { return false; }", ""],
  ["a card's key not checked", "if (card.key && card.key !== key) { return false; }", ""],
  ["a view already shown not counted (push 7)", 'if (card.wait === "view") { return snap.viewed === true; }', ""],
  ["a closing menu or an untick counts", 'if ((signal === "drawer" || signal === "tick" || signal === "view") && on !== true) { return false; }', ""],
  ["a box already closed not counted (L-615)", 'if (card.wait === "closed") { return snap.box === null; }', ""],
  ["an open box gives way with the frame row, as before L-615", "return Number(b.soft || 0) !== tier;", "return !b.soft;"],
  ["none counts as off", 'function isOn(value) { return value !== "off"; }', 'function isOn(value) { return value === "on"; }'],
  ["a shared link runs it", 'return ex === "solar-system" && !p.has("show") && !p.has("at") &&', 'return ex === "solar-system" &&'],
  ["a world's link runs it (finding A)", '!p.has("centre") && !p.has("open") && !p.has("scene");', '!p.has("open") && !p.has("scene");'],
  ["the list's link runs it", '!p.has("centre") && !p.has("open") && !p.has("scene");', '!p.has("centre") && !p.has("scene");'],
  ["a front-page line's scene runs it (push 4)", '!p.has("centre") && !p.has("open") && !p.has("scene");', '!p.has("centre") && !p.has("open");'],
  ["Everything opens no list", 'if (how === "all") { p.set("open", "list"); }', ""],
  ["the ring's sum without the perspective divide",
   "return { x: (0.5 + 0.5 * p[0] / p[3]) * width, y: (0.5 - 0.5 * p[1] / p[3]) * height };",
   "return { x: (0.5 + 0.5 * p[0]) * width, y: (0.5 - 0.5 * p[1]) * height };"],
  ["a card placed over its target", "!overlaps(r, target) &&", ""],
  ["a zoom counts as a turn", "return Math.acos(cos) * 180 / Math.PI > minDeg;",
   "return Math.abs(la - lb) > 1e-9 || Math.acos(cos) * 180 / Math.PI > minDeg;"],
  ["a word changed", "Drag with one finger to turn it.", "Drag to turn it."],
  ["the paused card's words changed", 'upright: "Turn your phone upright to continue."', 'upright: "Please rotate."'],
  ["the returning button forgets the setting", '(how === "all" ? false : isOn(value))', '(how === "all" ? false : true)'],
  ["Show me around keeps nothing", 'return how === "show" ? "on" : null;', "return null;"],
  ["a kept choice not seen on the front page", 'return (value === "on" || value === "off") ? "returning" : "first";', 'return "first";'],
  ["a front page word changed", 'again: "Explore the solar system"', 'again: "Explore"'],
  ["the end card's button as before L-595", 'explore: "Take me where we started"', 'explore: "Explore"'],
  ["the end card's link's words changed", 'stay: "Stay here"', 'stay: "Stay"'],
  ["the Tutorial row's line, on, as before L-595", 'runs the next time you tap Explore the solar system."', 'runs the next time you open the Solar System room."'],
  ["the Tutorial row's line, off, as before L-595", 'again the next time you tap Explore the solar system."', 'again the next time you open the Solar System room."'],
  ["Halley's orbit seen from the south", "if (n[2] < 0) { n = [-n[0], -n[1], -n[2]]; }", ""],
  ["the near end at the top", "if (dot(p[i], p[i]) > dot(far, far)) { far = p[i]; }", "if (dot(p[i], p[i]) < dot(far, far)) { far = p[i]; }"],
  ["the orbit's middle not moved up", "var shift = (1 - 2 * FACE_FIT.at) * d / f5;", "var shift = 0;"],
  ["the switch clears nothing", "try { storage.removeItem(NOTE_KEY); return true; }", "try { return true; }"],
];
const selfFails = [];
for (const [name, from, to] of breaks) {
  if (SRC.split(from).length !== 2) { selfFails.push("self-test: cannot find the line to break for \"" + name + "\""); continue; }
  let red = false;
  try { red = cases(load(SRC.replace(from, to))).length > 0; } catch (e) { red = true; }
  if (!red) { selfFails.push("self-test: \"" + name + "\" was not caught"); }
}
const PAGE = read("interactive.html");
const planted = PAGE.replace("plotly-" + EXPECT_PLOTLY + ".min.js", "plotly-2.36.0.min.js");
if (planted === PAGE || plotlyVersionFails(planted, load(SRC)).length === 0) {
  selfFails.push("self-test: a page on Plotly 2.36.0 was not caught");
}
const wrongWords = PAGE.replace(">This room works best with your phone upright.</div>", ">Rotate your phone.</div>");
const wrongTest = PAGE.replace("@media " + EXPECT_SIDEWAYS + " {\n            body.sun-exhibit .upright-line {",
                               "@media (max-width: 1px) {\n            body.sun-exhibit .upright-line {");
if (wrongWords === PAGE || uprightFails(wrongWords, load(SRC)).length === 0) {
  selfFails.push("self-test: a sideways line with other words was not caught");
}
if (wrongTest === PAGE || uprightFails(wrongTest, load(SRC)).length === 0) {
  selfFails.push("self-test: a sideways line under another test was not caught");
}
const wrongColour = PAGE.replace("background: var(--accent); color: var(--bg-deep);\n                font: 500 12px",
                                 "background: rgba(10, 10, 15, 0.8); color: var(--text-primary);\n                font: 500 12px");
if (wrongColour === PAGE || uprightFails(wrongColour, load(SRC)).length === 0) {
  selfFails.push("self-test: a dark sideways line, not the cards' yellow, was not caught");
}
// The front page planted seven ways: the Tutorial row on a first visit,
// the Tutorial row above the ways in, the ways in back above the lineup
// (A3's order, before push 5), the page not drawn again from Back, and
// since L-595 the landing left out two ways, and since L-615 one that
// lands at the ways in, near the foot of the page.
const FRONT_PAGE = read("index.html");
const CFG = JSON.parse(read("gallery/gallery_config.json"));
const META = JSON.parse(read("gallery/gallery_metadata.json"));
const frontPlants = [
  ["the Tutorial row shown on a first visit", FRONT_PAGE.replace("if (G && box) box.hidden = G.frontView(guideValue()) === 'first';", "")],
  ["the Tutorial row above the ways in",
   FRONT_PAGE.replace("            html += tutorialHtml();\n", "").replace("            html += '<div class=\"lobby-ways lobby-ways-low\"",
                      "            html += tutorialHtml();\n            html += '<div class=\"lobby-ways lobby-ways-low\"")],
  ["the ways in above the lineup, as before push 5",
   FRONT_PAGE.replace("            html += '<div class=\"lobby-ways lobby-ways-low\" id=\"lobby-start-ways\">' + startWaysHtml() + '</div>';\n", "")
             .replace("            html += lobbyNowHtml(vizs);\n",
                      "            html += '<div class=\"lobby-ways\" id=\"lobby-start-ways\">' + startWaysHtml() + '</div>';\n            html += lobbyNowHtml(vizs);\n")],
  ["the page not drawn again from Back", FRONT_PAGE.replace("window.addEventListener('pageshow', guideViewsRefresh);", "")],
  // L-595.
  ["no landing on a page the browser kept", FRONT_PAGE.replace("if (ev.persisted && startAsk()) startLand();", "")],
  ["no landing on a page loaded", FRONT_PAGE.replace("if (startAsk()) startLand();", "")],
  ["the landing at the ways in, as before L-615", FRONT_PAGE.replace("document.getElementById('vizContainer').scrollTop = 0;",
    "document.getElementById('lobby-start-ways').scrollIntoView();")],
];
frontPlants.forEach(function (p) {
  if (p[1] === FRONT_PAGE || frontFails(p[1], CFG, META).length === 0) { selfFails.push("self-test: a front page with " + p[0] + " was not caught"); }
});
const oldLine = Object.assign({}, CFG, { sentence: "The solar system, Earth and the nearby stars in 3D, from real science data." });
if (frontFails(FRONT_PAGE, oldLine, META).length === 0) { selfFails.push("self-test: the old line under the name was not caught"); }
console.log("Self-test: the cases go red on demand (" + breaks.length + " ways, a page on another Plotly, three wrong sideways lines, " +
            "and a front page eight ways)." + (selfFails.length ? "" : " All caught."));

const G = load(SRC);
const failures = selfFails.concat(cases(G));
console.log("Worked the steps, the setting, the address, the turn, the card's places and the words on the real gallery/first_guide.js.");
console.log("The ring's sum held to Plotly " + PLOTLY.VERSION + "'s own placement on " + cases.ringCompared +
            " cameras and points in front of the camera.");
const vf = plotlyVersionFails(PAGE, G);
failures.push.apply(failures, vf);
if (!vf.length) { console.log("The page loads Plotly " + EXPECT_PLOTLY + ", the version the ring's sum was read from."); }
const uf = uprightFails(PAGE, G);
failures.push.apply(failures, uf);
if (!uf.length) { console.log("Held sideways (" + G.SIDEWAYS + "), the room shows \"" + G.WORDS.sideways + "\" in the cards' yellow, touches going through."); }

// ---- the page's wiring ----
function body(name) {
  const at = PAGE.search(new RegExp("\\n(async )?function " + name + "\\("));
  if (at < 0) { return ""; }
  const next = PAGE.slice(at + 1).search(/\n(async )?function [A-Za-z_]+\(/);
  return next < 0 ? PAGE.slice(at) : PAGE.slice(at, at + 1 + next);
}
const need = [
  ["loads the file", '<script src="gallery/first_guide.js"></script>', ""],
  ["asks the file whether to run", "G.shouldRun(window.location.search, G.read(guideStore()))", ""],
  ["takes guide= out of the address", "G.withoutGuide(window.location.search)", ""],
  ["a box opened tells the guide", 'guideSignal("box", grp.key)', "sunLabelShow"],
  ["the menu tells the guide", 'guideSignal("drawer", null, open)', "setSunDrawer"],
  ["Center on tells the guide", 'guideSignal("centre", key)', "ssCentreOn"],
  ["a tick tells the guide", 'guideSignal("tick", grp.key, on)', "ssTick"],
  ["the views bar tells the guide (push 7)", 'guideSignal("view", s.key, ', "roomViewsMount"],
  ["a row is told to the guide by its address key (L-597)", 'guide.signal(signal, typeof key === "string" ? guideKeyOf(key) : key, on)', "guideSignal"],
  ["a card's row is found by its address key (L-597)", "key = guideGroupKey(key);", "guideFoldsTo"],
  ["a card keeps clear of an open box (L-597)", "guideBoxRect(viz);", "guideBlockers"],
  ["a box closed, by any way, tells the guide (L-615)", 'guideSignal("closed");', "sunLabelClose"],
  ["the card for closing the box points at the box (L-615)", 'if (card.place === "box") { return guideBoxRect(viz); }', "guideTarget"],
  ["the comet card keeps clear of the sphere (L-615)", "if (card.sight) { return guideShellRect(card.sight, viz); }", "guideTarget"],
  ["the list opened during a card lands on its row (L-595 item 2)", "const guideRow = guideRowNow();", "sunDrawerToHandle"],
  ["the camera watch runs the guide's frame", "guideFrame();", "sunHudWatch"],
  ["step 1 asks the file about the turn", "window.GalleryGuide.turned(", "guideFrame"],
  ["the ring asks the file's sum", "window.GalleryGuide.screenOf(sc.glplot.cameraParams, sc.dataScale,", "guideRingPlace"],
  ["the card asks the file where it goes", "window.GalleryGuide.place(", "guideCardPlace"],
  ["the room's opening starts the guide in place of the note", "if (!guideStart() && !ssOpenAsked()) { infoHintMaybeShow(); }", "initSunExhibit"],
  ["Skip and Explore turn the setting off", 'window.GalleryGuide.write(guideStore(), "off")', "guideClose"],
  ["and then the i note shows", "infoHintMaybeShow();", "guideClose"],
  ["Take me there: the Sun's view keeping the ticks", "await navHome();", "guideGo"],
  ["Take me there: Halley ticked", "await ssTick(h, true);", "guideGo"],
  ["Take me there: the menu shown at Halley, then closed", "setSunDrawer(false);", "guideGo"],
  ["every signal is handled by a timer, out of Plotly's event", "guideTimer = setTimeout(guideShow,", "guideSignal"],
  ["the page asks the file's sideways test", "window.matchMedia(window.GalleryGuide.SIDEWAYS)", ""],
  ["held sideways, no action counts", "if (!guide || guideBusy || guideSideways()) { return; }", "guideSignal"],
  ["held sideways, the paused card in place of the step", "if (guideSideways()) { guideRender(card, true); guideFrame(); return; }", "guideShow"],
  ["the paused card's words", "paused ? G.WORDS.upright : G.WORDS[card.words]", "guideRender"],
  ["turned round, the card that suits the phone", '(el.getAttribute("data-paused") === "1") !== guideSideways()', "guideFrame"],
  ["no card covers the sideways line", 'add(document.getElementById("upright-line"));', "guideBlockers"],
  ["the sideways line placed under the title each frame", "uprightLinePlace();", "sunHudWatch"],
  ["Take me there swings the view to Halley's orbit", "await guideSwingTo(h);", "guideGo"],
  ["one dot a step, as many as the file counts", "for (let i = 0; i < G.COUNTED; i++) {", "guideRender"],
  ["the swing asks the file's sums", "G.cameraFor(G.faceOn(pts), scale, proj[5], proj[0])", "guideSwingTo"],
  ["the i note's key is the file's", "const INFO_HINT_KEY = '" + "paloma_orrery_info_hint_seen" + "';", ""],
];
for (const [what, text, fn] of need) {
  const where = fn ? body(fn) : PAGE;
  if (!where) { failures.push("the page: function " + fn + " not found"); continue; }
  if (where.indexOf(text) < 0) { failures.push("the page: " + what + " (" + text + (fn ? ", in " + fn : "") + ") not found"); }
}
const RUN = read("gallery_maintenance_run.py");
const served = RUN.slice(RUN.indexOf("SERVED_FILES = ["), RUN.indexOf("]", RUN.indexOf("SERVED_FILES = [")));
if (served.indexOf('"gallery/first_guide.js"') < 0) {
  failures.push("the live check: gallery/first_guide.js is not on SERVED_FILES");
}
console.log("Read the page's wiring (" + need.length + " places) and the live check's file list.");
const ff = frontFails(FRONT_PAGE, CFG, META);
failures.push.apply(failures, ff);
if (!ff.length) {
  console.log("The front page: the two served lines, \"" + SERVED.title + "\" and its sentence, the ways in (" +
              FRONT.show + " and its note, or " + FRONT.again + " and the Tutorial row; " + FRONT.all + " for both), wired to the file.");
}

if (failures.length) {
  failures.forEach((x) => console.log("  FAIL " + x));
  console.log("=== FIRST GUIDE: FAIL -- " + failures.length + " finding(s)");
  process.exit(1);
}
console.log("=== FIRST GUIDE: ok -- each card ends only on its own action; the setting and the address decide; the ring's sum is Plotly 2.35.2's own and the page loads 2.35.2; no card covers its target; the front page offers the ways in from the one setting");
