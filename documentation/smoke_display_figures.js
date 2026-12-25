// smoke_display_figures.js -- every number in a hover shows the figures
// its source supports (L-342).
//
// RUN:  node documentation/smoke_display_figures.js    (from the gallery root)
//
// WHY THIS ONE EXISTS
//   The check written for L-342's first finding tested the formatter
//   alone. It could not see that a hover reached a DIFFERENT formatter,
//   which is how the upper atmosphere came to tell a visitor its
//   altitude was 574 km when its source says 600. This one reads BUILT
//   HOVERS and never calls the renderer's own formatting helpers.
//
// WHAT IT READS
//   The served cache, data/solar-system/coverage_index.json, because
//   that is the file the browser fetches. It builds Earth's hovers from
//   the config as well and fails if the two would differ, so a config
//   pushed ahead of its cache is caught here rather than on the site.
//   (Claude Fable 5.1's amendment to the L-342 build manifest,
//   2026-09-20, after Opus raised it; the manifest had asked only for
//   the config.)
//
// WHAT MAKES IT FAIL
//   - a checked line in an Earth hover differs from the string these
//     rules give for it, computed here from the served values
//   - a checked line differs from the manifest's acceptance table
//   - a number appears in an Earth hover that this check cannot
//     account for -- an unexamined number is a failure, not a silence
//   - a hover whose numbers carry no declared count differs by one
//     byte from the fixture recorded at gallery cdfa74c3
//   - the cache and the config would build different hovers
//   - a shell this check expects to examine is not built at all
//
//   A SELF-TEST runs first and makes the check fail on purpose four
//   ways, so a green run has shown it can go red rather than only
//   having declined to.
//
// THE RULES, from provenance-discipline 2.15
//   S, serve it.     A displayed quantity that has its own constant in
//                    the store is printed as served, never recomputed.
//   P, propagate it. One the store does not hold is computed from the
//                    most primary served values there are; a product or
//                    quotient keeps the fewest figures, a sum or
//                    difference is good to the coarsest decimal place,
//                    exact inputs are skipped, and a missing count
//                    anywhere gives a missing count.
//   F, format it.    A declared count prints to exactly that many
//                    figures with a thousands separator and keeps a
//                    significant trailing zero; no count prints exactly
//                    as it does today; the AU in brackets shows three
//                    figures or the count, whichever is fewer. An exact
//                    row prints by the print count its row states,
//                    served as "prints" (provenance-discipline 2.20,
//                    Rule 7; gallery patch 4).
//
// Written September 20, 2026 with Anthropic's Claude Opus 5, from the
// build manifest of the same date by Claude Fable 5.1.
// Updated September 22, 2026 with Anthropic's Claude Opus 5.5 (L-322
// Stage C2-b): the four hovers whose numbers gained counts at C2 and are
// not shells with a radius -- the magnetopause, the bow shock and both
// radiation belts -- are graded line by line against Tony's approved
// wording (ACCEPTANCE_LINES), and fail if a listed hover is never built.
// The fixture was re-recorded with those four changed and is now
// fixture_hovers_L322c2_on_42fd97dd.json; the old one is left in place,
// unreferenced, and recorded on the ledger rather than deleted.
// Updated September 25, 2026 with Anthropic's Claude Opus 5.5 (L-322
// Stage D, patch D7): the axis hover's tilt of date is graded against the
// served block and held in the fixture as a marker, because it changes
// with every cache build; the self-test gains two ways to go red. The
// fixture is fixture_hovers_L322d7_on_d892ed6e.json.
// Updated September 26, 2026 with Anthropic's Claude Opus 5.5 (L-322
// Stage D, gallery patch 3): the magnetotail's hover is graded line by
// line against the served rows and Tony's approved wording; the axis
// hover's rotation period against the served row, at its served count;
// the belts and the magnetopause lose their retired sentences. The
// self-test gains two ways to go red. The fixture is re-recorded as
// fixture_hovers_L322d_p3_on_c6000f03.json; the D7 one is left in place,
// unreferenced, as that one left its own predecessor.
// Updated September 27, 2026 with Anthropic's Claude Opus 5.5 (L-322
// Stage D, gallery patch 4): an exact row prints by its served print
// count. The LEO altitude rule reads it; the magnetopause and bow shock
// are graded on their new lines, "Bz 0 nT, dynamic pressure 2 nPa" and
// "at dynamic pressure 2 nPa", and fail on the old "0.0" and "2.0"; the
// crust's radius line reads "Radius: 1 Earth radius" (Tony, 2026-09-27). The
// self-test gains two ways to go red: the page not reading a served
// count, and the page not reporting an exact row served without one.
// The fixture is re-recorded as fixture_hovers_L322d_p4_on_70a77347.json;
// the patch 3 one is left in place, unreferenced.
// Updated September 28, 2026 with Anthropic's Claude Opus 5.5 (L-345, the
// gallery patch that carries patch 4's work): a node carrying the served
// "in" prints its km and AU from there (interactive-exhibit 1.5), and
// this check works its expected lines from "in" by its own arithmetic,
// the AU cut to three figures except where that would round a served
// tie, which prints the served digits and is NAMED in the report (Tony,
// 2026-09-28). The crust is drawn at the mean radius with its served
// sentence (Tony's approved words, 2026-09-28). The bow shock, the
// magnetotail and the inner belt are graded on their new lines, and the
// Sun's chromosphere and photosphere on theirs. The self-test gains two
// ways to go red. Patch 4 never ran on its own, so its fixture was never
// filed; this one is fixture_hovers_L345_on_2df02f3b.json, and the patch
// 3 one is left in place, unreferenced.
//
// L-406 (2026-10-02): the galactic tide is redrawn in the galaxy's plane
// and its hover is reworded in Tony's approved words, so its fixture key
// changes with its name. The fixture is re-recorded as
// fixture_hovers_L406_on_0ffa4518.json: the L-345 one with that single
// hover replaced, the other 43 byte for byte. The L-345 one is left in
// place, unreferenced.
//
// L-371 (2026-10-04): the Sun's distance cards. Its far shells say their
// radius in AU at the served count, the Oort shapes' "From ... to ..."
// lines and the streamer band print by served counts, and five shells
// carry Tony's approved notes. The fixture is re-recorded as
// fixture_hovers_L371_on_d4b408e6.json, built from the config after the
// mirror wrote the Sun's new rows; every Sun hover that changed is listed
// in the session's approval file. The L-406 one is left in place,
// unreferenced.
//
// L-349 (2026-10-06): a belt drawn at one distance says it is measured
// only when its row has a source. Earth's inner belt is graded below
// in Tony's approved words of 2026-10-05; Jupiter's three belts lose
// the claim, so their hovers change and the fixture is re-recorded as
// fixture_hovers_L349_on_ed48d078.json, the L-371 one with those three replaced and
// the rest byte for byte. The L-371 one is left in place, unreferenced.
//
// L-421 (2026-10-06): the facts these hovers state are served with each
// feature's words rather than typed in the renderers. No word changed.
// Re-recorded as fixture_hovers_L421_on_8487b0f8.json with six hovers
// different from the L-349 one: the magnetopause and the bow shock (the
// same words; their served lines now wrap by the rule every served
// sentence wraps by, so two line breaks moved), and the Sun direction
// and three Moon hovers (the saved Earth scene re-recorded on the cache
// of 2026-10-06, so the Sun's distance and the Moon's place moved). The
// L-349 one is left in place, unreferenced.
//
// L-421, second patch (2026-10-06): the Earth room's guides (the axis, the
// Sun line, the terminator, the Moon's arc) and the Sun's clumpy cloud and
// galactic tide print served words. No word changed. Re-recorded as
// fixture_hovers_L421_2_on_b43cc515.json with eight hovers different from
// the first L-421 one: the axis, the terminator, the clumps and the tide
// (the same words; served lines wrap by the served rule, so breaks moved),
// and the Sun direction and three Moon hovers (the scene re-recorded on
// the cache of 2026-10-06's second build). The first one is left in
// place, unreferenced.
//
// L-421, the website half (2026-10-11, Tony's option A): the Hills cloud
// draws the orrery's dots and prints its served words, the clumps and the
// tide print the band, the inner Oort sphere's note names it, and L-408's
// galactic plane is new, with its three direction markers. Re-recorded as
// fixture_hovers_L421_3_on_fd17abf1.json, on a cache built from the new
// config, with exactly those hovers different from the L421_2 one (the
// Hills cloud's key changes with its name). The stored drawings are read
// from the served cache, as the page reads them. The L421_2 one is left
// in place, unreferenced.
//
// L-330 with L-314, L-451 and L-452 (Tony's rulings of 2026-10-17): the
// belts are the orrery's dots, "Thickest at" their peaks, their plane
// sentence in the i panel; the magnetopause and bow shock carry the
// aberration sentence, and their paper-and-conditions lines are in the
// i panel, for the 17-line ceiling; the low-orbit inner edge is at ESA's
// 180 km. Re-recorded as fixture_hovers_L330_on_f49b3e69.json on the
// scene re-recorded for those changes, so the axis, Sun direction and
// Moon hovers move with the scene's date as well. The L421_3 one is left
// in place, unreferenced.
//
// L-411 and L-386 (Tony's approved wording, 2026-10-17): the Sun's core
// is drawn from CORE_RADII and the radiative zone from
// RADIATIVE_ZONE_RADII, each now with a declared count, so their radius
// lines change; nothing else does. Re-recorded as
// fixture_hovers_L411_on_da442bf2.json, with exactly those two hovers
// different from the L330 one, which is left in place, unreferenced.
// Module updated: October 17, 2026 with Anthropic's Claude Opus 5.5.
// L-455 (2026-10-18): the low-orbit shells' names no longer type their
// heights, so their acceptance entries are keyed by the new names. No
// hover held in the fixture changes, and it is not re-recorded. A
// description that names a linked number in braces is graded: the
// sentence, with each number at its served print count by these rules,
// must be in the hover (the outer edge's "about 2,000 km up").
// Module updated: October 18, 2026 with Anthropic's Claude Opus 5.5.

