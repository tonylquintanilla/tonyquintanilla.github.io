// smoke_picture_folds.js -- the saved pictures in the Solar System room's
// drawer, each in a fold beside its body's row (L-517, the lobby for a
// first-time phone visitor, part 1).
//
// RUN:  node documentation/smoke_picture_folds.js   (gallery root)
//
// WHAT IT CHECKS
//   It requires the real gallery/picture_folds.js and
//   gallery/solar_system_drawer.js, and:
//   1. Worked cases on a small metadata and a small list of rows:
//      which twin a phone and a desktop are offered (a phone the portrait
//      twin, a desktop the landscape one; a card with no twin on both; a
//      card whose shape is "none" never on a phone); a picture placed
//      beside a body row by its slug, the Sun's row by "sun", a group row
//      by its key; the metadata's order kept in a fold; a place that
//      names no row reported, not dropped; a live card opening its own
//      address and any other index.html#<id>; the fold's count; what the
//      room keeps for Back, read back, and anything else refused.
//   2. Find: a picture's words ("Artemis") bring its row into view, with
//      the groups above it, and count as saved pictures; while a body or
//      a group matches by its own words ("comet"), a picture's words do
//      not add rows, but a fold on a row that shows still opens with its
//      matching pictures; a picture beside a group row brings the group.
//   3. The real files the browser fetches: gallery/gallery_metadata.json
//      and data/objects_config.json. Every Solar System card that is not
//      a live room has a place; every place names a row the room serves,
//      on a phone and on a desktop; twins share their place; no card
//      outside the Solar System has one; no "none" card is offered on a
//      phone. Every fold is PRINTED by row with its pictures, for a phone
//      and for a desktop, so a change is seen.
//   4. The pages: interactive.html loads the file and asks it, builds a
//      fold after each row, folds them all shut on Reset, keeps the fold
//      for Back and takes it once; index.html offers the way back on a
//      card the room opened.
//   5. Part 3 (the Solar System subject page gone, and Back): index.html
//      sends a room address under a door with "opens" to that card's
//      live room, in the old address's place; offers one way to the room
//      on any card under such a door; answers popstate as well as
//      hashchange, and draws nothing twice; interactive.html draws no
//      chain in a room under such a door; and every door's "opens" in
//      gallery/gallery_config.json names a live card. The doors with no
//      page are printed.
//   6. L-519 (Scenes): a card marked "scene": true sits in a Scenes fold
//      under its row (the Sun's when it names none), ahead of that row's
//      saved pictures, and never among the pictures; it opens its own
//      link; Find finds its name and counts it as a scene, even when a
//      body also matches (Tony's phone look of Nov 9); what the room
//      keeps when a scene is opened is kept through the scene's own
//      opening, taken by the room as it was left, and dropped by anything
//      else. The page builds a Scenes fold first under its row, with its
//      own words and mark, keeps no ticks for a scene, and leaves what was
//      kept for the scene's own opening.
//   7. L-519 part 2 (places): a card's drawer_row is one place or a list,
//      each read once; a place may name a body, a group, one of the Sun's
//      shells by its served key (never its legend group) or a drawing (the
//      belt's cloud); the card shows once in each place and is counted
//      once, by the folds and by Find; Back keeps the fold it was opened
//      from. In the real files the root's rows are the served rows and the
//      Sun's served shells; every place names one of them, twins share
//      their places, and drawer_row is a string or a list of two or more.
//   8. L-529 (encounters): a card with an encounter block sits in an
//      Encounters fold under its row, after its scenes and ahead of its
//      saved pictures; its dates and its own address; Find counts it.
//   9. L-540 (link cards): a card whose live address is another website's
//      (the lobby's own test) sits, with a place, in a Links fold under its
//      row, after its Encounters and ahead of its saved pictures, never
//      among them; it is counted once; Find finds its title beside a body
//      and counts it as a link; it opens its own address. With no place it
//      is in no fold, and the real-file check lets it be (the lobby's
//      Featured carries it). The page draws the fold with its own words and
//      mark, and each link opens in a new tab with nothing kept for Back.
//      The real-file print shows each Links fold.
//
// WHAT MAKES IT FAIL
//   Any of the above, each named. A SELF-TEST runs first and breaks the
//   logic nineteen ways -- a phone offered a landscape card with a
//   portrait twin, a "none" card offered on a phone, a place naming no row
//   dropped without a word, a picture's words not found, a picture's
//   words adding rows while a group matches, a scene listed among the
//   saved pictures, an encounter listed among the saved pictures, an
//   encounter's fold after its row's saved pictures, an encounter hidden
//   while a body matches, an encounter counted as a picture, a card shown
//   in its first place only, a shell refused as a place, a card counted
//   once per place, a scene's own opening taking what was kept, a scene
//   hidden while a body matches, and four for links (L-540): a link listed
//   among the saved pictures, a link's fold after its row's saved
//   pictures, a link hidden while a body matches, a link counted as a
//   picture -- so a green run has shown it can go red.
//
// Written November 8, 2026 with Anthropic's Claude Opus 5.5.
// Updated November 8, 2026, evening, with Anthropic's Claude Opus 5.5
// (L-517 part 3: section 5; the header's way back is now one line for a
// card the room opened and for any card under a door with no page).
// Updated November 9, 2026 with Anthropic's Claude Opus 5.5 (L-519:
// section 6, the Scenes fold; two more breaks). Same day, after Tony's
// phone look: a scene found beside a body; one more break. Same day,
// evening (L-519 part 2): section 7, places; three more breaks.
// Updated November 20, 2026 with Anthropic's Claude Opus 5.5 (L-529,
// guided encounters: section 8, the Encounters fold; four more breaks; the
// real encounter cards in their folds; the page's wiring for them).
// Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-540, link
// cards: section 9, the Links fold; four more breaks; a link card with no
// place allowed in the real files; the page's wiring for it).

"use strict";
const fs = require("fs");
const path = require("path");
const root = path.dirname(__dirname);

global.window = global;
require(path.join(root, "gallery", "solar_system_drawer.js"));
require(path.join(root, "gallery", "picture_folds.js"));
const SSD = global.SolarSystemDrawer;
const PF = global.PictureFolds;

