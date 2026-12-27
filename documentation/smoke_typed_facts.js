// smoke_typed_facts.js -- no fact about nature is typed in the rooms' code.
//
// node documentation/smoke_typed_facts.js
//
// Run from the gallery root (gallery_maintenance_run.py runs it as the
// "Typed facts" row, gating). It takes no arguments: every file it reads
// is found from this file's own folder.
//
// WHY THIS EXISTS (L-421 part 2, 2026-10-16)
//
// Tony's ruling of 2026-10-06 (interactive-exhibit 1.12): code types only
// sentences about the picture. A fact about nature, about a paper, or a
// source is SERVED with its feature's words, from data/objects_config.json,
// where its citation sits beside it. That day a survey found 17 facts
// typed in the Earth and Sun rooms' code, and three patches served them.
// The survey was run by hand and kept in neither repository, so nothing
// stopped an eighteenth. This is that survey, made a gating check.
//
// THE METHOD, the hand survey's (documentation/MANIFEST_L421_typed_
// facts_20261006.md, "How the list was found"):
//
//   1. Build both rooms the way documentation/smoke_hover_budget.js
//      does, with no browser: the Earth room from the recorded scene
//      (documentation/payload_earth_scene.json) through earth_geometry.js,
//      the Sun room straight from data/objects_config.json, with the
//      frame constants and the stored drawings from the served cache.
//   2. Build them again with EVERY served word replaced by a marker.
//      What a served word is, is read from tools/store_writer.py -- its
//      WORD_FIELDS, BELT_WORD_LISTS and SERVED_WORDS_PATCHED, and Earth's
//      orientation.words by their place -- not from a list kept here. The
//      first hand run guessed the list, missed `_model`, and reported two
//      served formulas as typed.
//   3. Any sentence the renderers produce that is still there WITHOUT the
//      marker was typed in the code.
//
// Every string the renderers hand on is read: each hover, each trace's
// name (the drawer rows' words), and the i panel's about, note, source,
// source_note and detail.
//
// WHAT A TYPED SENTENCE MAY BE, and the list is short and printed in full
// every run, so an addition shows:
//
//   - the pointer line a hover ends with (GalleryFeatures.HOVER_TAIL,
//     read from the renderers, not typed here) -- none since 2026-10-26
//     (L-494), when the first visit's note took its place;
//   - a NUMBER'S OWN LINE: a sentence whose numbers are served. Told
//     apart by a third build in which every served number is scaled: a
//     sentence whose numbers moved with it printed served numbers. Its
//     typed words must be a label -- at most LABEL_WORDS words that are
//     not units -- or it is reported (below);
//   - a sentence on ALLOWED, each with its reason: about the picture, or
//     the page's own account of its data, which interactive-exhibit lets
//     the page carry with its source in the page. A number's own line
//     whose typed words say more than a label may be on it too, by its
//     shape (digits as #).
//
// Anything else FAILS, named by room, feature and where it was printed.
//
// REPORTED, NOT FAILED: OPEN lists sentences found on this check's first
// run whose class needs Tony's ruling (L-451): a number's sentence whose
// typed words say more than a label, and a room description's sentence
// stating a fact with no source in the page. Each is printed in full every
// run. One not on OPEN of either kind fails.
//
// THE ROOMS' OWN DESCRIPTIONS. What a visitor reads in the i panel before
// naming a shell is the page's own text, SUN_INFO_HTML and EARTH_INFO_HTML
// in interactive.html; the renderers never build it. Every sentence of it
// must be on DESCRIPTIONS -- about the page or the picture, or sourced in
// the page -- or on OPEN. A new or changed sentence fails, named, so it is
// read once.
//
// A CHECK THAT CANNOT FAIL IS NOT PASSING. It also fails when: a served
// string key under either room's features is in none of the writer's four
// tuples (a word it could not mask); a vocabulary tuple cannot be read from
// the writer; the marker never appears in a masked build (the masking did
// nothing); a room builds no traces; or a scaled build moves no number.
//
// Exit code 0 on pass, 1 on failure, as its siblings.
//
// Written October 16, 2026 with Anthropic's Claude Opus 5.5 (L-421 part 2).
// Updated October 22, 2026 with Anthropic's Claude Opus 5.5 (L-465: the
// Sun's rotation axis is a drawn guide, and its name joins ALLOWED beside
// Earth's guides' names).
// Updated October 17, 2026 with Anthropic's Claude Opus 5.5 (L-451, Tony's
// rulings: OPEN is empty and the run says so; the Sun room's two sentences
// about what is drawn by choice are on DESCRIPTIONS. A number's own line
// may be on ALLOWED, by its shape: the Earth room's orbital period line,
// first met when the scene was re-recorded, is the first).
// Updated October 26, 2026 with Anthropic's Claude Opus 5.5 (L-494: the
// pointer line is served empty, and the run says none is served).
// Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515, Tony's
// phone look: the Sun line's length sentence on ALLOWED follows the line,
// which now reaches a little past the farthest shell or orbit shown.)

// Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-541, the
// rooms' clock: two ALLOWED sentences follow Earth's guides, which now
// name JPL's clock (the Sun line's elements date and the Moon's arc);
// and Earth's period, served words since L-535, is masked in both passes,
// so its reason sentence, in the re-recorded scene, is not read as typed.)
// Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-541, the
// rooms' clock: the recorded Earth scene's date is the driver's
// moment_utc_jd, the date line's minute on UTC, since the old epochJd is
// gone.)
// Updated December 24, 2026 with Anthropic's Claude Opus 5.6 (L-600: the Sun
// line's allowed sentence says "center", as the page does.)

"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }

// A number's own line may carry at most this many typed words that are
// not units -- "Sunward standoff", "From ... to", "That is about".
const LABEL_WORDS = 5;

// Words a number's line may carry beyond its label: the units and the
// joining words of a served number printed in two units.
const UNIT_WORDS = new Set([
  "km", "au", "pc", "earth", "radii", "radius", "solar", "sun", "deg",
  "degrees", "hours", "hour", "days", "day", "years", "year", "nt", "npa",
  "per", "and", "or", "plus", "minus", "to", "from", "by", "at", "of",
  "about", "is", "it", "that", "the", "a", "utc"
]);