"use strict";
const fs = require("fs");
const path = require("path");
const root = path.dirname(__dirname);

global.window = global;
require(path.join(root, "gallery", "feature_renderers.js"));
require(path.join(root, "gallery", "earth_geometry.js"));
// L-431 build 3: loaded as the page loads it; the Earth room's Sun
// Direction hover prints Earth's period through it.
require(path.join(root, "gallery", "solar_system_figures.js"));
const SolarSystemFigures = global.SolarSystemFigures;
// L-322 Stage D, patch D7: the renderers take KM_PER_AU and the frame's
// angle from the SERVED cache, exactly as the page does. A missing row
// fails this check rather than letting it test nothing.
const FRAME_NOTES = global.GalleryFeatures.setFrameConstants(JSON.parse(require("fs").readFileSync(
  require("path").join(__dirname, "..", "data", "solar-system", "coverage_index.json"),
  "utf8")).frame_constants);
if (FRAME_NOTES.length) {
  console.log("FAIL frame constants not served: " + FRAME_NOTES.join("; "));
  process.exit(1);
}
// L-421 (2026-10-11, Tony's option A): the stored drawings the served
// cache holds -- the Hills cloud's dots, placed by the orrery -- handed to
// the renderers as the page hands them over. A drawing missing here makes
// its shape a warning, which this check then reports.
(function () {
  const dir = require("path").join(__dirname, "..", "data", "solar-system", "drawings");
  const map = {};
  if (require("fs").existsSync(dir)) {
    require("fs").readdirSync(dir).filter(function (n) { return /\.json$/.test(n); })
      .forEach(function (n) {
        map[n.slice(0, -5)] = JSON.parse(require("fs").readFileSync(
          require("path").join(dir, n), "utf8"));
      });
  }
  global.GalleryFeatures.setDrawings(map);
})();

const KM_PER_AU = 149597870.7;
const SOFT_BR = "<br soft>";
// Recorded at gallery c6000f03 with the L-322 Stage D gallery patch 3
// applied: the axis hover's tilt line is held as a marker, graded
// separately, and its period line is graded against the served row. The
// fixture before it, fixture_hovers_L322d7_on_d892ed6e.json, is left in
// place unreferenced, as that one left its own predecessor.
// L-410 with L-131 (2026-10-20): the Sun's inner and outer corona spheres
// are one fade, the corona, with the streamer band drawn under its legend
// row, and the zodiacal dust cloud is new, all in Tony's approved words.
// Re-recorded as fixture_hovers_L410_on_e8f6dd5e.json, with exactly those
// hovers different from the L411 one, which is left in place,
// unreferenced: the two spheres' gone, the corona's, the dust cloud's,
// and the band's, now keyed under the corona's group. Then, on Tony's
// marks of 2026-10-20, three more: the corona's and the dust cloud's give
// kilometres beside the distance, and the Roche limit's note no longer
// names the inner corona.
// L-456 (2026-10-20): Earth's inner core, outer core, lower mantle and
// upper mantle give their radius in Earth radii first (Tony's approved
// lines of 2026-10-18). Those four are graded, not held to the fixture,
// so the fixture is unchanged: re-recorded at ca5339fd, it came out byte
// for byte the same as this one.
// L-460 (2026-10-21): the corona begins at its sourced base, 3,000 km
// above the visible surface, and its hover says so in Tony's approved
// words. Re-recorded as fixture_hovers_L460_on_72c3c403.json, from the
// cache as the cache builder will write it from this config: the L-410
// one with the corona's hover (its marker, "Sun: Corona#2") replaced and
// every other hover byte for byte. The L-410 one is left in place,
// unreferenced.
// L-434 (2026-10-22): the outer Oort cloud and the galactic tide draw the
// orrery's stored dots; the outer cloud is loose dots with clumps, and
// the tide gains its pink cone, each in Tony's approved words of this
// day. And L-454, the same day: the Alfven surface's usual range is a
// new row, two dashed circles, its hover in Tony's approved words.
// And L-434 again, the same day, Tony's ruling: the Oort cloud's three
// spheres are gone, so their three hovers are; the Hills cloud fills in
// across its inner edge's range and the outer cloud names its outer
// edge's range, in Tony's approved words.
// Re-recorded as fixture_hovers_L434_on_d7195704.json, from the cache as
// the cache builder will write it from this config: the L-460 one with
// the Hills cloud's, the outer cloud's and the tide's hovers replaced,
// the usual range's added, the three spheres' gone, and every other
// hover byte for byte. The L-460 one is left in place, unreferenced.
// L-465 (2026-10-22): the Sun's rotation axis is drawn, its hover printing
// the served period and tilt by their own sentences, in Tony's approved
// words. Re-recorded as fixture_hovers_L465_on_d7195704.json, from the
// cache as the cache builder will write it from this config: the L-434
// one with the axis's hover added and every other hover byte for byte.
// The L-434 one is left in place, unreferenced.
// L-494 (2026-10-26): Tony's option C. No text box ends with the old
// pointer to the i button any more; a first visit is greeted by a note on
// the button instead. Re-recorded as fixture_hovers_L494_on_dae4a7cd.json,
// from the cache as it is served: the L-465 one with that last sentence,
// and the blank line before it, gone from every hover that carried it,
// and every other hover byte for byte. The L-465 one is left in place,
// unreferenced.
// L-497 and L-465 (2026-10-27): the streamer belt has its own row again
// (Tony's ruling 6b), so its hover is keyed under its own group and the
// corona's row holds the corona's alone, its sentence on the belt now a
// pointer to the belt's row; and the Sun's axis hover prints the five
// bullets from served rows, with no blank line under its title.
// Re-recorded as fixture_hovers_L497_on_7a4a03a8.json, from the cache as
// the cache builder will write it from this config (the config's features
// laid over the served cache's, which Cache in step holds equal): the
// L-494 one with exactly those hovers different -- "sun/Sun: Corona",
// "sun/Sun: Rotation Axis", "sun/Sun: Streamer Belt (helmet and stalk)"
// new, "sun/Sun: Corona#2" gone -- and the other 44 byte for byte. Until
// the Daily Run rebuilds the cache, this check fails on those, by name.
// The L-494 one is left in place, unreferenced.
// L-484 (2026-11-01): the orrery's export now rounds a conversion that
// carries into a new leading digit at the place the carry reaches, so
// Earth's inner belt's peak, 1.5 Earth radii, is served as 10,000 km where
// it was 9,600; the AU, 0.00006, did not change. Re-recorded as
// fixture_hovers_L484_on_c1c578f5.json, from the cache the Daily Run of
// 2026-11-01 built from orrery 6b70a53a's export: the L-497 one with
// "earth/Earth: Inner Radiation Belt" alone different, as expected, and
// the other 46 byte for byte. The L-497 one is left in place,
// unreferenced.
// L-411 (2026-11-02): the Sun's eight. The chromosphere's name is "Sun:
// Chromosphere" (its depth prints from its row in the same hover), and
// the Hills cloud's hover reads "A computer model (Nesvorny and others,
// 2025)". Re-recorded as fixture_hovers_L411_8_on_8c3947c1.json, from
// the cache built by hand from this config after orrery 25e42515's
// export was mirrored: the L-484 one with "sun/Sun: Chromosphere (2,000
// km skin)" gone, "sun/Sun: Chromosphere" new, "sun/Sun: Hills Cloud
// (tilted disk)" different, and the others byte for byte. The L-484 one
// is left in place, unreferenced.
// Module updated: November 2, 2026 with Anthropic's Claude Opus 5.5.
// L-513 (the Moon's standards), November 6, 2026: re-recorded as
// fixture_hovers_L513_on_6c93d0a2.json, from the Earth scene re-recorded
// with the room's new driver (tools/record_earth_scene.py) and this
// config after orrery 67662596's export was mirrored. Four hovers moved,
// each on purpose: "scene/moon" (the orbit's cross now names the orbit
// and its centre), "scene/moon#2" (the Moon's text box: NASA's words, its
// distance from Earth, the sentence on accuracy, its period), and
// "scene/earth" and "scene/moon#4", whose dates and Earth's period date
// follow the re-recorded scene; every other hover byte for byte. The old
// fixture failed on exactly these four, by name, before the re-record.
// The L411_8 one is left in place, unreferenced.
// Module updated: November 6, 2026 with Anthropic's Claude Opus 5.5.
// L-513, the same night: re-recorded as fixture_hovers_L513b_on_0f99f2b5.json
// after Tony's ruling that a period under a year prints in days only. One
// hover moved, on purpose: "scene/moon#2", the Moon's text box, whose
// period line now reads "Orbital period: 27 days, around Earth, ...". The
// old fixture failed on exactly that one, by name, and every other hover
// is byte for byte. The 6c93d0a2 one is left in place, unreferenced.
// L-515 step 2a (one drawer), November 7, 2026: re-recorded as
// fixture_hovers_L515_on_9c6093af.json, from the Earth scene re-recorded
// with the room's driver, which now hands over Earth's words for its fixed
// row (tools/record_earth_scene.py). Four hovers moved, each on purpose:
// "scene/center" is new, Earth's fixed row (its name and the orrery's
// description); "scene/Earth: Sun Direction", "scene/moon#2" and
// "scene/moon#4" follow the re-recorded scene's date and positions. The
// old fixture failed on exactly these four, by name, before the re-record;
// every other hover is byte for byte. The 0f99f2b5 one is left in place,
// unreferenced.
// Module updated: November 7, 2026 with Anthropic's Claude Opus 5.5.
// L-515, Tony's phone look at part 2, November 7, 2026: re-recorded as
// fixture_hovers_L515b_on_49d1bae1.json. One hover moved, on purpose:
// "scene/Earth: Sun Direction", whose length sentence now reads "Line
// drawn a little past the farthest shell or orbit shown; the Sun is far
// beyond it." The old fixture failed on exactly that one, by name, before
// the re-record; every other hover is byte for byte. The 9c6093af one is
// left in place, unreferenced.
// L-541 (the rooms' clock), November 21, 2026: re-recorded as
// fixture_hovers_L541_on_7d1e2e16.json, from the Earth scene re-recorded
// after the build that serves the clock (tools/record_earth_scene.py).
// Three hovers moved, each on purpose: "scene/Earth: Sun Direction" and
// "scene/moon#2" follow the re-recorded scene's date and positions, and
// "scene/moon#4", the Moon's arc, also says its dates are on JPL's clock.
// The old fixture failed on exactly these three, by name, before the
// re-record; every other hover is byte for byte. The 49d1bae1 one is left
// in place, unreferenced. Updated with Anthropic's Claude Opus 5.5.
// L-560 (a digit is earned), the rule's build, Part B, November 29, 2026:
// re-recorded as fixture_hovers_L560_on_45d48159.json. One hover moved, on
// purpose: "scene/moon#2", the retired Earth room's Moon box, whose
// distance line comes through the shared SolarSystemFigures.distanceLine
// and so prints by the rule's form, "# million km from Earth (# au)." (that
// room's own words are left as they are, by Tony's ruling of the same day:
// no visitor sees it). The old fixture failed on exactly that one, by name,
// before the re-record; every other hover is byte for byte. The 7d1e2e16
// one is left in place, unreferenced. Updated with Anthropic's Claude Opus
// 5.5.
// L-558 (the folds after Mars), the planets' surfaces, December 16, 2026:
// re-recorded as fixture_hovers_L558_on_8be9993f.json. No hover moved; two
// joined, "jupiter/Jupiter: 1 Bar Level" and "saturn/Saturn: 1 Bar Level",
// the giants' surface rows this build serves (Mercury, Venus, Mars, Uranus
// and Neptune are not rooms this check builds; their words are held by the
// Surface walk). The old fixture failed on exactly those two, by name,
// before the re-record; every other hover is byte for byte. The 45d48159
// one is left in place, unreferenced. Updated with Anthropic's Claude Opus
// 5.5.
// L-588 (Earth's crust and the Sun's photosphere in three parts), December
// 23, 2026: re-recorded as fixture_hovers_L588_on_c840f5e8.json. Four hovers
// moved, each on purpose: "sun/Sun: Photosphere", its approved words, what
// we see; and three that follow the Earth scene, re-recorded the same day
// (tools/record_earth_scene.py), its date and positions: "scene/Earth: Sun
// Direction", "scene/moon#2" (its orbital period's served sentence too,
// newer than the last recording) and "scene/moon#4". The old fixture failed on
// exactly these four, by name, before the re-record; every other hover is
// byte for byte. The 8be9993f one is left in place, unreferenced. Updated
// with Anthropic's Claude Opus 5.6.
// L-600 (Earth's mean radius from JPL, a comma from 1,000 up, US spelling),
// December 24, 2026: re-recorded as fixture_hovers_L600_on_99f5c0f7.json. The
// hovers that moved, each on purpose: "sun/Sun: Photosphere", the comma in
// its granules' width; and "center" for the British spelling in
// "sun/Sun: Galactic Plane" and its "#4", "earth/Earth: Inner Radiation
// Belt", "scene/Earth: Sun Direction" and "scene/Earth: Terminator
// (day-night line)" ("modeled" and "solar-disk" there too). The old fixture
// failed on exactly these six, by name, before the re-record. The c840f5e8
// one is left in place, unreferenced. Updated with Anthropic's Claude Opus
// 5.6.
const FIXTURE_AT = "99f5c0f7";
const FIXTURE = path.join(root, "documentation",
                          "fixture_hovers_L600_on_99f5c0f7.json");