const ROWS = SSD.rowsFromServed([
  { slug: "sun" },
  { group: "comets_all", label: "Comets", find: ["comet"] },
  { group: "comets_hyp", "in": "comets_all", label: "Hyperbolic comets", find: ["comet"] },
  { slug: "atlas_3i", "in": "comets_hyp" },
  { slug: "earth", find: ["planet"] },
  { group: "apollo_amor", label: "Apollo and Amor asteroids" },
  { slug: "bennu", "in": "apollo_amor" },
  { slug: "jupiter", find: ["planet"] },
  { group: "belt", label: "Main asteroid belt" },
  { drawing: "main_belt", "in": "belt", label: "The belt's cloud" },
  // As the page hands a Sun's shell back: keyed by its legend group, with
  // its served shell key (L-519 part 2).
  { shell: "Sun: Heliopause", shell_key: "heliopause", label: "Heliopause" }
]);
const NAMES = {
  center: SSD.searchNames("Sun", "Sun", null, "10"),
  atlas_3i: SSD.searchNames("3I/ATLAS", "3I/ATLAS", "ATLAS (C/2025 N1)", "C/2025 N1"),
  earth: SSD.searchNames("Earth", "Earth", null, "399"),
  bennu: SSD.searchNames("Bennu", "Bennu", null, "101955"),
  jupiter: SSD.searchNames("Jupiter", "Jupiter", null, "599")
};
const META = { visualizations: [
  { id: "live_room", title: "Today's sky", room: "solar_system", files: {}, live: "interactive.html?exhibit=solar-system" },
  { id: "explorer", title: "Solar System Explorer", room: "solar_system", files: {},
    live: "interactive.html?exhibit=solar-system-explorer", drawer_row: "sun" },
  { id: "atlas_l", title: "Comet 3I/ATLAS Perihelion", room: "solar_system/comets", shape: "16:9",
    files: { landscape: "a.json" }, sibling: "atlas_p", drawer_row: "atlas_3i" },
  { id: "atlas_p", title: "Comet 3I/ATLAS Perihelion", room: "solar_system/comets", shape: "9:16",
    files: { portrait: "b.json" }, sibling: "atlas_l", drawer_row: "atlas_3i" },
  { id: "artemis_l", title: "Artemis II Moon Flyby", room: "solar_system/earth/moon", shape: "16:9",
    files: { landscape: "c.json" }, sibling: "artemis_p", drawer_row: "earth" },
  { id: "artemis_p", title: "Artemis II Moon Flyby", room: "solar_system/earth/moon", shape: "9:16",
    files: { portrait: "d.json" }, sibling: "artemis_l", drawer_row: "earth" },
  { id: "shells", title: "Earth Barycenter Shells", room: "solar_system/earth", shape: "none",
    files: { landscape: "e.json" }, drawer_row: "earth" },
  { id: "nea", title: "Near Earth Asteroids", room: "solar_system/earth", shape: "16:9",
    files: { landscape: "f.json" }, drawer_row: "apollo_amor" },
  { id: "pluto_social", title: "Pluto System", room: "solar_system/pluto", shape: "9:16",
    files: { portrait: "g.json" }, drawer_row: "pluto_barycenter" },
  { id: "nh_jup_l", title: "New Horizons Jupiter Gravity Assist", room: "solar_system/jupiter",
    shape: "16:9", files: { landscape: "h.json" }, sibling: "nh_jup_p", drawer_row: "jupiter" },
  { id: "nh_jup_p", title: "New Horizons Jupiter Gravity Assist", room: "solar_system/jupiter",
    shape: "9:16", files: { portrait: "i.json" }, sibling: "nh_jup_l", drawer_row: "jupiter" },
  { id: "scene_mars", title: "Mars and Earth", room: "solar_system", shape: "9:16", files: {},
    live: "interactive.html?exhibit=solar-system&show=mars,earth", scene: true, featured: true },
  { id: "scene_crust", title: "Crust and Moon", room: "solar_system", shape: "9:16", files: {},
    live: "interactive.html?exhibit=earth&show=crust,moon", scene: true, drawer_row: ["earth", "sun"] },
  { id: "helio", title: "Voyager 1 at the Heliopause", room: "solar_system", shape: "9:16",
    files: { portrait: "j.json" }, drawer_row: ["heliopause", "main_belt", "jupiter", "nowhere", "jupiter"] }
] };

function ids(list) { return (list || []).map(function (e) { return e.id; }).join(","); }