// Typed sentences allowed in the rooms' code, each with its reason. Digits
// are written as # (a number the code computed, not a served one).
const ALLOWED = [
  // L-529 (guided encounters), 2026-12-26: BepiColombo's arrival, the
  // sentences typed in gallery/encounter_story.js (WORDS), for Tony's look
  // at its words. Its facts are the orrery's served words.
  ["The bright line is where BepiColombo has been.",
   "the picture: what its two lines show (L-529)"],
  ["The faint line is where it goes next.",
   "the picture: what its two lines show (L-529)"],
  ["JPL has no path for Mio yet, so only the place where it separated is marked.",
   "the page's own account of its data: asked of JPL Horizons on 2026-12-26 (L-529)"],
  ["This is the edge of the Hill sphere",
   "the craft's box at a crossing, from the package's two distances (L-529)"],
  ["More about BepiColombo and Mio, and the sources for everything you see, are here.",
   "the story's note on the i button: what the panel holds (L-529)"],
  ["Hill sphere: largest # km, smallest # km",
   "the picture: what the two dashed circles are; the figures are the orrery's rows (L-529)"],
  ...["On this date: # km", "Smallest: # km", "Largest: # km"].map(s => [s,
      "the picture: which circle is which; the figures are the package's and the orrery's rows (L-529)"]),
  ...["Play", "Pause", "Home", "Zoom in", "Zoom out", "Animation zoom: on", "Animation zoom: off",
      "How long the story plays", "Date", "Close", "The story", "Hill sphere", "Sodium tail",
      "Loading the encounter\u2026"].map(s => [s, "a control's name (L-529)"]),
  ...["What we see", "What we measure", "What we infer", "Sources"].map(s => [s,
      "a heading over the orrery's served words (L-529)"]),
  ...["#", "# km", "Oct #", "Nov #", "Dec #"].map(s => [s,
      "the card's chart: a number in a circle, a line's distance, a day from the package (L-529)"]),
  // L-529 (guided encounters), 2026-11-20: the encounter's typed sentences
  // (gallery/encounter.js, WORDS), for Tony's look at its words.
  ["JPL states no accuracy for this position.",
   "the page's own account of its data: JPL's uncertainty for a spacecraft's or a Lagrange point's position reads \"n.a.\" (L-484's sentence, provenance-discipline 2.36); the encounter's box (L-529)"],
  ["Each frame is one hour.",
   "the picture: how the encounter plays (L-529)"],
  ["A speed is worked from JPL's three velocity components.",
   "the page's own account of its data: how the one figure the tool works out was worked (L-529)"],
  ["Its warp and width are drawn to show the shape, not measured.",
   "the streamer belt's caveat, a drawing choice (manifest S4, 2026-10-06)"],
  ["North pole up the gold line; the ring is the equator on the crust.",
   "the picture: what the axis and its ring show"],
  ["Axis drawn to # km (# AU) -- a drawing length.",
   "the picture: the axis's drawn length"],
  ["The turning is not animated, because nothing on the crust marks a longitude to watch it by.",
   "the picture: why the turning is not shown"],
  ["Toward the Sun at ###, from Earth's center.",
   "the picture: the Sun line's date"],
  ["Earth-Sun distance: # km (# AU)",
   "the scene: the page's own propagated distance"],
  // L-515, Tony's phone look of 2026-11-07: the line now reaches about 10
  // percent past the farthest shell or orbit drawn, so its sentence says so.
  ["Line drawn a little past the farthest shell or orbit shown; the Sun is far beyond it.",
   "the picture: the Sun line's drawn length"],
  ["The brighter arc is the part of the Moon's orbit where this page's propagation is trusted to within # deg: # days either side of the elements' epoch.",
   "the page's own account of its data: the Moon arc's trust window"],
  ["The arc runs from ### #:# to ### #:# (JPL's clock, TDB).",
   "the scene: the arc's dates, on JPL's clock (L-541)"],
  ["There is no longer span to choose: this scene is one epoch, and the arc is the stretch of orbit the served elements are trusted for.",
   "the picture: why the arc has this length"],
  ["r = # AU (# km)", "the scene: the Moon's propagated distance"],
  ["x = # AU, y = # AU, z = # AU", "the scene: the Moon's propagated position"],
  // L-481 (Tony, 2026-10-24): the three Horizons source lines carry its address.
  ["Direction from Earth's heliocentric osculating elements in the served cache, JPL Horizons (https://ssd.jpl.nasa.gov/horizons/) (elements at JD # on JPL's clock, TDB), propagated to the epoch by the assembler's Kepler solver (render_orbits.py).",
   "the page's own account of its data, with its source (interactive-exhibit: claims about itself)"],
  ["JPL Horizons (https://ssd.jpl.nasa.gov/horizons/) osculating elements for the Moon about Earth, served in coverage_index.json with its measured trust window (two-body rate check against Horizons, gallery-cache-builder).",
   "the page's own account of its data, with its source"],
  // A number's own line may be ALLOWED too, by its shape (L-451, 2026-10-17).
  // This one entered the Earth room with L-431 build 3 and was first met
  // when the scene was re-recorded for L-330: the period, its body and its
  // centre are the orrery's served labels (L-445), the rest is where the
  // page's number came from.
  ["Orbital period: # years (# days), for the Earth-Moon center of mass, around the Sun, from JPL Horizons, fetched ###.",
   "the page's own account of its data: the served period, for the served body and centre, with its source and fetch date"],
  // L-513 (the Moon's standards), 2026-11-06: the Moon's text box in the
  // Earth room. Its period line, the Solar System room's sentence with the
  // served centre; its distance from Earth, worked out on the page; and one
  // sentence saying which error set the distance's digits, in the orrery's
  // words for the Moon (position_accuracy._distance_sentence). Typed, about
  // the page's own figures; Tony's look at the box is their ruling.
  // L-513, the same evening: Tony's ruling that a period under a year
  // prints in days only, so the Moon's line has no years figure.
  ["Orbital period: # days, around Earth, from JPL Horizons, fetched ###.",
   "the page's own account of its data: the served period, around the served centre, with its source and fetch date"],
  // L-558 (Part 2, item 4): the lines for Mars's moons (L-514, Nov 15) and
  // Jupiter's (Tony's stopgap of Dec 1, 23:20) gave way to sentence P, the
  // orrery's served sentence (Dec 1, 11:36), read as served words above.
  ["# AU from Earth (# km).", "the scene: the Moon's propagated distance"],
  // L-558 (the orrery's COORD_L558_jupiter_website_build_brief_20261202.md,
  // Part 2, item 2): sentence 6's new words (Tony, Dec 1, 11:36), in place
  // of "This distance is rounded to how far this page's working-out from
  // JPL's orbit may have drifted by the minute shown.", which the night's
  // measured miss made untrue; Q's second figure (Dec 1, 11:15); and the
  // one sentence of E2 and its variant (Dec 1, 11:26; Dec 2, 16:17) that
  // names no served word. Their numbers are filled by the page.
  ["This distance is rounded.",
   "how the page works: which error set the distance's digits (L-558, sentence 6, Tony 2026-12-01, 11:36)"],
  ["This page works it out from the latest orbit it got from JPL, and shows only the figures our nightly check supports.",
   "how the page works: the night's check sets the digits (L-558, sentence 6, Tony 2026-12-01, 11:36)"],
  ["The moon is drawn within about # km of where JPL puts it.",
   "the page's own account of its data: the night's measured miss in position, served (L-558, Q, Tony 2026-12-01, 11:15)"],
  ["We check this slip every night.",
   "the page's own account of its data: E2 and its variant (L-558, Tony 2026-12-01, 11:26; 2026-12-02, 16:17)"],
  ["This distance is shown to the whole kilometer.",
   "how the page works: which error set the distance's digits (L-513)"],
  ["This distance is rounded to JPL's published accuracy for the Moon's orbit around Earth.",
   "how the page works: which error set the distance's digits (L-513)"],
  ["JPL's published accuracy for the Moon's orbit around Earth is finer.",
   "the page's own account of its data: the served accuracy row is finer than the digits printed (L-513)"],
  ["Moon's orbit, drawn around Earth", "the picture: the drawn orbit's name and its served centre"],
  // L-515 step 2b, part 1 (Tony's ruling 18 of 2026-11-09): a moon's box
  // past the span the cache builder checked its elements over says so, in
  // words proposed for Tony's phone look; the span is the served trust
  // block's delta_days, written in hours under a day and days above.
  // Tony's phone look of 2026-11-10 replaced the two sentences with his
  // one, the orbit's date printed on JPL's clock (L-504): one entry per
  // month, midnight or not, hours or days (spanWordsAllowed, below).
  // Tony's sentence of 2026-10-01 (L-399), the Solar System room's, now
  // met here: a moon with no accuracy row served (Io, Titan, Pluto, Charon).
  ["JPL's own uncertainty for this position is not yet included.",
   "the page's own account of its data: no accuracy row is served for this body (Tony, 2026-10-01)"],
  // L-560 (a digit is earned), the rule's build, Part B, 2026-11-29: every
  // distance in millions of kilometres with au beside it, kilometres first
  // near a body (the retired Earth room's Moon box takes the form through
  // the shared distanceLine; Tony's ruling of the same day leaves that
  // room's own words as they are); and the box's sentences, the ruled
  // words of the orrery's documentation/WORDS_L560_box_words_20261127.md
  // (4, 5, 6, 8, 9, 10), the brief's ruling 2, and the orrery's sentence
  // for a figure not fetched, for a comet on an open path (Tony's "first B
  // then A" of 2026-11-29). Cut into sentences as this check reads them.
  ["# million km from Earth (# au).", "the scene: the Moon's propagated distance, by the rule (L-560)"],
  ["Worked out from JPL's orbit and shown to four figures.",
   "how the page works: what the fallback's four figures rest on (L-560, sentences 5 and 8)"],
  ["We have not yet read a source for how finely this position is known.",
   "the page's own account of its data: no source read yet (L-560, sentence 5, Tony 2026-11-27, 21:22)"],
  // L-558: sentence 8's plain rewrite (Tony, Dec 2, 12:32), its last
  // clause only where the body's entry serves a check (13:49).
  ["JPL does not say how precisely it knows this position.",
   "the page's own account of its data: JPL states none (L-558, sentence 8, Tony 2026-12-02, 12:32)"],
  ["Measurements by other astronomers agree with JPL's place closely enough for four figures.",
   "the page's own account of its data: the checks on record (L-558, sentence 8, Tony 2026-12-02, 12:32)"],
  ["Measurements by other astronomers agree with JPL's place closely enough for four figures; they are listed under the i button.",
   "the page's own account of its data: the checks on record, listed in the panel (L-558, sentence 8, Tony 2026-12-02, 13:49)"],
  ["This distance is rounded to how far this page's working-out between JPL's points may be off at the minute shown.",
   "how the page works: the working-out between points set the digits (L-560, sentence 4)"],
  ["No distance is shown: JPL's own uncertainty for this position is not yet included.",
   "the page's own account of its data: JPL's figure not fetched, so no number (L-560, sentence 9)"],
  ["No distance is shown: JPL was asked for its own uncertainty for this position, but its answer did not match this position.",
   "the page's own account of its data: JPL's answer refused, so no number (L-560, sentence 10)"],
  ["Taken from JPL's path and shown to four figures.",
   "how the page works: a path's four figures (L-560, ruling 2, Tony 2026-11-28, 21:51)"],
  ["JPL states no uncertainty for this distance.",
   "the page's own account of its data: JPL states none for a craft (L-560, ruling 2)"],
  ["Shown to four figures: JPL's own uncertainty for this position is not yet included.",
   "the page's own account of its data: a comet on an open path, its figure not fetched (L-560, Tony 2026-11-29)"],
  // Since 2026-10-29 its two dates say UTC, the retrieved moment to the
  // minute (Tony's phone look of 2026-10-28, 23:39: every date the i
  // panel's source lines print says UTC).
  ["Pole: JPL Horizons (https://ssd.jpl.nasa.gov/horizons/), served by the gallery cache builder for ### UTC: the pole is observer quantity # for target #, seen from @sun, retrieved ### #:# UTC.",
   "the pole of date's query, printed from the cache builder's served record (L-421 E4)"],
  ["The tilt is the angle between Earth's pole of date and the pole of the Earth-Moon barycenter's orbit of date, both turned into the ecliptic of J# by the frame angle; that orbit is target # about @sun, in the ecliptic plane.",
   "the page's own account of how the served tilt was computed"],
  // The names of the drawn guides and the Moon's traces: the drawer's and
  // the legend's labels for things the page draws.
  ["Earth: Rotation Axis and Equator", "the picture: a guide's name"],
  ["Earth: Sun Direction", "the picture: a guide's name"],
  ["Earth: Terminator (day-night line)", "the picture: a guide's name"],
  // L-465 (2026-10-22): the Sun's rotation axis, a guide like Earth's, its
  // name in Tony's approved words of this day.
  ["Sun: Rotation Axis", "the picture: a guide's name"],
  ["Moon", "the picture: a body's name"],
  ["Moon label", "the picture: a trace's name"],
  ["Moon (orbit and position)", "the picture: a trace's name"],
  ["Moon (osculating orbit)", "the picture: a trace's name"],
  ["Moon osculating orbit info", "the picture: a trace's name"],
  ["Moon trusted arc", "the picture: a trace's name"],
  ["Moon: trusted arc of the orbit", "the picture: a trace's name"]
];

