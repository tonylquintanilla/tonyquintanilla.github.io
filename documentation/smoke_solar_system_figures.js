// smoke_solar_system_figures.js -- the Solar System room prints each
// distance to the figures its errors earn (L-398).
//
// RUN:  node documentation/smoke_solar_system_figures.js   (gallery root)
//       [--served <folder>]  read the served cache from another folder (the
//       builder's offline suite, on its planted nights, L-553)
//
// L-553 (one body JPL does not answer no longer stops the night; Tony,
// 2026-11-24: "i thought that our rule was that if one body fails, we
// continue and report not turn the whole night red"): a drawer body, a
// path, a Lagrange point or a moon served with something missing -- no
// "you are here" point, no today's point -- is accepted ONLY by the hold
// its served entry names (kind, day, reason) and the cache's list of held
// bodies (`holds`), with its held sentence printable and, for an orbit, a
// measured error served for the orbit it is held at. Each one accepted is
// printed by name, with the count. Something missing and no hold named is
// red, as before. Updated November 24, 2026 with Anthropic's Claude Opus
// 5.5.
//
// WHAT IT CHECKS
//   It requires the real gallery/solar_system_figures.js and:
//   1. Six worked cases, each computed by hand in the comment beside it:
//      JPL's accuracy governing at ten-thousands and at hundreds of km,
//      whole kilometres governing, drift governing, a body with no
//      accuracy row printing Tony's sentence, and a malformed row being
//      reported rather than ignored.
//   2. The real data/objects_config.json: every body in the room's
//      drawer except the Sun and Apophis points at its group's row in
//      constants_new.py through "position_accuracy", and Apophis does
//      not. A body pointing at the wrong group's row fails, by name.
//   3. The real served cache, the file the browser fetches: each body's
//      distance at its served "as_of_today" minute, printed as a table
//      naming the body, its line, and which error set its figures.
//      Uranus, Neptune and Pluto must be set by JPL's accuracy at the
//      ten-thousands place -- the reason this item exists: Pluto printed
//      ten figures before it.
//   4. interactive.html loads this file, calls it, passes each body's
//      served position_accuracy to it, and no longer carries its own
//      copy of the distance functions.
//   5. (L-431, build 3) The orbital period: six worked cases (a period
//      from JPL with separators, one asked of another body (L-445:
//      Earth's, the Earth-Moon barycentre's, says so), a typed one, none,
//      one served with no centre, the Sun's null), and every drawer
//      body's served period
//      printed exactly as the orrery printed it -- each number the
//      export's own text, at the export's figure count -- with the page
//      calling periodLine and its driver passing "period".
//   6. (L-479) The orbit's near and far distance, "Orbit: perihelion q
//      AU, its closest to the Sun, to aphelion Q AU, its farthest." (the
//      words since 2026-10-26): five worked cases (Sedna, Earth, a body whose error
//      earns fewer than three figures, an open orbit, no eccentricity),
//      every drawer body's line from the served cache's elements and its
//      own distance error, printed as a table, and the page calling
//      orbitLine with its driver passing "e". Three planted faults first:
//      four figures, the error's place ignored, an open orbit printed.
//
// WHAT MAKES IT FAIL
//   Any of the above, each named. A SELF-TEST runs first and makes the
//   checks fail on purpose three ways -- a Report test one place too
//   fine, a rule that ignores JPL's accuracy, and the sentence printed
//   for a body that has a row -- so a green run has shown it can go red.
//   Since L-431 build 3 it also breaks the period two ways first: a
//   period printed to more figures than the export's count, and a
//   period served with no centre shown anyway. Since L-445, a third: a
//   period asked of another body printed as the body's own.
//
// Written October 1, 2026 with Anthropic's Claude Opus 5.5.
// Updated October 14, 2026 with Anthropic's Claude Opus 5.5 (L-431, build
// 3: the orbital period, part 5).
// Updated October 15, 2026 with Anthropic's Claude Opus 5.5 (L-445: Earth's
// period, asked of the Earth-Moon barycentre, says whose it is; a sixth
// worked case and a planted fault.)
// Updated October 22, 2026 with Anthropic's Claude Opus 5.5 (L-443: the
// drawer's group rows are skipped, and a small body -- an asteroid, a
// comet, a dwarf planet served as a small body -- with no position_accuracy
// prints by its drift with the sentence, as Apophis does, named by slug.)
// Updated October 24, 2026 with Anthropic's Claude Opus 5.5 (L-479: the
// orbit line, part 6, with three planted faults.) Afternoon (L-481): the
// hover's bullets, JPL Horizons' address, and "creator's", in part 6.
// Updated October 25, 2026 with Anthropic's Claude Opus 5.5 (L-443 build
// B): part 7, the spacecraft. Parts 2, 3, 5 and 6 are about bodies with
// orbits and skip them; part 7 has three worked cases of pathDistanceLine
// (whole kilometres, the working-out's error governing, no error served),
// two planted faults (the error ignored, the sentence dropped), and every
// spacecraft in the drawer: no accuracy row, no period, a path copied from
// the orrery, a positions file in the served cache, and its distance at
// its served minute, printed as a table with the sentence.
// Updated October 26, 2026 with Anthropic's Claude Opus 5.5 (L-443 build
// B part 2): part 7 holds every comet on an open path as it holds a
// spacecraft, and checks the page draws one as a "comet_path"; part 6's
// orbit line reads "perihelion q AU, its closest to the Sun, to aphelion
// Q AU, its farthest" (Tony, 2026-10-26: keep JPL's words and explain
// them).
// Updated November 2, 2026 with Anthropic's Claude Opus 5.5 (L-507,
// historical missions): part 7 holds an ended mission -- its plan's span
// ended before the cache was built, so it serves no as_of_today -- by its
// last served point, which must be on its span's last day, and prints its
// distance there "on its last day"; the check is shown failing on two
// planted cases (a path running past its end, one stopped short), and the
// page is held to its ended text box.
// Updated November 5, 2026 with Anthropic's Claude Opus 5.5 (L-507, more
// voyages): part 7 holds an ended mission's mission_end and end_note -- the
// path never past mission_end; a mission that ended after JPL's positions
// stop (Akatsuki, cut where JPL's solution ends) printed "on the last day
// drawn" with its end day; a cutoff_note only on a path cut short, and
// naming the path's last day as the room prints it; a still-flying
// mission serving none of the three -- shown failing on five planted
// cases, and the page held to its early opening, its cutoff_note and its
// end_note.
// Updated October 29, 2026 with Anthropic's Claude Opus 5.5 (L-399): a
// small body's own uncertainty, JPL's 3-sigma from the vector table 2xr,
// served by the cache builder as "position_uncertainty" on its cached
// record and used whole as the error (part 8's two worked cases, with
// two planted faults: the 3-sigma halved as if it were a place, and the
// sentence printed for a body that has one). In part 3 each small body
// is held to its served cache: with an uncertainty, no sentence; without
// one, the sentence -- and once a build has asked, a small body neither
// served one nor named as missing fails, by name.
// Updated October 29, 2026 with Anthropic's Claude Opus 5.5 (L-503): part
// 9, the belt's cloud, the room's drawing row. Built with the real
// gallery/feature_renderers.js from the served row and the stored
// drawing: its words must be the orrery's, every number from its served
// row by the orrery's print, worked out here by the check's own
// arithmetic, with no kilometres (the tables are served rounded); every
// dot must lie between the distance table's two ends and within its
// latitude table's last entry; and its cross must sit just past the far
// end, off every axis line. Two planted faults first: the class bounds
// printed without their trailing zero, and the cross placed at the 95th
// entry. (Since 2026-10-31, L-503: the nearest and farthest distances and
// the two heights carry the export's served kilometres, "about N million
// km", and each km agrees with its AU; two more faults, the kilometres
// dropped and the farthest converted from its rounded AU.)
// Updated October 31, 2026 with Anthropic's Claude Opus 5.5 (L-484, L-485
// gallery half): the sentence for a body with no figure says the true
// reason, read from the builder's own words in the index's
// position_uncertainty.missing -- "JPL states no accuracy for this
// position." where JPL gives none, a refused answer said as refused, and
// Tony's "not yet included" only where JPL's figure was not fetched or
// not asked. Part 8 gains six worked reasons and three planted faults
// (the old slant, and the two true sentences each in the other's place);
// part 3 holds every served reason to one the page knows and every
// reason the page knows to the builder's source, and prints which
// sentence each body prints. Part 4 holds the page passing the reason.
// Updated November 15, 2026 with Anthropic's Claude Opus 5.5 (L-535): the
// period's worked cases gain one with its served reason, which prints
// after the period as served.
// Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-541, the
// rooms' clock): the loiter's worked cases pass the served difference
// between JPL's clock and UTC, because the box now prints a plan's day on
// UTC; a midnight on JPL's clock prints the day before; ESCAPADE's start
// with no launch prints 13 November 2025, the case L-541 found printed a
// day late; with no difference served there is no line, and a why. One
// more planted fault: the moment not taken back to UTC. The launch
// fault's anchor follows planDay's new second argument. Part 7c: a day
// from a served point's date, by the nearest minute (the coordinating
// session's ruling of the same night): 00:01:00 on JPL's clock prints the
// day it was asked for; a planted fault cuts the minute instead.
// Updated November 25, 2026 with Anthropic's Claude Opus 5.5 (L-533, every
// path to its span's last day): part 7 holds every path's last served
// point, flying or ended, in the index and in its file, on its span's last
// day by JPL's clock, and prints each by name with the day its box prints
// and the count ("Paths at their span's last day (34 of 34)"); a path
// served last-good is accepted by its named hold; three more planted
// cases (ESCAPADE-Gold three days short, a point a day past the span, and
// the Voyager's last instant, 2100-01-01 00:00, which passes).
// Later that day (L-533, the words for a craft past the end of JPL's
// path): the page's list also holds that a craft with no mission_end, past
// its path's last point, opens with Tony's approved words and its distance
// is on the last day of JPL's path; the headless walk's section 42 reads
// the words in its box.
// That evening (L-554, BepiColombo's path cut at JPL's fit date): part 7
// holds a craft still flying whose path the orrery cuts -- a cutoff_note
// and no mission_end -- as it holds Akatsuki's: its cutoff_note names its
// path's last day as the room prints it, and an end_note comes only beside
// a cutoff_note. Shown failing on an end_note alone and on a cutoff_note
// naming another day; the page's list holds the cut's branch, and the
// headless walk's section 43 reads its seven sentences in its box.
// November 26 (L-554, the cut in the suite's pretend nights; the website's
// night #62 red): a craft whose last day (its mission_end, or its cut
// path's last day) lies after the served window's last day is still
// flying in that folder, and its notes are no fault; it is printed by
// name. Inside the window, with its path not ended, it is the fault it
// was. Shown both ways (endsAfterWindow). Updated November 26, 2026 with
// Anthropic's Claude Opus 5.5.
//
// L-558, Uranus's fold, Part 4: CHILD_ROW holds Uranus's seven moons, the
// five large ones to their URA182 rows, Portia and Mab to none. Updated
// December 5, 2026 with Anthropic's Claude Opus 5.5.
//
// L-558, Neptune's fold, Part 4: CHILD_ROW holds Neptune's six moons, each
// to no row. Updated December 7, 2026 with Anthropic's Claude Opus 5.5.
//
// L-558, Pluto's fold, Part 4: CHILD_ROW holds Pluto's four small moons,
// each to no row (ruling 10: four figures with the sentence), and the
// worked case of Pluto's line says "the center of mass of Pluto and
// Charon" (Tony's "Yes", Dec 8). Updated December 8, 2026 with
// Anthropic's Claude Opus 5.5.
//
// L-554, BepiColombo's refit: its cut came off at JPL's refit (December
// 2026), so the worked cases of a cut craft are a made-up craft's, cut at
// 3 March 2031, no longer BepiColombo's day and sentence; the rules are
// unchanged. Updated December 10, 2026 with Anthropic's Claude Opus 5.5.
//
// L-525, hold the bad data, after night 112: a body held after the night's
// checks prints its own sentence (a worked case, Phoebe's); and when every
// failure names one body the served cache serves, by its slug first, and
// none is a self-test, each is printed again as a BODY FAULT line, which
// the night holds. Updated December 12, 2026 with Anthropic's Claude Opus
// 5.5.

"use strict";
const fs = require("fs");
const path = require("path");
const root = path.dirname(__dirname);
// L-553: --served <folder> reads the served cache from there; the real one
// (data/solar-system) otherwise.
const servedAt = process.argv.indexOf("--served");
const SERVED = (servedAt > 1 && process.argv[servedAt + 1])
  ? path.resolve(process.argv[servedAt + 1]) : path.join(root, "data", "solar-system");

global.window = global;
require(path.join(root, "gallery", "solar_system_figures.js"));
const SSF = global.SolarSystemFigures;

const ROW = "constants_new.py::DE430_";
const GROUP = {
  mercury: "TERRESTRIAL_POSITION_PLACE_KM",
  venus: "TERRESTRIAL_POSITION_PLACE_KM",
  earth: "TERRESTRIAL_POSITION_PLACE_KM",
  mars: "TERRESTRIAL_POSITION_PLACE_KM",
  jupiter: "JUPITER_SATURN_POSITION_PLACE_KM",
  saturn: "JUPITER_SATURN_POSITION_PLACE_KM",
  uranus: "URANUS_NEPTUNE_PLUTO_POSITION_PLACE_KM",
  neptune: "URANUS_NEPTUNE_PLUTO_POSITION_PLACE_KM",
  pluto_barycenter: "URANUS_NEPTUNE_PLUTO_POSITION_PLACE_KM"
};
const NO_ROW = { sun: true, apophis: true };
// L-443 (2026-10-22): a small body -- an asteroid, a comet, or a dwarf
// planet served as a small body -- has no group row in JPL's 2014
// ephemeris report; its own uncertainty comes with its position query
// (L-399), which the cache builder serves on its cached record as
// "position_uncertainty" since 2026-10-29; until it has, the body prints
// by its drift and says so. Read from each body's served category and its
// lack of a position_accuracy, and named in the report, so a new one is
// seen.
const SMALL_CATEGORIES = { asteroid: true, comet: true, dwarf_planet: true };
const OUTER = ["uranus", "neptune", "pluto_barycenter"];

const KM_PER_AU_TEST = 149597870.7;
const STILL = { rate_deg_per_day: 0, element_epoch_jd: 2461314.5 };

// ---- THE RULE (L-560, a digit is earned) ------------------------------
// provenance-discipline 2.41, A Computed Position Prints What Its Errors
// Earn, and the build brief's seven rulings
// (documentation/COORD_L560_digit_is_earned_build_brief_20261128.md in the
// orrery, section 2). Every distance is printed in millions of kilometres
// with au beside it, au first from the Sun and kilometres first near a
// body; both units carry one count, the more demanding of the two; four
// figures where no source states how finely the position is known, and
// what the source and the page's own error earn where one does; nothing
// finer than a whole kilometre. One sentence, the one for what set the
// rounding: none where a source sets it; 6 where the drift takes figures;
// 8 or 5 on the fallback; on a path the craft's sentence, or 4 where the
// working-out between points takes figures; no number, with 9 or 10, where
// JPL holds an uncertainty the page could not get. The 13 comets on open
// paths print four figures with the orrery's sentence for a figure not
// fetched (Tony, 2026-11-29, Part B: "first B then A"). A Lagrange point
// keeps its rounding and its sentence (ruling 6); the orbit line keeps
// three figures, au first (ruling 7).
//
// The sentences, typed here from the rulings and the words file
// (documentation/WORDS_L560_box_words_20261127.md in the orrery), not read
// from the file under test.
const S4 = "This distance is rounded to how far this page's working-out between " +
  "JPL's points may be off at the minute shown.";
const S5 = "Worked out from JPL's orbit and shown to four figures. We have not yet " +
  "read a source for how finely this position is known.";
// L-558 (the orrery's COORD_L558_jupiter_website_build_brief_20261202.md):
// sentence 6's new words (Tony, Dec 1, 11:36) and sentence 8's plain
// rewrite (Dec 2, 12:32), its last clause only where the body's entry
// serves a check (13:49, S8L). Q's second figure (Dec 1, 11:15), E2 (11:26)
// and its variant for a body given several orbits a day (Dec 2, 16:17),
// typed here from the brief, not read from the file under test.
const S6 = "This distance is rounded. This page works it out from the latest orbit " +
  "it got from JPL, and shows only the figures our nightly check supports.";
const S8 = "Worked out from JPL's orbit and shown to four figures. JPL does not say " +
  "how precisely it knows this position. Measurements by other astronomers agree " +
  "with JPL's place closely enough for four figures.";
const S8L = "Worked out from JPL's orbit and shown to four figures. JPL does not say " +
  "how precisely it knows this position. Measurements by other astronomers agree " +
  "with JPL's place closely enough for four figures; they are listed under the i button.";
const Q2 = function (n) { return "The moon is drawn within about " + n + " km of where JPL puts it."; };
const E2_IO = "Each night this page gets Io's orbit from JPL and works out from it where Io " +
  "is at every moment until the next night. That worked-out place slowly slips away from " +
  "where JPL itself would put Io: by up to about 2,200 km over two days. We check this " +
  "slip every night. Io's distance from Jupiter is off by much less than that, which is " +
  "why the box shows two numbers.";
const E2_METIS = "Metis circles Jupiter so quickly that one description of its orbit a " +
  "night would not keep up with it. So each night this page gets 13 descriptions of " +
  "Metis's orbit from JPL, one for every 6 hours over three days, and works out where " +
  "Metis is from the one nearest each moment. Between two of them, that worked-out place " +
  "slips from where JPL itself would put Metis: by up to about 3,900 km. We check this " +
  "slip every night. Metis's distance from Jupiter is off by less than that, which is why " +
  "the box shows two numbers.";
const MORGADO_IO = "Other astronomers have checked where JPL places Io. Morgado and " +
  "colleagues (2022) watched Io pass in front of a distant star, which shows very " +
  "precisely where the moon was. On the night they measured, in 2021, JPL's place for Io " +
  "was within about 26 km of theirs. The check covers one night only, and it measures " +
  "where Io was across the sky, not how far it was from Earth.";
// L-557: the miss the room hands a box, as the driver's _measure builds it
// from a served entry (interactive.html, SOLAR_SYSTEM_DRIVER): the served
// miss for a body given its list, else its one orbit's worst; null where
// none is served (a cache built before the night measured it).
function servedMeasure(rec) {
  const m = rec && rec.miss;
  if (!m || typeof m !== "object") { return null; }
  const listed = !!(rec.osculating_series && (rec.osculating_series.orbits || []).length);
  let sv = m.served || {};
  if (!listed && sv.basis !== "one_orbit") { sv = (m.one_orbit || {}).worst || {}; }
  if (typeof sv.distance_km !== "number" || typeof sv.position_km !== "number") { return null; }
  return { distance_km: sv.distance_km, position_km: sv.position_km, past: false,
           basis: listed ? "orbit_list" : "one_orbit",
           count: listed ? rec.osculating_series.orbits.length : 1,
           spacing_hours: listed ? rec.osculating_series.spacing_hours : null };
}
const S9 = "No distance is shown: JPL's own uncertainty for this position is not " +
  "yet included.";