function cases(P, S) {
  const f = [];
  const want = function (c, m) { if (!c) { f.push(m); } };
  const phone = P.foldsFrom(META, ROWS, true);
  const desk = P.foldsFrom(META, ROWS, false);
  // 1. Which twin.
  want(ids(phone.byKey.atlas_3i) === "atlas_p", "a phone is not offered the portrait twin alone: " + ids(phone.byKey.atlas_3i));
  want(ids(desk.byKey.atlas_3i) === "atlas_l", "a desktop is not offered the landscape twin alone: " + ids(desk.byKey.atlas_3i));
  want(ids(phone.byKey.earth) === "artemis_p", "a phone is offered Earth's \"none\" card or the wrong twin: " + ids(phone.byKey.earth));
  want(ids(desk.byKey.earth) === "artemis_l,shells", "a desktop is not offered Earth's landscape twin and its \"none\" card, in order: " + ids(desk.byKey.earth));
  want(ids(phone.byKey["group:apollo_amor"]) === "nea" && ids(desk.byKey["group:apollo_amor"]) === "nea",
       "a card with no twin is not offered on both screens, beside its group row");
  // The Sun's row, by "sun", and a live card's own address.
  want(ids(phone.byKey.center) === "explorer" && phone.byKey.center[0].href === "interactive.html?exhibit=solar-system-explorer",
       "the Explorer is not beside the Sun's row with its own address");
  want(desk.byKey.atlas_3i && desk.byKey.atlas_3i[0].href === "index.html#atlas_l",
       "a picture does not open index.html#<id>");
  want(!Object.keys(phone.byKey).some(function (k) { return phone.byKey[k].some(function (e) { return e.id === "live_room"; }); }),
       "a card with no place is in a fold");
  // A place that names no row here is reported, not dropped.
  want(phone.unplaced.length === 2 && phone.unplaced[0].id === "pluto_social" &&
       phone.unplaced[0].place === "pluto_barycenter" && phone.unplaced[1].id === "helio" &&
       phone.unplaced[1].place === "nowhere", "a place naming no row is not reported: " + JSON.stringify(phone.unplaced));
  want(phone.count === 6 && desk.count === 7, "the counts are not 6 on a phone and 7 on a desktop, a card counted once: " + phone.count + ", " + desk.count);
  want(P.foldCount(desk.byKey.earth, null) === "2" && P.foldCount(desk.byKey.earth, { shells: true }) === "1 of 2",
       "a fold's count is not n, or k of n while searching");
  // What the room keeps for Back.
  const kept = P.readReturn(P.returnState("solar-system", "earth", "artemis_p", "https://x/interactive.html"));
  want(kept && kept.fold === "earth" && kept.card === "artemis_p" && kept.exhibit === "solar-system",
       "what the room keeps for Back does not read back");
  want(P.readReturn("not json") === null && P.readReturn(JSON.stringify({ fold: 3 })) === null && P.readReturn(null) === null,
       "anything else is not refused as what the room kept");
  // 2. Find.
  const words = P.searchWords(phone);
  const art = S.searchHits(ROWS, "Artemis", NAMES, words);
  want(art && art.keys.earth && art.picRows.earth && art.picIds.artemis_p && art.n === 0 && art.p === 1,
       "'Artemis' does not bring Earth's row into view by its picture alone");
  want(S.WORDS.found(art.n, art.g, art.p) === "1 saved picture matches", "the count line for a picture found: " + S.WORDS.found(art.n, art.g, art.p));
  want(S.searchVia("earth", art, NAMES) === "", "a body found by its pictures carries a name line");
  const nh = S.searchHits(ROWS, "New Horizons", NAMES, words);
  want(nh && nh.picRows.jupiter && nh.keys.jupiter && !nh.keys.earth, "'New Horizons' does not bring Jupiter's row, alone");
  const atl = S.searchHits(ROWS, "atlas", NAMES, words);
  want(atl && atl.keys.atlas_3i && atl.picIds.atlas_p && !atl.picRows.atlas_3i && atl.p === 0 &&
       atl.groups.comets_hyp === 1 && atl.groups.comets_all === 1,
       "'atlas' does not find 3I/ATLAS by its name with its picture's fold open");
  const com = S.searchHits(ROWS, "comet", NAMES, words);
  want(com && com.g >= 1 && Object.keys(com.picRows).length === 0 && com.p === 0 && com.picIds.atlas_p,
       "a picture's words add rows while a group matches 'comet', or its fold would not open");
  const near = S.searchHits(ROWS, "near earth", NAMES, words);
  want(near && near.picRows["group:apollo_amor"] && S.searchVisible(ROWS.filter(function (r) { return r.group === "apollo_amor" && r.isGroup; })[0], near) &&
       !near.keys.bennu, "'near earth' does not bring the Apollo and Amor group into view by its picture");
  want(S.searchHits(ROWS, "zzz", NAMES, words).p === 0, "a search with no match counts a picture");
  const sub = S.searchHits(ROWS, "perihelion", NAMES, words);
  want(sub && sub.picRows.atlas_3i && S.searchOpen("comets_hyp", sub) && S.searchOpen("comets_all", sub),
       "a picture beside a body in a sub-group does not open the groups above it");
  // 6. L-519: the scenes.
  want(ids(phone.byKey[P.SCENES_FOLD]) === "scene_mars,scene_crust" && ids(desk.byKey[P.SCENES_FOLD]) === "scene_mars,scene_crust",
       "the scenes are not in the Scenes fold, in order, on both screens: " + ids(phone.byKey[P.SCENES_FOLD]));
  want(phone.rowOf && phone.rowOf[P.SCENES_FOLD] === "center" && phone.kind[P.SCENES_FOLD] === "scenes",
       "the Scenes fold does not sit under the Sun's row");
  want(P.foldsAt(phone, "center").join(",") === P.SCENES_FOLD + ",center",
       "the Sun's row does not hold the Scenes fold ahead of its saved pictures: " + P.foldsAt(phone, "center").join(","));
  want(ids(desk.byKey.earth) === "artemis_l,shells", "a scene with a place is listed among Earth's saved pictures: " + ids(desk.byKey.earth));
  want(phone.scenes === 2 && phone.count === 6, "the scenes are counted as pictures, or not counted: " + phone.scenes + ", " + phone.count);
  want(phone.byKey[P.SCENES_FOLD] && !!phone.byKey[P.SCENES_FOLD][1] && phone.byKey[P.SCENES_FOLD][1].href === "interactive.html?exhibit=earth&show=crust,moon" &&
       phone.byKey[P.SCENES_FOLD][1].scene === true, "a scene does not open its own link");
  want(P.isScene(META.visualizations[11]) && !P.isScene(META.visualizations[1]), "a scene is not told from a live card");
  const sc = S.searchHits(ROWS, "Mars and", NAMES, words);
  want(sc && sc.picIds.scene_mars && sc.s === 1 && sc.p === 0, "a scene's name is not found, or is counted as a picture");
  want(S.WORDS.found(sc.n, sc.g, sc.p, sc.s) === "1 scene matches", "the count line for a scene found: " + S.WORDS.found(sc.n, sc.g, sc.p, sc.s));
  want(S.WORDS.found(0, 0, 2, 1) === "2 saved pictures and 1 scene match", "the count line for pictures and a scene: " + S.WORDS.found(0, 0, 2, 1));
  // Tony's phone look of 2026-11-09: a scene is found by its name even
  // when a body also matches; a saved picture still is not.
  const beside = S.searchHits(ROWS, "earth", NAMES, words);
  want(beside && beside.keys.earth && beside.n === 1 && beside.picIds.scene_mars && beside.picRows.center &&
       beside.s === 1 && beside.p === 0 && !beside.picRows.earth,
       "a scene whose name holds a body's name is not found beside the body, or a picture adds its row");
  want(S.WORDS.found(beside.n, beside.g, beside.p, beside.s) === "1 body and 1 scene match",
       "the count line for a body and a scene: " + S.WORDS.found(beside.n, beside.g, beside.p, beside.s));
  want(S.WORDS.found(2, 1, 0, 2) === "2 bodies, 1 group and 2 scenes match", "the count line for bodies, a group and scenes: " + S.WORDS.found(2, 1, 0, 2));
  const to = "https://x/interactive.html?exhibit=solar-system&show=mars,earth";
  const room = "https://x/interactive.html?exhibit=solar-system&show=jupiter&at=2026-11-09T15:00Z";
  const keptS = P.readReturn(P.returnState("solar-system", P.SCENES_FOLD, "scene_mars", room, to));
  want(keptS && keptS.to === to && P.returnFor(keptS, to) === "keep",
       "the scene's own opening does not leave what was kept for Back");
  want(P.returnFor(keptS, room) === "take", "the room as it was left does not take what was kept for a scene");
  want(P.returnFor(keptS, to + "&at=2026-11-09T15:05Z") === "drop", "a reload of the scene does not drop what was kept");
  want(P.returnFor(kept, "https://y/anything") === "take", "a saved picture's return is not taken, once, as before");
  // 7. L-519 part 2: places. One or several, any row, each card once.
  want(JSON.stringify(P.placesOf({ drawer_row: "earth" })) === '["earth"]' &&
       JSON.stringify(P.placesOf({ drawer_row: ["a", "", "b", "a"] })) === '["a","b"]' &&
       JSON.stringify(P.placesOf({ scene: true })) === '["sun"]' &&
       JSON.stringify(P.placesOf({ id: "x" })) === "[]",
       "a card's places are not read as one or several, each once, a scene's the Sun's by default");
  [phone, desk].forEach(function (fs, i) {
    const scr = i ? "desktop" : "phone";
    want(ids(fs.byKey["Sun: Heliopause"]) === "helio" && ids(fs.byKey["drawing:main_belt"]) === "helio" &&
         ids(fs.byKey.jupiter).split(",").filter(function (x) { return x === "helio"; }).length === 1,
         "on a " + scr + ", a card is not shown once in each of its places, a shell's and the belt's cloud's among them");
    want(fs.rowOf["Sun: Heliopause"] === "Sun: Heliopause" && fs.kind["drawing:main_belt"] === "pictures",
         "on a " + scr + ", a fold under a shell or a drawing row is not that row's");
  });
  want(ids(phone.byKey["scenes:earth"]) === "scene_crust" && phone.rowOf["scenes:earth"] === "earth" &&
       phone.kind["scenes:earth"] === "scenes" && P.sceneFoldFor("earth", "center") === "scenes:earth",
       "a scene placed beside Earth is not in a Scenes fold under Earth's row");
  want(P.foldsAt(phone, "earth").join(",") === "scenes:earth,earth",
       "Earth's row does not hold its Scenes ahead of its saved pictures: " + P.foldsAt(phone, "earth").join(","));
  want(ids(phone.byKey[P.SCENES_FOLD]).indexOf("scene_crust") >= 0 && phone.scenes === 2,
       "a scene placed beside Earth and the Sun is not under both, counted once");
  const two = S.searchHits(ROWS, "Voyager 1 at", NAMES, P.searchWords(phone));
  want(P.rowKeyFor("heliopause", ROWS) === "Sun: Heliopause" && P.rowKeyFor("Sun: Heliopause", ROWS) === null,
       "a shell is not named by its served key, or is named by its legend group");
  want(two && two.p === 1 && two.picRows["Sun: Heliopause"] && two.picRows.jupiter,
       "a picture found in three places is not counted once, or does not bring each row: " + (two && two.p));
  const keptE = P.readReturn(P.returnState("solar-system", "scenes:earth", "scene_crust", "https://x/a", "https://x/b"));
  want(keptE && keptE.fold === "scenes:earth", "Back does not keep the fold a card was opened from");
  // 8. L-529: encounters. A card with an encounter block beside Earth sits in
  // an Encounters fold under Earth's row, after its scenes and ahead of its
  // saved pictures, never among either; its dates come from the caller; its
  // name is found beside a body and counted as an encounter; it keeps its
  // own address for Back, as a scene does.
  const META8 = { visualizations: [
    { id: "enc_e", title: "Craft's Earth flybys", room: "solar_system", shape: "9:16", files: {},
      live: "interactive.html?encounter=craft-earth", drawer_row: "earth",
      encounter: { id: "craft-earth", package: "data/encounters/craft.json", centre: "earth", craft: ["craft"] } },
    { id: "scene_e", title: "An Earth scene", room: "solar_system", shape: "9:16", files: {},
      live: "interactive.html?exhibit=earth&show=moon", scene: true, drawer_row: "earth" },
    { id: "pic_e", title: "An Earth picture", room: "solar_system", shape: "16:9",
      files: { landscape: "p.json" }, drawer_row: "earth" }
  ] };
  const e8 = P.foldsFrom(META8, ROWS, false, function (v) { return v.id === "enc_e" ? "7 and 9 November 2026" : null; });
  want(P.foldsAt(e8, "earth").join(",") === "scenes:earth,encounters:earth,earth",
       "Earth's row does not hold its scenes, then its encounters, then its saved pictures: " + P.foldsAt(e8, "earth").join(","));
  want(ids(e8.byKey["encounters:earth"]) === "enc_e" && e8.kind["encounters:earth"] === "encounters" &&
       ids(e8.byKey.earth) === "pic_e" && ids(e8.byKey["scenes:earth"]) === "scene_e" &&
       e8.encounters === 1 && e8.count === 1 && e8.scenes === 1,
       "an encounter is listed among the saved pictures or the scenes, or not counted once");
  const ee = (e8.byKey["encounters:earth"] || [])[0] || {};
  want(ee.dates === "7 and 9 November 2026" && ee.encounter === true && ee.href === "interactive.html?encounter=craft-earth" &&
       P.encounterFoldFor("earth") === "encounters:earth",
       "an encounter does not carry its dates and its own address");
  want(P.isEncounter(META8.visualizations[0]) && !P.isEncounter(META8.visualizations[1]) &&
       !P.isEncounter({ encounter: {} }), "an encounter is not told from a scene, or a block with no id passes");
  // A story (L-529, 2026-12-26) says so on its entry, and only a story does:
  // the page gives a fold of stories their own line.
  const META8S = JSON.parse(JSON.stringify(META8));
  META8S.visualizations[0].encounter.story = true;
  want(ee.story !== true && (P.foldsFrom(META8S, ROWS, false, null).byKey["encounters:earth"][0] || {}).story === true &&
       P.WORDS.storiesLine && P.WORDS.storiesLine !== P.WORDS.encountersLine,
       "a story is not told from a pass, or has no line of its own");
  const w8 = P.searchWords(e8);
  const fl = S.searchHits(ROWS, "flybys", NAMES, w8);
  want(fl && fl.picIds.enc_e && fl.e === 1 && fl.p === 0 && fl.s === 0 && fl.picRows.earth,
       "an encounter's name is not found, or is counted as a picture or a scene");
  want(S.WORDS.found(fl.n, fl.g, fl.p, fl.s, fl.e) === "1 encounter matches",
       "the count line for an encounter found: " + S.WORDS.found(fl.n, fl.g, fl.p, fl.s, fl.e));
  const fe = S.searchHits(ROWS, "earth", NAMES, w8);
  want(fe && fe.keys.earth && fe.e === 1 && fe.s === 1 && fe.p === 0,
       "an encounter whose name holds a body's name is not found beside the body");
  want(S.WORDS.found(fe.n, fe.g, fe.p, fe.s, fe.e) === "1 body, 1 scene and 1 encounter match",
       "the count line for a body, a scene and an encounter: " + S.WORDS.found(fe.n, fe.g, fe.p, fe.s, fe.e));
  want(S.WORDS.found(0, 0, 2, 1, 1) === "2 saved pictures, 1 scene and 1 encounter match" &&
       S.WORDS.found(0, 0, 2, 1) === "2 saved pictures and 1 scene match",
       "the count line for pictures, a scene and an encounter, or without one: " + S.WORDS.found(0, 0, 2, 1, 1));
  const encTo = "https://x/interactive.html?encounter=craft-earth";
  const keptEnc = P.readReturn(P.returnState("earth", "encounters:earth", "enc_e", "https://x/interactive.html?exhibit=earth", encTo));
  want(keptEnc && P.returnFor(keptEnc, encTo) === "keep" &&
       P.returnFor(keptEnc, "https://x/interactive.html?exhibit=earth") === "take",
       "an encounter's own opening takes what was kept for Back, or the room does not");
  // 9. L-540: link cards. A card whose live address is another website's,
  // with a place, sits in a Links fold under its row, after its encounters
  // and ahead of its saved pictures, never among them; with none, in no
  // fold. Find finds its title beside a body and counts it as a link.
  const META9 = { visualizations: META8.visualizations.concat([
    { id: "reel_e", title: "The twins' story (reel)", room: "solar_system", shape: "9:16", files: {},
      live: "https://www.example.org/reel/abc/", drawer_row: "earth" },
    { id: "reel_none", title: "A reel with no place", room: "solar_system", shape: "9:16", files: {},
      live: "https://www.example.org/reel/xyz/", featured: true }
  ]) };
  [true, false].forEach(function (phone9) {
    const scr = phone9 ? "phone" : "desktop";
    const e9 = P.foldsFrom(META9, ROWS, phone9);
    want(P.foldsAt(e9, "earth").join(",") === "scenes:earth,encounters:earth,links:earth,earth",
         "on a " + scr + ", Earth's row does not hold its scenes, encounters, links, then saved pictures: " + P.foldsAt(e9, "earth").join(","));
    want(ids(e9.byKey["links:earth"]) === "reel_e" && e9.kind["links:earth"] === "links" &&
         e9.rowOf["links:earth"] === "earth" && ids(e9.byKey.earth) === "pic_e" &&
         e9.links === 1 && e9.count === 1 && e9.encounters === 1 && e9.scenes === 1,
         "on a " + scr + ", a link is listed among the saved pictures, or is not counted once as a link");
    want(!Object.keys(e9.byKey).some(function (k) { return e9.byKey[k].some(function (e) { return e.id === "reel_none"; }); }) &&
         !e9.unplaced.some(function (u) { return u.id === "reel_none"; }),
         "on a " + scr + ", a link card with no place is in a fold, or reported as misplaced");
    const le = (e9.byKey["links:earth"] || [])[0] || {};
    want(le.link === true && le.href === "https://www.example.org/reel/abc/" && !le.scene && !le.encounter,
         "on a " + scr + ", a link does not open its own address, or is not marked a link");
  });
  want(P.linkFoldFor("earth") === "links:earth" && P.LINKS_FOLD === "links", "a row's Links fold is not keyed links:<row>");
  want(P.isLink(META9.visualizations[3]) && P.isLink({ live: "HTTP://x.org/" }) &&
       !P.isLink(META8.visualizations[0]) && !P.isLink(META.visualizations[1]) && !P.isLink({ id: "x" }),
       "a link card is not told by the lobby's test, another website's address");
  want(P.WORDS.links === "Links" && P.WORDS.linksLine === "Each link opens another website in a new tab.",
       "the Links fold's words are not the brief's (words for Tony's phone look)");
  const w9 = P.searchWords(P.foldsFrom(META9, ROWS, true));
  const tw = S.searchHits(ROWS, "twins", NAMES, w9);
  want(tw && tw.picIds.reel_e && tw.l === 1 && tw.p === 0 && tw.e === 0 && tw.picRows.earth && tw.keys.earth,
       "a link's title is not found, or is counted as a picture or an encounter");
  want(S.WORDS.found(tw.n, tw.g, tw.p, tw.s, tw.e, tw.l) === "1 link matches",
       "the count line for a link found: " + S.WORDS.found(tw.n, tw.g, tw.p, tw.s, tw.e, tw.l));
  const ear = S.searchHits(ROWS, "earth", NAMES, P.searchWords(P.foldsFrom({ visualizations: [
    { id: "reel_earth", title: "Earth flybys (reel)", room: "solar_system", shape: "9:16", files: {},
      live: "https://www.example.org/reel/e/", drawer_row: "earth" }] }, ROWS, true)));
  want(ear && ear.keys.earth && ear.n === 1 && ear.l === 1 && ear.p === 0 && ear.picIds.reel_earth,
       "a link whose title holds a body's name is not found beside the body");
  want(S.WORDS.found(ear.n, ear.g, ear.p, ear.s, ear.e, ear.l) === "1 body and 1 link match" &&
       S.WORDS.found(0, 0, 0, 0, 0, 2) === "2 links match" &&
       S.WORDS.found(0, 0, 1, 1, 1, 1) === "1 saved picture, 1 scene, 1 encounter and 1 link match",
       "the count line for links: " + S.WORDS.found(ear.n, ear.g, ear.p, ear.s, ear.e, ear.l));
  return f;
}