// The rooms' own descriptions in interactive.html, sentence by sentence,
// each with its class. A sentence not here, and not on OPEN, fails.
const DESCRIPTIONS = [
  // The Sun room.
  ["The Sun", "a heading"],
  ["The Sun's shells, drawn from measured radii held in the orrery's own constant store.", "the page's account of its data"],
  ["Name a shell and its source appears above, so you can see where every number came from.", "how to use the page"],
  ["This view spans a quarter of an astronomical unit - the core out through the outer corona, with the streamer belt in frame.", "the picture"],
  ["Shells larger than that are listed in the drawer at the foot of the screen rather than dropped.", "the picture"],
  ["Tick one and it draws; tap its name and the view moves to hold it.", "how to use the page"],
  ["The computation runs in your browser via Pyodide, using the same Python the desktop orrery uses.", "the page"],
  ["No server.", "the page"],
  // L-481 (Tony, 2026-10-24): "inventor's" reads "creator's".
  ["Part of Paloma's Orrery - named for the creator's daughter.", "the page"],
  ["The shell radii are drawn from the published sources named in this panel.", "the page's account of its data"],
  ["They are long-term averages, and nothing here moves with time, so this scene has no date, as the line under the title says.", "the picture"],
  ["Rooms that show orbiting bodies take their orbit values from JPL Horizons and credit them there.", "the page's account of its data, sourced"],
  ["Each number is shown to as many digits as its source actually supports, and no more.", "the page's precision rule"],
  ["That is a claim about precision, not accuracy - how finely a thing was measured, not how close it is to the truth.", "the page's precision rule"],
  ["A value can be precise and still be wrong, which is why the source is named beside it.", "the page's precision rule"],
  ["Some of what you see is drawn to show a shape rather than measured - the streamer belt's warp, the clumping of the Oort cloud, the thinning at the galactic plane.", "the picture: what is drawn rather than measured (L-451, Tony 2026-10-17)"],
  ["Where that is so, the text beside it says so.", "the page: where a visitor reads what was drawn by choice (L-451, reworded by Tony 2026-10-17)"],
  // The Earth room.
  ["Earth", "a heading"],
  ["Earth's shells, from the inner core out to the Hill sphere, drawn from measured radii held in the orrery's own constant store.", "the page's account of its data"],
  ["Name a shell and its source appears in the line under its link above, so you can see where every number came from.", "how to use the page"],
  ["You arrive inside the atmosphere's reach: the interior, the two atmosphere shells and low Earth orbit, with the rotation axis and the direction to the Sun.", "the picture"],
  ["The geostationary ring, the radiation belts, the magnetopause and bow shock, the geocorona, the Hill sphere, the day-night line and the Moon wait in the drawer at the foot of the screen.", "the picture"],
  ["This scene is one moment - the date in the Sun Direction's hover.", "the picture"],
  ["The Sun direction, the day-night line and the Moon's place are for that moment; the axis is the line Earth turns about, but the turning is not shown.", "the picture"],
  ["The Moon's orbit is drawn twice: a faint full ellipse, and a brighter arc where this page's propagation is trusted.", "the picture"],
  ["The magnetopause and the bow shock are drawn from published models - Shue and others (1998) and Jelinek and others (2012) - for quiet solar wind, with every number they need held in the orrery's store.", "the picture, sourced in the page"],
  ["Shell radii come from the published sources named in this panel.", "the page's account of its data"],
  ["The line under the title is the moment shown: the minute you opened this room, in UTC.", "the picture"],
  ["Earth's and the Moon's orbit values come from JPL Horizons, the Jet Propulsion Laboratory's service for where solar system bodies are, fetched each night; the page works them forward to that minute, and the Moon, Earth's tilt and the day-night edge are drawn for it.", "the page's account of its data, sourced"]
];