const S10 = "No distance is shown: JPL was asked for its own uncertainty for this " +
  "position, but its answer did not match this position.";
const S_CRAFT = "Taken from JPL's path and shown to four figures. JPL states no " +
  "uncertainty for this distance.";
const S_COMET_PATH = "Shown to four figures: JPL's own uncertainty for this " +
  "position is not yet included.";
const S_POINT = "JPL states no accuracy for this position.";
// The bodies on the fallback whose four figures rest on a check on record,
// the orrery's CHECKED_NAMES (position_accuracy.py), by Tony's ruling to
// Part A, "Approve as recommended": every other body on the fallback takes 5.
// L-558 (Tony, Dec 1, 13:44): Callisto out; it takes sentence 5.
// L-558 Part 4 (Dec 4): Titan out; its accuracy row (Jacobson 2022) is
// served, so it is never on the fallback.
const RULE_CHECKED = ["Io", "Europa", "Ganymede", "Halley",
                      "Ikeya-Seki", "Bennu", "Charon"];
// Words the rule retires from the box (the words file, "For the build").
const RETIRED = ["JPL's published accuracy", "shown to the whole kilometer",
                 " AU from ", " AU (", " AU)", " AU, "];

// The check's own arithmetic, the orrery's (position_accuracy.py,
// _own_count, _source_count, _place_at, _pair_text), written out again
// here so the file under test is held to it rather than to itself.
const RULE_FLOOR_KM = 0.5;
function rulePlace(err) { return Math.floor(Math.log10(2 * err) + 0.5); }
function ruleTop(v) { return Math.floor(Math.log10(Math.abs(v))); }
function ruleOwn(v, err, floor) {
  if (!v) { return 1; }
  const p = Math.max(rulePlace(Math.max(err, floor)), rulePlace(floor));
  return ruleTop(v) - Math.min(p, ruleTop(v)) + 1;
}
function ruleCount(km, errKm, K) {
  return Math.max(ruleOwn(km, errKm, RULE_FLOOR_KM),
                  ruleOwn(km / K, errKm / K, RULE_FLOOR_KM / K));
}
function ruleAt(v, n, floor) { return Math.max(ruleTop(v) - n + 1, rulePlace(floor)); }
function ruleCommas(s) {
  const neg = s.charAt(0) === "-";
  const bits = s.replace("-", "").split(".");
  bits[0] = bits[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (neg ? "-" : "") + bits.join(".");
}
function rulePlain(v, place) {
  if (place >= 0) {
    const u = Math.pow(10, place);
    return ruleCommas(String(Math.round(v / u) * u));
  }
  return ruleCommas(v.toFixed(-place));
}
// One distance in both units at n figures, au first from the Sun.
function rulePair(km, n, K, auFirst) {
  const au = km / K;
  const auText = rulePlain(au, ruleAt(au, n, RULE_FLOOR_KM / K)) + " au";
  const kp = ruleAt(km, n, RULE_FLOOR_KM);
  const u = Math.pow(10, kp);
  const kmText = rulePlain(Math.round(km / u) * u / 1e6, -Math.max(0, 6 - kp)) +
    " million km";
  return auFirst ? auText + " (" + kmText + ")" : kmText + " (" + auText + ")";
}
// What a body on an orbit prints, by the rule: {line, note}. srcErrKm the
// source's error (half a row's place, or a 3-sigma whole), or null with
// why: "none" (JPL states none), "refused", "not fetched", "not asked", or
// null (no source of any kind).
function ruleOrbit(km, driftKm, srcErrKm, why, name, from, K, checked) {
  const tail = " from " + from + " ";
  const auFirst = from === "the Sun";
  const place = function (n) {
    const p = rulePair(km, n, K, auFirst);
    return auFirst ? p.replace(" (", tail + "(") : p.replace(" (", tail + "(");
  };
  if (srcErrKm === null && (why === "refused")) { return { line: null, note: S10 }; }
  if (srcErrKm === null && (why === "not fetched" || why === "not asked")) {
    return { line: null, note: S9 };
  }
  if (srcErrKm === null) {
    const nd = ruleCount(km, Math.max(driftKm, RULE_FLOOR_KM), K);
    if (nd < 4) { return { line: place(nd), note: S6, n: nd }; }
    return { line: place(4), note: RULE_CHECKED.indexOf(name) < 0 ? S5 : (checked ? S8L : S8), n: 4 };
  }
  const nSrc = ruleCount(km, Math.max(srcErrKm, RULE_FLOOR_KM), K);
  const n = ruleCount(km, Math.max(srcErrKm, driftKm, RULE_FLOOR_KM), K);
  return { line: place(n), note: n < nSrc ? S6 : null, n: n };
}
// A body on a path: four figures, or what the working-out leaves.
function rulePath(km, errKm, comet, from, K) {
  const n = ruleCount(km, Math.max(errKm, RULE_FLOOR_KM), K);
  const auFirst = from === "the Sun";
  const line = rulePair(km, Math.min(4, n), K, auFirst).replace(" (", " from " + from + " (");
  return { line: line, note: n < 4 ? S4 : (comet ? S_COMET_PATH : S_CRAFT) };
}

// The builder's reasons for a missing figure, sorted by the check itself
// (tools/gallery_cache_builder.py, build_position_uncertainty, in its own
// words), and a served node's error: half a row's place, or a 3-sigma used
// whole. Null for no node or one with no readable kilometres.
const RULE_WHY = [
  ["JPL gives no range uncertainty", "none"],
  ["JPL's 2xr answer for", "refused"],
  ["JPL's answer has an empty position column", "refused"],
  ["could not reach JPL", "not fetched"],
  ['no "you are here" point is served', "not asked"],
  ["it is not served measured from the Sun", "not asked"]
];
function ruleWhy(why) {
  if (typeof why !== "string") { return null; }
  for (const w of RULE_WHY) { if (why.indexOf(w[0]) === 0) { return w[1]; } }
  return "unknown";
}
function ruleSrcErr(node) {
  if (!node || typeof node !== "object") { return null; }
  if (node.range_3sigma_km !== undefined) {
    return (typeof node.range_3sigma_km === "number" && node.range_3sigma_km > 0)
      ? node.range_3sigma_km : null;
  }
  const v = node.unit === "km" ? node.value : (((node["in"] || {}).km) || {}).value;
  return (typeof v === "number" && v > 0) ? v / 2 : null;
}
// Every box line the sweep reads, scanned for the retired words.
function retiredIn(slug, lines, out) {
  (lines || []).forEach(function (s) {
    RETIRED.forEach(function (w) {
      if (String(s).indexOf(w) >= 0) { out.push(slug + ": its box still prints \"" + w + "\": " + s); }
    });
  });
}
const ruleSeen = { orbits: 0, paths: 0, points: 0, moons: 0 };

// The rule's worked cases, each expected line worked out beforehand by the
// orrery's own formatter (position_accuracy._pair_text and _source_count,
// orrery fbff1f06, run on the same numbers on 2026-11-29). Named one by one.
let ruleCases = 0;
function ruleWorked(lib) {
  const out = [];
  const K = KM_PER_AU_TEST;
  ruleCases = 0;
  const same = function (name, got, want) {
    ruleCases++;
    if (got !== want) {
      out.push(name + ": expected " + JSON.stringify(want) + ", got " + JSON.stringify(got));
    }
  };
  const line = function (r) { return r && r.line; };
  const note = function (r) { return r && r.note; };
  let r;
  // A planet's row, from the Sun: Jupiter's group, 100 km, at 5.2 au.
  r = lib.distanceLine({ x: 0, y: 5.2, z: 0 }, STILL, 2461314.5,
                       { value: 100.0, unit: "km" }, K);
  same("Jupiter's row from the Sun", line(r), "5.200000 au from the Sun (777.9089 million km)");
  same("Jupiter's row from the Sun, no sentence (its source sets the rounding)", note(r), null);
  r = lib.distanceLine({ x: 35, y: 0, z: 0 }, STILL, 2461314.5,
                       { value: 10000.0, unit: "km" }, K);
  same("the outer planets' row at 35 au", line(r), "35.0000 au from the Sun (5,235.93 million km)");
  // The terrestrial row, 1 km: the whole kilometre, and no sentence.
  r = lib.distanceLine({ x: 0, y: 0, z: 1 }, STILL, 2461314.5,
                       { value: 1.0, unit: "km" }, K);
  same("the terrestrial row at 1 au", line(r), "1.00000000 au from the Sun (149.597871 million km)");
  same("the terrestrial row at 1 au, no sentence", note(r), null);
  // The drift taking figures from a source: sentence 6.
  const rate = 2000 / (2 * K * Math.PI / 180);
  r = lib.distanceLine({ x: 2, y: 0, z: 0 },
                       { rate_deg_per_day: rate, element_epoch_jd: 2461313.5 },
                       2461314.5, { value: 100.0, unit: "km" }, K);
  same("2,000 km of drift over a 100 km row", line(r), "2.00000 au from the Sun (299.196 million km)");
  same("2,000 km of drift over a 100 km row, sentence 6", note(r), S6);
  // A small body's own 3-sigma, used whole.
  r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5, { range_3sigma_km: 3000 }, K);
  same("a 3,000 km 3-sigma at 2 au", line(r), "2.0000 au from the Sun (299.20 million km)");
  same("a 3,000 km 3-sigma at 2 au, no sentence", note(r), null);
  // JPL states none (Halley): four figures, sentence 8.
  r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5, null, K,
                       "JPL gives no range uncertainty (R_s) for it", null, "Halley");
  same("JPL states none, Halley", line(r), "2.000 au from the Sun (299.2 million km)");
  same("JPL states none, Halley, sentence 8", note(r), S8);
  // JPL holds a figure the page could not get: no number, 9 or 10.
  r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5, null, K,
                       "JPL's 2xr answer for 3200 sits 0.004 AU from the served point, beyond its tolerance");
  same("a refused answer prints no number", line(r), null);
  same("a refused answer, sentence 10", note(r), S10);
  r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5, null, K,
                       "could not reach JPL (timed out)");
  same("a failed question prints no number", line(r), null);
  same("a failed question, sentence 9", note(r), S9);
  r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5, null, K,
                       'no "you are here" point is served to ask it at');
  same("a question never asked prints no number", line(r), null);
  same("a question never asked, sentence 9", note(r), S9);
  // A moon with no row: four figures, kilometres first near a body.
  r = lib.distanceLine({ x: 0.0028, y: 0, z: 0 }, STILL, 2461314.5, null, K, null,
                       "Jupiter", "Io");
  same("Io on the fallback, from Jupiter", line(r), "0.4189 million km from Jupiter (0.002800 au)");
  same("Io on the fallback, a check on record, sentence 8", note(r), S8);
  r = lib.distanceLine({ x: 0.0028, y: 0, z: 0 }, STILL, 2461314.5, null, K, null,
                       "Jupiter", "Amalthea");
  same("a moon on the fallback with no check on record, sentence 5", note(r), S5);
  // The drift taking figures from the fallback: three, sentence 6.
  const ioRate = 600 / (0.0028 * K * Math.PI / 180);
  r = lib.distanceLine({ x: 0.0028, y: 0, z: 0 },
                       { rate_deg_per_day: ioRate, element_epoch_jd: 2461313.5 },
                       2461314.5, null, K, null, "Jupiter", "Io");
  same("Io with 600 km of drift", line(r), "0.419 million km from Jupiter (0.00280 au)");
  same("Io with 600 km of drift, sentence 6, not 8", note(r), S6);
  // Pluto from its barycentre by PLU060's 10 km place: three figures.
  r = lib.distanceLine({ x: 2130 / K, y: 0, z: 0 }, STILL, 2461314.5,
                       { value: 10.0, unit: "km" }, K, null, "the center of mass of Pluto and Charon", "Pluto");
  same("Pluto from its barycentre by PLU060", line(r),
       "0.00213 million km from the center of mass of Pluto and Charon (0.0000142 au)");
  same("Pluto from its barycentre by PLU060, no sentence", note(r), null);
  // The Moon by its row: the whole kilometre; and with 241 km of drift.
  r = lib.distanceLine({ x: 0.00257, y: 0, z: 0 }, STILL, 2461314.5,
                       { value: 0.001, unit: "km" }, K, null, "Earth", "Moon");
  same("the Moon by its row", line(r), "0.384467 million km from Earth (0.00257000 au)");
  same("the Moon by its row, no sentence", note(r), null);
  const moonRate = 241 / (0.00257 * K * Math.PI / 180);
  r = lib.distanceLine({ x: 0.00257, y: 0, z: 0 },
                       { rate_deg_per_day: moonRate, element_epoch_jd: 2461313.5 },
                       2461314.5, { value: 0.001, unit: "km" }, K, null, "Earth", "Moon");
  same("the Moon with 241 km of drift", line(r), "0.384 million km from Earth (0.00257 au)");
  same("the Moon with 241 km of drift, sentence 6", note(r), S6);
  // A spacecraft: four figures and ruling 2's sentence; the working-out
  // taking figures (Parker), sentence 4; a comet on an open path.
  r = lib.pathDistanceLine({ x: 170, y: 0, z: 0 }, 0, K);
  same("a craft at 170 au", line(r), "170.0 au from the Sun (25,430 million km)");
  same("a craft at 170 au, ruling 2's sentence", note(r), S_CRAFT);
  r = lib.pathDistanceLine({ x: 0.2226, y: 0, z: 0 }, 44600, K);
  same("Parker with 44,600 km between points", line(r), "0.223 au from the Sun (33.3 million km)");
  same("Parker with 44,600 km between points, sentence 4", note(r), S4);
  r = lib.pathDistanceLine({ x: 5.2, y: 0, z: 0 }, 0, K, null, "comet");
  same("a comet on an open path", line(r), "5.200 au from the Sun (777.9 million km)");
  same("a comet on an open path, the sentence for a figure not fetched", note(r), S_COMET_PATH);
  // A Lagrange point keeps its rounding and its sentence (ruling 6).
  const em = lib.pointBox({ name: "Earth-Moon L2", description: "Words." },
                          [0.00303, 0, 0], 0.13, K, "Earth");
  same("Earth-Moon L2's box", JSON.stringify(em.lines),
       JSON.stringify(["Earth-Moon L2", "Words.", "0.453282 million km from Earth (0.00303000 au).", S_POINT]));
  const es = lib.pointBox({ name: "Earth-Sun L2", description: "Words." },
                          [1.01, 0, 0], 300, K, "the Sun");
  same("Earth-Sun L2's distance", (es.lines || [])[2], "1.01000 au from the Sun (151.094 million km).");
  // The orbit line: three figures, au first, millions of km beside.
  same("Earth's orbit line", line(lib.orbitLine(1.00000261, 0.01671123, 0.5, K)),
       "Orbit: perihelion 0.983 au (147 million km), its closest to the Sun, to aphelion " +
       "1.02 au (152 million km), its farthest.");
  same("Sedna's orbit line", line(lib.orbitLine(539.5843205401925, 0.8588442564677704, 5000, K)),
       "Orbit: perihelion 76.2 au (11,400 million km), its closest to the Sun, to aphelion " +
       "1,000 au (150,000 million km), its farthest.");
  same("an orbit line whose error earns fewer than three", line(lib.orbitLine(1, 0.5, 0.1003 * K, K)),
       "Orbit: perihelion 0.5 au (70 million km), its closest to the Sun, to aphelion " +
       "1.5 au (220 million km), its farthest.");
  // A moon's box: its distance by the rule, and the one sentence.
  const NIL = { distance_km: 0, position_km: 0, past: false, span_days: 2,
                orbit_epoch_jd: 2461353.5, basis: "one_orbit", count: 1, spacing_hours: null };
  const io = lib.childBox({ name: "Io", measure: NIL,
                            trust: { rate_deg_per_day: 0, element_epoch_jd: 2461353.5,
                                     delta_days: 0.221 } },
                          [0.0028, 0, 0], 2461353.6, K, "Jupiter");
  same("Io's box, its distance", (io.lines || [])[1], "0.4189 million km from Jupiter (0.002800 au).");
  same("Io's box, its one sentence", (io.lines || [])[2], S8);
  const moon = lib.childBox({ name: "Moon", accuracy: { unit: "km", value: 0.001 }, measure: NIL,
                              trust: { rate_deg_per_day: 0, element_epoch_jd: 2461353.5, delta_days: 3.45 } },
                            [0.00257, 0, 0], 2461353.5, K, "Earth");
  same("the Moon's box, its distance", (moon.lines || [])[1], "0.384467 million km from Earth (0.00257000 au).");
  same("the Moon's box, no sentence after its distance", (moon.lines || []).length, 2);
  // No retired words in any box built above.
  [io, moon, em, es].forEach(function (b) {
    (b.lines || []).forEach(function (s) {
      RETIRED.forEach(function (w) {
        if (String(s).indexOf(w) >= 0) { out.push("a box still prints \"" + w + "\": " + s); }
      });
    });
  });
  return out;
}

// Each case: [name, args, expected line, expected governs, note?]
function worked(lib) {
  // L-560: the rule's output for the cases this part held before -- a
  // group's row at the ten-thousands and the hundreds of km, the whole
  // kilometre, the drift, no row, a malformed row -- and ruleWorked's.
  const out = [];
  const near = function (name, got, want) {
    if (got !== want) {
      out.push(name + ": expected " + JSON.stringify(want) + ", got " +
               JSON.stringify(got));
    }
  };
  let r;
  r = lib.distanceLine({ x: 35, y: 0, z: 0 }, STILL, 2461314.5,
                       { value: 10000.0, unit: "km" }, KM_PER_AU_TEST);
  near("35 AU, outer group", r.line, "35.0000 au from the Sun (5,235.93 million km)");
  near("35 AU, outer group, note", r.note, null);
  r = lib.distanceLine({ x: 0, y: 5.2, z: 0 }, STILL, 2461314.5,
                       { value: 100.0, unit: "km" }, KM_PER_AU_TEST);
  near("5.2 AU, Jupiter-Saturn group", r.line, "5.200000 au from the Sun (777.9089 million km)");
  r = lib.distanceLine({ x: 0, y: 0, z: 1 }, STILL, 2461314.5,
                       { value: 1.0, unit: "km" }, KM_PER_AU_TEST);
  near("1 AU, terrestrial group", r.line, "1.00000000 au from the Sun (149.597871 million km)");
  near("1 AU, terrestrial group, note", r.note, null);
  const rate = 2000 / (2 * KM_PER_AU_TEST * Math.PI / 180);
  r = lib.distanceLine({ x: 2, y: 0, z: 0 },
                       { rate_deg_per_day: rate, element_epoch_jd: 2461313.5 },
                       2461314.5, { value: 100.0, unit: "km" },
                       KM_PER_AU_TEST);
  near("drift governing, line", r.line, "2.00000 au from the Sun (299.196 million km)");
  near("drift governing, note", r.note, S6);
  // No row and no reason: the fallback, four figures, sentence 5.
  r = lib.distanceLine({ x: 1, y: 0, z: 0 }, STILL, 2461314.5, null,
                       KM_PER_AU_TEST);
  near("no row, line", r.line, "1.000 au from the Sun (149.6 million km)");
  near("no row, note", r.note, S5);
  near("no row, why", r.accuracyWhy, null);
  // A row that serves no kilometres: JPL's figure is there and the page
  // cannot read it, so no number, sentence 9, and it is reported.
  r = lib.distanceLine({ x: 1, y: 0, z: 0 }, STILL, 2461314.5,
                       { value: 1.0, unit: "au" }, KM_PER_AU_TEST);
  near("malformed row, line", r.line, null);
  near("malformed row, note", r.note, S9);
  if (!r.accuracyWhy) { out.push("malformed row: not reported"); }
  return out.concat(ruleWorked(lib));
}