// A copy of a real file with one piece of its text changed, loaded on its
// own, so a break reaches what the file calls inside itself.
function loaded(file, from, to) {
  const vm = require("vm");
  const text = fs.readFileSync(path.join(root, "gallery", file), "utf8");
  if (text.indexOf(from) < 0) { return null; }
  const ctx = { console: console };
  ctx.window = ctx;
  vm.runInNewContext(text.replace(from, to), ctx);
  return ctx;
}
function brokenPF(from, to) {
  const c = loaded("picture_folds.js", from, to);
  return c ? [c.PictureFolds, SSD] : null;
}
function brokenSSD(from, to) {
  const c = loaded("solar_system_drawer.js", from, to);
  return c ? [PF, c.SolarSystemDrawer] : null;
}

let failures = [];
const breaks = [
  ["a phone offered a landscape card whose twin has a portrait file",
   brokenPF("return !(files.landscape && !files.portrait && twinFiles.portrait);", "return true;")],
  ["a \"none\" card offered on a phone",
   brokenPF("if (v.shape === \"none\") { return false; }", "")],
  ["a place naming no row dropped without a word",
   brokenPF("if (!key) { unplaced.push({ id: v.id, place: p }); return; }", "if (!key) { return; }")],
  ["a picture's words not found",
   brokenSSD("return e && holds(e.words);", "return false;")],
  ["a picture's words adding rows while a group matches",
   brokenSSD("const alone = n === 0 && all.length === 0;", "const alone = true;")],
  ["a scene listed among the saved pictures",
   brokenPF("if (!v || isScene(v) || isEncounter(v) || isLink(v) || !placesOf(v).length) { return; }", "if (!v || isEncounter(v) || isLink(v) || !placesOf(v).length) { return; }")],
  // L-529: encounters.
  ["an encounter listed among the saved pictures",
   brokenPF("if (!v || isScene(v) || isEncounter(v) || isLink(v) || !placesOf(v).length) { return; }", "if (!v || isScene(v) || isLink(v) || !placesOf(v).length) { return; }")],
  ["a story not marked as one",
   brokenPF("if (v[ENCOUNTER_FIELD].story === true) { e.story = true; }", "")],
  ["an encounter's fold after its row's saved pictures",
   brokenPF('["scenes", "encounters", "links", "pictures"]', '["scenes", "links", "pictures", "encounters"]')],
  ["an encounter hidden while a body matches",
   brokenSSD("return e.scene || e.encounter || e.link; });", "return e.scene || e.link; });")],
  ["an encounter counted as a picture",
   brokenSSD("if (e.scene) { s++; } else if (e.encounter) { en++; } else if (e.link) { l++; } else { p++; }",
             "if (e.scene) { s++; } else if (e.link) { l++; } else { p++; }")],
  // L-540: links.
  ["a link listed among the saved pictures",
   brokenPF("if (!v || isScene(v) || isEncounter(v) || isLink(v) || !placesOf(v).length) { return; }",
            "if (!v || isScene(v) || isEncounter(v) || !placesOf(v).length) { return; }")],
  ["a link's fold after its row's saved pictures",
   brokenPF('["scenes", "encounters", "links", "pictures"]', '["scenes", "encounters", "pictures", "links"]')],
  ["a link hidden while a body matches",
   brokenSSD("return e.scene || e.encounter || e.link; });", "return e.scene || e.encounter; });")],
  ["a link counted as a picture",
   brokenSSD("} else if (e.link) { l++; } else { p++; }", "} else { p++; }")],
  ["a card shown in its first place only",
   brokenPF("    if (!out.length && isScene(v)) { out.push(SCENES_ROW); }\n    return out;", "    if (!out.length && isScene(v)) { out.push(SCENES_ROW); }\n    return out.slice(0, 1);")],
  ["a shell refused as a place",
   brokenPF("      function (r) { return !!r.isShell && (r.shellKey ? r.shellKey === place : r.shell === place); },\n", "")],
  ["a card counted once per place",
   brokenSSD("        if (counted[e.id]) { return; }\n", "")],
  ["a scene's own opening taking what was kept",
   brokenPF("if (back.to === openedHref) { return \"keep\"; }", "")],
  ["a scene hidden while a body matches",
   brokenSSD("const shows = alone ? hit : hit.filter(function (e) { return e.scene || e.encounter || e.link; });", "const shows = alone ? hit : [];")]
];
const caught = [];
breaks.forEach(function (b) {
  if (!b[1]) { failures.push("SELF-TEST: the text to break for " + b[0] + " is not in the file"); return; }
  if (cases(b[1][0], b[1][1]).length) { caught.push(b[0]); }
  else { failures.push("SELF-TEST: the checks stayed green with " + b[0]); }
});
console.log("Self-test: the cases fail on " + caught.join("; ") + ".");