const failures = [];
function fail(msg) { failures.push(msg); }

// ---------------------------------------------------------------- rules

/* The count a served entry declares: a number, the string "exact", or
   null for a row that has not declared one yet. */
function figures(node) {
  if (!node || typeof node !== "object") return null;
  if (typeof node.figures === "number") return node.figures;
  if (node.figures === "exact") return "exact";
  return null;
}

/* What a served entry PRINTS by, as distinct from the count it
   declares for arithmetic: an exact row's print count where one is
   served, otherwise figures(). L-322 Stage D, gallery patch 4. */
function printCount(node) {
  if (node && typeof node === "object" && node.figures === "exact" &&
      typeof node.prints === "number") return node.prints;
  return figures(node);
}

/* Rule 3, products and quotients: the fewest figures among the
   non-exact inputs. One input without a count gives no count. */
function figProduct(parts) {
  let least = null;
  for (let i = 0; i < parts.length; i++) {
    const f = parts[i][1];
    if (f === "exact") continue;
    if (typeof f !== "number") return null;
    if (least === null || f < least) least = f;
  }
  return (least === null) ? "exact" : least;
}

/* The decimal place of a value's last significant digit. */
function figPlace(value, count) {
  return Math.floor(Math.log10(Math.abs(value))) - (count - 1);
}

/* Rule 3, sums and differences: good to the coarsest decimal place
   among the non-exact inputs. The count is read back from the result's
   own size and that place, never below one. */
function figSum(result, parts) {
  let coarsest = null;
  for (let i = 0; i < parts.length; i++) {
    const v = parts[i][0], f = parts[i][1];
    if (f === "exact") continue;
    if (typeof f !== "number") return null;
    const p = figPlace(v, f);
    if (coarsest === null || p > coarsest) coarsest = p;
  }
  if (coarsest === null) return "exact";
  if (result === 0) return 1;
  return Math.max(1,
    Math.floor(Math.log10(Math.abs(result))) - coarsest + 1);
}

/* Rule F, the km string. With a count: exactly that many significant
   figures, plain digits, thousands separator, significant trailing
   zero kept. Without one: what this hover has always printed. */
function fmtKm(km, count) {
  if (typeof count !== "number") {
    return km.toLocaleString("en-US", { maximumFractionDigits: 0 }) + " km";
  }
  const n = Math.max(1, Math.min(21, Math.round(count)));
  const r = Number(km.toPrecision(n));
  let decimals = (r === 0) ? (n - 1)
    : n - 1 - Math.floor(Math.log10(Math.abs(r)));
  if (decimals < 0) decimals = 0;
  if (decimals > 20) decimals = 20;
  return r.toLocaleString("en-US", { minimumFractionDigits: decimals,
                                     maximumFractionDigits: decimals }) + " km";
}

/* Rule 7: the AU beside it is a comparison aid and may show fewer
   figures, never more. */
function fmtAu(km, count) {
  const n = (typeof count === "number") ? Math.min(3, count) : 3;
  return (km / KM_PER_AU).toPrecision(Math.max(1, n)) + " AU";
}

function kmAndAu(km, count) {
  return fmtKm(km, count) + " (" + fmtAu(km, count) + ")";
}

/* L-345: the unit a node is SERVED as "in", and the count it prints by. */
function served(node, unit) {
  if (!node || typeof node !== "object" || !node["in"] ||
      typeof node["in"] !== "object") return null;
  const e = node["in"][unit];
  return (e && typeof e.value === "number") ? e : null;
}
function servedCount(e) {
  if (!e) return null;
  if (typeof e.figures === "number") return e.figures;
  if (e.figures === "exact" && typeof e.prints === "number") return e.prints;
  return null;
}

/* The served AU cut to three figures, unless the served digits past the
   third are exactly a 5 and zeros: then the cut would round a tie from a
   number already rounded, and the served digits print in full. Worked
   here from the digit string, not by the page's own function. */
const tiesSeen = [];
function servedAuText(e, label) {
  const c = servedCount(e);
  if (c === null) return null;
  let n = Math.min(3, c);
  if (typeof e.figures === "number" && c > 3) {
    const m = e.value.toExponential(c - 1).replace("-", "").split("e")[0]
      .replace(".", "");
    if (m[3] === "5" && /^0*$/.test(m.slice(4))) {
      n = c;
      if (label && tiesSeen.indexOf(label) < 0) tiesSeen.push(label);
    }
  }
  return e.value.toPrecision(Math.max(1, n)) + " AU";
}