// Found on this check's first run, 2026-10-16, and held for Tony's ruling
// (L-451). Printed in full every run; they do not fail. One that is not
// here, of either kind, fails.
// L-451 closed on Tony's rulings of 2026-10-17, so this is empty: the
// five number sentences are served as their rows' hover_line (or, the
// tilt's, as orientation.words.tilt_of_date); the two description
// sentences about what is drawn by choice are on DESCRIPTIONS, the second
// reworded; the sentence on the belts' plane is cut. A sentence of either
// kind found again fails rather than being held here.
const OPEN = [];

// ---------------------------------------------------------------------
let failures = 0;
const problems = [];
function fail(message) { failures++; problems.push(message); }

// The served-string vocabulary, read from the writer (one home).
const writer = read("tools/store_writer.py");
function tupleOf(name) {
  const m = writer.match(new RegExp("^" + name + "\\s*=\\s*\\(([\\s\\S]*?)\\)", "m"));
  if (!m) { fail("could not read " + name + " from tools/store_writer.py"); return []; }
  return (m[1].match(/"([^"]+)"/g) || []).map(s => s.slice(1, -1));
}
const WORD_FIELDS = tupleOf("WORD_FIELDS");
const BELT_WORD_LISTS = tupleOf("BELT_WORD_LISTS");
const PATCHED = tupleOf("SERVED_WORDS_PATCHED");
const SETTINGS = tupleOf("SERVED_SETTINGS");
// L-558: a period's "sentence" (its once_around block, sentence P, Tony's
// ruling of Dec 1, 11:36) is the orrery's words, measured and written there
// and copied by tools/mirror_objects.py with the period; store_writer does
// not write it, so it is named here as served.
const WORDS = new Set(WORD_FIELDS.concat(BELT_WORD_LISTS, PATCHED, ["sentence"]));
const SETTING = new Set(SETTINGS);

// The renderers, as the page loads them.
global.window = global;
eval(read("gallery/feature_renderers.js"));
eval(read("gallery/earth_geometry.js"));
eval(read("gallery/solar_system_figures.js"));
const GF = global.GalleryFeatures;
const EG = global.EarthGeometry;
const frameNotes = GF.setFrameConstants(JSON.parse(
  read("data/solar-system/coverage_index.json")).frame_constants);
if (frameNotes.length) { fail("frame constants not served: " + frameNotes.join("; ")); }
(function () {
  const dir = path.join(ROOT, "data", "solar-system", "drawings");
  const map = {};
  if (fs.existsSync(dir)) {
    fs.readdirSync(dir).filter(n => /\.json$/.test(n)).forEach(n => {
      map[n.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dir, n), "utf8"));
    });
  }
  GF.setDrawings(map);
})();