// 1 and 2 on the real files.
failures = failures.concat(cases(PF, SSD));

// 3. The real files.
const meta = JSON.parse(fs.readFileSync(path.join(root, "gallery", "gallery_metadata.json"), "utf8"));
const cfg = JSON.parse(fs.readFileSync(path.join(root, "data", "objects_config.json"), "utf8"));
// The root's rows as the page has them: the served rows, and the Sun's
// shells, which compose places among them (a served shell is a member
// carrying a display name, the rule smoke_scene_address.js reads).
const sunShells = [];
(cfg.objects || []).filter(function (o) { return o.slug === "sun"; }).forEach(function (o) {
  const feats = (o.features && typeof o.features === "object") ? o.features : {};
  Object.keys(feats).forEach(function (g) {
    const v = feats[g];
    if (!v || typeof v !== "object") { return; }
    if ("name" in v) { sunShells.push({ shell: g, shell_key: g, label: v.name }); }
    Object.keys(v).forEach(function (m) {
      if (v[m] && typeof v[m] === "object" && typeof v[m].name === "string") { sunShells.push({ shell: m, shell_key: m, label: v[m].name }); }
    });
  });
});
const rows = SSD.rowsFromServed(cfg.rooms["solar-system"].drawer.rows.concat(sunShells));
const cards = meta.visualizations || [];
const byId = {};
cards.forEach(function (v) { byId[v.id] = v; });
const roomLive = /^interactive\.html\?exhibit=(solar-system|sun|earth)$/;
// L-540: the link cards with no place, which the lobby's Featured carries.
console.log("Link cards with no place in the drawer: " + ((meta.visualizations || []).filter(function (v) {
  return PF.isLink(v) && !PF.isScene(v) && !PF.isEncounter(v) && !PF.placesOf(v).length; }).map(function (v) {
  return v.id; }).join(", ") || "none"));