/* "<km> (<au> AU)" from a node's served "in", or null without one. */
function servedKmAu(node, label) {
  const k = served(node, "km"), a = served(node, "au");
  if (!k || !a || servedCount(k) === null) return null;
  const au = servedAuText(a, label);
  return au === null ? null : fmtKm(k.value, servedCount(k)) + " (" + au + ")";
}

// ------------------------------------------- what each Earth shell owes

/* The km radius and the altitude a shell's hover must show, worked from
   the served entries by the rules above. Returns null for a line the
   hover does not carry. */
function expected(shell, planetNode, label) {
  const radius = shell.radius;
  if (!radius || typeof radius.value !== "number") return null;
  const rf = figures(radius);
  const out = { radiusKm: null, radiusFig: null,
                altKm: null, altFig: null,
                radiusText: null, altText: null };

  if (radius.unit === "km") {
    // Served in kilometres already: Rule S, print it.
    out.radiusKm = radius.value;
    out.radiusFig = rf;
    out.radiusText = servedKmAu(radius, label);
    return out;
  }
  if (radius.unit !== "r_earth") return null;

  const planet = planetNode ? planetNode.value : null;
  const pf = figures(planetNode);
  if (typeof planet !== "number") return null;

  const servedAlt = (shell.altitude && typeof shell.altitude.value === "number")
    ? shell.altitude : null;
  const servedRad = (shell.radius_km && typeof shell.radius_km.value === "number")
    ? shell.radius_km : null;

  // L-345: the served "in" wins where it is served, on the kilometre
  // node or on the radius itself.
  out.radiusText = servedKmAu(servedRad, label) || servedKmAu(radius, label);
  if (servedRad) {                       // Rule S
    out.radiusKm = servedRad.value;
    out.radiusFig = figures(servedRad);
  } else if (servedAlt) {                // Rule P, a sum of two primaries
    out.radiusKm = planet + servedAlt.value;
    out.radiusFig = figSum(out.radiusKm,
                           [[planet, pf], [servedAlt.value, figures(servedAlt)]]);
  } else {                               // Rule P, a product
    out.radiusKm = radius.value * planet;
    out.radiusFig = figProduct([[radius.value, rf], [planet, pf]]);
  }

  if (radius.value > 1) {
    if (servedAlt) {                     // Rule S
      out.altText = servedKmAu(servedAlt, label);
      out.altKm = servedAlt.value;
      out.altFig = printCount(servedAlt);  // gallery patch 4
    } else if (servedRad) {              // Rule P, a difference of primaries
      out.altKm = servedRad.value - planet;
      out.altFig = figSum(out.altKm,
                          [[servedRad.value, figures(servedRad)], [planet, pf]]);
    } else {                             // Rule P, a difference then a product
      const d = radius.value - 1.0;
      const df = figSum(d, [[radius.value, rf], [1.0, "exact"]]);
      out.altKm = d * planet;
      out.altFig = figProduct([[d, df], [planet, pf]]);
    }
  }
  return out;
}

/* The "Radius: N Earth radii" line, which this build does not change.
   Checked all the same, so its digits are examined rather than
   assumed. */
function radiiLine(shell) {
  const r = shell.radius;
  const f = printCount(r);            // gallery patch 4
  const shown = (typeof f === "number")
    ? Number(r.value.toPrecision(f)).toFixed(
        Math.max(0, Math.min(20, f - 1 -
          Math.floor(Math.log10(Math.abs(Number(r.value.toPrecision(f))))))))
    : r.value.toFixed(4);
  // gallery patch 4: the crust's exact 1 prints as "1", and singular.
  return "Radius: " + shown + (shown === "1" ? " Earth radius" : " Earth radii");
}

// ---------------------------------------- the manifest's acceptance table

/* Section 5 of the L-342 build manifest, plus the Crust row it asked
   the builder to work out. These are the strings a visitor must read.
   They are pinned here as well as computed above, so an error shared
   between this check's arithmetic and the renderer's cannot pass: these
   came from the manifest and from a separate reference script.
   If a served value legitimately moves, this table is what says so --
   update the row and say in the ledger which number changed and why. */
const ACCEPTANCE = {
  // L-456 (1), Tony's approved lines of 2026-10-18: the four shells
  // served in km give their radius in Earth radii first.
  "Earth: Inner Core":                    { radius: "1,221.5 km", radii: "0.19151" },
  "Earth: Outer Core":                    { radius: "3,480.0 km", radii: "0.54561" },
  "Earth: Lower Mantle":                  { radius: "5,710 km", radii: "0.895" },
  "Earth: Upper Mantle":                  { radius: "6,346.6 km", radii: "0.99506" },
  // L-345: at the mean radius since 2026-09-28 (Tony).
  "Earth: Crust":                         { radius: "6,371.0084 km" },
  "Earth: Lower Atmosphere (to the stratopause)":
      { radius: "6,428 km", altitude: "50 km" },
  "Earth: Upper Atmosphere (to the thermopause)":
      { radius: "6,980 km", altitude: "600 km" },
  // L-410 (2026-10-17): a fade now, drawn from 3 Earth radii to the
  // 100 Earth radii detection floor; each edge prints its own sentence.
  "Earth: Exosphere / Geocorona (hydrogen halo)":
      { start: "3 Earth radii, about 20,000 km (0.0001 AU)",
        stop: "100 Earth radii, about 600,000 km (0.004 AU)" },
  // L-330 (Tony, 2026-10-17): the inner edge at ESA's 180 km, a
  // measured row now (EARTH_LEO_LOWER_ALTITUDE_KM), not a declared 200.
  // L-455 (2026-10-18): the two names no longer type their heights; the
  // hovers print them from the rows, as graded here.
  "Earth: Low Earth Orbit, inner edge":
      { radius: "6,560 km", altitude: "180 km" },
  "Earth: Low Earth Orbit, outer edge":
      { radius: "8,378.1366 km", altitude: "2,000 km" },
  "Earth: Geostationary Belt (GEO)":
      { radius: "42,164.17 km", altitude: "35,786.03 km" },
  "Earth: Hill Sphere (gravitational dominance over the Sun)":
      { radius: "1,500,000 km", altitude: "1,490,000 km" }
};

/* L-322 Stage C2-b. The four hovers whose served numbers gained their
   counts at C2 and which are not shells with a radius, so checkEarth()
   never reaches them. Every string in `lines` is Tony's approved wording
   of 2026-09-22 (documentation/NOTE_L322_C2b_gallery_words_20260922.md),
   with the numbers the store serves at orrery 26f26fdb. Each must appear
   VERBATIM in the built hover, with its soft breaks read as spaces, so a
   line may wrap on the phone and still be found. `absent` names what the
   old hover said and the new one must not. A hover listed here that the
   run never builds FAILS. They are held byte for byte against the fixture
   as well, which catches any line not listed. If a served number
   legitimately moves, change the row here and say in the ledger which
   number moved and why. */
/* L-345: the Sun room's two hovers that move, graded the same way. */
const SUN_LINES = {
  "Sun: Chromosphere": {
    lines: ["Radius: 1.003 solar radii", "= 698,000 km (0.00466 AU)"],
    absent: ["1.002874802357338", "697,700", "0.00467"] },
  "Sun: Photosphere": {
    lines: ["Radius: 1 solar radius"],
    absent: ["1 solar radii"] }
};