// The marker ends its own sentence, so a typed sentence written right
// after a served word is still read as a sentence of its own rather than
// hidden inside the masked one.
const MARKER = "QQSERVEDWORDQQ.";
// Large enough to move a number printed to one figure (100 at one figure
// stays 100 when scaled by 1.37; it reads 300 when scaled by 3.3).
const SCALE = 3.3;

// Is every served string under these features a word or a setting? A key
// in neither could not be masked, so a typed-looking sentence from it
// would be blamed on the code -- or a typed one hidden by it.
const unclassified = new Map();
function classify(node, trail, underWords) {
  if (Array.isArray(node)) {
    node.forEach((x, i) => classify(x, trail + "/" + i, underWords));
    return;
  }
  if (!node || typeof node !== "object") { return; }
  for (const key of Object.keys(node)) {
    const v = node[key];
    const isText = typeof v === "string" ||
      (Array.isArray(v) && v.length && v.every(x => typeof x === "string"));
    if (isText && !underWords && !WORDS.has(key) && !SETTING.has(key)) {
      unclassified.set(key, trail + "/" + key);
    }
    if (v && typeof v === "object") {
      classify(v, trail + "/" + key, underWords || key === "words");
    }
  }
}

// The marker pass, and the scaled-number pass on top of it.
function masked(node, scale, underWords) {
  if (Array.isArray(node)) { return node.map(x => masked(x, scale, underWords)); }
  if (!node || typeof node !== "object") { return node; }
  const out = {};
  for (const key of Object.keys(node)) {
    const v = node[key];
    const word = underWords || WORDS.has(key);
    if (scale && key === "value" && typeof v === "number") {
      out[key] = v * SCALE;
    } else if (word && typeof v === "string") {
      out[key] = MARKER;
    } else if (word && Array.isArray(v) && v.every(x => typeof x === "string")) {
      out[key] = v.map(() => MARKER);
    } else {
      out[key] = masked(v, scale, underWords || key === "words");
    }
  }
  return out;
}

const config = JSON.parse(read("data/objects_config.json"));
function sunFeatures() {
  const sun = (config.objects || []).find(o => o && o.slug === "sun");
  if (!sun || !sun.features) { fail("data/objects_config.json has no sun features"); return []; }
  return Object.keys(sun.features).map(k => ({ object: "sun", feature: k, params: sun.features[k] }));
}
function earthPayload() {
  return JSON.parse(read("documentation/payload_earth_scene.json"));
}

// L-515 step 2b, part 1: the moons the root draws at their planets' places
// (every object fetched around a body the root lists), each box built by
// SolarSystemFigures.childBox from its config entry and its served record,
// at a minute past its checked span (half as far again past it, at least a
// day), so the span sentence is met in both its forms, hours and days. Its served words (name, description, period,
// the accuracy's citation) are masked, its distance and drift scaled.
const COVERAGE = JSON.parse(read("data/solar-system/coverage_index.json"));
function moonTraces(mode) {
  const SSF = global.SolarSystemFigures;
  const rootRows = {};
  ((((config.rooms || {})["solar-system"] || {}).drawer || {}).rows || []).forEach(r => {
    if (r && r.slug && r.slug !== "sun") { rootRows[r.slug] = true; }
  });
  const out = [];
  for (const o of config.objects || []) {
    const rec = o && (COVERAGE.objects || {})[o.slug];
    if (!rec || !rec.osculating || !rootRows[o.center_slug] || o.center_slug === o.slug) { continue; }
    const t = rec.trust || {};
    let words = { name: rec.name, description: o.description, info_url: o.info_url,
                  period: o.period, accuracy: o.position_accuracy };
    let parent = ((COVERAGE.objects || {})[o.center_slug] || {}).name || o.center_slug;
    const k = mode === "scaled" ? SCALE : 1;
    if (mode) {
      words = masked(Object.assign({}, words, { description: words.description }), mode === "scaled", false);
      words.name = MARKER; parent = MARKER;
      if (typeof words.description === "string") { words.description = MARKER; }
    }
    words.trust = { rate_deg_per_day: t.error_rate_deg_per_day * k,
                    element_epoch_jd: t.element_epoch_jd, delta_days: t.delta_days };
    // L-557, L-558: the box rounds to the night's measured miss, served on
    // the record; on a cache built before the night measured it, a stand-in
    // (the served drift a day on, in distance, and five times it in
    // position, so the second figure is met), so the box's sentences are
    // read all the same. Scaled with the rest.
    const ms = (rec.miss || {}).served || null;
    const km = rec.osculating.a_au * GF._KM_PER_AU;
    const dKm = ms ? ms.distance_km : km * t.error_rate_deg_per_day * Math.PI / 180;
    const pKm = ms ? ms.position_km : 5 * dKm;
    const ser = rec.osculating_series || null;
    words.measure = { distance_km: dKm * k, position_km: pKm * k, past: false,
                      span_days: 2, orbit_epoch_jd: t.element_epoch_jd,
                      basis: ser ? "orbit_list" : "one_orbit",
                      count: ser ? (ser.orbits || []).length : 1,
                      spacing_hours: ser ? ser.spacing_hours : null };
    words.check = mode ? masked(o.check || null, mode === "scaled", false) : (o.check || null);
    const box = SSF.childBox(words, [rec.osculating.a_au * k, 0, 0],
                             t.element_epoch_jd + Math.max(1, 1.5 * (t.delta_days || 0)),
                             GF._KM_PER_AU, parent);
    out.push({ legendgroup: o.slug, name: words.name, mode: "markers",
               text: [(box.lines || []).join("<br>")], meta: box.meta || {} });
  }
  return out;
}