// The period's worked cases (L-431). Each expected line is the orrery's
// own print of the same served numbers.
function periodWorked(lib) {
  const out = [];
  const want = function (name, got, line) {
    if (got.line !== line) {
      out.push(name + ": expected " + JSON.stringify(line) + ", got " +
               JSON.stringify(got.line));
    }
  };
  // Sedna around the barycentre, 2026-10-13: format_by_error gives
  // "11,390" years (4 figures) and "4,160,000" days (3 figures).
  want("a period from JPL", lib.periodLine({
    kind: "fetched", center: "@0",
    center_label: "the solar system's center of mass", fetched: "2026-10-13",
    years: { value: 11390, figures: 4, text: "11,390" },
    days: { value: 4160000, figures: 3, text: "4,160,000" } }),
    "Orbital period: 11,390 years (4,160,000 days), around the solar " +
    "system's center of mass, from JPL Horizons, fetched 2026-10-13.");
  // Saturn typed: as typed, no separators, the orrery's words.
  want("a typed period", lib.periodLine({
    kind: "typed", typed: true, words: "Typed value, not fetched from JPL.",
    years: { value: 29.45714, figures: 7, text: "29.45714" },
    days: { value: 10759.22, figures: 7, text: "10759.22" } }),
    "Orbital period: 29.45714 years (10759.22 days). Typed value, not " +
    "fetched from JPL.");
  // L-445: Earth's period is the Earth-Moon barycentre's, and says so;
  // the orrery's hover prints the same words before the centre. Fixture
  // figures, in the form the orrery prints JPL's PR for target 3.
  want("a period asked of another body", lib.periodLine({
    kind: "fetched", center: "@sun", center_label: "the Sun",
    target: "3", target_label: "the Earth-Moon center of mass",
    fetched: "2026-10-15",
    years: { value: 1, figures: 6, text: "1.00000" },
    days: { value: 365.25, figures: 5, text: "365.25" } }),
    "Orbital period: 1.00000 years (365.25 days), for the Earth-Moon " +
    "center of mass, around the Sun, from JPL Horizons, fetched " +
    "2026-10-15.");
  // L-513 (Tony's ruling of 2026-11-06): a period under a year prints in
  // days only, as the orrery serves it; the Moon's fetched period, and
  // Mercury's typed one. Served days_only with no days is not shown.
  want("a period under a year", lib.periodLine({
    kind: "fetched", center: "@399", center_label: "Earth",
    fetched: "2026-11-06", days_only: true, years: null,
    days: { value: 27, figures: 2, text: "27" } }),
    "Orbital period: 27 days, around Earth, from JPL Horizons, fetched " +
    "2026-11-06.");
  // L-535 (Tony's rulings of 2026-11-15): the served reason follows the
  // period, as served; Phobos's words, fixture figures.
  want("a period with its reason", lib.periodLine({
    kind: "fetched", center: "@499", center_label: "Mars",
    fetched: "2026-11-16", days_only: true, years: null,
    days: { value: 0.3192, figures: 4, text: "0.3192" },
    reason: "JPL gives no uncertainty for this period, so only the digits " +
            "that stay the same over a year are shown." }),
    "Orbital period: 0.3192 days, around Mars, from JPL Horizons, fetched " +
    "2026-11-16. JPL gives no uncertainty for this period, so only the " +
    "digits that stay the same over a year are shown.");
  want("a typed period under a year", lib.periodLine({
    kind: "typed", typed: true, words: "Typed value, not fetched from JPL.",
    days_only: true, years: null,
    days: { value: 87.969, figures: 5, text: "87.969" } }),
    "Orbital period: 87.969 days. Typed value, not fetched from JPL.");
  if (lib.periodLine({ kind: "fetched", center: "@sun", center_label:
        "the Sun", fetched: "2026-11-06", days_only: true, years: null,
        days: null }).line !== null) {
    out.push("a days-only period served with no days was shown");
  }
  want("no period", lib.periodLine({ kind: "none",
                                     words: "Not yet fetched from JPL." }),
       "Orbital period: not yet fetched from JPL.");
  const centreless = lib.periodLine({ kind: "fetched", center: null,
    fetched: "2026-10-13", years: { value: 1, figures: 1 },
    days: { value: 365, figures: 3 } });
  if (centreless.line !== null || !centreless.warning) {
    out.push("a period from JPL with no centre was shown");
  }
  if (lib.periodLine(null).line !== null) {
    out.push("the Sun's null period printed a line");
  }
  return out;
}

// The orbit line's worked cases (L-479), each worked out by hand here.
function orbitWorked(lib) {
  // L-560, ruling 7: three figures, or fewer where the error is coarser,
  // au first, millions of km beside; each worked out beforehand by the
  // orrery's formatter (ruleWorked's note).
  const out = [];
  const K = 149597870.7;
  const want = function (name, got, line) {
    if (got.line !== line) {
      out.push(name + ": expected " + JSON.stringify(line) + ", got " +
               JSON.stringify(got.line));
    }
  };
  want("Sedna", lib.orbitLine(539.5843205401925, 0.8588442564677704, 5000, K),
       "Orbit: perihelion 76.2 au (11,400 million km), its closest to the Sun, " +
       "to aphelion 1,000 au (150,000 million km), its farthest.");
  want("Earth", lib.orbitLine(1.00000261, 0.01671123, 0.5, K),
       "Orbit: perihelion 0.983 au (147 million km), its closest to the Sun, " +
       "to aphelion 1.02 au (152 million km), its farthest.");
  want("an error that earns fewer than three figures",
       lib.orbitLine(1, 0.5, 0.1003 * K, K),
       "Orbit: perihelion 0.5 au (70 million km), its closest to the Sun, " +
       "to aphelion 1.5 au (220 million km), its farthest.");
  const open = lib.orbitLine(3, 1.2, 1, K);
  if (open.line !== null || !open.why) { out.push("an open orbit printed a line"); }
  const none = lib.orbitLine(3, undefined, 1, K);
  if (none.line !== null || !none.why) { out.push("a body with no eccentricity printed a line"); }
  return out;
}

// ---- 7. worked cases: a spacecraft's distance (L-443 build B) ------
function pathWorked(lib) {
  // L-560, rulings 2 and 4: four figures and the craft's sentence; the
  // working-out taking figures, sentence 4 (ruleWorked); no error served,
  // no line.
  const out = [];
  const AU = KM_PER_AU_TEST;
  const a = lib.pathDistanceLine({ x: 170, y: 0, z: 0 }, 0, AU);
  if (a.line !== "170.0 au from the Sun (25,430 million km)" || a.note !== S_CRAFT) {
    out.push("170 AU with no error printed " + JSON.stringify(a.line) +
             " / " + JSON.stringify(a.note));
  }
  // 5.2 au with 1,500 km between points: six figures earned, four stand.
  const b = lib.pathDistanceLine({ x: 5.2, y: 0, z: 0 }, 1500, AU);
  if (b.line !== "5.200 au from the Sun (777.9 million km)" || b.note !== S_CRAFT) {
    out.push("5.2 AU with a 1,500 km error printed " + JSON.stringify(b.line) +
             " / " + JSON.stringify(b.note));
  }
  const c = lib.pathDistanceLine({ x: 1, y: 0, z: 0 }, undefined, AU);
  if (c.line !== null || !c.why) { out.push("a path with no error served printed a line"); }
  return out;
}

// ---- 7c. worked cases: a day from a served point's date (L-541) -----
// The coordinating session's ruling of 2026-11-21: taken back to UTC, then
// to the nearest minute, then the day. The builder asks its daily points
// at 00:01:00 on JPL's clock, 9 s before UTC midnight; that point prints
// the day it was asked for. CLOCK is the worked-case figure below.
function servedDayWorked(lib) {
  const out = [];
  // Juno's last served point, 2028-08-26 00:01:00 on JPL's clock.
  const juno = lib.servedDay(2462009.5 + 60 / 86400, 69.183);
  if (juno !== "26 August 2028") {
    out.push("a served point at 00:01:00 on JPL's clock printed " + JSON.stringify(juno) +
             ", not the day it was asked for, 26 August 2028");
  }
  // 00:00:30 on JPL's clock is 23:59:21 UTC the day before: that day.
  const early = lib.servedDay(2462009.5 + 30 / 86400, 69.183);
  if (early !== "25 August 2028") {
    out.push("a served point at 23:59:21 UTC printed " + JSON.stringify(early) +
             ", not 25 August 2028");
  }
  // No difference served: the date as it stands, to the nearest minute.
  const bare = lib.servedDay(2462009.5 + 60 / 86400, null);
  if (bare !== "26 August 2028") {
    out.push("a served point with no difference served printed " + JSON.stringify(bare));
  }
  if (lib.servedDay(null, 69.183) !== null) { out.push("no date printed a day"); }
  return out;
}

// ---- 7b. worked cases: a spacecraft's loiter (L-533) ---------------
// L-541 (the rooms' clock): a plan's moments are on JPL's clock (TDB), and
// the box prints their day on UTC, taken back by the served difference.
// CLOCK is a worked-case figure only, the served difference of 2026-11-21
// (69.18289 s) to the millisecond; the room reads the served one.
const CLOCK = 69.183;
function loiterWorked(lib) {
  const out = [];
  // L-297 (Tony, 2026-11-19): the point is named as the room names it,
  // "Earth-Sun L2", from the point's own entry (point_name).
  const blue = lib.loiterLine({ point: "SEMB-L2", point_name: "Earth-Sun L2",
                                start: "2025-11-14 00:00",
                                end: "2026-11-07 10:01", launch: "2025-11-13 21:33",
                                flyby_of: "Earth" }, CLOCK);
  if (blue.line !== "From its launch on 13 November 2025 until its flyby of Earth on " +
      "7 November 2026, it flew wide loops near Earth, around the point " +
      "called Earth-Sun L2.") {
    out.push("a loiter ending at its flyby printed " + JSON.stringify(blue.line));
  }
  // L-541: midnight on JPL's clock is 23:58:51 the day before on UTC, so
  // a loiter from 1 January 2025, 00:00 TDB began on 31 December 2024.
  const drift = lib.loiterLine({ point: "SEMB-L1", point_name: "Earth-Sun L1",
                                 start: "2025-01-01 00:00",
                                 end: "2025-07-02 00:02", flyby_of: null }, CLOCK);
  if (drift.line !== "From 31 December 2024 to 2 July 2025, it flew wide " +
      "loops near Earth, around the point called Earth-Sun L1.") {
    out.push("a loiter with no flyby printed " + JSON.stringify(drift.line) +
             " (a plan's midnight on JPL's clock is the day before on UTC)");
  }
  // L-541: ESCAPADE's loiter with no launch served starts on its start,
  // 14 November 2025 00:00 on JPL's clock, which is 13 November on UTC --
  // the case L-541 found printed a day late.
  const nolaunch = lib.loiterLine({ point: "SEMB-L2", point_name: "Earth-Sun L2",
                                    start: "2025-11-14 00:00",
                                    end: "2026-11-07 10:01", flyby_of: "Earth" }, CLOCK);
  if (nolaunch.line !== "From 13 November 2025 until its flyby of Earth on " +
      "7 November 2026, it flew wide loops near Earth, around the point " +
      "called Earth-Sun L2.") {
    out.push("a loiter from 2025-11-14 00:00 on JPL's clock printed " +
             JSON.stringify(nolaunch.line));
  }
  // L-541: with no difference served, no line, and the box says why.
  const unclocked = lib.loiterLine({ point: "SEMB-L2", point_name: "Earth-Sun L2",
                                     start: "2025-11-14 00:00",
                                     end: "2026-11-07 10:01", flyby_of: "Earth" });
  if (unclocked.line !== null || !unclocked.why) {
    out.push("a loiter with no clock difference served printed " +
             JSON.stringify(unclocked.line));
  }
  const odd = lib.loiterLine({ point: "Earth", start: "2025-01-01 00:00",
                               end: "2025-07-02 00:00" }, CLOCK);
  if (odd.line !== null || !odd.why) {
    out.push("a loiter at a point no served entry names printed " +
             JSON.stringify(odd.line));
  }
  const none = lib.loiterLine(null);
  if (none.line !== null || none.why !== null) {
    out.push("a path with no loiter printed or warned");
  }
  return out;
}

// ---- 7c. worked cases: a Lagrange point's box (L-297) --------------
function pointWorked(lib) {
  // L-560, ruling 6: a point keeps its rounding (the whole kilometre, or
  // the working-out between its points) and its sentence; only the form
  // changes, kilometres first around Earth, au first from the Sun.
  const out = [];
  const AU = KM_PER_AU_TEST;
  const em = lib.pointBox({ name: "Earth-Moon L2", description: "Words." },
                          [0.00303, 0, 0], 0.13, AU, "Earth");
  const want = ["Earth-Moon L2", "Words.",
                "0.453282 million km from Earth (0.00303000 au).",
                S_POINT];
  if (JSON.stringify(em.lines) !== JSON.stringify(want)) {
    out.push("Earth-Moon L2's box printed " + JSON.stringify(em.lines));
  }
  const es = lib.pointBox({ name: "Earth-Sun L2", description: "Words." },
                          [1.01, 0, 0], 300, AU, "the Sun");
  if (es.lines[2] !== "1.01000 au from the Sun (151.094 million km).") {
    out.push("Earth-Sun L2's distance printed " + JSON.stringify(es.lines[2]));
  }
  const none = lib.pointBox({ name: "Earth-Moon L1" }, null, 1, AU, "Earth");
  if (!none.warnings.length) { out.push("a point with no position printed no warning"); }
  // L-597: a description of several sentences, each its own line, a
  // quotation one unit, numbered from 1; the distance and its sentence 0.
  const l4 = lib.pointBox({ name: "Earth-Sun L4", description: 'JPL names it. NASA: "A b. C d."' },
                          [1.01, 0, 0], 300, AU, "the Sun");
  if (JSON.stringify(l4.lines.slice(1, 3)) !== JSON.stringify(["JPL names it.", 'NASA: "A b. C d."']) ||
      JSON.stringify(l4.numbering) !== JSON.stringify([1, 2, 0, 0])) {
    out.push("a point's description is not cut into numbered units: " +
             JSON.stringify(l4.lines) + " " + JSON.stringify(l4.numbering));
  }
  return out;
}

// ---- 8. worked cases: a small body's own uncertainty (L-399) -------
function uncertaintyWorked(lib) {
  // L-399 under L-560: a small body's own 3-sigma, used whole; where it is
  // missing, the sentence for the TRUE reason: JPL states none, the
  // fallback with sentence 8 for a body with a check on record (Bennu); a
  // refused answer, no number and sentence 10; a question that failed or
  // was never asked, no number and sentence 9.
  const out = [];
  let r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5,
                           { range_3sigma_km: 3000 }, KM_PER_AU_TEST);
  if (r.line !== "2.0000 au from the Sun (299.20 million km)" || r.note !== null) {
    out.push("2 AU with a 3,000 km 3-sigma printed " + JSON.stringify(r.line) +
             " / " + JSON.stringify(r.note));
  }
  // A served block with no figure: reported, no number, sentence 9.
  r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5,
                       { range_3sigma_km: null }, KM_PER_AU_TEST);
  if (r.line !== null || r.note !== S9 || !r.accuracyWhy) {
    out.push("an uncertainty with no figure was not reported with no number and sentence 9");
  }
  const reasons = [
    ["JPL gives no range uncertainty (R_s) for it", S8, "2.000 au from the Sun (299.2 million km)"],
    ["JPL's 2xr answer for 3200 sits 0.004 AU from the served point, " +
     "beyond its tolerance", S10, null],
    ["JPL's answer has an empty position column", S10, null],
    ["could not reach JPL (timed out)", S9, null],
    ['no "you are here" point is served to ask it at', S9, null],
    ["it is not served measured from the Sun", S9, null]
  ];
  reasons.forEach(function (c) {
    const n = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5,
                               null, KM_PER_AU_TEST, c[0], null, "Bennu");
    if (n.note !== c[1] || n.line !== c[2]) {
      out.push("no figure because " + JSON.stringify(c[0]) + " printed " +
               JSON.stringify(n.line) + " / " + JSON.stringify(n.note));
    }
  });
  // A body with a figure prints no sentence whatever reason is passed.
  r = lib.distanceLine({ x: 2, y: 0, z: 0 }, STILL, 2461314.5,
                       { range_3sigma_km: 3000 }, KM_PER_AU_TEST,
                       "JPL gives no range uncertainty (R_s) for it");
  if (r.note !== null) { out.push("a body with its uncertainty printed a reason"); }
  return out;
}