const ACCEPTANCE_LINES = {
  "Earth: Magnetopause": {
    lines: ["Sunward standoff: 10.3 Earth radii",
            "That is about 65,000 km (0.00044 AU).",
            "Spacecraft that cross the real boundary typically find it " +
            "within 1.23 Earth radii of this model.",
            "Beyond that angle the boundary is drawn as the magnetotail.",
            // L-314 (Tony's approved words, 2026-10-17).
            "It is drawn along the line from the Sun to Earth; the real " +
            "boundary's nose is turned a few degrees toward the direction " +
            "Earth moves in its orbit, by an amount that depends on the " +
            "solar wind's speed."],
    // gallery patch 4's two declared conditions, "Bz 0 nT, dynamic
    // pressure 2 nPa", are in the i panel since 2026-10-17 (L-330, the
    // 17-line ceiling), so the hover must not carry them.
    absent: ["10.25", "65,376", "0.000437", "without limit",
             "0.0 nT", "2.0 nPa", "dynamic pressure"] },
  // L-322 Stage D, gallery patch 3: the magnetotail, Tony's approved words
  // of 2026-09-26, with the numbers the store serves at orrery 43ba290b.
  "Earth: Magnetotail": {
    lines: ["Spacecraft found the tail stops widening about 120 Earth radii " +
            "behind Earth, plus or minus 10, and is about 60 Earth radii wide " +
            "beyond there, plus or minus 5.",
            // L-345: each counted from its row and its plus or minus.
            "That is about 800,000 km (0.005 AU) and 400,000 km (0.003 AU).",
            "The straight widening up to that point is our choice; the " +
            "measurements give only its two ends.",
            "The drawing stops at 220 Earth radii, which is how far the " +
            "spacecraft went, not where the tail ends."],
    absent: ["100 Earth radii", "765,", "382,", "770,000", "380,000"] },
  "Earth: Bow Shock": {
    lines: ["Sunward standoff: 13.5 Earth radii",
            // L-345: counted from the standoff row alone, two figures.
            "That is about 86,000 km (0.00058 AU).",
            "Spacecraft that cross the real shock typically find it " +
            "within 0.69 Earth radii of this model.",
            // L-314 (Tony's approved words, 2026-10-17).
            "It is drawn along the line from the Sun to Earth; the real " +
            "shock's nose is turned a few degrees toward the direction " +
            "Earth moves in its orbit, by an amount that depends on the " +
            "solar wind's speed."],
    // gallery patch 4's "Jelinek et al. (2012), at dynamic pressure 2 nPa"
    // is in the i panel since 2026-10-17 (L-330, the 17-line ceiling).
    absent: ["13.51", "86,180", "2.0 nPa", "86,200", "0.000576",
             "dynamic pressure"] },
  "Earth: Inner Radiation Belt": {
    // L-349: Tony's approved words, "Confirmed as recommended",
    // 2026-10-05.
    // L-330 (Tony, 2026-10-17): "Thickest at" for the dots; the plane
    // sentence, with the tilt, is in the i panel for the 17-line ceiling.
    lines: ["Thickest at 1.5 Earth radii from Earth's center, at the " +
            "magnetic equator: near where the measured flux of trapped " +
            "protons is greatest.",
            // L-345; L-484 (2026-11-01): the orrery's export rounds the km
            // at the place a carry reaches, so 9,567 km at two figures is
            // 10,000, not 9,600. Read from the built hover before pinning.
            "= 10,000 km (0.00006 AU)",
            "Measured extent: 1.1 to 2 Earth radii"],
    // L-484: "9,600" is the old rounding; its return fails by name.
    absent: ["9,600", "9,567", "2.0 Earth radii", "9.6 degrees", "2020-2025",
             "a width chosen for the picture", "0.000064",
             "particle flux peaks", "That tilt is for 2020",
             "evenly spaced rings", "The field lines are drawn around"] },
  "Earth: Outer Radiation Belt": {
    lines: ["Thickest at 4.5 Earth radii: halfway across the band, 4 to 5 " +
            "Earth radii out at the magnetic equator, where the belt is " +
            "most intense.",
            "The halfway point is our choice for the picture, not a " +
            "measured peak.",
            "Measured extent: 3 to 7 Earth radii"],
    absent: ["28,70", "L = 4.5", "3.0 to 7.0", "flux peaks", "9.6 degrees",
             "2020-2025", "a width chosen for the picture",
             "That tilt is for 2020", "evenly spaced rings",
             "The field lines are drawn around"] }
};

// ------------------------------------------------------------- building

function readJson(p) { return JSON.parse(fs.readFileSync(p, "utf8")); }

const cfgText = fs.readFileSync(
  path.join(root, "data", "objects_config.json"), "utf8");
const cfg = JSON.parse(cfgText);
const cov = readJson(path.join(root, "data", "solar-system",
                               "coverage_index.json"));

function configFeatures(slug) {
  const o = cfg.objects.filter(function (x) { return x.slug === slug; })[0];
  return o ? o.features : null;
}
function cacheFeatures(slug) {
  const o = cov.objects[slug];
  return (o && o.features) ? o.features : null;
}
function requestsFrom(slug, features) {
  return Object.keys(features).map(function (k) {
    return { object: slug, feature: k, params: features[k] };
  });
}
function hoverOf(trace) {
  const t = Array.isArray(trace.text) ? trace.text[0] : trace.text;
  if (typeof t === "string" && t.length) return t;
  const h = Array.isArray(trace.hovertext) ? trace.hovertext[0] : trace.hovertext;
  return (typeof h === "string" && h.length) ? h : null;
}

const earthPayload = readJson(path.join(root, "documentation",
                                        "payload_earth_scene.json"));
const sunDir = (earthPayload.sun && Array.isArray(earthPayload.sun.dir))
  ? earthPayload.sun.dir : null;

/* Every hover one object's features produce, by legend group. A group
   with more than one hover keeps them all, indexed, because keeping
   only the last would quietly stop examining the others. */
function collect(traces) {
  const out = {};
  const count = {};
  traces.forEach(function (t) {
    const h = hoverOf(t);
    if (!h) return;
    const g = t.legendgroup || "(no legend group)";
    count[g] = (count[g] || 0) + 1;
    out[count[g] === 1 ? g : g + "#" + count[g]] = h;
  });
  return out;
}

function hoversOf(slug, features, opts) {
  const bodies = {};
  bodies[slug] = { name: (cov.objects[slug] || {}).name || slug,
                   position: [0, 0, 0] };
  const res = GalleryFeatures.buildFeatureTraces(
    requestsFrom(slug, features), bodies, opts || {});
  return { hovers: collect(res.traces), warnings: res.warnings };
}

const EARTH_OPTS = { sceneHalfRangeAu: 6.155e-5, sunDir: sunDir };
const SUN_OPTS = { sceneHalfRangeAu: 0.25 };

/* The Earth room's frame elements -- the Moon, the axis, the Sun
   direction, the terminator -- come from earth_geometry.js and this
   build does not touch them. Built so the fixture covers them. */
/* L-322 Stage D, patch D7: the axis hover prints the tilt of date the
   cache builder served, at its served count, with its date. That line is
   GRADED here against the served block, then replaced by a marker, so
   the rest of the hover is still held byte for byte. The tilt and its
   date change with every cache build; a fixture holding them would fail
   the next build for no fault. */
const AXIS_GROUP = "Earth: Rotation Axis and Equator";
const TILT_MARK = "Tilt: [the served tilt of date, graded above],";
function fmtCount(v, count) { return fmtKm(v, count).slice(0, -3); }
function gradeAxisTilt(frame, pod) {
  if (!pod || !pod.tilt || typeof pod.tilt.figures !== "number") {
    fail("the served cache carries no pole_of_date tilt with a figure count " +
         "for earth, so the axis hover's tilt could not be graded");
    return;
  }
  const h = frame[AXIS_GROUP];
  if (typeof h !== "string") { fail("the axis hover was never built"); return; }
  const want = "Tilt: " + fmtCount(pod.tilt.value, pod.tilt.figures) +
               " deg on " + pod.date + ",";
  if (h.indexOf(want) < 0) {
    fail("the axis hover does not print the served tilt of date at its " +
         "count: expected \"" + want + "\"");
    return;
  }
  hoversExamined += 1;
  numbersExamined += numbersIn(want).length;
  examinedNames.push(AXIS_GROUP + " (the tilt of date)");
  frame[AXIS_GROUP] = h.split(want).join(TILT_MARK);
}

/* L-322 Stage D, gallery patch 3: the axis hover states Earth's sidereal
   period, from the served rotation_period row at its served count. Graded
   here against the served row; the fixture then holds the rest. */
function gradeAxisPeriod(frame, row) {
  if (!row || typeof row.figures !== "number" || row.unit !== "hours") {
    fail("the served cache carries no rotation_period in hours with a figure " +
         "count for earth, so the axis hover's period could not be graded");
    return;
  }
  const h = frame[AXIS_GROUP];
  if (typeof h !== "string") { fail("the axis hover was never built"); return; }
  const want = "Earth turns once every " + fmtCount(row.value, row.figures) +
               " hours measured against the stars.";
  if (h.split(SOFT_BR).join(" ").indexOf(want) < 0) {
    fail("the axis hover does not print the served rotation period at its " +
         "count: expected \"" + want + "\"");
    return;
  }
  numbersExamined += numbersIn(want).length;
  examinedNames.push(AXIS_GROUP + " (the rotation period)");
}

function sceneHovers(shellGroups) {
  const payload = readJson(path.join(root, "documentation",
                                     "payload_earth_scene.json"));
  payload.features = requestsFrom("earth", cacheFeatures("earth"));
  // L-322 Stage D, patch D7: the page's driver hands over the served pole
  // of date; so does this check, from the file the browser fetches.
  payload.poleOfDate = (cov.objects.earth || {}).pole_of_date || null;
  // L-431 build 3: and Earth's orbital period, from the config the page
  // reads it from.
  payload.earthPeriod = earthPeriodServed();
  const scene = EarthGeometry.composeScene(payload, {
    GF: GalleryFeatures, halfRangeAu: 6.155e-5, epochIso: "2026-09-09" });
  // A shell's own hover is examined already, by the room's build above.
  // What is left is the frame -- the Moon, the axis, the Sun direction,
  // the terminator -- which earth_geometry.js writes and this build does
  // not touch. Told apart by the legend groups the feature renderers
  // produced, never by the shape of the name.
  const frame = scene.traces.filter(function (t) {
    return !Object.prototype.hasOwnProperty.call(
      shellGroups, t.legendgroup || "");
  });
  const hovers = collect(frame);
  gradeAxisPeriod(hovers, (cacheFeatures("earth").orientation || {}).rotation_period);
  gradeAxisTilt(hovers, payload.poleOfDate);
  gradeSunPeriod(hovers, payload.earthPeriod);
  return hovers;
}

/* L-431 build 3: the Sun Direction's hover states Earth's orbital period,
   the orrery's, served on Earth's config entry as "period". GRADED here:
   the line must be the served values at their served counts, each as the
   orrery printed it (the served "text"), in the words periodLine gives.
   Then the line is taken out, so the rest of the hover is still held
   byte for byte against the fixture -- and the day Earth's period comes
   from JPL instead of the typed table, nothing here fails for it. */