// L-529 (guided encounters), 2026-11-20: the encounter, built by
// gallery/encounter.js from its real package (named on its card in
// gallery/gallery_metadata.json) and the served config, its Hill sphere by
// the renderers from the served cache, as the page builds it. Served words
// are masked: each body's and the centre's name and description on their
// config entries, the names and JPL's names the package copied, JPL's
// trajectory sentence, the card's name. In the scaled pass every position
// and speed in the package is scaled, and every moment it holds (each
// frame's, each pass's, the retrieval's) moved by ENC_SHIFT_MS, so a
// date it prints moves with it. Read: every trace's words, the box words
// and the line under the title of the first, a middle and the last frame,
// and the i panel.
// L-529 (2026-12-26): each encounter that is a story, everything it prints:
// the card with its chart, the three boxes at the first, a middle and the
// last picture, the i panel, the controls and the marks. Its facts are the
// orrery's (data/objects_export.json, encounter_words), so masked, every
// one of those reads as the marker; scaled, every distance and moment of
// its package moves.
eval(read("gallery/encounter_story.js"));
function storyTraces(mode) {
  const STORY = global.EncounterStory, out = [];
  const meta = JSON.parse(read("gallery/gallery_metadata.json"));
  const told = JSON.parse(read("data/objects_export.json")).encounter_words;
  const cards = (meta.visualizations || []).filter(v => v && v.encounter && v.encounter.story);
  if (!cards.length) { fail("gallery_metadata.json holds no story, so no story was read"); return []; }
  const wordsOnly = function (v, key) {
    if (typeof v === "string") { return key === "url" || key === "word" ? v : MARKER; }
    if (Array.isArray(v)) { return v.map(x => wordsOnly(x, key)); }
    if (v && typeof v === "object") {
      const o = {}; Object.keys(v).forEach(k => { o[k] = wordsOnly(v[k], k); }); return o;
    }
    return v;
  };
  // Tags that end a line, or a word of the chart, end a sentence here.
  const plain = html => html.replace(/<\/(?:text|h1|h4|h5|span|button|b)>/g, "\n").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
  cards.forEach(function (card) {
    const pkg = JSON.parse(read(card.encounter.package));
    let words = told[card.encounter.words], title = card.title;
    if (mode) {
      words = wordsOnly(words); title = MARKER;
      pkg.craft.name = MARKER; pkg.craft.trajectory = MARKER; pkg.centre.name = MARKER;
      pkg.marks.forEach(m => { if (m.source) { m.source.text = MARKER; } });
    }
    if (mode === "scaled") {
      ["pos_km"].forEach(k => { pkg.craft[k] = pkg.craft[k].map(p => p.map(c => c * SCALE)); });
      pkg.sun.pos_km = pkg.sun.pos_km.map(p => p.map(c => c * SCALE));
      pkg.craft.dist_km = pkg.craft.dist_km.map(v => v * SCALE);
      pkg.hill_km = pkg.hill_km.map(v => v * SCALE);
      pkg.moments.utc = pkg.moments.utc.map(encShift);
      pkg.events.forEach(e => { e.utc = encShift(e.utc); });
      pkg.marks.forEach(e => { e.utc = encShift(e.utc); });
      pkg.retrieved = encShift(pkg.retrieved);
    }
    const put = (where, html) => out.push({ legendgroup: where, text: [plain(html)] });
    const n = pkg.moments.utc.length, W = STORY.WORDS;
    put("card", STORY.cardHtml(pkg, words));
    [0, Math.floor(n / 3), n - 1].forEach(i => put("craft's box " + i, STORY.craftBoxHtml(pkg, words, i)));
    Object.keys(words.features).forEach(k => put(k + " box", STORY.featureBoxHtml(words, k)));
    put("i panel", STORY.panelHtml(pkg, words, title));
    [W.play, W.pause, W.home, W.zoomIn, W.zoomOut, W.selfZoom(true), W.selfZoom(false), W.speed, W.slider,
     W.close, W.story, W.hill, W.tail, W.loading, W.sizes("1 km", "1 km"),
     W.sphereNow + "1 km", W.sphereLeast + "1 km", W.sphereMost + "1 km"]
      .concat(words.points).forEach((s, k) => put("control " + k, s));
  });
  return out;
}
eval(read("gallery/encounter.js"));
const ENC = global.Encounter;
const ENC_SHIFT_MS = (3 * 24 + 7) * 3600 * 1000;
function encShift(iso) {
  const s = String(iso).replace(" ", "T");
  const t = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(s) ? s : s + "Z");
  return isFinite(t) ? new Date(t + ENC_SHIFT_MS).toISOString().replace(/\.\d+Z$/, "Z") : iso;
}
function encounterTraces(mode) {
  const meta = JSON.parse(read("gallery/gallery_metadata.json"));
  const card = (meta.visualizations || []).find(v => v && v.encounter && v.encounter.package && !v.encounter.story);
  if (!card) { fail("gallery_metadata.json holds no encounter card, so no encounter was read"); return []; }
  const pkg = JSON.parse(read(card.encounter.package));
  let title = card.title;
  let cfg = config;
  let hill = ((JSON.parse(read("data/solar-system/feature_configs.json")).features || {})[pkg.centre.slug] || {}).hill_sphere;
  if (!hill) { fail("the encounter's centre has no served Hill sphere"); return []; }
  const slug = pkg.centre.slug;
  if (mode) {
    hill = masked(hill, mode === "scaled", false);
    title = MARKER;
    cfg = JSON.parse(JSON.stringify(config));
    cfg.objects = cfg.objects.map(function (o) {
      if (!o || !(o.slug === slug || Object.prototype.hasOwnProperty.call(pkg.bodies, o.slug))) { return o; }
      return Object.assign({}, o, { name: MARKER, description: MARKER });
    });
    pkg.centre.name = MARKER;
    Object.keys(pkg.bodies).forEach(function (s) {
      const b = pkg.bodies[s];
      b.name = MARKER; b.jpl_name = MARKER;
      if (b.trajectory) { b.trajectory = MARKER; }
      if (mode === "scaled") {
        b.pos_km = b.pos_km.map(p => p.map(c => c * SCALE));
        b.speed_kms = b.speed_kms.map(v => v * SCALE);
      }
    });
    if (mode === "scaled") {
      pkg.moments.utc = pkg.moments.utc.map(encShift);
      pkg.passes.forEach(p => { p.closest_utc = encShift(p.closest_utc); });
      pkg.retrieved = encShift(pkg.retrieved);
    }
  }
  const bodies = {};
  bodies[slug] = { name: pkg.centre.name, position: [0, 0, 0] };
  const hillTraces = GF.buildFeatureTraces([{ object: slug, feature: "hill_sphere", params: hill }],
                                           bodies, { sceneHalfRangeAu: null }).traces;
  const built = ENC.compose(pkg, { kmPerAu: GF._KM_PER_AU, cfg: cfg, hillTraces: hillTraces });
  const out = built.traces.slice();
  const fr = built.frames;
  [0, Math.floor(fr.length / 2), fr.length - 1].forEach(function (k) {
    if (!fr[k]) { return; }
    fr[k].data.forEach(function (d) { out.push({ legendgroup: "frame " + k, text: d.text }); });
    out.push({ legendgroup: "frame " + k + " line", text: [fr[k].layout.title.subtitle.text] });
  });
  out.push({ legendgroup: "i panel", text: [ENC.infoHtml(pkg, title)] });
  return out;
}