// ---- L-515 step 2b, part 1: a moon's box -----------------------------
// childBox, by the Moon's pattern (L-513) and Tony's rulings 8 and 18: the
// distance from the PARENT, from the child's own position around it.
// L-557, L-558 (Dec 2, 2026): rounded to the night's measured miss in
// distance (child.measure, the driver's), Q's second figure where the miss
// in position is larger than the place the distance is rounded to, E2 in
// the i panel with it (its variant for a moon given several orbits a day),
// and past what the night checked the span sentence and no second figure.
// No miss served, no distance. Worked by hand:
//   Io 0.0028 AU from Jupiter is 418,874 km. A miss of 509 km in distance
//   and 2,151 km in position (L-557's survey, a day on): the Report test
//   puts 509 km at the thousands (2 x 509 = 1,018, log 3.01, + 0.5 -> 3),
//   so three figures, 0.419 million km, sentence 6; the distance is
//   rounded to 1,000 km and 2,151 is larger, so the second figure prints,
//   two figures, "2,200".
//   Metis 0.000856 AU is 128,056 km. Given 13 orbits every 6 hours with a
//   miss of 300 km in distance (the hundreds: 600, log 2.78, + 0.5 -> 3,
//   the thousands) and 3,887 km in position: three figures, 0.128
//   million km; 3,887 is larger than 1,000, "3,900", E2's list variant.
//   With 1,689 km in distance (Part 1's table, Metis at 6 hours) the
//   Report test reaches the ten-thousands (3,378, log 3.53 + 0.5 -> 4), so
//   the distance is rounded to 10,000 km and 3,887 is NOT larger: two
//   figures and no second figure, no E2.
function childWorked(lib) {
  const fails = [];
  const want = function (c, w) { if (!c) { fails.push(w); } };
  const one = function (d, p, past) {
    return { distance_km: d, position_km: p, past: !!past, span_days: 2,
             orbit_epoch_jd: 2461353.5, basis: "one_orbit", count: 1, spacing_hours: null };
  };
  const io = { name: "Io", measure: one(509, 2151),
               trust: { rate_deg_per_day: 0.026, element_epoch_jd: 2461353.5, delta_days: 0.221 } };
  const rel = [0.0028, 0, 0];
  const inside = lib.childBox(io, rel, 2461353.6, KM_PER_AU_TEST, "Jupiter");
  want(JSON.stringify(inside.lines) === JSON.stringify(
         ["Io", "0.419 million km from Jupiter (0.00280 au).", Q2("2,200"), S6]),
       "Io's box is not its distance to its miss, the second figure and sentence 6: " +
       inside.lines.join(" | "));
  want(inside.meta.detail === E2_IO, "Io's panel does not carry E2: " + inside.meta.detail);
  want(!inside.past, "Io's box is past what the night checked inside it");
  // Past what the night checked: the span sentence, dated from the orbit
  // the moon is drawn from (2461353.5 is 9 November 2026, 00:00 on JPL's
  // clock), and no second figure, no E2.
  // L-597 (Tony's approval of Dec 20): the shorter words, the date on
  // JPL's clock with no "midnight".
  const spanLine = "This position may be less accurate: the time shown is more than 2.0 " +
    "days from the date of JPL's orbit, 9 November 2026 on JPL's clock.";
  const past = lib.childBox(Object.assign({}, io, { measure: one(509, 2151, true) }), rel,
                            2461356.0, KM_PER_AU_TEST, "Jupiter");
  want(JSON.stringify(past.lines) === JSON.stringify(
         ["Io", "0.419 million km from Jupiter (0.00280 au).", spanLine, S6]) && past.past &&
       !past.meta.detail,
       "past what the night checked, Io's box is not its distance, the span sentence and " +
       "sentence 6, with no second figure: " + past.lines.join(" | "));
  // A small miss: four figures stand, the fallback's sentence 8; with the
  // check served, its last clause, and Morgado's line in the panel.
  const small = lib.childBox(Object.assign({}, io, { measure: one(100, 50) }), rel,
                             2461353.6, KM_PER_AU_TEST, "Jupiter");
  want(small.lines[1] === "0.4189 million km from Jupiter (0.002800 au)." &&
       small.lines[2] === S8 && small.lines.length === 3 && !small.meta.detail,
       "a small miss does not leave Io four figures, sentence 8, no second figure: " +
       small.lines.join(" | "));
  const check = { paper: "Morgado, B. E. et al. (2022), \"Milliarcsecond Astrometry for the " +
                  "Galilean Moons Using Stellar Occultations\", The Astronomical Journal 163:240",
                  address: "https://arxiv.org/abs/2203.11711",
                  nights: [{ year: 2021, km: 25.5 }] };
  const checked = lib.childBox(Object.assign({}, io, { measure: one(100, 50), check: check }), rel,
                               2461353.6, KM_PER_AU_TEST, "Jupiter");
  want(checked.lines[2] === S8L, "a check served does not add sentence 8's last clause: " +
       checked.lines[2]);
  const cites = checked.meta.citations || [];
  want(cites.length === 2 && cites[0].text === MORGADO_IO &&
       cites[1].text === check.paper + ", " + check.address,
       "Io's panel does not name Morgado's check and, under it, the paper with its address: " +
       JSON.stringify(cites));
  // A moon given several orbits a day: E2's list variant.
  const metis = { name: "Metis", measure: { distance_km: 300, position_km: 3887, past: false,
                  span_days: 0.125, orbit_epoch_jd: 2461353.5, basis: "orbit_list", count: 13,
                  spacing_hours: 6 } };
  const mb2 = lib.childBox(metis, [0.000856, 0, 0], 2461353.6, KM_PER_AU_TEST, "Jupiter");
  want(mb2.lines[1] === "0.128 million km from Jupiter (0.000856 au)." &&
       mb2.lines[2] === Q2("3,900") && mb2.meta.detail === E2_METIS,
       "Metis given 13 orbits every 6 hours is not three figures, the second figure and E2's " +
       "list variant: " + mb2.lines.join(" | ") + " || " + mb2.meta.detail);
  const coarse = lib.childBox(Object.assign({}, metis, { measure: Object.assign({}, metis.measure,
                              { distance_km: 1689 }) }), [0.000856, 0, 0], 2461353.6,
                              KM_PER_AU_TEST, "Jupiter");
  want(coarse.lines[1] === "0.13 million km from Jupiter (0.00086 au)." &&
       coarse.lines[2] === S6 && !coarse.meta.detail,
       "a slip smaller than the distance's place still prints the second figure: " +
       coarse.lines.join(" | "));
  // Past the end of a list: the same words, from the list's last orbit.
  const ended = lib.childBox(Object.assign({}, metis, { measure: Object.assign({}, metis.measure,
                             { past: true, orbit_epoch_jd: 2461356.5 }) }), [0.000856, 0, 0],
                             2461357.0, KM_PER_AU_TEST, "Jupiter");
  want(ended.lines.indexOf("This position may be less accurate: the time shown is more " +
       "than 3 hours from the date of JPL's orbit, 12 November 2026 on JPL's clock.") === 2 && ended.lines.indexOf(Q2("3,900")) < 0 &&
       !ended.meta.detail,
       "past the end of its list, Metis's box does not say so with no second figure: " +
       ended.lines.join(" | "));
  // No miss served (a cache built before the night measured it): no
  // distance, and the room is told why.
  const none = lib.childBox({ name: "Io", trust: io.trust }, rel, 2461353.6, KM_PER_AU_TEST, "Jupiter");
  want(none.lines.length === 1 && none.warnings.length === 1 &&
       /no measured error is served for it/.test(none.warnings[0]),
       "a moon with no miss served prints a distance, or says nothing: " +
       none.lines.join(" | ") + " / " + none.warnings.join("; "));
  want(io.measure && inside.unserved.join() === "description,link,period",
       "what the orrery serves no words for is not listed");
  want(inside.warnings.length === 0, "a moon with no words warns: " + inside.warnings.join("; "));
  want(lib.spanText(0.221) === "5 hours" && lib.spanText(0.798) === "19 hours" &&
       lib.spanText(1.993) === "2.0 days" && lib.spanText(3.45) === "3.5 days" &&
       lib.spanText(0.03) === "1 hour" && lib.spanText(null) === null,
       "a checked span is not written in hours under a day, days above");
  want(lib.epochText(2461353.5) === "9 November 2026, midnight" &&
       lib.epochText(2461353.75) === "9 November 2026" && lib.epochText(null) === null,
       "the orbit's date is not printed as the source line prints it, on JPL's clock");
  want(lib.possessive("Moon") === "the Moon's" && lib.possessive("Io") === "Io's",
       "the possessive is not 'the Moon's' and 'Io's'");
  // The Moon with its accuracy row: no sentence, the whole kilometre;
  // its period sentence P; its citation in the panel, headed.
  const moon = { name: "Moon", description: "Earth's moon.", info_url: "https://x",
                 measure: one(0.3, 0.4),
                 accuracy: { unit: "km", value: 0.001, source: "Folkner (2014), https://ipnpr.jpl.nasa.gov/x.pdf" },
                 period: { kind: "fetched", center: "@399", center_label: "Earth", fetched: "2026-11-06",
                           days_only: true, years: null, days: { value: 27, figures: 2, text: "27" },
                           once_around: { sentence: "27.3216 days. This is how long the Moon takes " +
                             "to go once around Earth. We measured it by following where JPL places " +
                             "the Moon through 79 trips around the planet." } } };
  const mb = lib.childBox(moon, [0.00257, 0, 0], 2461353.5, KM_PER_AU_TEST, "Earth");
  want(mb.lines[1] === "Earth's moon." && mb.meta.about === "Earth's moon." && mb.meta.info_url === "https://x" &&
       mb.lines[2] === "0.384467 million km from Earth (0.00257000 au)." && mb.lines.length === 4 &&
       /^27\.3216 days\. This is how long the Moon takes/.test(mb.lines[3]) && mb.unserved.length === 0,
       "the Moon's box is not the Moon's pattern, with sentence P: " + mb.lines.join(" | "));
  // The Moon in E2 (met on the night's real figures, Dec 2): "the Moon"
  // inside a sentence, "The Moon's" opening one.
  const e2m = lib.E2_WORDS("Moon", "Earth", "270");
  want(e2m.indexOf("works out from it where the Moon is at every moment") >= 0 &&
       e2m.indexOf("would put the Moon: by up to about 270 km") >= 0 &&
       e2m.indexOf("The Moon's distance from Earth is off") >= 0,
       "E2 does not name the Moon as English does: " + e2m);
  want((mb.meta.citations || []).length === 1 &&
       mb.meta.citations[0].label === "JPL's published accuracy" &&
       mb.meta.citations[0].text === moon.accuracy.source,
       "the Moon's accuracy citation does not reach its panel under its heading");
  // L-558 Part 4: a ring moon's served prediction (the orrery's
  // export_objects.py): its sentence once, right after the drawn-within
  // line; with no distance, still printed; its sources in the panel after
  // the box's own, each with its address. The words here are a fixture,
  // not the orrery's: the file under test prints what it is served.
  const PRED = "JPL's place for Pan today is a prediction (fixture).";
  const pan = { name: "Pan", measure: one(509, 3382), trust: io.trust,
                prediction: { sentence: PRED, sources: [
                  { label: "First", text: "Source one", address: "https://one.example" },
                  { label: "Second", text: "Source two", address: "https://two.example" },
                  { label: "Broken", text: "No address" }] } };
  const pb = lib.childBox(pan, [0.000897, 0, 0], 2461353.6, KM_PER_AU_TEST, "Saturn");
  const pAt = pb.lines.indexOf(PRED);
  want(pAt > 0 && pb.lines.lastIndexOf(PRED) === pAt &&
       /^The moon is drawn within about /.test(pb.lines[pAt - 1] || "") &&
       pb.lines[pAt + 1] === S6,
       "Pan's prediction sentence is not printed once, right after the drawn-within line: " +
       pb.lines.join(" | "));
  const pc = pb.meta.citations || [];
  want(pc.length === 2 && pc[0].label === "First" && pc[0].text === "Source one, https://one.example" &&
       pc[1].label === "Second" && pc[1].text === "Source two, https://two.example",
       "Pan's prediction sources do not reach its panel, each with its address: " +
       JSON.stringify(pc));
  const pNone = lib.childBox({ name: "Pan", trust: io.trust, prediction: pan.prediction },
                             [0.000897, 0, 0], 2461353.6, KM_PER_AU_TEST, "Saturn");
  want(pNone.lines.indexOf(PRED) === 1,
       "with no distance shown, Pan's box drops its prediction sentence: " + pNone.lines.join(" | "));
  const pBad = lib.childBox(Object.assign({}, pan, { prediction: { sentence: "" } }),
                            [0.000897, 0, 0], 2461353.6, KM_PER_AU_TEST, "Saturn");
  want(pBad.warnings.some(function (w) { return /prediction block is served/.test(w); }),
       "a served prediction with no sentence is not named: " + pBad.warnings.join("; "));
  // A frozen room hands in its words (SceneMoment.todayWords); the box
  // prints the sentence as they give it (Tony, 2026-12-04: "Yes, on the
  // day shown").
  const SHOWN = PRED.replace(" today", " on the day shown");
  const pFrozen = lib.childBox(pan, [0.000897, 0, 0], 2461353.6, KM_PER_AU_TEST, "Saturn",
                               undefined, function (s) { return s.replace(" today", " on the day shown"); });
  want(pFrozen.lines.indexOf(SHOWN) === pAt && pFrozen.lines.indexOf(PRED) < 0,
       "a frozen room's words do not reach Pan's prediction sentence: " + pFrozen.lines.join(" | "));
  want(inside.lines.indexOf(PRED) < 0 && (inside.meta.citations || []).length === 0,
       "a moon served no prediction prints one, or lists its sources");
  return fails;
}

// ---- L-525: a held body's sentence ------------------------------------
// heldLine, holdKnob and holdFor, and childBox printing a held moon's
// sentence. The cache builder serves a body held at its last good build
// with a `hold` block; its box says so in one sentence dated on JPL's clock
// (2461355.5 is 11 November 2026, 00:00 on it). ?hold=<slug> is the Mode 5
// knob that shows it when nothing is held.
function heldWorked(lib) {
  const fails = [];
  const want = function (c, w) { if (!c) { fails.push(w); } };
  const trust = { rate_deg_per_day: 1e-7, element_epoch_jd: 2461355.5, delta_days: 30 };
  const failed = lib.heldLine({ kind: "failed", passed_before: true }, trust, "Halley");
  // L-597 (Tony's approval of Dec 20): each kind shorter, "our" check,
  // the date "on JPL's clock" with no "midnight".
  want(failed.line === "Halley is drawn from JPL's orbit of 11 November 2026 on JPL's clock, " +
       "the last one that passed our check; newer ones have not passed yet.",
       "a failed test's sentence is not as approved: " + failed.line);
  const moon = lib.heldLine({ kind: "unanswered", passed_before: true }, trust, "Moon");
  want(moon.line === "The Moon is drawn from JPL's orbit of 11 November 2026 on JPL's clock, " +
       "the last one we could check; JPL has not answered since.",
       "an unanswered body's sentence is not as approved: " + moon.line);
  const untested = lib.heldLine({ kind: "untested", passed_before: true }, trust, "Ceres");
  want(/the last one we could check; JPL has not answered since\.$/.test(untested.line || ""),
       "a test JPL did not answer does not take the unanswered words: " + untested.line);
  // L-581: JPL answered with positions that are not numbers.
  const nan = lib.heldLine({ kind: "not_a_number", passed_before: true }, trust, "Vesta");
  want(/the last one we could check; JPL's answers since gave no usable position\.$/.test(nan.line || ""),
       "a body held for positions that are not numbers does not say so: " + nan.line);
  // L-525 (Dec 12, 2026): held after the night's checks.
  const checkHeld = lib.heldLine({ kind: "check", passed_before: true, check: "View centre" }, trust, "Phoebe");
  want(checkHeld.line === "Phoebe is drawn from JPL's orbit of 11 November 2026 on JPL's clock, " +
       "the last one that passed our nightly checks; the newer one has not passed yet.",
       "a body held after the night's checks does not say so: " + checkHeld.line);
  const unchecked = lib.heldLine({ kind: "failed", passed_before: false }, trust, "Encke");
  want(/the last one we served; it has not passed our check\.$/.test(unchecked.line || ""),
       "a hold at a build that had not passed either does not say so: " + unchecked.line);
  want(lib.heldLine(null, trust, "Halley").line === null, "a body not held prints a held sentence");
  const undated = lib.heldLine({ kind: "failed" }, {}, "Halley");
  want(undated.line === null && typeof undated.why === "string",
       "a hold with no orbit date is printed, or not named");
  want(JSON.stringify(lib.holdKnob("?exhibit=solar-system&hold=Halley,%20Encke")) === '["halley","encke"]' &&
       lib.holdKnob("?freeze=1").length === 0, "the ?hold= address is not read as slugs");
  const served = { kind: "unanswered" };
  want(lib.holdFor(served, "halley", ["halley"]) === served &&
       (lib.holdFor(null, "halley", ["halley"]) || {}).kind === "failed" &&
       lib.holdFor(null, "ceres", ["halley"]) === null,
       "the served hold, the knob's and none are not told apart");
  const io = { name: "Io", description: "A moon.", hold: { kind: "unanswered", passed_before: true },
               trust: { rate_deg_per_day: 0.026, element_epoch_jd: 2461355.5, delta_days: 0.221 } };
  const box = lib.childBox(io, [0.0028, 0, 0], 2461355.6, KM_PER_AU_TEST, "Jupiter");
  want(box.lines[2] === "Io is drawn from JPL's orbit of 11 November 2026 on JPL's clock, " +
       "the last one we could check; JPL has not answered since.",
       "a held moon's box does not say so after its words: " + box.lines.join(" | "));
  // L-597 (Tony's answer of Dec 20, night, "Name, warnings, distance"): a
  // warning day is a short box of its own, the distance kept, the
  // description and the period in the i panel; ?hold=all holds every body.
  want(JSON.stringify(box.meta.box_short) === JSON.stringify({ whole: lib.WARNING_DAY_KEEPS.moon }) &&
       Array.isArray(box.meta.box_numbering && box.meta.box_numbering.whole),
       "a held moon's box is not the warning day's short box: " + JSON.stringify(box.meta.box_short));
  want((lib.holdFor(null, "ceres", ["all"]) || {}).kind === "failed",
       "?hold=all does not hold every body");
  // The date said once: after a held sentence of the same date the span
  // sentence says "that date"; of another date, the date again.
  const same = lib.spanSentence("2.0 days", lib.orbitDateText(2461355.5), failed);
  want(same === "This position may be less accurate: the time shown is more than 2.0 days " +
       "from that date.", "the span sentence after a held one of its date says the date again: " + same);
  const other = lib.spanSentence("2.0 days", lib.orbitDateText(2461353.5), failed);
  want(/from the date of JPL's orbit, 9 November 2026 on JPL's clock\.$/.test(other || ""),
       "the span sentence after a held one of another date does not name its own: " + other);
  // A Lagrange point's description cut into units, a quotation one unit.
  const units = lib.sentenceUnits('JPL names it X. NASA: "A b. C d." "E f." Last one.');
  want(JSON.stringify(units) === JSON.stringify(["JPL names it X.", 'NASA: "A b. C d."', '"E f."', "Last one."]),
       "a description is not cut into its units, a quotation whole: " + JSON.stringify(units));
  return fails;
}