cards.forEach(function (v) {
  const ss = typeof v.room === "string" && (v.room === "solar_system" || v.room.indexOf("solar_system/") === 0);
  // L-540: a link card (another website's address) may have no place; the
  // lobby's Featured carries it.
  if (ss && !(v.live && roomLive.test(v.live)) && !PF.isLink(v) && !PF.placesOf(v).length) {
    failures.push("Solar System card " + v.id + " has no place in the drawer (" + PF.FIELD + ")");
  }
  if (v[PF.FIELD] && !ss) { failures.push("card " + v.id + " outside the Solar System has a place in its drawer"); }
  if (v[PF.FIELD] !== undefined && typeof v[PF.FIELD] !== "string" &&
      !(Array.isArray(v[PF.FIELD]) && v[PF.FIELD].length > 1 && v[PF.FIELD].every(function (p) { return typeof p === "string" && p; }))) {
    failures.push("card " + v.id + "'s " + PF.FIELD + " is neither one place nor a list of two or more: " + JSON.stringify(v[PF.FIELD]));
  }
  const twin = v.sibling && byId[v.sibling];
  if (twin && JSON.stringify(PF.placesOf(v)) !== JSON.stringify(PF.placesOf(twin))) {
    failures.push("twins " + v.id + " and " + twin.id + " are placed apart: " + JSON.stringify(v[PF.FIELD]) + ", " + JSON.stringify(twin[PF.FIELD]));
  }
});
const label = {};
rows.forEach(function (r) { label[r.key] = r.isGroup ? r.label : (r.slug === "sun" ? "Sun" : r.slug); });
cfg.rooms["solar-system"].drawer.rows.forEach(function (r) { if (r.slug && r.label) { label[r.slug] = r.label; } });
rows.forEach(function (r) { if (r.isShell || r.isDrawing) { label[r.key] = r.label; } });
Object.keys(label).forEach(function (k) {
  label[PF.sceneFoldFor(k, "center")] = "Scenes, under " + label[k];
  label[PF.encounterFoldFor(k)] = "Encounters, under " + label[k];   // L-529
  label[PF.linkFoldFor(k)] = "Links, under " + label[k];             // L-540
});
[true, false].forEach(function (phone) {
  const folds = PF.foldsFrom(meta, rows, phone);
  const screen = phone ? "phone" : "desktop";
  // L-529: every encounter card sits in an Encounters fold at each place.
  cards.filter(PF.isEncounter).forEach(function (v) {
    PF.placesOf(v).forEach(function (p) {
      const k = PF.rowKeyFor(p, rows);
      if (!k || !(folds.byKey[PF.encounterFoldFor(k)] || []).some(function (e) { return e.id === v.id; })) {
        failures.push("on a " + screen + ", the encounter " + v.id + " is not in an Encounters fold beside " + p);
      }
    });
  });
  // L-540: every link card with a place sits in a Links fold at each place.
  cards.filter(function (v) { return PF.isLink(v) && !PF.isScene(v) && !PF.isEncounter(v); }).forEach(function (v) {
    PF.placesOf(v).forEach(function (p) {
      const k = PF.rowKeyFor(p, rows);
      if (!k || !(folds.byKey[PF.linkFoldFor(k)] || []).some(function (e) { return e.id === v.id; })) {
        failures.push("on a " + screen + ", the link card " + v.id + " is not in a Links fold beside " + p);
      }
    });
  });
  folds.unplaced.forEach(function (u) {
    failures.push("on a " + screen + ", " + u.id + "'s place " + u.place + " names no row the room serves");
  });
  if (phone) {
    folds.keys.forEach(function (k) {
      folds.byKey[k].forEach(function (e) {
        if (byId[e.id].shape === "none") { failures.push("the \"none\" card " + e.id + " is offered on a phone"); }
      });
    });
  }
  console.log("On a " + screen + ", " + folds.count + " pictures, " + folds.scenes + " scenes, " +
              folds.encounters + " encounter(s) and " + folds.links + " link(s) in " +
              folds.keys.length + " folds:");
  folds.keys.forEach(function (k) {
    console.log("  " + (label[k] || k) + " (" + folds.byKey[k].length + "): " +
                folds.byKey[k].map(function (e) { return e.title + " [" + e.id + "]"; }).join("; "));
  });
});