const ROOMS = {
  moons: moonTraces,
  encounter: encounterTraces,
  story: storyTraces,
  sun: function (mode) {
    let f = sunFeatures();
    if (mode) { f = masked(f, mode === "scaled", false); }
    return GF.buildFeatureTraces(f, { sun: { name: "Sun", position: [0, 0, 0] } },
                                 { sceneHalfRangeAu: 1.1 }).traces;
  },
  earth: function (mode) {
    const p = earthPayload();
    if (mode) {
      p.features = masked(p.features, mode === "scaled", false);
      if (mode === "scaled") {
        if (p.poleOfDate) { p.poleOfDate = masked(p.poleOfDate, true, false); }
      }
      // L-541: Earth's period is served words too -- since L-535 its
      // reason sentence, which reached the recorded scene when it was
      // re-recorded on 2026-11-21 -- so it is masked in both passes, as
      // the Moon's period is, its numbers scaled in the scaled pass.
      if (p.earthPeriod) { p.earthPeriod = masked(p.earthPeriod, mode === "scaled", false); }
      // L-513: the Moon's text box words, served on its config entry --
      // its name, description and link (the objects mirror), its period,
      // and its accuracy's citation (the constants mirror) -- masked by
      // the same served-word vocabulary, numbers scaled in the scaled pass.
      if (p.moon) { p.moon = masked(p.moon, mode === "scaled", false); }
      // L-515 step 2a: Earth's fixed row's words -- its name, description
      // and link, the orrery's, on its config entry -- masked the same way.
      if (p.earth) { p.earth = masked(p.earth, mode === "scaled", false); }
    }
    return EG.composeScene(p, { GF: GF, halfRangeAu: 6.155e-5,
      epochIso: new Date((p.moment_utc_jd - 2440587.5) * 86400000).toISOString().slice(0, 10)
    }).traces;
  }
};

// Only each feature's params are served; object and feature are the
// recorded scene's own labels for them.
for (const f of sunFeatures()) { classify(f.params, "/sun/features/" + f.feature, false); }
for (const f of earthPayload().features || []) {
  classify(f.params, "/" + f.object + " (recorded scene)/features/" + f.feature, false);
}
for (const [key, where] of unclassified) {
  fail("a served string field this check cannot classify: \"" + key + "\" at " +
       where + ". Add it to SERVED_WORDS_PATCHED or SERVED_SETTINGS in " +
       "tools/store_writer.py, so it is masked or known not to be a word");
}