// ---- self-test: the checks must be able to fail -------------------
// Three copies of the REAL file, each with one deliberate fault, loaded
// in a sandbox. Each must fail the worked cases.
const FILE = path.join(root, "gallery", "solar_system_figures.js");
// L-560: a planted fault whose text is not in the file is named and
// counted, and the run goes on, so a check changed before the code it
// checks reports every case it fails, not only the first plant it misses.
const selfFailures = [];
const unplaced = [];
function loadWith(from, to) {
  const src = fs.readFileSync(FILE, "utf8");
  if (src.indexOf(from) < 0) {
    unplaced.push(from.split(String.fromCharCode(10))[0].slice(0, 90));
    return null;
  }
  const sandbox = {};
  new Function("window", src.replace(from, to))(sandbox);
  return sandbox.SolarSystemFigures;
}
// Run a part's worked cases on a planted copy: an unplaceable plant is
// counted as caught by no case, so it cannot pass silently.
function plantedFails(fn, lib) { return lib ? fn(lib).length : 0; }
[
  ["a Report test one place too fine",
   "return Math.floor(Math.log10(2 * uncertainty) + 0.5);",
   "return Math.floor(Math.log10(2 * uncertainty) + 0.5) - 1;"],
  ["a rule that ignores JPL's accuracy",
   "var sourceKm = src.errKm;",
   "var sourceKm = 0;"],
  ["the sentence printed for a body with a row",
   "        note = null;\n        governs = (sourceKm <= FINEST_KM)",
   "        note = WORDS_UNREAD;\n        governs = (sourceKm <= FINEST_KM)"]
].forEach(function (fault) {
  if (plantedFails(worked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the worked cases");
  }
});
// L-560: the rule's own faults, each of which the rule's worked cases
// (ruleWorked, through worked) must catch.
const RULE_PLANTS = [
  ["five figures on the fallback, not four",
   "var FALLBACK_FIGURES = 4;", "var FALLBACK_FIGURES = 5;"],
  ["the two units given the less demanding count",
   "    return Math.max(ownCount(km, errKm, FINEST_KM),",
   "    return Math.min(ownCount(km, errKm, FINEST_KM),"],
  ["kilometres first from the Sun",
   "    var auFirst = (from === \"the Sun\");", "    var auFirst = false;"],
  ["whole kilometres printed as millions",
   "var KM_PER_MILLION = 1e6;", "var KM_PER_MILLION = 1;"],
  ["sentence 8 for a body with no check on record",
   "note = CHECKED_NAMES.indexOf(name) < 0 ? WORDS_UNREAD", "note = false ? WORDS_UNREAD"],
  ["the drift ignored on the fallback",
   "var nDrift = earnedCount(rKm, Math.max(driftKm, FINEST_KM), kmPerAu);",
   "var nDrift = 99;"],
  ["sentence 8 kept where the drift took figures (both, or the wrong one)",
   "        n = nDrift; note = WORDS_DRIFT; governs = \"drift\";",
   "        n = nDrift; note = WORDS_CHECKED; governs = \"drift\";"],
  ["the drift's sentence dropped where it takes figures from a source",
   "        note = WORDS_DRIFT; governs = \"drift\";\n      } else {\n        note = null;",
   "        note = null; governs = \"drift\";\n      } else {\n        note = null;"],
  ["a number printed where JPL's figure was not got",
   "    if (src.km === null && (kind === \"refused\" ||",
   "    if (false && (kind === \"refused\" ||"],
  ["the craft's sentence for a comet on an open path",
   "note = (kind === \"comet\") ? WORDS_NOT_INCLUDED : WORDS_CRAFT;",
   "note = WORDS_CRAFT;"],
  ["the working-out between points ignored on a path",
   "    } else if (earned < FALLBACK_FIGURES) {", "    } else if (false) {"],
  ["a Lagrange point held to four figures",
   "      n = earned; note = JPL_STATES_NONE;",
   "      n = Math.min(earned, FALLBACK_FIGURES); note = JPL_STATES_NONE;"],
  ["a Lagrange point given the craft's sentence",
   "      n = earned; note = JPL_STATES_NONE;", "      n = earned; note = WORDS_CRAFT;"],
  ["a moon's box keeping the retired whole-kilometre sentence",
   "      if (dist.note) { put(dist.note, 5); }\n      if (dist.accuracyWhy)",
   "      put(\"This distance is shown to the whole kilometer.\", 0);\n" +
   "      if (dist.note) { put(dist.note, 5); }\n      if (dist.accuracyWhy)"]
];
RULE_PLANTS.forEach(function (fault) {
  if (plantedFails(worked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the rule's worked cases");
  }
});
// L-399: a small body's 3-sigma halved as if it were a place, and the
// sentence printed for a body whose uncertainty is served.
[
  ["a 3-sigma uncertainty halved as if it were a place",
   "return { km: u, errKm: u, kind:", "return { km: u, errKm: u / 2, kind:"],
  // L-560: the served 3-sigma ignored, the body put on the fallback.
  ["a small body's served 3-sigma ignored",
   "    var src = sourceError(accuracy);", "    var src = sourceError(null);"],
  // Tony, 2026-10-29: a body JPL gave no uncertainty for (Halley,
  // Ikeya-Seki and Bennu on that day's build) must still say so; under
  // L-560, with four figures and sentence 8.
  ["the sentence dropped for a body JPL gave no uncertainty for",
   "note = CHECKED_NAMES.indexOf(name) < 0 ? WORDS_UNREAD", "note = null; var nn = 0 ? WORDS_UNREAD"],
  // L-484, 2026-10-31, under L-560: each reason sorted into another's
  // place -- "not yet included", or refused, where JPL states none, and
  // JPL's none where the answer was refused.
  ["'not yet included' printed where JPL states none",
   '["JPL gives no range uncertainty", "none"],',
   '["JPL gives no range uncertainty", "not fetched"],'],
  ["the refused sentence printed where JPL states none",
   '["JPL gives no range uncertainty", "none"],',
   '["JPL gives no range uncertainty", "refused"],'],
  ["'JPL states none' printed for a refused answer",
   '["JPL\'s 2xr answer for", "refused"],',
   '["JPL\'s 2xr answer for", "none"],'],
  ["sentence 9 printed for a refused answer",
   '    if (kind === "refused") { return JPL_ANSWER_REFUSED; }', "    if (false) { }"]
].forEach(function (fault) {
  if (plantedFails(uncertaintyWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the uncertainty's worked cases");
  }
});
[
  ["a period printed to more figures than the export's count",
   "var n = Math.max(1, Math.min(21, Math.round(part.figures)));",
   "var n = Math.max(1, Math.min(21, Math.round(part.figures) + 2));"],
  ["a period served with no centre shown anyway",
   "if (!period.center || !period.center_label) {",
   "if (false) {"],
  ["a period asked of another body printed as the body's own",
   "period.target_label) ? \"for \" + period.target_label + \", \"",
   "false) ? \"for \" + period.target_label + \", \""]
].forEach(function (fault) {
  if (plantedFails(periodWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the period's worked cases");
  }
});
[
  ["the orbit line at four figures",
   "var ORBIT_FIGURES = 3;", "var ORBIT_FIGURES = 4;"],
  ["the orbit line ignoring the place its error earns",
   "var n = Math.min(ORBIT_FIGURES, earnedCount(km, Math.max(errKm, FINEST_KM), kmPerAu));",
   "var n = ORBIT_FIGURES;"],
  // L-560, ruling 7: au first, it is from the Sun.
  ["the orbit line with kilometres first",
   "      return pairText(km, n, kmPerAu, true).pair;",
   "      return pairText(km, n, kmPerAu, false).pair;"],
  ["an open orbit printed",
   "if (e >= 1) {", "if (false) {"]
].forEach(function (fault) {
  if (plantedFails(orbitWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the orbit line's worked cases");
  }
});
[
  ["a spacecraft's distance ignoring its error",
   "var useKm = Math.max(errKm, FINEST_KM);", "var useKm = FINEST_KM;"],
  ["a spacecraft's distance without the sentence",
   "      note: note,\n      governs: governs,\n      figures: n,",
   "      note: null,\n      governs: governs,\n      figures: n,"]
].forEach(function (fault) {
  // L-560: the path's worked cases and the rule's (Parker's working-out).
  if (plantedFails(pathWorked, loadWith(fault[1], fault[2])) +
      plantedFails(worked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the spacecraft's worked cases");
  }
});
// L-533: a spacecraft's loiter, four breaks (L-541 added the clock's).
[
  ["the flyby that ends a loiter left out",
   "LOITER_WORDS(point, from, to, loiter.flyby_of || null,",
   "LOITER_WORDS(point, from, to, null,"],
  ["the launch ignored",
   "var launch = loiter.launch ? planDay(loiter.launch, clockS) : null;",
   "var launch = null;"],
  ["a plan's moment printed on JPL's clock, not taken back to UTC (L-541)",
   "      clockS * 1000;", "      0;"],
  ["JPL's name for the point printed, not the room's",
   "var n = loiter && loiter.point_name;",
   "var n = loiter && loiter.point;"]
].forEach(function (fault) {
  if (plantedFails(loiterWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the loiter's worked cases");
  }
});
// L-541: a day from a served point's date, one break.
[
  ["a served point's minute cut instead of rounded, so 00:01:00 on JPL's clock prints the day before",
   "return Math.round((utc - 2440587.5) * 1440) * 60000;",
   "return Math.floor((utc - 2440587.5) * 1440) * 60000;"]
].forEach(function (fault) {
  if (plantedFails(servedDayWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the served day's worked cases");
  }
});
// L-297: a Lagrange point's box, two breaks.
[
  ["a point's distance measured from the Sun whatever its centre",
   "function pathDistanceLine(pos, errKm, kmPerAu, fromWords, kind) {",
   "function pathDistanceLine(pos, errKm, kmPerAu, fromWordsLost, kind) {"],
  ["the sentence on JPL's accuracy left out",
   "      lines.push(dist.note);\n      numbering.push(0, 0);\n    } else {\n      warnings.push(name + \": no distance shown",
   "      numbering.push(0, 0);\n    } else {\n      warnings.push(name + \": no distance shown"]
].forEach(function (fault) {
  if (plantedFails(pointWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the point's worked cases");
  }
});
// (L-597, Dec 19: childBox numbers each line by kind, put(line, slot), so the
// plants below name put, not lines.push; what each breaks is unchanged.)
// L-515 step 2b, part 1: a moon's box (childBox), three breaks; L-557 and
// L-558, seven more: the night's miss ignored, a distance with no miss,
// the second figure where it is not larger than the distance's place and
// past what the night checked, E2's list variant never chosen, the clause
// for a body with no check, Morgado's line dropped.
[
  ["the span sentence printed inside what the night checked",
   "    var past = !!dist.past;", "    var past = true;"],
  ["the drift used where the night's miss is served",
   "    var driftKm = measured ? m.distance_km", "    var driftKm = measured ? 0"],
  ["a distance printed with no miss served",
   "      if (!m || typeof m.distance_km !== \"number\" || !isFinite(m.distance_km) ||",
   "      if (m && false) {} else if (!m ? (m = { distance_km: 0, position_km: 0 }) && false : false ||"],
  ["the second figure printed where it is not larger than the distance's place",
   "m.position_km > Math.pow(10, p.kmPlace))", "m.position_km > 0)"],
  ["the second figure printed past what the night checked",
   "      out.drawnText = (!m.past && ", "      out.drawnText = ("],
  ["E2's list variant never chosen",
   "        meta.detail = (measure.basis === \"orbit_list\" &&",
   "        meta.detail = (false &&"],
  ["sentence 8's last clause for a body with no check",
   "(measured && opts.check && typeof opts.check === \"object\")", "(measured)"],
  ["Morgado's line dropped from the panel",
   "    var chk = checkWords(child && child.check, name);", "    var chk = null;"],
  ["the span sentence never printed",
   "if (past && span && dated) { put(spanSentence(span, dated, held), 0); warned = true; }", "if (false) { }"],
  ["a moon's distance taken from where it is drawn, not from its parent",
   "var dist = distanceLine({ x: rel[0], y: rel[1], z: rel[2] }, child.trust,",
   "var dist = distanceLine({ x: rel[0] + 5, y: rel[1], z: rel[2] }, child.trust,"],
  // L-558 Part 4: the ring moons' prediction, five breaks.
  ["the prediction sentence never printed",
   "    var predicted = predictionSentence(child.prediction);", "    var predicted = null;"],
  ["the prediction sentence printed before the drawn-within line too",
   "      put(dist.line + \".\", 2);\n      if (dist.drawnText) {",
   "      put(dist.line + \".\", 2);\n      if (predicted) { put(predicted, 4); }\n      if (dist.drawnText) {"],
  ["the prediction sentence dropped where no distance is shown",
   "      if (predicted) { put(predicted, 4); }\n      warnings.push(name + \": no distance shown",
   "      warnings.push(name + \": no distance shown"],
  ["the prediction's sources left off the panel",
   "    return out.concat(predictionCitations(child && child.prediction));", "    return out;"],
  ["the frozen room's words not applied to the prediction",
   "    if (predicted && typeof words === \"function\") { predicted = words(predicted); }", ""],
  ["a prediction source's address left off",
   "                 text: src.text + \", \" + src.address });", "                 text: src.text });"]
].forEach(function (fault) {
  if (plantedFails(childWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the moon box's worked cases");
  }
});
// L-525: a held body's sentence, four breaks; L-581, a fifth.
[
  ["a hold never printed",
   "if (!hold || typeof hold !== \"object\") { return { line: null, why: null }; }",
   "return { line: null, why: null };"],
  ["a failed test given the unanswered words",
   "(hold.kind === \"failed\" ? \"failed\" : \"unanswered\")", "\"unanswered\""],
  ["positions that are not numbers given the unanswered words",
   ": hold.kind === \"not_a_number\" ? \"not_a_number\"", ": false ? \"not_a_number\""],
  ["the ?hold= address ignored",
   "if ((knob || []).indexOf(slug) >= 0 || (knob || []).indexOf(\"all\") >= 0) {", "if (false) {"],
  ["a held moon's box silent",
   "var held = heldLine(hold === undefined ? child.hold : hold, child.trust, name);",
   "var held = heldLine(null, child.trust, name);"]
].forEach(function (fault) {
  if (plantedFails(heldWorked, loadWith(fault[1], fault[2])) === 0) {
    selfFailures.push(fault[0] + " passed the held sentence's worked cases");
  }
});
if (unplaced.length) {
  console.log("SELF-TEST: " + unplaced.length + " planted fault(s) could not be placed, their " +
              "text not in gallery/solar_system_figures.js:");
  unplaced.forEach(function (u) { console.log("  " + u); });
}
// L-560: a self-test failure no longer stops the run before the cases; it
// is printed here and fails the run at the end, with everything else.
if (selfFailures.length) {
  console.log("SELF-TEST FAILED -- the checks below cannot fail:");
  selfFailures.forEach(function (f) { console.log("  " + f); });
} else console.log("Self-test: the worked cases fail on a Report test one place " +
            "too fine, on a rule ignoring JPL's accuracy, and on the " +
            "sentence printed for a body with a row; the period's on a " +
            "print to more figures than the export's count, on a " +
            "period with no centre shown, and on a period asked of " +
            "another body printed as the body's own; the orbit line's on " +
            "four figures, on its error's place ignored, and on an open " +
            "orbit printed; a spacecraft's on its error ignored and on " +
            "the sentence dropped; a small body's uncertainty on its " +
            "3-sigma halved, on the sentence printed beside it, and on " +
            "the sentence dropped where JPL gave none; and the reason's " +
            "sentence on 'not yet included' where JPL states none, and " +
            "on the refused and the none sentences each in the other's " +
            "place; and a moon's box on the span sentence printed inside " +
            "its span, on it never printed, and on the distance taken from " +
            "where the moon is drawn rather than from its parent; and a held " +
            "body's sentence on a hold never printed, on a failed test given " +
            "the unanswered words, on positions that are not numbers given " +
            "the unanswered words, on the ?hold= address ignored, and on a " +
            "held moon's box silent; and a spacecraft's loiter on the " +
            "flyby that ends it left out, on its launch ignored, on its " +
            "moments left on JPL's clock, and on any served body named as " +
            "its point; and a served point's day on its minute cut instead " +
            "of rounded.");

// ---- 1. worked cases ----------------------------------------------
const failures = worked(SSF).concat(periodWorked(SSF), orbitWorked(SSF),
                                    pathWorked(SSF), uncertaintyWorked(SSF),
                                    childWorked(SSF), heldWorked(SSF),
                                    loiterWorked(SSF), pointWorked(SSF),
                                    servedDayWorked(SSF));
selfFailures.forEach(function (f) { failures.push("SELF-TEST: " + f); });

// ---- 2. the real config -------------------------------------------
const cfg = JSON.parse(fs.readFileSync(path.join(root, "data",
                                                  "objects_config.json"), "utf8"));
const objs = {};
(cfg.objects || []).forEach(function (o) { objs[o.slug] = o; });
const room = ((cfg.rooms || {})["solar-system"] || {});
// L-443: a group row names no body, so only body rows are matched.
const allRows = ((room.drawer || {}).rows || [])
  .filter(function (r) { return r && typeof r.slug === "string"; })
  .map(function (r) { return r.slug; });
// L-443 build B: a spacecraft has no orbit, accuracy row or period; part 7
// holds them. Parts 2 to 6 are the bodies that orbit. Since build B part 2,
// a comet on an open path (open_path) is a path too, and part 7 holds it.
const crafts = allRows.filter(function (s) {
  return (objs[s] || {}).category === "spacecraft" || !!(objs[s] || {}).open_path;
});
// L-297: a Lagrange point has no orbit, accuracy row or period either;
// part 7b holds every one the config names, rows and children alike.
const points = Object.keys(objs).filter(function (s) {
  return objs[s].category === "lagrange_point";
});
allRows.splice(0, allRows.length, ...allRows.filter(function (s) {
  return points.indexOf(s) < 0;
}));
const rows = allRows.filter(function (s) { return crafts.indexOf(s) < 0; });
if (!rows.length) { failures.push("the room serves no drawer rows"); }
const small = [];
rows.forEach(function (slug) {
  const o = objs[slug];
  if (o && !GROUP[slug] && !NO_ROW[slug] && SMALL_CATEGORIES[o.category] &&
      !o.position_accuracy) {
    NO_ROW[slug] = true;
    small.push(slug);
  }
});
console.log("Small bodies, with no group row in JPL's ephemeris report (" + small.length +
            "): " + (small.join(", ") || "none") + ".");
rows.forEach(function (slug) {
  const o = objs[slug];
  if (!o) { failures.push(slug + ": in the drawer but not in objects"); return; }
  const acc = o.position_accuracy;
  if (NO_ROW[slug]) {
    if (acc) { failures.push(slug + ": serves a position_accuracy it should not"); }
    return;
  }
  if (!GROUP[slug]) {
    failures.push(slug + ": a drawer body this check has no group for -- " +
                  "add it to GROUP, or to NO_ROW with its reason");
    return;
  }
  if (!acc) { failures.push(slug + ": serves no position_accuracy"); return; }
  if (acc.orrery_constant !== ROW + GROUP[slug]) {
    failures.push(slug + ": points at " + acc.orrery_constant + ", expected " +
                  ROW + GROUP[slug]);
  }
  if (SSF.sourcePlaceKm(acc).km === null) {
    failures.push(slug + ": its position_accuracy serves no kilometres");
  }
});

// L-560: the moons the room draws around their parents, each by the row
// its distance from its parent rests on, or none: Pluto and Charon from
// their barycentre by PLU060 (the brief's step 4), as Phobos's and Deimos's
// rest on MAR099 (L-514) and the Moon's on DE430's Moon row (L-513).
const CHILD_ROW = {
  moon: "constants_new.py::DE430_MOON_POSITION_PLACE_KM",
  phobos: "constants_new.py::MAR099_PHOBOS_DEIMOS_POSITION_PLACE_KM",
  deimos: "constants_new.py::MAR099_PHOBOS_DEIMOS_POSITION_PLACE_KM",
  pluto: "constants_new.py::PLU060_PLUTO_CHARON_POSITION_PLACE_KM",
  charon: "constants_new.py::PLU060_PLUTO_CHARON_POSITION_PLACE_KM",
  io: null,
  // L-558 Part 4 (Dec 4): Saturn's twelve. Nine rest on JPL's 2022
  // ephemeris of the main satellites (SAT441, Jacobson 2022, the design
  // record's section 2); the three ring moons on none, their prediction
  // said instead.
  pan: null, prometheus: null, pandora: null,
  mimas: "constants_new.py::SAT441_MIMAS_POSITION_PLACE_KM",
  enceladus: "constants_new.py::SAT441_ENCELADUS_POSITION_PLACE_KM",
  tethys: "constants_new.py::SAT441_TETHYS_POSITION_PLACE_KM",
  dione: "constants_new.py::SAT441_DIONE_POSITION_PLACE_KM",
  rhea: "constants_new.py::SAT441_RHEA_POSITION_PLACE_KM",
  titan: "constants_new.py::SAT441_TITAN_POSITION_PLACE_KM",
  hyperion: "constants_new.py::SAT441_HYPERION_POSITION_PLACE_KM",
  iapetus: "constants_new.py::SAT441_IAPETUS_POSITION_PLACE_KM",
  phoebe: "constants_new.py::SAT441_PHOEBE_POSITION_PLACE_KM",
  // L-558, Uranus's fold, Part 4 (Dec 5): Uranus's seven. The five large
  // moons rest on JPL's 2025 ephemeris of them (URA182, Jacobson and Park
  // 2025, Table 7, the design record's section 4); Portia and Mab on
  // none, no source read, so four figures with sentence 5.
  portia: null, mab: null,
  miranda: "constants_new.py::URA182_MIRANDA_POSITION_PLACE_KM",
  ariel: "constants_new.py::URA182_ARIEL_POSITION_PLACE_KM",
  umbriel: "constants_new.py::URA182_UMBRIEL_POSITION_PLACE_KM",
  titania: "constants_new.py::URA182_TITANIA_POSITION_PLACE_KM",
  oberon: "constants_new.py::URA182_OBERON_POSITION_PLACE_KM",
  // L-558, Neptune's fold, Part 4 (Dec 7): Neptune's six. No source for
  // their accuracy is read (the design record's Decision 3), so each
  // takes the fallback, four figures with its sentence, to be revisited
  // in the second pass.
  despina: null, galatea: null, larissa: null, proteus: null,
  triton: null, nereid: null,
  // L-558, Pluto's fold, Part 4 (Dec 8): the four small moons. The 2024
  // paper states no position uncertainty in km (ruling 10), so each takes
  // the fallback, four figures with its sentence.
  styx: null, nix: null, kerberos: null, hydra: null
};
// L-558 Part 4: the three ring moons serve the orrery's prediction block,
// and no other body does.
const PREDICTED_SLUGS = ["pan", "prometheus", "pandora"];
Object.keys(objs).forEach(function (slug) {
  const pr = objs[slug].prediction;
  const want = PREDICTED_SLUGS.indexOf(slug) >= 0;
  if (want && !(pr && typeof pr.sentence === "string" && pr.sentence &&
                Array.isArray(pr.sources) && pr.sources.length >= 2)) {
    failures.push(slug + ": serves no prediction sentence with its sources (run tools/mirror_objects.py --write)");
  } else if (!want && pr) {
    failures.push(slug + ": serves a prediction the orrery sends only for the three ring moons");
  }
});
Object.keys(CHILD_ROW).forEach(function (slug) {
  const o = objs[slug];
  if (!o) { failures.push(slug + ": a moon this check holds is not in the config"); return; }
  const acc = o.position_accuracy;
  if (CHILD_ROW[slug] === null) {
    if (acc) { failures.push(slug + ": serves a position_accuracy no source was read for"); }
    return;
  }
  if (!acc) { failures.push(slug + ": serves no position_accuracy; expected " + CHILD_ROW[slug]); return; }
  if (acc.orrery_constant !== CHILD_ROW[slug]) {
    failures.push(slug + ": points at " + acc.orrery_constant + ", expected " + CHILD_ROW[slug]);
  }
  if (SSF.sourcePlaceKm(acc).km === null) {
    failures.push(slug + ": its position_accuracy serves no kilometres (run tools/mirror_constants.py --write)");
  }
  if (typeof acc.source !== "string" || !acc.source) {
    failures.push(slug + ": its position_accuracy serves no citation (run tools/mirror_constants.py --write)");
  }
});

// ---- 3. the served cache ------------------------------------------
const cov = JSON.parse(fs.readFileSync(path.join(SERVED, "coverage_index.json"), "utf8"));
// L-553: the bodies the cache lists as held and served, and each body this
// check accepted by its hold, printed by name with the count.
const heldListed = {};
(((cov.holds || {}).held) || []).forEach(function (h) {
  if (h && typeof h.slug === "string" && h.served !== false) { heldListed[h.slug] = h; }
});
const heldAccepted = [];
function heldIssue(slug, rec) {
  const h = rec && rec.hold;
  if (!h || typeof h !== "object") { return "no hold is named in its served entry"; }
  if (!h.kind || !h.since || !h.why) { return "its hold names no kind, day or reason"; }
  if (!heldListed[slug]) { return "its hold is not on the cache's list of held bodies"; }
  return null;
}
function heldWords(slug, rec) {
  return slug + " (" + rec.hold.kind + " since " + rec.hold.since + ")";
}
const kmRow = ((cov.frame_constants || {}).rows || {}).KM_PER_AU;
const kmPerAu = kmRow && kmRow.value;
if (!(kmPerAu > 0)) { failures.push("the served cache serves no KM_PER_AU"); }
const table = [];
// L-557: bodies whose served entry carries no miss yet (a cache built before
// the night measured it); their boxes print no distance, checked above.
const noMiss = [];
// L-558: bodies around the Sun whose miss in position is larger than the
// place their distance is rounded to. Q's second figure has words for a
// moon only (Tony, Dec 1, 11:15), so their boxes print none; named here
// every run, for L-566 (the panel's words).
const slipOver = [];
// L-399: who the builder asked for their own uncertainty, and why each one
// it could not serve is missing. A cache built before L-399 has no such
// list, and its small bodies print with the sentence until the next build.
const uncAsked = cov.position_uncertainty || null;
const uncServed = [], uncMissing = [], missingTable = [];
// L-484: each reason the page sorts must be the builder's own words, so a
// rewording in the builder cannot leave the page sorting nothing.
const builderSrc = fs.readFileSync(path.join(root, "tools",
                                             "gallery_cache_builder.py"), "utf8");
SSF.MISSING_KINDS.forEach(function (k) {
  if (builderSrc.indexOf(k[0]) < 0) {
    failures.push("the page sorts a reason the builder no longer gives: " + k[0]);
  }
});
rows.forEach(function (slug) {
  if (slug === "sun") { return; }
  const rec = (cov.objects || {})[slug];
  if (rec && rec.trust && !rec.as_of_today) {
    // L-553: held, it is drawn from the orbit it is held at, its box
    // opening with the held sentence; accepted by its named hold only.
    const why = heldIssue(slug, rec);
    if (why) {
      failures.push(slug + ": the served cache has no as_of_today, and " + why);
      return;
    }
    const hl = SSF.heldLine(rec.hold, rec.trust, rec.name || slug);
    if (!hl.line) {
      failures.push(slug + ": held, but its box cannot print the held sentence -- " + hl.why);
    } else if (typeof rec.trust.error_rate_deg_per_day !== "number") {
      failures.push(slug + ": held, but no measured error is served for the orbit it is held at");
    } else {
      heldAccepted.push(heldWords(slug, rec));
    }
    return;
  }
  if (!rec || !rec.as_of_today || !rec.trust) {
    failures.push(slug + ": the served cache has no as_of_today or trust");
    return;
  }
  const p = rec.as_of_today;
  const missingWhy = uncAsked && (uncAsked.missing || {})[slug];
  // L-557: the room rounds to the night's measured miss; a cache built
  // before the night measured it serves none, and the box then prints no
  // distance, which is checked and named here.
  const meas = servedMeasure(rec);
  const r = SSF.distanceLine(
    { x: p.x / kmPerAu, y: p.y / kmPerAu, z: p.z / kmPerAu },
    { rate_deg_per_day: rec.trust.error_rate_deg_per_day,
      element_epoch_jd: rec.trust.element_epoch_jd },
    p.t, (objs[slug] || {}).position_accuracy || rec.position_uncertainty || null,
    kmPerAu, missingWhy, null, rec.name || (objs[slug] || {}).name,
    { measure: meas, check: (objs[slug] || {}).check || null });
  if (!meas) {
    if (r.line) { failures.push(slug + ": no miss is served for it, and its box prints " + r.line); }
    else { noMiss.push(slug); }
    return;
  }
  if (r.drawnText) { slipOver.push(slug + " (about " + r.drawnText + " km)"); }
  // L-560: no number is right where JPL holds a figure the page could not
  // get; the sentence then stands alone.
  if (!r.line && !r.note) { failures.push(slug + ": no line -- " + r.why); return; }
  table.push([slug, r.line || "(no number)", r.governs, r.note ? "+ sentence" : ""]);
  // L-560: the line and the sentence, held to the rule worked out here.
  (function () {
    const km = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
    const drift = meas.distance_km;
    const acc = (objs[slug] || {}).position_accuracy || rec.position_uncertainty || null;
    const exp = ruleOrbit(km, drift, ruleSrcErr(acc), missingWhy ? ruleWhy(missingWhy) : null,
                          rec.name || (objs[slug] || {}).name, "the Sun", kmPerAu,
                          !!(objs[slug] || {}).check);
    ruleSeen.orbits++;
    if (r.line !== exp.line || r.note !== exp.note) {
      failures.push(slug + ": prints " + JSON.stringify(r.line) + " with " + JSON.stringify(r.note) +
                    "; the rule prints " + JSON.stringify(exp.line) + " with " + JSON.stringify(exp.note));
    }
    retiredIn(slug, [r.line, r.note], failures);
  })();
  const unc = rec.position_uncertainty;
  if (unc && (objs[slug] || {}).position_accuracy) {
    failures.push(slug + ": serves both a position_accuracy and its own uncertainty");
  }
  if (NO_ROW[slug]) {
    if (unc) {
      uncServed.push(slug);
      if (r.accuracyWhy) { failures.push(slug + ": " + r.accuracyWhy); }
    } else {
      const why = uncAsked && (uncAsked.missing || {})[slug];
      uncMissing.push(slug + (why ? " (" + why + ")" : ""));
      if (uncAsked && !why) {
        failures.push(slug + ": the builder neither served its uncertainty nor said why");
      }
      // L-484: a reason the page cannot sort would print Tony's "not
      // yet included" by default, which may be untrue; it fails by name.
      if (why && !SSF.missingKind(why)) {
        failures.push(slug + ": the builder's reason is not one the page " +
                      "knows, so its sentence cannot be chosen: " + why);
      }
      if (why) { missingTable.push(slug + " (" + SSF.missingKind(why) + "): " + r.note); }
    }
  }
  if (OUTER.indexOf(slug) >= 0 &&
      (r.governs !== "JPL's accuracy" || r.kmPlace !== 4)) {
    failures.push(slug + ": expected JPL's accuracy at the ten-thousands " +
                  "place, got " + r.governs + " at 10^" + r.kmPlace + " km");
  }
});

// ---- 4. the page ----------------------------------------------------
const page = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
[
  ['<script src="gallery/solar_system_figures.js"></script>',
   "the page does not load gallery/solar_system_figures.js"],
  ["SolarSystemFigures.distanceLine(", "the page does not call the file"],
  ["position_accuracy", "the page's driver does not pass position_accuracy"],
  ['_rec.get("position_uncertainty")',
   "the page's driver does not pass a small body's position_uncertainty"],
  ['"uncertainty_missing"',
   "the page's driver does not pass why a small body has no uncertainty"],
  ["b.uncertainty_missing", "the page does not hand the reason to the file"]
].forEach(function (pair) {
  if (page.indexOf(pair[0]) < 0) { failures.push(pair[1]); }
});
["function solarSystemDistanceLine", "function solarSystemReportPlace",
 "SOLAR_SYSTEM_FINEST_KM"].forEach(function (name) {
  if (page.indexOf(name) >= 0) {
    failures.push("the page still carries its own " + name);
  }
});

// ---- 5. the periods (L-431) -----------------------------------------
const periods = [];
rows.forEach(function (slug) {
  if (slug === "sun") { return; }
  const o = objs[slug] || {};
  if (o.period === undefined) {
    failures.push(slug + ": serves no period (run tools/mirror_objects.py)");
    return;
  }
  const r = SSF.periodLine(o.period);
  if (!r.line) { failures.push(slug + ": no period line -- " + r.warning); return; }
  const p = o.period;
  // L-513: a period under a year is served days_only, its years null,
  // and must print no years figure.
  if (p.days_only === true && / years? \(/.test(r.line)) {
    failures.push(slug + ": its period is served in days only and prints " +
                  "a years figure: " + r.line);
  }
  if (p.days) {
    ["years", "days"].filter(function (unit) { return p[unit]; })
                     .forEach(function (unit) {
      const shown = r.line.indexOf(p[unit].text + " " + unit) >= 0;
      if (!shown) {
        failures.push(slug + ": its " + unit + " do not print as the orrery " +
                      "printed them, " + JSON.stringify(p[unit].text) +
                      " at " + p[unit].figures + " figures: " + r.line);
      }
      const digits = String(p[unit].text).replace(/[^0-9]/g, "")
                                          .replace(/^0+/, "");
      if (p.kind === "fetched" && digits.length < p[unit].figures) {
        failures.push(slug + ": the export's " + unit + " text shows fewer " +
                      "figures than its count");
      }
    });
  }
  periods.push([slug, p.kind, r.line]);
});
[
  ["SolarSystemFigures.periodLine(", "the page does not call periodLine"],
  ['"period": (_objs.get(_slug) or {}).get("period")',
   "the page's driver does not pass each body's period"]
].forEach(function (pair) {
  if (page.indexOf(pair[0]) < 0) { failures.push(pair[1]); }
});

// ---- 6. the orbit lines (L-479) -------------------------------------
// Each drawer body's line from the served cache's Sun-centred elements,
// with the error its own distance line used, as the page passes it.
const orbits = [];
rows.forEach(function (slug) {
  if (slug === "sun") { return; }
  const rec = (cov.objects || {})[slug] || {};
  const osc = rec.osculating || {};
  const p = rec.as_of_today;
  if (!p || !rec.trust) { return; }   // reported in part 3
  const d = SSF.distanceLine(
    { x: p.x / kmPerAu, y: p.y / kmPerAu, z: p.z / kmPerAu },
    { rate_deg_per_day: rec.trust.error_rate_deg_per_day,
      element_epoch_jd: rec.trust.element_epoch_jd },
    p.t, (objs[slug] || {}).position_accuracy || null, kmPerAu, null, null, null,
    { measure: servedMeasure(rec), check: null });
  if (!d.line) { return; }            // reported in part 3
  const r = SSF.orbitLine(osc.a_au, osc.e,
    Math.max(d.driftKm, d.sourceKm, SSF.FINEST_KM), kmPerAu);
  if (!r.line) { failures.push(slug + ": no orbit line -- " + r.why); return; }
  orbits.push([slug, r.line]);
});
[
  ["SolarSystemFigures.orbitLine(", "the page does not call orbitLine"],
  ['"e": (_near or {}).get("e")',
   "the page's driver does not pass each body's eccentricity, of the orbit it is drawn from"],
  // L-481 (Tony, 2026-10-24): each hover line after the name is a bullet,
  // written as the number entity Plotly converts; a body's source line
  // carries JPL Horizons' address.
  ['const bullet = function (s) { return "&#8226; " + s; };',
   "a body's hover lines are not bulleted with the entity Plotly converts (L-481)"],
  ['const JPL_HORIZONS_URL = "https://ssd.jpl.nasa.gov/horizons/";',
   "the page does not hold JPL Horizons' address (L-481)"],
  ['return "JPL Horizons (" + JPL_HORIZONS_URL + "), Horizons id: "',
   "a body's source line does not carry JPL Horizons' address (L-481)"]
].forEach(function (pair) {
  if (page.indexOf(pair[0]) < 0) { failures.push(pair[1]); }
});
// L-481: Plotly 2.35.2 converts only eight named entities in hover text
// (mu, amp, lt, gt, nbsp, times, plusmn, deg); any other would show as
// written. And the panels' closing paragraph says "creator's".
if (/"&bull; " \+ s/.test(page)) {
  failures.push("a hover bullet is written &bull;, which Plotly shows as written (L-481)");
}
if (page.indexOf("inventor's") >= 0) {
  failures.push("a panel still says \"the inventor's daughter\" (L-481: the creator's)");
}

// ---- 7. the spacecraft (L-443 build B) ------------------------------
// L-507: an ended mission's last served point (the served cache's
// positions end) on its span's last day, or what is wrong. L-533: every
// path's, flying or ended. The day is read on JPL's clock, as the cache
// keys it, so the Voyagers' last point, 2100-01-01 00:00 (JPL's data ends
// there to the minute), is on its span's last day, though the box prints
// it as 31 December 2099 on UTC.
function endedIssue(pos, span) {
  if (!pos.end) { return "the served cache names no end for its positions"; }
  if (String(pos.end).slice(0, 10) !== span.end) {
    return "its last served point is " + pos.end + ", not its span's last day, " + span.end +
           " (the builder's fetch_path_last_day)";
  }
  return null;
}
// Shown failing once: Galileo's path as JPL serves it, nine days past its
// impact, and one stopped short at the backbone's 7-day step. L-533:
// ESCAPADE-Gold as it was served until Nov 25, 2026, stopped at its Mars
// arrival's window three days short; a path served a day past its span;
// and the Voyager's last instant, which passes.
if (!endedIssue({ end: "2003-09-30 12:00" }, { end: "2003-09-21" }) ||
    !endedIssue({ end: "2003-09-17 00:00" }, { end: "2003-09-21" }) ||
    endedIssue({ end: "2003-09-21 00:01" }, { end: "2003-09-21" }) ||
    !endedIssue({ end: "2027-09-07 01:49" }, { end: "2027-09-10" }) ||
    !endedIssue({ end: "2027-09-11 00:01" }, { end: "2027-09-10" }) ||
    endedIssue({ end: "2100-01-01 00:00" }, { end: "2100-01-01" })) {
  failures.push("the last day's check cannot fail, or fails a right one");
}
// L-533: each path's last served point, the positions file's own, read
// as a served day is (a TDB Julian date, keyed as the cache keys it).
function fileLastKey(t) {
  return new Date((t - 2440587.5) * 86400000).toISOString().slice(0, 16).replace("T", " ");
}
const lastDayTable = [];
const lastDayHeld = [];
const lastDayShort = [];
// L-507, more voyages: an ended mission's mission_end and end_note, as
// the mirror copies them. The path never runs past mission_end; where it
// stops short (JPL's positions stop sooner: Akatsuki) the box must say so,
// which the page does when the day is later (solarSystemEndedEarly); an
// end_note is a sentence. Returns [what is wrong, early or not].
// A 'YYYY-MM-DD' day as the room prints it ("26 April 2024").
function printedDay(ymd) {
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                  "August", "September", "October", "November", "December"];
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd));
  return m ? (+m[3]) + " " + MONTHS[+m[2] - 1] + " " + m[1] : String(ymd);
}
function missionEndIssue(o, span) {
  const me = o.mission_end;
  if (me === undefined) {
    // L-554: a craft still flying whose path the orrery cuts (its entry's
    // path_cutoff; BepiColombo's at JPL's fit date, 17 November 2026, the
    // first, until JPL's refit of December 2026): its
    // cutoff_note names its path's last day as the room prints it, and its
    // end_note, if any, is a sentence. Read as "cut".
    if (o.cutoff_note !== undefined) {
      if (typeof o.cutoff_note !== "string" || !o.cutoff_note.trim()) {
        return ["its cutoff_note is not a sentence", false];
      }
      if (o.cutoff_note.indexOf(printedDay(span.end)) < 0) {
        return ["its cutoff_note does not name its path's last day, " + printedDay(span.end), false];
      }
      if (o.end_note !== undefined && (typeof o.end_note !== "string" || !o.end_note.trim())) {
        return ["its end_note is not a sentence", false];
      }
      return [null, "cut"];
    }
    return [o.end_note === undefined ? null :
            "it serves an end_note with no mission_end and no cutoff_note", false];
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(me))) {
    return ["its mission_end " + JSON.stringify(me) + " is not YYYY-MM-DD", false];
  }
  if (o.end_note !== undefined && (typeof o.end_note !== "string" || !o.end_note.trim())) {
    return ["its end_note is not a sentence", false];
  }
  if (span.end > me) {
    return ["its path runs to " + span.end + ", past its mission_end, " + me, false];
  }
  // A cutoff_note says where a path is drawn to before its mission ended,
  // and why, so it belongs only to such a path (Akatsuki), and the day it
  // names must be the path's last day as the room prints it.
  if (o.cutoff_note !== undefined && !(span.end < me)) {
    return ["it serves a cutoff_note but its path reaches its mission_end", false];
  }
  if (o.cutoff_note !== undefined && o.cutoff_note.indexOf(printedDay(span.end)) < 0) {
    return ["its cutoff_note does not name its path's last day, " + printedDay(span.end), false];
  }
  return [null, span.end < me];
}
// Shown failing once: a path running past its mission_end, a typed
// string that is not a day, and an end_note with no mission_end; and
// Akatsuki's case (JPL's positions stop before the mission did) read as
// early, Galileo's as not.
if (!missionEndIssue({ mission_end: "2003-09-21" }, { end: "2003-09-30" })[0] ||
    !missionEndIssue({ mission_end: "Sept 2003" }, { end: "2003-09-21" })[0] ||
    !missionEndIssue({ end_note: "Still flying." }, { end: "2003-09-21" })[0] ||
    !missionEndIssue({ mission_end: "2003-09-21", cutoff_note: "Cut." },
                     { end: "2003-09-21" })[0] ||
    !missionEndIssue({ mission_end: "2025-09-18", cutoff_note: "Drawn to 23 July 2025." },
                     { end: "2024-04-26" })[0] ||
    missionEndIssue({ mission_end: "2025-09-18", cutoff_note: "Drawn to 26 April 2024." },
                    { end: "2024-04-26" }).join() !== ",true" ||
    missionEndIssue({ mission_end: "2003-09-21" }, { end: "2003-09-21" }).join() !== ",false" ||
    missionEndIssue({ mission_end: "2025-09-18", end_note: "Lost." },
                    { end: "2025-08-23" }).join() !== ",true" ||
    // L-554: a cut on a craft still flying, naming another day, fails;
    // one naming its path's last day is read as cut (a made-up craft's).
    !missionEndIssue({ cutoff_note: "The path is drawn to 4 March 2031." },
                     { end: "2031-03-03" })[0] ||
    missionEndIssue({ cutoff_note: "The path is drawn to 3 March 2031.",
                      end_note: "It entered orbit on 5 March 2031." },
                    { end: "2031-03-03" }).join() !== ",cut") {
  failures.push("the mission_end check cannot fail, or fails a right one (L-507)");
}
// L-554 (the cut in the suite's pretend nights): a craft's last day is its
// mission_end, or, for a craft still flying whose path the orrery cuts,
// its path's last day. Where that day lies after the last day the served
// folder covers (its served_window's end, as a served day is keyed), the
// craft is still flying in that folder, and its notes are no fault.
// Returns the sentence that says so, or null: no window, no dated last
// day, or a last day inside the window, and the notes are the fault they
// were. (The cache builder's suite builds its nights at 2026-07-09 from
// the live list, where BepiColombo was cut at 17 November 2026 until
// JPL's refit of December 2026.)
function endsAfterWindow(o, span, windowLast) {
  const last = o.mission_end !== undefined ? o.mission_end :
               o.cutoff_note !== undefined ? span.end : undefined;
  if (!windowLast || !/^\d{4}-\d{2}-\d{2}$/.test(String(last))) { return null; }
  return last > windowLast ? "its last day, " + last + ", lies after the served window's, " +
                             windowLast + ": still flying here" : null;
}
// Shown both ways: a made-up craft's cut on a night whose window ends
// before it (green), and on one whose window holds it (red); a mission_end
// after the window (green) and inside it (red); an end_note alone, and a
// folder with no window, never excused.
if (!endsAfterWindow({ cutoff_note: "The path is drawn to 3 March 2031." },
                     { end: "2031-03-03" }, "2030-12-05") ||
    endsAfterWindow({ cutoff_note: "The path is drawn to 3 March 2031." },
                    { end: "2031-03-03" }, "2031-06-21") ||
    !endsAfterWindow({ mission_end: "2017-09-15" }, { end: "2017-09-15" }, "2017-06-30") ||
    endsAfterWindow({ mission_end: "2017-09-15" }, { end: "2017-09-15" }, "2017-12-31") ||
    endsAfterWindow({ end_note: "Still flying." }, { end: "2031-03-03" }, "2030-12-05") ||
    endsAfterWindow({ cutoff_note: "The path is drawn to 3 March 2031." },
                    { end: "2031-03-03" }, null)) {
  failures.push("the still-flying check cannot fail, or fails a right one (L-554)");
}
const servedWindowLast = (cov.served_window || {}).end_jd ?
  fileLastKey(cov.served_window.end_jd).slice(0, 10) : null;
const flyingAhead = [];
// ---- 7b. the Lagrange points (L-297) --------------------------------
// Each served its positions, today's point, and a box that prints its
// distance from its own centre and JPL's word on its accuracy; no
// accuracy row and no period.
const pointTable = [];
points.forEach(function (slug) {
  const o = objs[slug] || {};
  if (o.position_accuracy) { failures.push(slug + ": a point serving a position_accuracy"); }
  if (o.period !== undefined && o.period !== null) { failures.push(slug + ": a point serving a period"); }
  const rec = (cov.objects || {})[slug];
  if (!rec) {
    failures.push(slug + ": the served cache has no record for it (run the cache builder)");
    return;
  }
  const file = (rec.positions || {}).file;
  if (!file || !fs.existsSync(path.join(SERVED, file))) {
    failures.push(slug + ": the served cache names no positions file on disk");
  }
  const p = rec.as_of_today;
  if (!p) {
    // L-553: a point served its saved days is accepted by its named hold.
    const why = heldIssue(slug, rec);
    if (why) { failures.push(slug + ": the served cache has no as_of_today for it, and " + why); }
    else { heldAccepted.push(heldWords(slug, rec)); }
    return;
  }
  const box = SSF.pointBox(o, [p.x / kmPerAu, p.y / kmPerAu, p.z / kmPerAu], 0,
                           kmPerAu, o.center_slug === "earth" ? "Earth" : "the Sun");
  if (!box.lines || box.lines.indexOf(SSF.JPL_STATES_NONE) < 0) {
    failures.push(slug + ": its box lacks its distance or JPL's word: " +
                  JSON.stringify(box.lines));
    return;
  }
  // L-560, ruling 6: the whole kilometre at a served point, in the new
  // form; kilometres first around Earth.
  (function () {
    const km = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
    const from = o.center_slug === "earth" ? "Earth" : "the Sun";
    const want = rulePair(km, ruleCount(km, RULE_FLOOR_KM, kmPerAu), kmPerAu, from === "the Sun")
      .replace(" (", " from " + from + " (") + ".";
    ruleSeen.points++;
    if (box.lines[box.lines.length - 2] !== want) {
      failures.push(slug + ": prints " + JSON.stringify(box.lines[box.lines.length - 2]) +
                    "; the rule prints " + JSON.stringify(want));
    }
    retiredIn(slug, box.lines, failures);
  })();
  pointTable.push([slug, box.lines[box.lines.length - 2]]);
});
console.log("Lagrange points (" + pointTable.length + " of " + points.length + "): " +
            (pointTable.map(function (r) { return r[0] + " " + r[1]; }).join("; ") || "none") + ".");

const craftTable = [];
crafts.forEach(function (slug) {
  const o = objs[slug] || {};
  if (o.position_accuracy) { failures.push(slug + ": a path serving a position_accuracy"); }
  if (o.period !== undefined) { failures.push(slug + ": a path serving a period"); }
  if (!o.path || !o.path.span || !o.path.made) {
    failures.push(slug + ": serves no path plan (run tools/mirror_objects.py after the orrery's export is pulled)");
  }
  const rec = (cov.objects || {})[slug];
  if (!rec) {
    failures.push(slug + ": the served cache has no record for it (run the cache builder)");
    return;
  }
  const file = (rec.positions || {}).file;
  if (!file || !fs.existsSync(path.join(SERVED, file))) {
    failures.push(slug + ": the served cache names no positions file on disk");
  }
  // L-533 (every path to its span's last day): its last served point,
  // in the index and in its file, on its span's last day; a path served
  // last-good is accepted by its named hold only.
  const span0 = (o.path || {}).span || {};
  if (span0.end && file && fs.existsSync(path.join(SERVED, file))) {
    const t0 = ((JSON.parse(fs.readFileSync(path.join(SERVED, file), "utf8")).data || {}).t) || [];
    const tl = t0.length ? Math.max.apply(null, t0) : null;
    const fileWhy = tl === null ? "its positions file is empty" :
      endedIssue({ end: fileLastKey(tl) }, span0);
    const lastWhy = endedIssue(rec.positions || {}, span0) ||
      (fileWhy ? "its positions file: " + fileWhy : null);
    if (lastWhy) {
      if (!heldIssue(slug, rec)) { lastDayHeld.push(heldWords(slug, rec)); }
      else { lastDayShort.push(slug); failures.push(slug + ": " + lastWhy); return; }
    } else {
      lastDayTable.push(slug + " " + span0.end + " (its box: " +
                        SSF.servedDay(tl, (cov.clock || {}).tdb_minus_utc_s) + ")");
    }
  }
  const p = rec.as_of_today;
  // L-507: an ended mission serves no as_of_today; its marker is its last
  // served point, which must be on its span's last day, the day it ended.
  const span = (o.path || {}).span || {};
  const built = String(cov.generated || "").slice(0, 10);
  if (!p && span.end && span.end < built) {
    const why = endedIssue(rec.positions || {}, span);
    if (why) { failures.push(slug + ": " + why); return; }
    const served = JSON.parse(fs.readFileSync(path.join(SERVED, file), "utf8"));
    const d = served.data || {}, k = (d.t || []).length - 1;
    // The file itself, read beside the index's end: its last point's day
    // (a TDB Julian date, printed as the page prints a served day).
    const fileEnd = k < 0 ? "" :
      new Date((d.t[k] - 2440587.5) * 86400000).toISOString().slice(0, 16).replace("T", " ");
    const whyFile = k < 0 ? null : endedIssue({ end: fileEnd }, span);
    if (whyFile) { failures.push(slug + ": its positions file: " + whyFile); return; }
    const r = k < 0 ? { why: "its positions file is empty" } :
      SSF.pathDistanceLine({ x: d.x[k] / kmPerAu, y: d.y[k] / kmPerAu, z: d.z[k] / kmPerAu }, 0, kmPerAu);
    if (!r.line) { failures.push(slug + ": no line -- " + r.why); return; }
    const me = missionEndIssue(o, span);
    if (me[0]) { failures.push(slug + ": " + me[0]); return; }
    craftTable.push([slug, r.line + (me[1] === "cut"
      ? " on the last day drawn, " + span.end + " (cut, still flying)"
      : me[1]
      ? " on the last day drawn, " + span.end + " (ended " + o.mission_end + ")"
      : " on its last day, " + span.end + " (ended)") +
      (o.end_note ? "; then: " + o.end_note : "")]);
    return;
  }
  // A mission still flying serves no mission_end or end_note, unless its
  // last day lies after the served window's (L-554): then it is still
  // flying in this folder, and is named.
  if (o.mission_end !== undefined || o.end_note !== undefined || o.cutoff_note !== undefined) {
    const ahead = endsAfterWindow(o, span, servedWindowLast);
    if (ahead) { flyingAhead.push(slug + " (" + ahead + ")"); }
    else { failures.push(slug + ": serves a mission_end, end_note or cutoff_note but its path has not ended"); }
  }
  if (!p) {
    // L-553: a path served last-good is accepted by its named hold.
    const why = heldIssue(slug, rec);
    if (why) { failures.push(slug + ": the served cache has no as_of_today for it, and " + why); }
    else { heldAccepted.push(heldWords(slug, rec)); }
    return;
  }
  // At a served point the working-out has nothing to bridge.
  const comet = !!o.open_path || !!rec.open_path;
  const r = SSF.pathDistanceLine({ x: p.x / kmPerAu, y: p.y / kmPerAu,
                                   z: p.z / kmPerAu }, 0, kmPerAu, null,
                                 comet ? "comet" : "craft");
  if (!r.line) { failures.push(slug + ": no line -- " + r.why); return; }
  // L-560: four figures and ruling 2's sentence for a craft; for a comet
  // on an open path, the sentence for a figure not fetched (Tony,
  // 2026-11-29, "first B then A").
  const exp = rulePath(Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z), 0, comet, "the Sun", kmPerAu);
  ruleSeen.paths++;
  if (r.line !== exp.line || r.note !== exp.note) {
    failures.push(slug + ": prints " + JSON.stringify(r.line) + " with " + JSON.stringify(r.note) +
                  "; the rule prints " + JSON.stringify(exp.line) + " with " + JSON.stringify(exp.note));
  }
  retiredIn(slug, [r.line, r.note], failures);
  craftTable.push([slug, r.line + (comet ? "  (comet, four figures)" : "")]);
});
[
  ["SolarSystemFigures.pathDistanceLine(", "the page does not call pathDistanceLine"],
  ['"kind": ("spacecraft" if _rec.get("category") == "spacecraft"',
   "the page's driver does not mark a spacecraft"],
  ['else "comet_path" if _rec.get("open_path")',
   "the page's driver does not mark a comet on an open path"],
  ['else "point" if _rec.get("category") == "lagrange_point"',
   "the page's driver does not mark a Lagrange point (L-297)"],
  ["SolarSystemFigures.pointBox(", "the page does not call pointBox (L-297)"],
  ["const ended = sc.ended === true && !comet;",
   "the page does not give an ended mission its own text box (L-507)"],
  ["ended ? ENDED_DISTANCE_WORDS : \"\"), 60)));",
   "the page does not say an ended mission's distance is on its last day (L-507)"],
  ["const pastPath = ended && !solarSystemMissionEndDay(b);",
   "the page does not tell a craft with no mission_end, past its path's end, from an ended mission (L-533)"],
  ["pastPath ? PAST_PATH_OPENING(ends) :",
   "the page does not open such a craft's box with the end of JPL's published path (L-533)"],
  ["pastPath ? PAST_PATH_DISTANCE_WORDS :",
   "the page does not say such a craft's distance is on the last day of JPL's path (L-533)"],
  ["const cut = pastPath && solarSystemPathCut(b, sc);",
   "the page does not tell a craft still flying whose path the orrery cut (L-554)"],
  ["cut ? b.cutoff_note :",
   "the page does not open a cut craft's box with its cutoff_note (L-554)"],
  ["early || cut ? ENDED_EARLY_DISTANCE_WORDS :",
   "the page does not say a cut craft's distance is on the last day drawn (L-554)"],
  ["solarSystemPathCut(b, meta) ? CUT_SOURCE_WORDS",
   "the page's source line does not say a cut craft is drawn as far as JPL's data is fitted (L-554)"],
  ["const early = ended && solarSystemEndedEarly(b, sc);",
   "the page does not tell a mission that ended after JPL's data stops (L-507, more voyages)"],
  ["early ? ENDED_EARLY_OPENING(endDay, ends,",
   "the page does not open such a mission's box with its own end day and the last day drawn (L-507, more voyages)"],
  ["put(9, bullet(solarSystemSoftWrap(b.end_note, 60)));",
   "the page does not print an ended mission's end_note (L-507, more voyages)"],
  ['typeof b.cutoff_note === "string" ? b.cutoff_note : "")',
   "the page does not print a cut path's cutoff_note in its opening (L-507, more voyages)"],
  ['"cutoff_note": (_objs.get(_slug) or {}).get("cutoff_note"),',
   "the page's driver does not read the cutoff_note (L-507, more voyages)"],
  ['"end_note": (_objs.get(_slug) or {}).get("end_note"),',
   "the page's driver does not read the end_note (L-507, more voyages)"],
  ['"mission_end": (_objs.get(_slug) or {}).get("mission_end"),',
   "the page's driver does not read the mission_end (L-507, more voyages)"]
].forEach(function (pair) {
  if (page.indexOf(pair[0]) < 0) { failures.push(pair[1]); }
});

// ---- 9. the belt's cloud (L-503) -----------------------------------------
const RENDERERS = path.join(root, "gallery", "feature_renderers.js");
function loadRenderers(from, to) {
  const src = fs.readFileSync(RENDERERS, "utf8");
  if (from && src.indexOf(from) < 0) {
    console.log("SELF-TEST CANNOT RUN: the text it breaks is not in " +
                "gallery/feature_renderers.js: " + from);
    process.exit(1);
  }
  const sandbox = {};
  new Function("window", from ? src.replace(from, to) : src)(sandbox);
  return sandbox.GalleryFeatures;
}
const beltRow = (((room.drawer || {}).rows) || []).filter(function (r) {
  return r && typeof r.drawing === "string";
})[0];
const beltDrawingPath = path.join(root, "data", "drawings", "main_belt.json");
let beltLine = "no drawing row is served";
function beltIssues(GF) {
  const out = [];
  if (!beltRow) { return ["the room serves no drawing row (the belt's cloud)"]; }
  if (!fs.existsSync(beltDrawingPath)) {
    return ["data/drawings/main_belt.json is not pulled (the gallery run's Drawings pull fetches it)"];
  }
  GF.setFrameConstants(cov.frame_constants);
  GF.setDrawings({ main_belt: JSON.parse(fs.readFileSync(beltDrawingPath, "utf8")) });
  const f = beltRow.feature || {};
  const warnings = [];
  const traces = GF.buildRoomCloud(f, beltRow.label, "drawing:main_belt",
                                   function (m) { warnings.push(m); });
  warnings.forEach(function (w) { out.push("the belt's cloud: " + w); });
  if (traces.length !== 2) { out.push("the belt's cloud is not a cloud and a cross"); return out; }
  // The check's own print of each number, the orrery's rule.
  const commas = function (n) { return Math.round(n).toLocaleString("en-US"); };
  const g = function (v, fig) {
    let t = Number(v).toPrecision(Number(fig));
    if (t.indexOf(".") >= 0) { t = t.replace(/0+$/, "").replace(/\.$/, ""); }
    return t;
  };
  const D = f.distance || {}, H = f.height || {}, L = f.latitude || {};
  const au = function (node, k) { return g(node.value[k], node.figures) + " AU"; };
  // L-503 (2026-10-31): the kilometres the orrery prints beside four of
  // them, read from the export's served "in" km entry at its own figure
  // count -- never worked out from the rounded AU.
  const kmText = function (node, k) {
    const e = (((node["in"] || {})[k]) || {}).km;
    if (!e || !(e.value > 0)) { out.push("the belt's " + k + "th entry serves no km"); return "?"; }
    const dec = Math.max(0, Number(e.figures) - 1 - (Math.floor(Math.log10(e.value)) - 6));
    return "about " + (e.value / 1e6).toLocaleString("en-US", {
      minimumFractionDigits: dec, maximumFractionDigits: dec }) + " million km";
  };
  const auKm = function (node, k) { return au(node, k) + " (" + kmText(node, k) + ")"; };
  // And each served km agrees with its AU, to the AU's own rounding, so a
  // km entry served against the wrong percentile is seen.
  const kmpa = kmRow && kmRow.value;
  if (!(kmpa > 0)) { out.push("the served cache serves no KM_PER_AU to hold the belt's km to"); }
  [[D, "0"], [D, "100"], [H, "90"], [H, "50"]].forEach(function (c) {
    const e = (((c[0]["in"] || {})[c[1]]) || {}).km;
    const v = c[0].value[c[1]];
    if (!e || !(kmpa > 0)) { return; }
    // Each was rounded once from the same full digits, so they may sit
    // apart by both roundings together, and no further.
    const halfAu = 0.5 * Math.pow(10, Math.floor(Math.log10(v)) - Number(c[0].figures) + 1);
    const halfKm = 0.5 * Math.pow(10, Math.floor(Math.log10(e.value)) - Number(e.figures) + 1);
    if (Math.abs(e.value / kmpa - v) > (halfAu + halfKm / kmpa) * 1.01) {
      out.push("the belt's " + c[1] + "th entry serves " + e.value + " km against " + v + " AU");
    }
  });
  const want = "This cloud shows how far the main asteroid belt reaches, measured from " +
    commas(f.sample_orbits.value) + " of JPL's main-belt orbits. The dots are not asteroids: " +
    "they are placed at random inside that measured spread, so the cloud is the same on every " +
    "date. JPL classes an asteroid a Main-belt Asteroid (MBA) when its semi-major axis, its " +
    "average distance from the Sun, is between " + f.a_inner.value.toFixed(1) + " and " +
    f.a_outer.value.toFixed(1) + " AU, and its perihelion, its nearest point to the Sun, is " +
    "beyond " + g(f.q_min.value, f.q_min.figures) + " AU. Following those orbits all the way " +
    "round, the asteroids come as near as " + auKm(D, "0") + " and go as far as " + auKm(D, "100") +
    ". Nine tenths of the time they are between " + au(D, "5") + " and " + au(D, "95") +
    " from the Sun, and within " + auKm(H, "90") + " of the plane of Earth's orbit; half the " +
    "time within " + auKm(H, "50") + ". The " + commas(f.sample_orbits.value) + " are the " +
    "brightest of JPL's " + commas(f.jpl_count.value) + " main-belt asteroids, absolute " +
    "magnitude " + g(f.h_max.value, 6) + " or brighter, which are roughly the larger ones. " +
    "Which asteroids to measure was our choice, made to keep the cloud readable; it is not a " +
    "measurement.";
  const cross = traces[1];
  const about = (cross.meta || {}).about;
  if (about !== want) {
    out.push("the belt's words are not the orrery's: " + JSON.stringify(about).slice(0, 200));
  }
  if (/\{/.test(String(cross.text[0]))) {
    out.push("the belt's text box prints an unfilled name");
  }
  // The drawing's ends, against its rows, allowing the tables' rounding.
  const lo = D.value["0"], hi = D.value["100"], latHi = L.value["100"];
  const halfD = 0.5 * Math.pow(10, Math.floor(Math.log10(hi)) - Number(D.figures) + 1);
  const halfL = 0.5 * Math.pow(10, Math.floor(Math.log10(latHi)) - Number(L.figures) + 1);
  const c = traces[0];
  let rMin = Infinity, rMax = 0, latMax = 0;
  for (let i = 0; i < c.x.length; i++) {
    const r = Math.sqrt(c.x[i] * c.x[i] + c.y[i] * c.y[i] + c.z[i] * c.z[i]);
    rMin = Math.min(rMin, r); rMax = Math.max(rMax, r);
    latMax = Math.max(latMax, Math.abs(Math.asin(c.z[i] / r)) * 180 / Math.PI);
  }
  if (rMin < lo - halfD || rMax > hi + halfD) {
    out.push("the belt's dots run from " + rMin.toFixed(3) + " to " + rMax.toFixed(3) +
             " AU, outside its rows' " + lo + " to " + hi + " AU");
  }
  if (latMax > latHi + halfL) {
    out.push("the belt's dots reach " + latMax.toFixed(1) + " degrees from the ecliptic, past " +
             "its row's " + latHi);
  }
  // The cross: just past the far end, off every axis line.
  const cx = cross.x[0], cy = cross.y[0], cz = cross.z[0];
  const cr = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const off = Math.min.apply(null, [cx, cy, cz].map(function (v) {
    return Math.acos(Math.min(1, Math.abs(v) / cr)) * 180 / Math.PI;
  }));
  if (Math.abs(cr - hi * 1.02) > 1e-9 || off < 15) {
    out.push("the belt's cross sits at " + cr.toFixed(3) + " AU, " + off.toFixed(0) +
             " degrees off an axis line; it belongs at " + (hi * 1.02).toFixed(3) + " AU, off them");
  }
  if (!(cross.meta && cross.meta.label_target === true && cross.meta.info_url &&
        (cross.meta.source_items || []).length >= 3)) {
    out.push("the belt's cross does not carry its text box, link and citations");
  }
  beltLine = c.x.length + " dots, " + rMin.toFixed(3) + " to " + rMax.toFixed(3) + " AU from the " +
    "Sun (rows " + lo + " to " + hi + "), within " + latMax.toFixed(1) + " degrees of the " +
    "ecliptic (row " + latHi + "); cross at " + cr.toFixed(3) + " AU, " + off.toFixed(0) +
    " degrees off the nearest axis line; " + (cross.meta.source_items || []).length + " citations" +
    "; kilometres " + [[D, "0"], [D, "100"], [H, "90"], [H, "50"]].map(function (c) {
      return c[1] + "th " + kmText(c[0], c[1]); }).join(", ");
  return out;
}
[
  ["the class bounds printed without their trailing zero",
   "a_inner: cloudFigures(cfg.a_inner, fixedFigures),", "a_inner: cloudFigures(cfg.a_inner, pyG),"],
  ["the belt's cross placed at the 95th entry",
   "var R = far.value * 1.02;", "var R = d95.value * 1.02;"],
  // L-503, 2026-10-31: the kilometres dropped, and the farthest worked
  // out from its rounded AU (637 million where the export serves 638).
  ["the belt's kilometres dropped",
   'return entry.text + " (" + km + ")";', "return entry.text;"],
  ["the farthest distance's kilometres converted from its rounded AU",
   'far: withKm(far, cfg.distance, "100", where, warn),',
   'far: far.text + " (about " + Math.round(far.value * 149.5978707) + " million km)",']
].forEach(function (fault) {
  if (beltIssues(loadRenderers(fault[1], fault[2])).length === 0) {
    failures.push("SELF-TEST: the belt's checks stayed green with " + fault[0]);
  }
});
beltIssues(loadRenderers()).forEach(function (f) { failures.push(f); });
[["GalleryFeatures.buildRoomCloud(", "the page does not draw the belt's cloud"]]
  .forEach(function (pair) { if (page.indexOf(pair[0]) < 0) { failures.push(pair[1]); } });

// ---- report -----------------------------------------------------------
console.log("");
console.log("Distances at each body's served minute (data/solar-system/" +
            "coverage_index.json), " + table.length + " bodies:");
table.forEach(function (t) {
  console.log("  " + (t[0] + "                  ").slice(0, 18) + t[1] +
              "  -- set by " + t[2] + (t[3] ? "  " + t[3] : ""));
});
console.log("");
console.log("Small bodies' own uncertainty (L-399): " +
            (uncAsked ? "served for " + uncServed.length + " -- " +
                        (uncServed.join(", ") || "none") + "; "
                      : "the served cache was built before L-399, so none is " +
                        "served yet; ") +
            "printed with the sentence, " + uncMissing.length + ": " +
            (uncMissing.join(", ") || "none") + ".");
// L-484: which sentence each one prints, and the reason it was chosen by.
missingTable.forEach(function (line) { console.log("  " + line); });
console.log("");
console.log("Orbital periods as each body's hover prints them (data/" +
            "objects_config.json), " + periods.length + " bodies:");
periods.forEach(function (t) {
  console.log("  " + (t[0] + "                  ").slice(0, 18) +
              (t[1] + "        ").slice(0, 8) + t[2]);
});
console.log("");
console.log("Orbit lines as each body's hover prints them, " + orbits.length + " bodies:");
orbits.forEach(function (t) {
  console.log("  " + (t[0] + "                  ").slice(0, 18) + t[1]);
});
console.log("");
console.log("The belt's cloud (L-503): " + beltLine + ". Self-test: red on the class " +
            "bounds printed without their trailing zero, on the cross at the 95th entry, " +
            "on the kilometres dropped, and on the farthest's kilometres converted " +
            "from its rounded AU.");
console.log("");
console.log("Path distances at each one's served minute, " +
            craftTable.length + " paths (spacecraft and comets on open paths):");
craftTable.forEach(function (t) {
  console.log("  " + (t[0] + "                  ").slice(0, 18) + t[1]);
});
// L-533: every path's last served point on its span's last day, by name,
// with the day its box prints (UTC), and any accepted by its hold.
console.log("Paths at their span's last day (" + lastDayTable.length + " of " +
            crafts.length + "): " + (lastDayTable.join("; ") || "none") + "." +
            (lastDayHeld.length ? " Short, accepted by their named hold (" +
             lastDayHeld.length + "): " + lastDayHeld.join(", ") + "." : ""));
const lastDaySeen = lastDayTable.length + lastDayHeld.length + lastDayShort.length;
if (lastDaySeen !== crafts.length) {
  failures.push("the last day's check examined " + lastDaySeen +
                " of " + crafts.length + " paths");
}
// L-515 step 2b, part 1: the moons the root draws at their parents'
// places, each with its checked span and what the orrery serves no words
// for yet, printed every run so the gap is seen (L-514's session 1 keys
// them in the orrery).
(function () {
  const rootRows = {};
  ((room.drawer || {}).rows || []).forEach(function (r) { if (r && r.slug && r.slug !== "sun") { rootRows[r.slug] = true; } });
  const kids = (cfg.objects || []).filter(function (o) {
    return o && o.center_slug && o.center_slug !== o.slug && rootRows[o.center_slug] &&
      ((cov.objects || {})[o.slug] || {}).osculating;
  });
  console.log("Moons drawn at their parents' places, " + kids.length + ":");
  kids.forEach(function (o) {
    const rec = cov.objects[o.slug];
    const t = rec.trust || {};
    const meas = servedMeasure(rec);
    const box = SSF.childBox({ name: rec.name, description: o.description, info_url: o.info_url,
                               period: o.period, accuracy: o.position_accuracy,
                               measure: meas, check: o.check || null,
                               trust: { rate_deg_per_day: t.error_rate_deg_per_day,
                                        element_epoch_jd: t.element_epoch_jd,
                                        delta_days: t.delta_days } },
                             [rec.osculating.a_au, 0, 0], t.element_epoch_jd + 1, kmPerAu, o.center_slug,
                             rec.hold);
    // L-557: no miss served (a cache built before the night measured
    // it): no distance, the room told why, and the moon named below.
    if (!meas) {
      if ((box.lines || []).some(function (l) { return / from \S+ \(/.test(l) && /km/.test(l); }) ||
          !box.warnings.some(function (w) { return /no measured error is served/.test(w); })) {
        failures.push(o.slug + ": no miss is served for it, and its box does not print no " +
                      "distance with the reason: " + (box.lines || []).join(" | "));
      } else { noMiss.push(o.slug); }
    } else if (!box.lines || box.warnings.length) {
      failures.push(o.slug + "'s box cannot be built: " + box.warnings.join("; "));
    }
    // L-560: its distance from its parent and its one sentence, by the
    // rule worked out here, a day after its elements' date; L-557, to its
    // served miss.
    if (meas) (function () {
      const km = rec.osculating.a_au * kmPerAu;
      const drift = meas.distance_km;
      const exp = ruleOrbit(km, drift, ruleSrcErr(o.position_accuracy), null, rec.name,
                            o.center_slug, kmPerAu, !!o.check);
      const lines = box.lines || [];
      const at = lines.indexOf(exp.line + ".");
      ruleSeen.moons++;
      if (at < 0) {
        failures.push(o.slug + ": its box does not print " + JSON.stringify(exp.line + ".") +
                      ": " + lines.join(" | "));
      } else {
        const next = lines[at + 1] || "";
        const sentences = [S4, S5, S6, S8, S8L, S9, S10, S_CRAFT, S_COMET_PATH];
        // L-558: Q's second figure may sit between the distance and its
        // sentence.
        const after = /^The moon is drawn within about /.test(next) ? lines[at + 2] || "" : next;
        if (exp.note === null ? sentences.indexOf(after) >= 0 : after !== exp.note &&
            !(lines[at + 1] && /^The position shown was worked out/.test(next) && lines[at + 2] === exp.note)) {
          failures.push(o.slug + ": after its distance it prints " + JSON.stringify(next) +
                        "; the rule's sentence is " + JSON.stringify(exp.note));
        }
      }
      retiredIn(o.slug, lines, failures);
    })();
    // L-553: a held moon is drawn with its held sentence, accepted by its
    // named hold only.
    if (rec.hold) {
      const why = heldIssue(o.slug, rec);
      if (why) { failures.push(o.slug + ": held, but " + why); }
      else { heldAccepted.push(heldWords(o.slug, rec)); }
    }
    console.log("  " + (o.slug + " around " + o.center_slug + "                    ").slice(0, 36) +
                "checked " + SSF.spanText(t.delta_days) + " either side; " +
                (box.unserved.length ? "the orrery serves no " + box.unserved.join(", ") + " yet"
                                     : "the orrery's words, link and period served"));
  });
})();
console.log("");
// L-553: every body accepted by its named hold, by name, with the count.
console.log("Around the Sun, a miss in position larger than the distance's rounding, no " +
            "words for it yet (" + slipOver.length + "): " + (slipOver.join(", ") || "none") + ".");
console.log("No miss served yet, so no distance printed, the reason told to the room (" +
            noMiss.length + "): " + (noMiss.join(", ") || "none") + ".");
console.log("Held bodies accepted by their named hold (" + heldAccepted.length + "): " +
            (heldAccepted.join(", ") || "none") + ".");
// L-554: every craft whose notes are excused because its last day lies
// after the served window's, by name, with the count.
console.log("Craft still flying in this folder, their last day after its window (" +
            flyingAhead.length + "): " + (flyingAhead.join(", ") || "none") + ".");
console.log("");
// L-560: how many boxes the rule's sweep examined, by kind, so a sweep that
// read nothing cannot pass.
console.log("The rule (L-560) held against the served cache: " + ruleSeen.orbits +
            " bodies on orbits, " + ruleSeen.paths + " paths, " + ruleSeen.points +
            " Lagrange points, " + ruleSeen.moons + " moons around their parents.");
// L-557: on a cache built before the night measured the miss, no body on
// an orbit has one, and its box prints no distance (named above); the
// sweep then holds those boxes to that, and says so. Once any body serves
// a miss, both kinds must be examined.
const anyMiss = Object.keys(cov.objects || {}).some(function (k) {
  return !!((cov.objects[k] || {}).miss);
});
if (!anyMiss) {
  console.log("This cache serves no body's miss (built before the night measured it): " +
              "the " + noMiss.length + " bodies and moons on orbits are held to printing no distance.");
}
if (!(ruleSeen.paths && ruleSeen.points &&
      (anyMiss ? (ruleSeen.orbits && ruleSeen.moons) : noMiss.length))) {
  failures.push("the rule's sweep examined no boxes of some kind: " + JSON.stringify(ruleSeen));
}
console.log("");
if (failures.length) {
  console.log("=== FAIL: " + failures.length + " problem(s)");
  failures.forEach(function (f) { console.log("  " + f); });
  // L-525 (Dec 12, 2026): when every failure names one body the served
  // cache serves, by its slug first ("deimos: ...", "deimos's box ..."),
  // and none is a self-test, each is printed again as a BODY FAULT line,
  // and the night holds those bodies at the cache the swap replaced
  // (gallery_maintenance_run.HOLDABLE_ROWS). A fault a hold does not mend
  // leaves the night's second pass red.
  const bodyOf = failures.map(function (f) {
    const m = /^([a-z0-9_]+)(?::|'s) /.exec(f);
    return (m && !/SELF-TEST/.test(f) && (cov.objects || {})[m[1]]) ? m[1] : null;
  });
  if (bodyOf.every(Boolean)) {
    failures.forEach(function (f, i) { console.log("  BODY FAULT " + bodyOf[i] + ": " + f); });
  }
  process.exit(1);
}
console.log("=== PASS: the rule's " + ruleCases + " worked cases and " + RULE_PLANTS.length +
            " planted faults (L-560); 8 worked cases, " + rows.length + " drawer rows " +
            "matched to their accuracy rows, " + table.length +
            " served distances; Uranus, Neptune and Pluto print to " +
            "JPL's ten-thousands place; 6 period cases and " +
            periods.length + " served periods printed as the orrery " +
            "printed them; 5 orbit-line cases and " + orbits.length +
            " served orbit lines; 3 path cases and " +
            craftTable.length + " served paths, spacecraft and comets ===");