// 4. The pages.
const page = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
[["<script src=\"gallery/picture_folds.js\"></script>", "interactive.html does not load gallery/picture_folds.js"],
 ["window.PictureFolds.foldsFrom(meta, ssDrawer.rows,", "the room does not ask the file which pictures go where"],
 ["window.PictureFolds.isPhone(window)", "the room does not ask the file which screen it is on"],
 ["window.PictureFolds.searchWords(ssDrawer.pictures)", "Find is not handed the pictures' words"],
 ["SSD.WORDS.found(hits.n, hits.g, hits.p, hits.s, hits.e, hits.l)", "the count line does not count pictures, scenes, encounters and links found"],
 ["shell_key: shellKeyOf[s.key] || null", "the root's shell rows do not carry their served shell key, so no card can name one as a place (L-519 part 2)"],
 ["ssPictureFold(list, entry.key, entry.depth || 0);\n            return;", "a group row's fold is not built after it"],
 ["ssWireRow(row, sunGroups[k], k, list);\n            // L-517: the body's saved pictures, in a fold under its row,\n            // or after the groups beside it (a \"folds\" entry, L-578).\n            if (!entry.foldsLater) { ssPictureFold(list, entry.key, entry.depth || 0); }",
  "a body row's fold is not built after it"],
 // L-578 part F: a body with a group beside it (Earth, Spacecraft) has
 // its folds built after that group, at the plan's "folds" entry.
 ["if (entry.kind === \"folds\") {\n            if (ssDrawer) { ssPictureFold(list, entry.key, entry.depth || 0); }",
  "a body's folds are not built after the group beside it (L-578 part F)"],
 ["if (reset) { ssDrawer.picFolds = {}; }", "Reset does not fold every picture fold shut"],
 ["picFolds: {}", "the room does not open with every picture fold closed"],
 ["PF.returnState(EXHIBIT_ASKED, foldId, entry.id, window.location.href, to)", "opening a picture or a scene does not keep its fold for Back"],
 ["if (EXHIBIT_ASKED === EXHIBIT && !entry.scene && !entry.encounter) { treeTickMemoryKeep(); }", "opening a picture does not keep the room's ticks, or a scene or an encounter keeps them"],
 ["const to = (entry.scene || entry.encounter)\n        ? new URL(entry.href, window.location.href).href : null;", "opening a scene or an encounter does not keep its address (L-519, L-529)"],
 ["<script src=\"gallery/encounter.js\"></script>", "interactive.html does not load gallery/encounter.js (L-529)"],
 ["return window.Encounter ? window.Encounter.rowDates(card, cfgTree) : null;", "the room does not read an encounter's dates from the plan (L-529)"],
 ["if (e.encounter && e.dates) {", "an encounter's dates are not printed beside its name (L-529)"],
 ["PF.foldsAt(pics, rowKey).forEach(function (foldId) {", "a row's folds are not built in the file's order, Scenes first (L-519)"],
 ["head.querySelector(\".rname\").textContent = scenes ? PF.WORDS.scenes :\n        (encs ? PF.WORDS.encounters : (links ? PF.WORDS.links : PF.WORDS.fold));", "the Scenes, Encounters and Links folds do not carry their own names (L-519, L-529, L-540)"],
 ["line.textContent = scenes ? PF.WORDS.scenesLine :\n        (encs ? (entries.every(function (e) { return e.story; }) ?\n            PF.WORDS.storiesLine : PF.WORDS.encountersLine) : (links ? PF.WORDS.linksLine : PF.WORDS.line));", "the Scenes, Encounters and Links folds do not carry their own lines (L-519, L-529, L-540)"],
 ["(scenes ? SCENE_MARK : (encs ? ENCOUNTER_MARK : (links ? LINK_MARK : PICTURE_MARK)))", "the Scenes, Encounters and Links folds do not carry their own marks (L-519, L-529, L-540)"],
 ["const LINK_MARK =\n    '<svg class=\"picmark\" viewBox=\"0 0 14 12\" aria-hidden=\"true\">'", "the Links fold has no mark of its own in the picture marks' style (L-540)"],
 ["        if (e.link) {\n            a.target = \"_blank\";\n            a.rel = \"noopener\";\n        } else {\n            a.addEventListener(\"click\", function () { ssPicOpen(foldId, e); });\n        }",
  "a link does not open in a new tab, or keeps the room for Back (L-540)"],
 ["const PAGE_OPENED_HREF = window.location.href;", "the page does not keep the address it was opened at (L-519)"],
 ["const does = PF.returnFor(PF.readReturn(text), PAGE_OPENED_HREF);\n        if (does === \"keep\") { return false; }",
  "a scene's own opening takes what was kept for Back (L-519)"],
 ["const rowKey = pics.rowOf[foldId];", "a fold does not show by the row it sits under (L-519)"],
 ["if (ssDrawer) { ssPicReturn(); }", "the room does not take what was kept for Back"],
 ["window.sessionStorage.removeItem(PF.RETURN_KEY);", "what was kept for Back is not taken once"],
 ["'<span class=\"pick\"><span class=\"parrow\">\\u2192</span></span>'", "a picture has no arrow where a tick box would be"]
].forEach(function (c) { if (page.indexOf(c[0]) < 0) { failures.push(c[1] + " (L-517)"); } });
if (/sun-pic[^"]*"[^\n]*class="box"/.test(page)) { failures.push("a picture row carries a tick box (L-517)"); }
const lobby = fs.readFileSync(path.join(root, "index.html"), "utf8");
[["sessionStorage.getItem('po_room_return')", "index.html does not read what the room kept"],
 ["/\\/interactive\\.html$/.test(roomRef.pathname)", "index.html does not check that the room sent the visitor"],
 ["var toRoom = viz ? (openedFromRoom(viz) ? 'back' : (liveRoomFor(viz.room) ? 'open' : '')) : '';",
  "a card the room opened shows no way back to it"],
 ["toRoom === 'back' ? backToRoom : function () { showRoom(viz.room, true); });",
  "the header's way to the room is not wired"],
 ["if (openedFromRoom(viz)) { backToRoom(); return; }", "the turn card's back does not go to the room"],
 ["if (window.history.length > 1) { window.history.back(); return; }", "the way back does not step back through history"],
 // Part 3: the Solar System subject page gone, and Back.
 ["var live = liveRoomFor(path);\n            if (live) {", "a room address under a door with no page is not sent to its live room"],
 ["else window.location.replace(live);", "an old address is not replaced by the room, so Back would land on it again"],
 ["if (DOORS[d].key !== key || !DOORS[d].opens) continue;", "the page does not read the door's \"opens\""],
 ["window.addEventListener('popstate', routeFromHistory);", "the page does not answer popstate, so Back can leave a page drawn"],
 ["window.addEventListener('hashchange', routeFromHistory);", "the page does not answer hashchange"],
 ["if (!currentVizId && currentRoom && hash === 'room=' + currentRoom) return;",
  "the second of Back's two signals draws the screen again"]
].forEach(function (c) { if (lobby.indexOf(c[0]) < 0) { failures.push(c[1] + " (L-517)"); } });
if (page.indexOf("if (door && door.opens) { return; }") < 0) {
  failures.push("a room under a door with no page still draws its chain (\"Solar\") in the top bar (L-517)");
}
// The door that has no page names a card that is a live room.
const config = JSON.parse(fs.readFileSync(path.join(root, "gallery", "gallery_config.json"), "utf8"));
const opening = (config.doors || []).filter(function (d) { return d.opens; });
opening.forEach(function (d) {
  const card = (meta.visualizations || []).find(function (v) { return v.id === d.opens; });
  if (!card || !card.live) {
    failures.push("door " + d.key + " opens \"" + d.opens + "\", which is not a live card (L-517)");
  }
});
console.log("Doors with no page of their own: " + (opening.length ? opening.map(function (d) {
  return d.key + " -> " + d.opens; }).join(", ") : "none"));

if (failures.length) {
  console.log("=== FAIL: " + failures.length + " ===");
  failures.forEach(function (f) { console.log("  - " + f); });
  process.exit(1);
}
console.log("=== PASS: a phone is offered the portrait twins and a desktop the landscape " +
            "ones, never a \"none\" card on a phone; every Solar System picture has a " +
            "place naming a row the room serves; Find finds a picture's words; and both " +
            "pages wire the folds and the way back; the Solar System's addresses open " +
            "its live room, and Back answers both of its signals; and every scene sits in " +
            "the Scenes fold under the Sun, opens its own link, and Back returns to the room; " +
            "and every link card with a place sits in a Links fold beside its row and opens in a new tab ===");