// Every string the renderers hand on, with where it was printed.
const PANEL = ["about", "note", "source", "source_note", "detail"];
// [group, where, text, trace index]. The index is how a feature is met
// again in another build: masked, every Sun shell's group reads the same.
function strings(traces) {
  const out = [];
  traces.forEach(function (t, i) {
    const group = t.legendgroup || t.name || "(unnamed)";
    const texts = Array.isArray(t.text) ? t.text : [t.text];
    for (const x of texts) { if (typeof x === "string") { out.push([group, "hover", x, i]); } }
    if (typeof t.name === "string") { out.push([group, "name", t.name, i]); }
    const m = t.meta || {};
    for (const k of PANEL) { if (typeof m[k] === "string") { out.push([group, "panel " + k, m[k], i]); } }
  });
  return out;
}
// The served build's group for each trace, to name a finding by the
// feature a visitor sees rather than by its masked name.
function groupsOf(traces) {
  return traces.map(t => t.legendgroup || t.name || "(unnamed)");
}
function sentences(text) {
  return text.split(GF.SOFT_BR).join(" ")
    .replace(/&mdash;/g, "-").replace(/&[a-z]+;/g, " ")
    .replace(/<br[^>]*>/gi, "\n").replace(/<\/(p|li|h3|div)>/gi, "\n").replace(/<[^>]+>/g, "")
    .split(/\n+|(?<=[.!?])\s+(?=[A-Z])/)
    .map(s => s.replace(/\s+/g, " ").trim()).filter(Boolean);
}
// L-515 step 2b, Tony's words of 2026-11-10: the past-span sentence, for
// every month the elements can be dated in, as SolarSystemFigures writes it.
(function spanWordsAllowed() {
  const why = "how the page works: the minute is past the span its working-out was checked " +
    "over, the orbit's date on JPL's clock (L-515 ruling 18; Tony's words of 2026-11-10)";
  const GSF = global.SolarSystemFigures;
  GSF.SPAN_MONTHS.forEach(function (m) {
    // L-597 (Tony's approval of Dec 20): the date on JPL's clock, no
    // "midnight", as orbitDateText writes it; and the span sentence after
    // a held one of the same date, which says "that date".
    ["# " + m + " # on JPL's clock"].forEach(function (dated) {
      // L-514, 2026-11-15: and the singular, as spanText writes a span
      // that rounds to one (Phobos's, 0.96 hours, prints "1 hour").
      ["# hours", "# days", "# hour", "# day"].forEach(function (span) {
        ALLOWED.push([GSF.SPAN_WORDS(span, dated), why]);
        ALLOWED.push([GSF.SPAN_AFTER_HELD_WORDS(span), why]);
      });
    });
  });
})();
// L-529: the encounter's i panel source line, in whichever month the
// package was retrieved.
global.SolarSystemFigures.SPAN_MONTHS.forEach(function (m) {
  ALLOWED.push(["Positions and velocities: JPL Horizons, https://ssd.jpl.nasa.gov/horizons/, retrieved # " +
    m + " #, #:# UTC.", "the page's own account of its data, with its source and address " +
    "(L-481's form) and when the encounter's package was retrieved (L-529)"]);
});
const digits = s => s.replace(/-?\d+(\.\d+)?(e[+-]?\d+)?/gi, "#").replace(/#(,#)+/g, "#");
const allowed = new Map(ALLOWED.map(([s, why]) => [s, why]));
const openSet = new Map(OPEN.map(([kind, s]) => [kind + "|" + s, false]));
const tail = sentences(GF.HOVER_TAIL);

const found = { pointer: 0, label: [], allowedSeen: new Set(), typed: [] };
for (const room of Object.keys(ROOMS)) {
  const served = ROOMS[room](null);
  const words = ROOMS[room]("masked");
  const scaled = ROOMS[room]("scaled");
  if (!served.length) { fail(room + " room built no traces"); continue; }
  if (words.length !== served.length || scaled.length !== served.length) {
    fail(room + " room: the three builds drew " + served.length + ", " +
         words.length + " and " + scaled.length + " traces, so a sentence " +
         "cannot be met again in each; nothing in this room was judged");
    continue;
  }
  const servedGroups = groupsOf(served);
  const maskedText = strings(words);
  if (!maskedText.some(([, , s]) => s.indexOf(MARKER) >= 0)) {
    fail(room + " room: the marker never appears in the masked build, so the " +
         "masking did nothing and every served word would read as typed");
  }
  // Each feature is compared with its OWN scaled self, by group and by
  // where it was printed: compared across the room, one shell's scaled
  // number can land on another's served one (the inner Oort cloud's,
  // scaled, printed the outer cloud's ten trillion kilometres).
  const scaledSentences = new Map();
  for (const [, where, s, i] of strings(scaled)) {
    const k = i + "|" + where;
    if (!scaledSentences.has(k)) { scaledSentences.set(k, new Set()); }
    for (const x of sentences(s)) { scaledSentences.get(k).add(x); }
  }
  const scaledHas = (i, where, x) =>
    scaledSentences.has(i + "|" + where) &&
    scaledSentences.get(i + "|" + where).has(x);
  const sameAfterScaling = maskedText.every(([, where, s, i]) =>
    sentences(s).every(x => scaledHas(i, where, x)));
  if (sameAfterScaling) {
    fail(room + " room: scaling every served number moved no printed number, " +
         "so a number's own line cannot be told from a typed one");
  }
  const seen = new Set();
  for (const [, where, text, index] of maskedText) {
    const group = servedGroups[index];
    for (const s of sentences(text)) {
      if (s.indexOf(MARKER) >= 0) { continue; }
      const key = room + "|" + group + "|" + where + "|" + s;
      if (seen.has(key)) { continue; }
      seen.add(key);
      if (tail.indexOf(s) >= 0) { found.pointer++; continue; }
      const shape = digits(s);
      if (/\d/.test(s) && !scaledHas(index, where, s)) {
        // A number's own line: its numbers moved with the served ones.
        const typedWords = (s.toLowerCase().match(/[a-z][a-z'-]*/g) || [])
          .filter(w => !UNIT_WORDS.has(w));
        if (typedWords.length <= LABEL_WORDS) {
          found.label.push(room + ": " + shape);
          continue;
        }
        if (openSet.has("number|" + shape)) { openSet.set("number|" + shape, true); continue; }
        if (allowed.has(shape)) { found.allowedSeen.add(shape); continue; }
        found.typed.push([room, group, where, shape,
          "a number's sentence whose typed words (" + typedWords.length +
          ") say more than a label"]);
        continue;
      }
      if (allowed.has(shape)) { found.allowedSeen.add(shape); continue; }
      found.typed.push([room, group, where, shape, "typed in the code"]);
    }
  }
}

// The rooms' own descriptions.
const page = read("interactive.html");
const descriptions = new Map(DESCRIPTIONS.map(([s, why]) => [s, why]));
const descTyped = [];
for (const name of ["SUN_INFO_HTML", "EARTH_INFO_HTML"]) {
  const m = page.match(new RegExp("const " + name + " = \\[([\\s\\S]*?)\\]\\.join"));
  if (!m) { fail("could not read " + name + " from interactive.html"); continue; }
  const html = (m[1].match(/"((?:[^"\\]|\\.)*)"/g) || [])
    .map(x => JSON.parse(x)).join("");
  const room = name === "SUN_INFO_HTML" ? "sun" : "earth";
  for (const s of sentences(html)) {
    if (descriptions.has(s)) { continue; }
    if (openSet.has("description|" + s)) { openSet.set("description|" + s, true); continue; }
    descTyped.push([room, s]);
  }
}

// ---- the report ------------------------------------------------------
console.log("TYPED FACTS -- a fact about nature is served, not typed (L-421)");
console.log("  vocabulary from tools/store_writer.py: " + WORDS.size + " served word field(s) masked (" +
            [...WORDS].join(", ") + "); " + SETTING.size + " setting(s) known not to be words");
console.log("  rooms built three ways (served, words masked, numbers scaled): " +
            Object.keys(ROOMS).join(", "));
console.log("");
console.log("  The pointer line, typed on purpose: " + found.pointer + " hover(s)" +
            (GF.HOVER_TAIL ? "." : "; none is served since 2026-10-26 (L-494)."));
const labels = [...new Set(found.label)].sort();
console.log("  A number's own line, its numbers served, its typed words a label (" +
            labels.length + "):");
for (const l of labels) { console.log("    " + l); }
console.log("  ALLOWED, typed on purpose (" + ALLOWED.length + "; " + found.allowedSeen.size +
            " seen this run):");
for (const [s, why] of ALLOWED) {
  console.log("    " + (found.allowedSeen.has(s) ? "   " : "-- ") + s);
  console.log("        " + why);
}
console.log("    (-- marks a line this run did not meet; take it off ALLOWED once its code is gone.)");
console.log("  DESCRIPTIONS read sentence by sentence: " + DESCRIPTIONS.length + " known.");
console.log(OPEN.length
  ? "  OPEN, held for Tony's ruling (L-421 part 2's L-451), not failing (" + OPEN.length + "):"
  : "  OPEN is empty: every sentence held for L-451 has its ruling (Tony, 2026-10-17).");
for (const [kind, s] of OPEN) {
  console.log("    " + (openSet.get(kind + "|" + s) ? "   " : "-- ") + "[" + kind + "] " + s);
}
console.log("");
if (found.typed.length) {
  console.log("  TYPED FACTS (" + found.typed.length + "), by room and feature:");
  for (const [room, group, where, s, why] of found.typed) {
    console.log("    " + room + " / " + group + " / " + where + ": " + s);
    console.log("        " + why);
  }
  fail(found.typed.length + " typed sentence(s) not on ALLOWED or OPEN");
}
if (descTyped.length) {
  console.log("  ROOM DESCRIPTIONS, sentences not yet read (" + descTyped.length + "):");
  for (const [room, s] of descTyped) { console.log("    " + room + ": " + s); }
  fail(descTyped.length + " description sentence(s) not on DESCRIPTIONS or OPEN: " +
       "if it states a fact, give it its source in the page");
}
for (const p of problems) { console.log("  FAIL " + p); }
console.log("");
if (failures) {
  console.log("TYPED FACTS: FAIL -- " + problems.length + " problem(s); " +
              found.typed.length + " typed sentence(s), " + descTyped.length +
              " description sentence(s) unread.");
  process.exit(1);
}
console.log("TYPED FACTS: PASS -- 0 typed facts in the Sun and Earth rooms, the moons and the encounter; " +
            labels.length + " number line(s), " + found.allowedSeen.size + " of " +
            ALLOWED.length + " allowed sentence(s) seen, " + OPEN.length +
            " held open (L-451); " + WORDS.size + " word field(s) masked.");
process.exit(0);