const SUN_GROUP = "Earth: Sun Direction";
function earthPeriodServed() {
  const e = (cfg.objects || []).filter(function (o) {
    return o && o.slug === "earth"; })[0] || {};
  return e.period === undefined ? null : e.period;
}
function gradeSunPeriod(frame, period) {
  const h = frame[SUN_GROUP];
  if (typeof h !== "string") { fail("the Sun Direction hover was never built"); return; }
  if (!period) {
    fail("the config serves no period for earth, so the Sun Direction " +
         "hover's orbital period could not be graded (run " +
         "tools/mirror_objects.py)");
    return;
  }
  const want = SolarSystemFigures.periodLine(period).line;
  const parts = h.split("<br>");
  const at = parts.findIndex(function (p) {
    return p.split(SOFT_BR).join(" ") === want; });
  if (!want || at < 0) {
    fail("the Sun Direction hover does not print Earth's served period: " +
         "expected \"" + want + "\"");
    return;
  }
  ["years", "days"].forEach(function (unit) {
    const part = period[unit];
    if (part && want.indexOf(part.text + " " + unit) < 0) {
      fail("the Sun Direction hover's period does not print its " + unit +
           " as the orrery printed them, " + part.text);
    }
  });
  hoversExamined += 1;
  numbersExamined += numbersIn(want).length;
  examinedNames.push(SUN_GROUP + " (the orbital period, " + period.kind + ")");
  parts.splice(at, 1);
  frame[SUN_GROUP] = parts.join("<br>");
}

// -------------------------------------------------- number accounting

/* Every digit run in a hover, as it reads. */
function numbersIn(text) {
  const found = text.match(/-?\d[\d,]*(?:\.\d+)?(?:e[-+]?\d+)?/gi);
  return found ? found : [];
}

/* What is left of a hover once the lines this check verified and the
   served words are taken out. Anything numeric left over is a number
   nobody examined, which is the failure this section exists for. */
function unaccounted(hover, verifiedLines, servedText) {
  let rest = hover.split(SOFT_BR).join(" ");
  verifiedLines.forEach(function (line) {
    rest = rest.split(line).join(" ");
  });
  servedText.forEach(function (s) {
    if (typeof s === "string" && s) { rest = rest.split(s).join(" "); }
  });
  return numbersIn(rest);
}

// ------------------------------------------------------------ the check

let hoversExamined = 0;
let numbersExamined = 0;
const examinedNames = [];

function checkEarthShell(group, key, shell, planetNode, hover, label) {
  const want = expected(shell, planetNode, label);
  if (!want) {
    fail("earth/" + group + "/" + key +
         ": this check could not read a radius to work from");
    return;
  }
  const verified = [];
  const pin = ACCEPTANCE[label] || {};

  // The radius line, written "= <km> (<au> AU)" under an Earth-radii
  // line, or "Radius: <km> (<au> AU)" for a radius served in km, which
  // has no line above it to name it (Tony, 2026-10-16). A line that
  // begins "= " with nothing above it is the fault this guards against.
  // L-456 (1), Tony's approved lines of 2026-10-18: a shell served in km
  // now gives its radius in Earth radii first, from the row's served
  // "in", worked out here by this check's own arithmetic; the km line
  // then begins "= " as it does under any Earth-radii line.
  let kmRadii = null;
  if (shell.radius.unit === "km") {
    const re = served(shell.radius, "r_earth");
    const rc = re ? servedCount(re) : null;
    if (!re || typeof rc !== "number") {
      fail(label + ": its radius is served in km with no Earth radii in its \"in\"");
    } else {
      const v = Number(re.value.toPrecision(rc));
      const shown = v.toFixed(Math.max(0, Math.min(20,
        rc - 1 - Math.floor(Math.log10(Math.abs(v))))));
      kmRadii = "Radius: " + shown + (shown === "1" ? " Earth radius" : " Earth radii");
      if (hover.indexOf(kmRadii) < 0) {
        fail(label + ": the Earth-radii line reads\n        " +
             (lineStartingWith(hover, "Radius: ") || "(none)") +
             "\n      and the served count gives\n        " + kmRadii);
      } else {
        verified.push(kmRadii);
        numbersExamined += numbersIn(kmRadii).length;
      }
      if (pin.radii && kmRadii !== "Radius: " + pin.radii + " Earth radii") {
        fail(label + ": the Earth-radii line computes to \"" + kmRadii +
             "\" but the acceptance table says \"" + pin.radii + "\"");
      }
    }
  } else if (pin.radii) {
    fail(label + ": the acceptance table pins Earth radii for a radius not served in km");
  }
  const lead = (shell.radius.unit === "km" && kmRadii === null) ? "Radius: " : "= ";
  const radiusLine = lead + (want.radiusText ||
                             kmAndAu(want.radiusKm, want.radiusFig));
  if (hover.indexOf(radiusLine) < 0) {
    fail(label + ": the radius line reads\n        " +
         (lineStartingWith(hover, lead) || "(no line starting \"" + lead +
                                           "\")") +
         "\n      and these rules give\n        " + radiusLine);
  } else {
    verified.push(radiusLine);
    numbersExamined += numbersIn(radiusLine).length;
  }
  if (shell.radius.unit === "km" && kmRadii === null &&
      lineStartingWith(hover, "= ")) {
    fail(label + ": its radius is served in km, so nothing above names " +
         "it, and yet a line begins with a bare \"= \"");
  }
  if (pin.radius && radiusLine.indexOf(lead + pin.radius + " (") !== 0) {
    fail(label + ": the radius line computes to \"" + radiusLine +
         "\" but the manifest's acceptance table says \"" + pin.radius + "\"");
  }

  // The altitude line, where the hover carries one.
  if (want.altKm !== null) {
    const altLine = "Altitude: " + (want.altText ||
                                    kmAndAu(want.altKm, want.altFig));
    if (hover.indexOf(altLine) < 0) {
      fail(label + ": the altitude line reads\n        " +
           (lineStartingWith(hover, "Altitude: ") || "(no altitude line)") +
           "\n      and these rules give\n        " + altLine);
    } else {
      verified.push(altLine);
      numbersExamined += numbersIn(altLine).length;
    }
    if (pin.altitude && altLine.indexOf("Altitude: " + pin.altitude + " (") !== 0) {
      fail(label + ": the altitude line computes to \"" + altLine +
           "\" but the manifest's acceptance table says \"" +
           pin.altitude + "\"");
    }
  } else if (lineStartingWith(hover, "Altitude: ")) {
    fail(label + ": the hover carries an altitude line and these rules " +
         "give none");
  }

  // The Earth-radii line, unchanged by this build but examined.
  if (shell.radius.unit === "r_earth") {
    const rl = radiiLine(shell);
    if (hover.indexOf(rl) < 0) {
      fail(label + ": the Earth-radii line reads\n        " +
           (lineStartingWith(hover, "Radius: ") || "(none)") +
           "\n      and the served count gives\n        " + rl);
    } else {
      verified.push(rl);
      numbersExamined += numbersIn(rl).length;
    }
  }

  // L-455 (2026-10-18): a description may name the shell's linked
  // numbers in braces. The sentence these rules give, each number at its
  // served print count, must be in the hover, and its numbers are examined.
  if (typeof shell.description === "string" && /\{\w+\}/.test(shell.description)) {
    let ok = true;
    const said = shell.description.replace(/\{(\w+)\}/g, function (m, k) {
      const node = shell[k];
      const c = printCount(node);
      if (!node || typeof node.value !== "number" || typeof c !== "number") {
        ok = false; return m;
      }
      return fmtCount(node.value, c);
    });
    if (!ok) {
      fail(label + ": its description names a number these rules cannot print: " +
           shell.description);
    } else if (hover.split(SOFT_BR).join(" ").indexOf(said) < 0) {
      fail(label + ": the description reads otherwise than these rules give:\n        " + said);
    } else {
      verified.push(said);
      numbersExamined += numbersIn(said).length;
    }
  }
  const left = unaccounted(hover, verified,
    [shell.name, shell.description, shell.note, shell.about,
     shell.radius_note]);
  if (left.length) {
    fail(label + ": " + left.length + " number(s) in this hover that " +
         "nothing examined: " + left.join(", "));
  } else {
    numbersExamined += 0;
  }
  hoversExamined += 1;
  examinedNames.push(label);
}

/* L-410: a stored fade (Earth's exosphere) prints no radius line. Each of
   its two edges prints its own served sentence: the number at its served
   count, its km and AU from the served "in". Worked here by this check's
   own arithmetic, and pinned in ACCEPTANCE as start and stop. */
function checkEarthFade(group, key, shell, hover, label) {
  const flat = hover.split(SOFT_BR).join(" ");
  const verified = [];
  const pin = ACCEPTANCE[label] || {};
  [["inner_radius", "start"], ["radius", "stop"]].forEach(function (pair) {
    const node = shell[pair[0]];
    if (!node || typeof node.hover_line !== "string") {
      fail(label + ": its " + pair[0] + " serves no hover_line");
      return;
    }
    const c = figures(node), k = served(node, "km"), a = served(node, "au");
    const auText = a ? servedAuText(a, label) : null;
    if (c === null || !k || servedCount(k) === null || auText === null) {
      fail(label + ": its " + pair[0] + " serves no count, km or AU");
      return;
    }
    const value = fmtCount(node.value, c);
    const km = fmtCount(k.value, servedCount(k));
    const au = auText.slice(0, -3);
    const line = node.hover_line.replace("{value}", value)
      .replace("{km}", km).replace("{au}", au);
    if (flat.indexOf(line) < 0) {
      fail(label + ": its " + pair[0] + " line is not in the hover; " +
           "these rules give\n        " + line);
    } else {
      verified.push(line);
      numbersExamined += numbersIn(line).length;
    }
    const short = value + " Earth radii, about " + km + " km (" + au + " AU)";
    if (pin[pair[1]] && pin[pair[1]] !== short) {
      fail(label + ": its " + pair[0] + " computes to \"" + short +
           "\" but the acceptance table says \"" + pin[pair[1]] + "\"");
    }
  });
  const left = unaccounted(flat, verified, [shell.name, shell.description]);
  if (left.length) {
    fail(label + ": " + left.length + " number(s) in this hover that " +
         "nothing examined: " + left.join(", "));
  }
  hoversExamined += 1;
  examinedNames.push(label);
}

function lineStartingWith(hover, prefix) {
  const lines = hover.split("<br>");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].indexOf(prefix) === 0) return lines[i];
  }
  return null;
}

/* Walk Earth's served features and check every shell that carries a
   declared count. A shell in the acceptance table that is never reached
   fails the run. */
function checkEarth(features, hovers) {
  const seen = {};
  Object.keys(features).forEach(function (group) {
    const params = features[group];
    if (!params || typeof params !== "object") return;
    const planetNode = params.planet_radius || null;
    Object.keys(params).forEach(function (key) {
      if (key === "planet_radius" || key === "orientation" ||
          key === "sun_radius") return;
      const shell = params[key];
      if (!shell || typeof shell !== "object") return;
      if (shell.shape === "stored_fade") {
        const fadeLabel = "Earth: " + (shell.name || key);
        if (!hovers[fadeLabel]) {
          fail(fadeLabel + ": expected to examine this hover and the " +
               "renderers built none");
          return;
        }
        seen[fadeLabel] = true;
        checkEarthFade(group, key, shell, hovers[fadeLabel], fadeLabel);
        return;
      }
      if (!shell.radius || typeof shell.radius.value !== "number") return;
      if (figures(shell.radius) === null) return;   // no count: fixture's job
      const label = "Earth: " + (shell.name || key);
      const hover = hovers[label];
      if (!hover) {
        fail(label + ": expected to examine this hover and the renderers " +
             "built none");
        return;
      }
      seen[label] = true;
      checkEarthShell(group, key, shell, planetNode, hover, label);
    });
  });
  Object.keys(ACCEPTANCE).forEach(function (label) {
    if (!seen[label]) {
      fail(label + ": in the manifest's acceptance table and never " +
           "examined by this run");
    }
  });
  return seen;
}

/* Grade each hover of a line table. Returns the labels it graded. */
function checkLines(hovers, table) {
  const graded = [];
  Object.keys(table).forEach(function (label) {
    const hover = hovers[label];
    if (!hover) {
      fail(label + ": in the C2 acceptance lines and the renderers built " +
           "no such hover");
      return;
    }
    const text = hover.split(SOFT_BR).join(" ");
    table[label].lines.forEach(function (line) {
      if (text.indexOf(line) < 0) {
        fail(label + ": the hover does not carry the approved line\n" +
             "        " + line);
      } else {
        numbersExamined += numbersIn(line).length;
      }
    });
    (table[label].absent || []).forEach(function (old) {
      if (text.indexOf(old) >= 0) {
        fail(label + ": the hover still carries \"" + old + "\"");
      }
    });
    graded.push(label);
  });
  return graded;
}

// ------------------------------------------------------------ self-test

function selfTest() {
  const notes = [];
  // 1. a wrong km string is caught
  if (fmtKm(3480.0, 5) !== "3,480.0 km") {
    notes.push("fmtKm lost a significant trailing zero");
  }
  if (fmtKm(3480.0, 3) !== "3,480 km") {
    notes.push("fmtKm printed a figure the count does not support");
  }
  if (fmtKm(100.0, 1) !== "100 km") {
    notes.push("fmtKm went to exponent notation");
  }
  if (fmtKm(6378.1366, null) !== "6,378 km") {
    notes.push("fmtKm changed a count-less number");
  }
  // 2. the figure arithmetic
  if (figProduct([[100, 1], [6378.1366, 8]]) !== 1) {
    notes.push("figProduct did not keep the fewest figures");
  }
  if (figProduct([[1.0, "exact"], [6378.1366, 8]]) !== 8) {
    notes.push("figProduct did not skip an exact input");
  }
  if (figProduct([[1.5, null], [6378.1366, 8]]) !== null) {
    notes.push("figProduct invented a count for a row that has none");
  }
  if (figSum(6978.1366, [[6378.1366, 8], [600.0, 2]]) !== 3) {
    notes.push("figSum did not use the coarsest decimal place");
  }
  // 3. the check itself goes red on a wrong hover
  const shell = { name: "Test", radius: { value: 1.09, unit: "r_earth",
                                          figures: 3 },
                  altitude: { value: 600.0, unit: "km", figures: 2 } };
  const planet = { value: 6378.1366, unit: "km", figures: 8 };
  const good = "Test<br><br>Radius: 1.09 Earth radii<br>Altitude: " +
    kmAndAu(600.0, 2) + "<br>= " + kmAndAu(6978.1366, 3) + "<br>";
  const before = failures.length;
  checkEarthShell("g", "k", shell, planet, good.split("Test").join("Earth: Test"),
                  "Earth: Test");
  if (failures.length !== before) {
    notes.push("the check failed a hover that is right: " +
               failures.slice(before).join(" | "));
  }
  const bad = good.replace("Altitude: 600 km", "Altitude: 574 km")
                  .split("Test").join("Earth: Test");
  const mark = failures.length;
  checkEarthShell("g", "k", shell, planet, bad, "Earth: Test");
  if (failures.length === mark) {
    notes.push("the check passed a hover whose altitude is the 574 km fault");
  }
  failures.length = mark;          // the deliberate failures are not real
  hoversExamined -= 2;
  examinedNames.pop(); examinedNames.pop();
  // 4. the C2 line grader goes red on a missing line, on an old figure
  //    left behind, and on a listed hover the run never built
  const table = { "Earth: T": { lines: ["That is about 1 km."],
                                absent: ["13.51"] } };
  const counted = numbersExamined;
  const g0 = failures.length;
  checkLines({ "Earth: T": "Earth: T<br>That is about" + SOFT_BR + "1 km.<br>" },
             table);
  if (failures.length !== g0) {
    notes.push("the line grader failed a hover that is right, or did not " +
               "read a soft break as a space");
  }
  const g1 = failures.length;
  checkLines({ "Earth: T": "Earth: T<br>That is about 2 km. 13.51<br>" }, table);
  if (failures.length - g1 !== 2) {
    notes.push("the line grader passed a wrong line or an old figure");
  }
  const g2 = failures.length;
  checkLines({}, table);
  if (failures.length === g2) {
    notes.push("the line grader passed a listed hover that was never built");
  }
  failures.length = g0;
  numbersExamined = counted;
  // 5. the tilt grader goes red on a tilt printed at the wrong count
  //    (L-322 Stage D, patch D7)
  const pod = { date: "2026-09-25",
                tilt: { value: 23.438159889434395, figures: 7 } };
  const t0 = failures.length, e0 = hoversExamined, n0 = examinedNames.length;
  const okFrame = {}; okFrame[AXIS_GROUP] = "x<br>Tilt: 23.43816 deg on 2026-09-25,<br>";
  gradeAxisTilt(okFrame, pod);
  if (failures.length !== t0 || okFrame[AXIS_GROUP].indexOf(TILT_MARK) < 0) {
    notes.push("the tilt grader failed a tilt printed right");
  }
  const badFrame = {}; badFrame[AXIS_GROUP] = "x<br>Tilt: 23.44 deg on 2026-09-25,<br>";
  const t1 = failures.length;
  gradeAxisTilt(badFrame, pod);
  if (failures.length === t1) {
    notes.push("the tilt grader passed a tilt printed at the wrong count");
  }
  failures.length = t0;
  hoversExamined = e0;
  examinedNames.length = n0;
  numbersExamined = counted;
  // 6. the period grader goes red on a period printed at the wrong count
  //    (L-322 Stage D, gallery patch 3)
  const row = { value: 23.93446966, unit: "hours", figures: 7 };
  const p0 = failures.length;
  const okP = {}; okP[AXIS_GROUP] = "x<br>Earth turns once every 23.93447 hours" +
    SOFT_BR + "measured against the stars.<br>";
  gradeAxisPeriod(okP, row);
  if (failures.length !== p0) {
    notes.push("the period grader failed a period printed right");
  }
  const badP = {}; badP[AXIS_GROUP] = "x<br>Earth turns once every 23.93 hours" +
    SOFT_BR + "measured against the stars.<br>";
  const p1 = failures.length;
  gradeAxisPeriod(badP, row);
  if (failures.length === p1) {
    notes.push("the period grader passed a period printed at the wrong count");
  }
  // 7. gallery patch 4: the page prints an exact row by its served
  // print count, and reports one served without a count.
  const sf = GalleryFeatures._servedFigures;
  if (sf({ value: 2.0, figures: "exact", prints: 1,
           orrery_constant: "constants_new.py::X" }) !== 1) {
    notes.push("the page did not read a served print count");
  }
  const bare = JSON.parse(JSON.stringify(cacheFeatures("earth") || {}));
  const mpNode = bare.earth_magnetosphere &&
    bare.earth_magnetosphere.magnetopause &&
    bare.earth_magnetosphere.magnetopause.surface &&
    bare.earth_magnetosphere.magnetopause.surface.bz;
  if (!mpNode) {
    notes.push("no served magnetopause Bz to test the report with");
  } else {
    delete mpNode.prints;
    const reported = hoversOf("earth", bare, EARTH_OPTS).warnings
      .filter(function (w) { return w.indexOf("EARTH_SOLAR_WIND_BZ_NT") >= 0; });
    if (reported.length !== 1) {
      notes.push("the page did not report an exact row served with no " +
                 "print count");
    }
  }
  // 8. L-345: the check reads a served "in", and goes red on a hover that
  // converted the served kilometres instead of printing the served AU;
  // the page and this check agree on what a tie is.
  const inShell = { name: "Test", radius: { value: 1.0078, unit: "r_earth",
    figures: 5, "in": { km: { value: 6428.0, figures: 4 },
                        au: { value: 4.297e-05, figures: 4 } } },
    altitude: { value: 50.0, unit: "km", figures: 2,
      "in": { km: { value: 50.0, figures: 2 },
              au: { value: 3.3e-07, figures: 2 } } } };
  const inGood = "Earth: Test<br><br>Radius: 1.0078 Earth radii<br>" +
                 "Altitude: 50 km (3.3e-7 AU)<br>" +
                 "= 6,428 km (0.0000430 AU)<br>";
  const s0 = failures.length;
  checkEarthShell("g", "k", inShell, planet, inGood, "Earth: Test");
  if (failures.length !== s0) {
    notes.push("the check failed a hover printed from its served \"in\"");
  }
  const s1 = failures.length;
  checkEarthShell("g", "k", inShell, planet,
                  inGood.replace("0.0000430", "0.0000429"), "Earth: Test");
  if (failures.length === s1) {
    notes.push("the check passed an AU not printed from the served \"in\"");
  }
  failures.length = s0;
  hoversExamined -= 2;
  examinedNames.pop(); examinedNames.pop();
  if (GalleryFeatures._auTie(8.165e-06, 4) !== true ||
      GalleryFeatures._auTie(8.166e-06, 4) !== false ||
      servedAuText({ value: 8.165e-06, figures: 4 }) !== "0.000008165 AU") {
    notes.push("the page and this check do not agree on a served AU tie");
  }
  failures.length = p0;
  examinedNames.length = n0;
  numbersExamined = counted;
  return notes;
}

// ----------------------------------------------------------------- run

console.log("=== L-342: the figures a hover shows ===\n");

const selfNotes = selfTest();
if (selfNotes.length) {
  selfNotes.forEach(function (n) { fail("SELF-TEST: " + n); });
  console.log("SELF-TEST: " + selfNotes.length + " fault(s) -- this check " +
              "cannot be trusted to grade anything else.\n");
} else {
  console.log("Self-test: the rules and the graders go red on demand " +
              "(21 ways).\n");
}

// The served cache is what the browser fetches, so it is what is graded.
const earthCacheFeatures = cacheFeatures("earth");
const earthConfigFeatures = configFeatures("earth");
if (!earthCacheFeatures) {
  fail("data/solar-system/coverage_index.json serves no features for earth");
}

const earthBuilt = hoversOf("earth", earthCacheFeatures, EARTH_OPTS);
earthBuilt.warnings.forEach(function (w) {
  fail("earth: the renderers reported " + w);
});

// The cache and the config must build the same hovers, in EVERY room.
// When they do not, the config moved and the cache was not rebuilt.
// Earth alone would have left a Sun hover free to change in the config
// and say nothing here (found by this check's own failure drill,
// 2026-09-20).
const bothKeys = {};
let drifted = 0;
["sun", "earth", "jupiter", "saturn"].forEach(function (slug) {
  const fromCache = cacheFeatures(slug);
  const fromConfig = configFeatures(slug);
  if (!fromCache || !fromConfig) { return; }
  const opts = (slug === "earth") ? EARTH_OPTS
             : (slug === "sun") ? SUN_OPTS : {};
  const a = (slug === "earth") ? earthBuilt.hovers
          : hoversOf(slug, fromCache, opts).hovers;
  const b = hoversOf(slug, fromConfig, opts).hovers;
  const keys = {};
  Object.keys(a).forEach(function (k) { keys[k] = true; });
  Object.keys(b).forEach(function (k) { keys[k] = true; });
  Object.keys(keys).sort().forEach(function (k) {
    bothKeys[slug + "/" + k] = true;
    if (a[k] !== b[k]) {
      drifted += 1;
      fail("the served cache and data/objects_config.json build different " +
           "hovers for \"" + slug + "/" + k + "\". Run the cache builder, " +
           "then commit the config and the cache together.");
    }
  });
});

const seen = checkEarth(earthCacheFeatures, earthBuilt.hovers);
const linesGraded = checkLines(earthBuilt.hovers, ACCEPTANCE_LINES)
  .concat(checkLines(hoversOf("sun", cacheFeatures("sun"), SUN_OPTS).hovers,
                     SUN_LINES));

// Everything whose numbers carry no count must not move by one byte.
const unchanged = {};
["sun", "jupiter", "saturn"].forEach(function (slug) {
  const f = cacheFeatures(slug);
  if (!f) return;
  const built = hoversOf(slug, f, slug === "sun" ? SUN_OPTS : {});
  Object.keys(built.hovers).forEach(function (g) {
    unchanged[slug + "/" + g] = built.hovers[g];
  });
});
Object.keys(earthBuilt.hovers).forEach(function (g) {
  if (!seen[g]) { unchanged["earth/" + g] = earthBuilt.hovers[g]; }
});
const shellGroups = {};
Object.keys(earthBuilt.hovers).forEach(function (g) {
  shellGroups[g.split("#")[0]] = true;
});
const frame = sceneHovers(shellGroups);
Object.keys(frame).forEach(function (g) {
  unchanged["scene/" + g] = frame[g];
});

if (process.argv.indexOf("--record") >= 0) {
  fs.writeFileSync(FIXTURE, JSON.stringify(unchanged, null, 1) + "\n");
  console.log("Recorded " + Object.keys(unchanged).length +
              " unchanged hover(s) to " + path.basename(FIXTURE));
  process.exit(0);
}

let fixtureCompared = 0;
if (!fs.existsSync(FIXTURE)) {
  fail("the fixture " + path.basename(FIXTURE) + " is missing, so nothing " +
       "held the count-less hovers still");
} else {
  const fixture = readJson(FIXTURE);
  Object.keys(fixture).forEach(function (k) {
    if (!(k in unchanged)) {
      fail("the fixture holds \"" + k + "\" and this run built no such hover");
    }
  });
  Object.keys(unchanged).sort().forEach(function (k) {
    if (!(k in fixture)) {
      fail("\"" + k + "\" was built and the fixture does not hold it, so " +
           "nothing says whether it changed");
      return;
    }
    fixtureCompared += 1;
    numbersExamined += numbersIn(unchanged[k]).length;
    if (fixture[k] !== unchanged[k]) {
      fail("\"" + k + "\" carries no declared count and its hover changed.\n" +
           "      was: " + fixture[k].slice(0, 120) + "\n" +
           "      now: " + unchanged[k].slice(0, 120));
    }
  });
}

// ------------------------------------------------------------- report

console.log("Read the served cache data/solar-system/coverage_index.json, " +
            "and\nthe config beside it, and built every hover both give.\n");
console.log("Examined " + (hoversExamined + fixtureCompared) + " hover(s) and "
            + numbersExamined + " number(s).");
console.log("  " + hoversExamined + " Earth hover(s) graded against the " +
            "figure rules and the\n  manifest's acceptance table:");
examinedNames.sort().forEach(function (n) { console.log("      " + n); });
console.log("  " + linesGraded.length + " hover(s) graded line by line " +
            "against the approved C2 wording:");
linesGraded.slice().sort().forEach(function (n) {
  console.log("      " + n);
});
console.log("  " + fixtureCompared + " hover(s) held byte for byte " +
            "against the fixture recorded at\n  gallery " + FIXTURE_AT +
            ", the hovers graded by line among them.");
console.log("  " + tiesSeen.length + " served AU printed in full because " +
            "three figures would round a tie" +
            (tiesSeen.length ? ": " + tiesSeen.sort().join(", ") : "") + ".");
console.log("  " + Object.keys(bothKeys).length + " hover(s) compared " +
            "between the cache and the config, in every room" +
            (drifted ? " (" + drifted + " differ)" : " (all agree)") + ".\n");

if (failures.length) {
  console.log("Findings:");
  failures.forEach(function (f) { console.log("   -- " + f); });
  console.log("FAIL: " + failures.length +
              " finding(s); the lines above name every one.");
  process.exit(1);
}
console.log("=== PASS: " + (hoversExamined + fixtureCompared) +
            " hover(s) and " + numbersExamined + " number(s) examined; " +
            hoversExamined + " graded, " + linesGraded.length +
            " graded by line, " + fixtureCompared +
            " held to the fixture ===");
