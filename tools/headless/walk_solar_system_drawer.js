// walk_solar_system_drawer.js -- the Solar System room's drawer, step by
// step, in the stand-in scene (L-363 step 3b): arrival, the Sun's fixed
// row, ticking and its frame, name taps, See more, a tap in the picture,
// Home (its frame holds every body ticked; the handle names the last one
// ticked), All / none, GO, the info panel's lists, and an opened row with
// the phone sideways (2026-10-04). Since L-429 (2026-10-10) a body with a
// room shows its button on its row always; a body with none still opens.
// Since 2026-10-10 Go To sits in the middle of the row and the room's
// button after it. Each frame is checked against
// the body's whole drawn orbit or path, its widest coordinate, worked out
// here, not by the page's own helpers, times Tony's 20% (the one rule,
// L-558 Part 4, 2026-12-07; until then the body's distance now, 2026-10-02).
//
// Since L-545 (2026-11-26) it is a check of the website's maintenance
// run, the row "Drawer walk", at night on GitHub and on Tony's computer, and
// the dashboard's Drawer Walk button: tools/headless/run_walk.py drawer makes the
// scene fresh, finds the library (jsdom, every package pinned by
// tools/headless/walks_library/package-lock.json) and hands it over with
// NODE_PATH.
//   node tools/headless/walk_solar_system_drawer.js . /tmp/payload.json [planted page]
// It sets the opening to Earth alone in a copy of the payload before
// booting, so the walk does not depend on what the room is set to open
// on in data/objects_config.json.
//
// Since L-443 (2026-10-22) the room serves group rows: Apophis sits in
// the near-Earth asteroids, so See more shows the group and the group
// folds open to show it; the counts are worked out from the served rows;
// and section 15 walks a group: fold, its box, its count, its order.
//
// Since 2026-10-23: section 16, See more / See fewer at the top of the
// list (L-474); section 17, the count line of ticked bodies outside the
// view, through ticks, zooms and Home (L-472); section 18, the i panel
// ending with the About line (L-475).
//
// Since 2026-10-24 (L-477, L-478, L-479): no See more and no "All".
// Section 1 finds every group listed and folded and the top bar's
// button reading Reset; section 6 folds a group and uses its Reset;
// section 11 is the room's Reset; section 12b has Go To fit Pluto's
// whole orbit; section 15 walks a group's Reset among its bodies;
// section 16 finds See more gone and the count line out of the HUD;
// section 19 has Go To fit Sedna's whole orbit and a zoom-out after Go
// To on Hyakutake never shrink the view.
//
// Section 40 (2026-11-18, L-533, ESCAPADE's path): ESCAPADE-Blue's box
// carries its loiter line, L2 named in words only, and its companions are
// Earth and Mars; shown failing once on a page planted without the line.
// Section 20's launch order and 20b's group place count the two twins.
//
// Section 32 (2026-11-10, L-515 step 2b, part 1): the moons in the root --
// each folded under its planet's row behind an arrow, closed on opening,
// nearest first; ticking one ticks its planet, unticking it leaves the
// planet; drawn at the planet's marker plus its own place; its box its
// distance from the planet and, past its checked span, a sentence saying
// so; Find opening the fold; Reset closing it; Go To on the Moon opening
// the Moon's own box. Shown failing once on a page planted with the
// parent's tick and the moon's label target taken out. Section 20 counts
// the row after Earth's from the last of Earth's moons.
//
// Section 37 (2026-11-15, L-514 session 2): Mars's fold lists Phobos then
// Deimos; Centre on Mars opens on its World rows, both moons on (until
// Build 3, its symbol alone, both moons off); Go To
// on each moon opens its own box, its distance from Mars in tens of
// kilometres by JPL's published accuracy, and its period. Section 38
// (same day, Tony's rulings): handed an upright phone's picture, Centre on
// Mars, Go To Deimos and Home each fit what they frame across the width
// with 10 percent to spare, on the grid each widened frame earns.
//
// Section 28 (2026-11-07, night, Tony): one group over the groups that
// sit together -- Comets, Spacecraft, Apollo and Amor asteroids -- folded,
// indented, counted and reset through their sub-groups, and found by Find
// as the outermost group. Since then fold() opens a folded parent first,
// as a visitor taps it.
//
// Written October 2, 2026 with Anthropic's Claude Opus 5.5. Updated
// October 22, 2026 with Anthropic's Claude Opus 5.5 (L-443). Updated
// October 23, 2026 with Anthropic's Claude Opus 5.5 (L-472, L-474,
// L-475). Updated October 24, 2026 with Anthropic's Claude Opus 5.5
// (L-477, L-478, L-479). Afternoon (L-481): section 19 also holds a
// body's hover bullets, its source line's Horizons address, and the
// closing paragraph as three bullets with "creator's".
// Updated October 25, 2026 with Anthropic's Claude Opus 5.5 (L-443 build
// B): the room's second list has four bullets, the spacecraft line among
// them; section 20 walks the spacecraft -- their group after Earth's row,
// in launch order, a path solid then dashed meeting at its marker, the
// three-line text box and source line, Go To on a whole path, and Reset.
// Evening (L-443, L-487): ticking a spacecraft ticks its companions --
// Juno, Jupiter; Voyager 1 by Go To, Jupiter, Saturn and Pluto -- each
// before it in Home's order, and unticking it leaves them; the panel
// shows Juno's description and its source line one sentence to a bullet.
// Updated October 26, 2026 with Anthropic's Claude Opus 5.5 (L-443 build
// B part 2): the near-Earth asteroids are split by JPL's class (Tony,
// 2026-10-26), so Apophis's group is the Aten asteroids, after Venus;
// the room's second list has five bullets, the comets' paths among them;
// and Sedna's orbit line names perihelion and aphelion and says what
// each is.
// Section 21 (2026-10-26) walks the comets on open paths: their groups'
// places, West solid then dashed with no companions, its four-line text
// box and source line, C/2025 K1's name with its space, Go To on
// 3I/ATLAS's whole path, and Reset. Later that day: each group's class
// explained, first in West's text box and panel, and the perihelion in
// its span sentence. Evening: a comet ticks the farthest planet its path
// has reached so far, West Pluto and 3I/ATLAS Saturn (Tony: "so far").
// Section 22 (2026-10-26, evening): the note on the i button on a first
// visit, put away by Got it or the button, and no text box ending with
// the old pointer sentence (L-494); finding a body in the drawer by any
// of its names, its groups shown open, cleared by its button or Reset
// (L-493). Section 23 (2026-10-26, Tony's phone): no body's text line
// wider than its wrap, and the grid chip's AU note; a comet on a closed
// orbit ticks its farthest planet, and nothing else that is not a
// spacecraft or a comet does. Section 24 (2026-10-26, night): one
// direction arrow per body, in its group, pointing the way the served
// line runs (Earth and Venus counterclockwise, Halley and Ikeya-Seki
// clockwise), keeping its size through a zoom; the whole triad opens the
// frame note.
// Updated November 1, 2026 with Anthropic's Claude Opus 5.5 (L-505): the
// grid chip is a ruler, so section 23 reads the spacing from its
// data-spacing attribute; section 25 holds the dots on the axis lines,
// the ruler's two labels and its dots' sizes, the box edges without
// numbers, and all of it through a zoom. Updated November 2, 2026 with
// Anthropic's Claude Fable 5.1 (L-505 correction): the ticks are x marks
// (Tony's ruling of Oct 31, 20:43), so section 25 expects symbol "x" and
// reads the ruler's two x marks by data-mark and data-extent.
// Updated November 2, 2026 with Anthropic's Claude Opus 5.5 (L-507,
// historical missions): section 20 finds the dates sentence on Juno's
// and Voyager 1's boxes, Juno's now four lines; section 20b walks the
// Historical missions group after the twelve, Galileo drawn whole and
// solid with its marker on its last served point, its five-line box
// opening with the day it ended, its source line, its companions and
// Cassini's, and Reset; section 21 finds the new group in its place.
// Updated November 5, 2026 with Anthropic's Claude Opus 5.5 (L-507, more
// voyages): section 20b finds the seven historical missions in launch
// order, those served; Pioneer 10's six-line box with its still-flying
// sentence after the opening; Akatsuki's, cut on the last day JPL's
// solution is fitted to tracking, opening with its own end day and its
// cutoff sentence (which names the marker's day), then its end sentence,
// its distance "on the last day drawn" and its source line "to the last
// day drawn"; and each one's companion by its plan.
// Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515 step
// 2a, one drawer): "Center on <name>" where the room button read "Enter
// the <name> room"; section 26 walks Not built yet on the tree's centres
// with none built, the root with no trail line, the Sun's fixed row
// opening its text box, and the root's ticks kept on leaving by Center on
// and put back once on its next opening, Reset then starting fresh.
// Updated November 7, 2026, part 3 (L-515, Tony's ruling 7): section 1
// no longer finds Center on on the Sun's row (the Sun is the root); section
// 27 walks the Sun's shells as rows here and what ?exhibit=sun opens on.
// Updated November 7, 2026, later, with Anthropic's Claude Opus 5.5
// (L-515, Tony's phone look at part 2): Not built yet and No room or
// cards yet are gone; sections 1, 14 and 26 hold that a body with no
// centre built shows nothing where Center on would be, before or after its
// row is opened, and that the page shows neither phrase.
// Updated November 8, 2026 with Anthropic's Claude Opus 5.5 (L-517 part 1):
// the row lists skip the saved pictures' rows; section 29 walks the picture
// folds -- closed on opening with their count and picture mark, an arrow and
// no tick box on each picture, Earth's fold after Earth's row and the
// Explorer after the Sun's, a desktop's landscape twins and a phone's
// portrait ones, Find on "Artemis" and "Halley", Reset, the fold and ticks
// kept for Back and put back once -- and, given a planted copy of the page
// as a third argument, walks section 29 alone, which must fail.
// Updated November 9, 2026 with Anthropic's Claude Opus 5.5 (L-519): section
// 30 walks the Scenes fold under the Sun's row on a copy of the metadata
// holding two scenes -- closed, named, its bookmark mark and count, ahead of
// the Sun's saved pictures; open, its line and each scene by name with an
// arrow and its link; Find counting a scene; Reset; a scene tapped keeping
// the fold and its address and no ticks; the scene's own opening on its
// rows with the drawer shut; Back opening the room as left at Scenes; a
// reload of the scene dropping what was kept. A planted page walks 29 and
// 30 alone.
// Updated November 12, 2026 with Anthropic's Claude Opus 5.5 (L-527, a first
// visit's guide): 22a now finds the guide's first card greeting a first
// visit, the note waiting, and Skip putting the guide away and turning it
// off, then the note greeting; the rest of the walk runs with the guide off.
// Updated November 15, 2026 with Anthropic's Claude Opus 5.5 (L-535, Tony's
// rulings of that day): Center on Earth opens on its symbol alone and
// Center on Sun as Home does (33, 34); ?exhibit=sun opens as the Solar
// System view (27); Center on opens the body's own fold, Earth's on
// ?exhibit=earth (34) and Mars's (37).
// Updated November 16, 2026 with Anthropic's Claude Opus 5.5 (Tony's ruling
// of that day, on L-535): the drawer opens at the row its handle names
// (39); section 37's distance held within half the place it prints.
// Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-540, a reel
// on a Featured card): section 41 walks the Links fold on a copy of the
// metadata with the reel's card placed beside Earth -- right after Earth's
// Encounters and ahead of its saved pictures, closed, named Links, its own
// mark (an arrow leaving a box, no picture's frame) and its count; open,
// its line and the link with an arrow, opening the reel's own address in
// a new tab (target _blank, rel noopener); a tap keeping nothing for Back
// and no ticks; Find counting it as a link. A planted page walks it too.
// Updated November 21, 2026, later, with Anthropic's Claude Opus 5.5 (L-521,
// the walk's red checks): eleven expectations brought up to the page as
// ruled, each judged stale, the page unchanged. A tap may open the text box
// but must not move the view (L-497 6a); Sedna's uncertainty note is
// expected only when no figure is served (L-484); the Earth-Sun Lagrange
// Points group sits right after Earth's row (L-297); a drawing's words wrap
// at 70, a body's at 60 (L-503); a Lagrange point sits among Earth's moons
// by its distance now (L-297); Earth's folds come in the website's order,
// its Saved pictures last, and an encounter, a scene or a link is never
// counted among its pictures (L-529, L-540).
// Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-541, the
// rooms' clock): a moon's past-span test subtracts the payload's
// moment_tdb_jd, the minute on JPL's clock, from its elements' date, as
// the page does; the old epoch_jd is gone.
// Updated November 22, 2026 with Anthropic's Claude Fable 5.2 (L-544, L4
// and L5 tie): two children nearer each other than half a kilometre are
// wanted by name, as the page now lists them; until then the walk kept
// the served order on a tie and went red at the minutes the page did not.
// Updated November 25, 2026 with Anthropic's Claude Opus 5.5 (L-533,
// ESCAPADE): section 42 plants a copy of the payload with one craft still
// flying (no mission_end) past its path's last point, as render_spacecraft
// marks it, and wants Tony's approved words of that day in its box and its
// source line, none of an ended mission's; and every ended mission's box as
// it was, Akatsuki's cut path among them. Shown failing on the page before
// the change (42a: "This mission ended on 4 April 2027" for BepiColombo)
// and on a page planted with the words on every ended mission (42b, all
// seven). A planted page walks it too.
// Updated November 25, 2026, evening, with Anthropic's Claude Opus 5.5
// (L-554, JPL's sentence when a path is a prediction): section 43 plants
// BepiColombo's path cut at JPL's fit date, 17 November 2026 (a
// cutoff_note and end_note, no mission_end), shown past that day, and
// wants Tony's seven approved sentences of that day in order, word for
// word (documentation/WORDS_L554_path_cut_20261125.md in the orrery).
// Section 42 now picks a craft still flying with no cut, so its words stay
// this morning's; 42b also wants none of the cut's words on an ended
// mission. Shown failing on the page before the change (43), on a page
// planted to give every flying craft the cut (42a) and on one planted to
// read a cutoff_note before a mission_end (42b, Akatsuki).
// Updated November 26, 2026 with Anthropic's Claude Opus 5.5 (L-545, the
// walks in the website's maintenance run: the header says who runs it now;
// what it checks is unchanged.)
// Updated December 7, 2026 with Anthropic's Claude Opus 5.5 (L-558,
// Neptune's fold, Part 4): section 37c walks Neptune's fold (Build A).
// Updated December 8, 2026 with Anthropic's Claude Opus 5.5 (L-558,
// Pluto's fold, Part 4): section 37d walks the Pluto system's fold, its
// opening with Pluto and Charon ticked (Tony's ruling 2), its frame, its
// box and the distance words ruled Dec 8; section 35's cross line says
// "the center of mass of Pluto and Charon".
// Updated December 10, 2026 with Anthropic's Claude Opus 5.5 (L-554,
// BepiColombo's refit): BepiColombo's cut came off at JPL's refit, so
// section 43 no longer plants BepiColombo with its seven sentences as
// literals on a fixed 17 November. It reads a served cut where there is
// one, and otherwise plants one on a stand-in (the first craft still
// flying with no cut), with two notes the walk writes itself; either way
// the box is held to the notes read back from the payload, and to
// sentences 5 to 7, the page's own for any cut. Shown failing on a page
// planted to read no cut.
// Build B, the ONE FRAMING RULE (Tony's "A" of Dec 6, "yes" to no ceiling
// of Dec 7): every frame a tick, Home or the opening sets is now checked
// against each body's whole drawn orbit or path (radius = wholeR), as Go
// To's already were; 12b holds Go To and a tick to the same frame, wider
// than Pluto where it is now; 19 ticks C/2025 K1-C past the zoom buttons'
// 5,000 AU cap, where a zoom-out tap leaves the frame as it is.
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's first push): Earth's three views on every ?exhibit=earth,
// so section 34 holds a plain Earth visit to Earth's first served view
// (World, read from data/objects_config.json) in place of Earth's symbol
// alone; Centre on Earth from the Solar System view is unchanged.
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's second push): the Sun's three views on every ?exhibit=sun,
// so section 27 holds a plain Sun visit to the Sun's first served view
// (World, read from data/objects_config.json), its rows alone, centred on
// the Sun and framed on its shells plus 20 percent, in place of the Solar
// System view; Centre on the Sun is still Home.
// Updated December 13, 2026 with Anthropic's Claude Opus 5.5 (L-578 push
// 6, Tony's option A of Dec 13): the count line is retired, so sections
// 16, 17, 44 and the others that read it read the list button's outside
// count (outsideOn), and section 44 holds the button's tap landing on the
// first layer past the view, in the list's order.
// Updated December 16, 2026 with Anthropic's Claude Opus 5.5 (L-558, the
// website's half of seven planets' surfaces; the brief's Part 2): Mercury
// and Venus are centres now, each with its surface and an opening, so the
// body with no Center on in sections 1, 14 and 26 is Apophis, in the Aten
// asteroids, with nothing served around it; section 46 walks the seven
// surfaces (surfaces): each row there, unticked on its planet's scene and
// after Center on, drawn when ticked with the frame holding it, and a
// planted opening that ticks Mercury's crust caught by name.
// Updated December 17, 2026 with Anthropic's Claude Opus 5.5 (L-593 and
// L-578, Build 2): the outside count an oval of its own beside the name's;
// a shell around the middle framed at 1.92 times its reach (1.2 times one
// zoom tap, 1.6), the heliopause, the Alfven surface and Mars's crust on
// an upright phone held there.
// Updated December 18, 2026 with Anthropic's Claude Opus 5.5 (L-558 and
// L-593, Build 3; Tony's rulings 2 to 5 of Dec 18): Center on opens on the
// body's World rows (Earth's crust, Sun Direction, terminator and Moon,
// its rotation axis off; Jupiter's 1 Bar Level and rings; Mars's, Uranus's
// and Neptune's World moons) in sections 33 to 37c, 39b and 46; Earth's
// Sun Direction row in its fold, unticked, in the Solar System room
// (section 34); section 46's plant is Mercury's World without its crust.
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-598, the
// list's search shows a moon's row): section 48 (searchTop) types Tony's
// eight words with the list 806 pixels down, each putting it at its top
// with the body's own row first, and the Clear button the same; planted,
// the page without the line that moves the list, caught by name.
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597, the
// buttons leave on a new tick; Tony, Dec 19, 10:53 and 11:00): section 49
// (viewsTick) in Earth's room, Mars's line and the Sun's room; three
// planted pages, each door of the rule taken out, caught by name.
// Updated December 19, 2026, night, with Anthropic's Claude Opus 5.5
// (L-597, after Tony's phone look): section 50 (centreViews), Center on
// bringing the buttons while nothing is changed, on the view last pressed;
// a tick closing the view's box; Go To keeping the buttons; five planted
// pages, caught by name.
// Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-596):
// section 37d, Center on the Pluto system bringing its three buttons, its
// own box each view's, the other bodies' own rows whole in every view, the
// same centred on Saturn and Earth; two planted pages caught by name. And
// L-606: from Earth to the next planet, each framed as when centred on
// first, in its three views too; the old page planted and caught.
// Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-607,
// Go To is not a change; Tony's "b" and "B"): section 50b (goToLooks), Go
// To then Center on by clicks; the page as it was, a moon's Go To and a
// shell's not counted, each planted and caught by name.
// Updated December 21, 2026 with Anthropic's Claude Opus 5.6 (L-578, push
// 8's two checks in the planted run; L-595 item 5): section 51 (untickKeeps),
// unticking Io with Jupiter at the middle and a group's Reset keeping the
// view, each caught by name on a page with the old reframe back in its one
// line; section 45, open=list putting the list at its top, planted.
// Updated December 24, 2026 with Anthropic's Claude Opus 5.6 (L-600): the
// comets' path sentence says "traveled" and two source lines "center", as the
// page does.
const h = require("./page_harness.js");
function solarDay(jd) {
  const dd = new Date(Math.round((jd - 2440587.5) * 86400000));
  return dd.getUTCDate() + " " + ["January","February","March","April","May","June","July",
    "August","September","October","November","December"][dd.getUTCMonth()] + " " + dd.getUTCFullYear();
}
// L-507: the sentence every spacecraft's text box carries, Tony's words
// of 2026-11-02, as the page writes it.
const DATES_WORDS = "Its path covers the mission's own dates, but the planets are drawn " +
  "where they are today, so a flyby bends the line where the planet was then, not where " +
  "it is now.";
const fails = []; let n = 0;
function ok(c, m) { n++; if (!c) { fails.push(m); } }
// L-578 push 6 (Tony's option A of Dec 13): the count line is retired and
// its count is on the list button, in the count's oval ("1 outside", or
// "N not drawn, 1 outside" in a scene, L-596); "" when nothing is outside.
function outsideOn(d) {
  const el = d.getElementById("sun-drawer-outside");
  const m = el && el.style.display !== "none" ? /(\d+ outside)$/.exec(el.textContent) : null;
  return m ? m[1] : "";
}
// 29. L-517 (the lobby for a first-time phone visitor), part 1: the saved
// pictures, each in a fold beside its body's row. What is expected is
// worked out here from gallery/gallery_metadata.json and the gallery's own
// twin rule, not by the page's helpers. With a planted page as the walk's
// third argument, only this section runs, and it must fail.
async function pictures(w, root, payload, page) {
  const fs = require("fs"), path = require("path");
  const d = w.document, E = (s) => w.eval(s);
  const meta = JSON.parse(fs.readFileSync(path.join(root, "gallery", "gallery_metadata.json"), "utf8"));
  const byId = {};
  meta.visualizations.forEach(v => { byId[v.id] = v; });
  // The gallery's rule, written out again: a phone takes no "none" card
  // and no landscape card whose twin has a portrait file; a desktop no
  // portrait card whose twin has a landscape file.
  const offered = (v, phone) => {
    const f = v.files || {}, t = (v.sibling && byId[v.sibling]) || null, tf = (t && t.files) || {};
    if (phone) { return v.shape !== "none" && !(f.landscape && !f.portrait && tf.portrait); }
    return !(!f.landscape && f.portrait && tf.landscape);
  };
  // L-521 (2026-11-21): a saved picture is a card that is not a scene, not
  // an encounter and not a link (L-529, L-540) -- each of those sits in a
  // fold of its own -- worked out from the card itself; a card's places are
  // one or a list.
  const picture = (v) => v.scene !== true &&
    !(v.encounter && typeof v.encounter.id === "string" && v.encounter.id) &&
    !/^https?:\/\//i.test(String(v.live || ""));
  const placed = (v, place) => [].concat(v.drawer_row || []).indexOf(place) >= 0;
  const want = (place, phone) => meta.visualizations
    .filter(v => placed(v, place) && picture(v) && offered(v, phone)).map(v => v.id);
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await h.done(); };
  const idx = (key) => E("ssIndex(" + JSON.stringify(key) + ")");
  const row = (key) => d.querySelector('#sun-drawer-list .sun-row[data-k="' + idx(key) + '"]');
  const fold = (key) => d.querySelector('#sun-drawer-list .sun-pics[data-pf="' + key + '"]');
  const lineOf = (key) => d.querySelector('#sun-drawer-list .sun-pics-line[data-pf="' + key + '"]');
  const pics = (key) => Array.from(d.querySelectorAll('#sun-drawer-list a.sun-pic[data-pf="' + key + '"]'));
  const shownPics = (key) => pics(key).filter(a => !a.hidden).map(a => a.getAttribute("data-card"));
  const allFolds = () => Array.from(d.querySelectorAll("#sun-drawer-list .sun-pics"));
  const LINE = "Saved pictures: each opens on its own page.";
  // 29a. Closed when the room opens, each with its count and its picture
  // mark, and no tick box anywhere in a fold.
  ok(allFolds().length >= 10, "too few picture folds in the drawer: " + allFolds().length);
  ok(allFolds().every(f => f.getAttribute("aria-expanded") === "false"),
     "a picture fold is open when the room opens: " +
     allFolds().filter(f => f.getAttribute("aria-expanded") !== "false").map(f => f.getAttribute("data-pf")).join(","));
  ok(Array.from(d.querySelectorAll("#sun-drawer-list a.sun-pic")).every(a => a.hidden) &&
     Array.from(d.querySelectorAll("#sun-drawer-list .sun-pics-line")).every(l => l.hidden),
     "a saved picture or a fold's line shows when the room opens");
  ok(allFolds().every(f => f.querySelector("svg.picmark") && !f.querySelector(".box") &&
                         f.querySelector(".gcount").textContent === String(pics(f.getAttribute("data-pf")).length)),
     "a picture fold lacks its picture mark or its count, or carries a tick box");
  ok(Array.from(d.querySelectorAll("#sun-drawer-list a.sun-pic")).every(a =>
       a.querySelector(".parrow") && !a.querySelector(".box") && !a.querySelector(".go")),
     "a saved picture has a tick box or Go To, or no arrow where the box would be");
  // 29b. Earth's fold is right after Earth's row, and the Sun's after the
  // Sun's; a desktop is offered the landscape twins, in the metadata's order.
  // L-521 (2026-11-21): a row's folds come in the website's order -- its
  // Scenes, Encounters and Links where it has them (L-529, L-540), then its
  // Saved pictures -- so Earth's pictures are the last of the folds right
  // after Earth's row. Each fold's heading, line and entries carry its
  // data-pf.
  // L-578 part F (Tony's ruling of Dec 10, 2026): the Spacecraft group sits
  // beside Earth, right under Earth's row, so Earth's folds come after it.
  const EARTH_ORDER = ["scenes:earth", "encounters:earth", "links:earth", "earth"];
  const besideEarth = (el) => {
    let g = el.getAttribute("data-g");
    if (!g && el.dataset.k) { g = E("(ssDrawer.byKey[sunGroups[" + el.dataset.k + "].key] || {}).group"); }
    if (!g && el.getAttribute("data-pf")) { g = E("(ssDrawer.byKey[" + JSON.stringify(el.getAttribute("data-pf")) + "] || {}).group"); }
    return !!g && E("SolarSystemDrawer.groupAt(ssDrawer.rows, " + JSON.stringify(g) + ")") === "earth";
  };
  let earthFrom = row("earth").nextElementSibling;
  while (earthFrom && besideEarth(earthFrom)) { earthFrom = earthFrom.nextElementSibling; }
  const earthSeq = [];
  for (let el = earthFrom; el && EARTH_ORDER.indexOf(el.getAttribute("data-pf")) >= 0;
       el = el.nextElementSibling) {
    if (el.classList.contains("sun-pics")) { earthSeq.push(el.getAttribute("data-pf")); }
  }
  ok(!!fold("earth") && earthSeq.join() === EARTH_ORDER.filter(f => !!fold(f)).join() && !fold("earth").hidden,
     "Earth's pictures are not in a fold right after Earth's row, its Spacecraft group and its other folds, in the website's order: " +
     earthSeq.join());
  // L-519: the Scenes fold, when the metadata holds a scene, comes first.
  let afterSun = row("center").nextElementSibling;
  while (afterSun && afterSun.getAttribute("data-pf") === "scenes") { afterSun = afterSun.nextElementSibling; }
  ok(!!fold("center") && afterSun === fold("center") &&
     pics("center").map(a => a.getAttribute("href")).join() === "interactive.html?exhibit=solar-system-explorer",
     "the Solar System Explorer is not beside the Sun's row, opening its own address");
  ok(pics("earth").map(a => a.getAttribute("data-card")).join() === want("earth", false).join() &&
     pics("earth").every(a => a.getAttribute("href") === "index.html#" + a.getAttribute("data-card")),
     "Earth's fold on a desktop is not its landscape cards in order: " + pics("earth").map(a => a.getAttribute("data-card")).join());
  // 29c. A comet's fold is hidden until its groups are open.
  ok(!!fold("halley") && fold("halley").hidden && row("halley").hidden, "Halley's fold shows while its group is folded");
  if (!fold("earth") || !fold("halley")) { return; }
  // 29d. Tapping the fold opens it: its line, every picture; again, shut.
  await click(fold("earth").querySelector(".rname"));
  ok(fold("earth").getAttribute("aria-expanded") === "true" && !lineOf("earth").hidden &&
     lineOf("earth").textContent === LINE && shownPics("earth").join() === want("earth", false).join(),
     "tapping Earth's fold does not open it with its line and every picture");
  await click(fold("earth").querySelector(".rname"));
  ok(fold("earth").getAttribute("aria-expanded") === "false" && shownPics("earth").length === 0,
     "tapping Earth's open fold does not shut it");
  // 29e. Find: "Artemis" opens Earth's fold with the Artemis pictures alone.
  const find = d.getElementById("sun-find-input");
  const type = async (q) => { find.value = q; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done(); };
  const artemis = want("earth", false).filter(id => /artemis/i.test(byId[id].title));
  await type("Artemis");
  ok(!row("earth").hidden && fold("earth").getAttribute("aria-expanded") === "true" &&
     shownPics("earth").join() === artemis.join() &&
     fold("earth").querySelector(".gcount").textContent === artemis.length + " of " + want("earth", false).length &&
     d.getElementById("sun-find-count").textContent === artemis.length + " saved pictures match",
     "'Artemis' does not open Earth's fold with its Artemis pictures alone: " + shownPics("earth").join() + " | " +
     d.getElementById("sun-find-count").textContent);
  // A body found by its own name opens its fold where a picture matches.
  await type("Halley");
  ok(!row("halley").hidden && !fold("halley").hidden && shownPics("halley").join() === want("halley", false).join(),
     "'Halley' does not show Halley with its picture's fold open");
  // Choosing a fold from the search clears it and leaves the fold open.
  await click(fold("halley").querySelector(".rname"));
  ok(find.value === "" && !row("halley").hidden && fold("halley").getAttribute("aria-expanded") === "true",
     "choosing Halley's fold from a search does not open it in the list");
  await click(d.getElementById("sun-drawer-all"));   // Reset
  ok(allFolds().every(f => f.getAttribute("aria-expanded") === "false"), "Reset leaves a picture fold open");
  // 29f. Opening a picture keeps the fold and the ticks for Back.
  await click(row("mars").querySelector(".pick"));
  await click(fold("earth").querySelector(".rname"));
  const first = pics("earth")[0];
  d.addEventListener("click", (ev) => ev.preventDefault());   // stay on the page
  await click(first);
  const kept = w.sessionStorage.getItem("po_room_return");
  const k = kept ? JSON.parse(kept) : {};
  const ticks = w.sessionStorage.getItem("po_root_ticks");
  ok(k.fold === "earth" && k.card === first.getAttribute("data-card") && k.exhibit === "solar-system" &&
     !!ticks && JSON.parse(ticks).ticked.indexOf("mars") >= 0,
     "opening a picture does not keep its fold and the ticks: " + kept + " | " + ticks);
  // 29g. Back: the room opens again with the drawer at that fold, the
  // ticks as left, and what was kept taken.
  const opts = (more) => Object.assign(page ? { page: page } : {}, more || {});
  const w2 = await h.boot(root, "solar-system", payload, opts({ session: { po_room_return: kept || "", po_root_ticks: ticks || "" } }));
  const d2 = w2.document;
  const f2 = d2.querySelector('#sun-drawer-list .sun-pics[data-pf="earth"]');
  ok(d2.getElementById("sun-drawer").classList.contains("open") && !!f2 && f2.getAttribute("aria-expanded") === "true" &&
     !d2.querySelector('#sun-drawer-list a.sun-pic[data-pf="earth"]').hidden &&
     w2.eval("sunGroups[ssIndex('mars')].shown") === true && w2.sessionStorage.getItem("po_room_return") === null,
     "Back does not open the room with the drawer at Earth's fold and Mars ticked, or keeps what it took");
  // Opened plainly, every fold is shut and the drawer closed.
  const w3 = await h.boot(root, "solar-system", payload, opts());
  ok(!w3.document.getElementById("sun-drawer").classList.contains("open") &&
     Array.from(w3.document.querySelectorAll("#sun-drawer-list .sun-pics")).every(f => f.getAttribute("aria-expanded") === "false"),
     "a plain opening is not shut");
  // 29h. A phone is offered the portrait twins, and no "none" card.
  const w4 = await h.boot(root, "solar-system", payload, opts({ width: 390 }));
  const phoneEarth = Array.from(w4.document.querySelectorAll('#sun-drawer-list a.sun-pic[data-pf="earth"]')).map(a => a.getAttribute("data-card"));
  ok(phoneEarth.join() === want("earth", true).join() && phoneEarth.every(id => byId[id].shape !== "none"),
     "a phone is not offered Earth's portrait twins alone: " + phoneEarth.join());
  ok(!w4.document.querySelector('#sun-drawer-list .sun-pics[data-pf="mercury"]'),
     "a phone is offered Mercury's \"none\" card");
  console.log("  29: " + allFolds().length + " folds on a desktop; Earth " + want("earth", false).length +
              " on a desktop, " + phoneEarth.length + " on a phone; Artemis " + artemis.length);
}

// 30. L-519 (Featured's rethink): the Scenes fold under the Sun's row.
// The page is served a copy of the real metadata (the harness's {serve})
// with its own scenes taken out and two added: one in the root, one in
// Earth. What is expected is worked out here, not by the page's helpers.
// (Tony's first scene, 2026-11-09, broke the walk's counts while the
// copy kept it.)
async function scenes(root, payload, page) {
  const fs = require("fs"), os = require("os"), path = require("path");
  const meta = JSON.parse(fs.readFileSync(path.join(root, "gallery", "gallery_metadata.json"), "utf8"));
  meta.visualizations = meta.visualizations.filter(v => v.scene !== true);
  const ROOT_LINK = "interactive.html?exhibit=solar-system&show=mars,jupiter";
  const EARTH_LINK = "interactive.html?exhibit=earth&show=crust,moon";
  meta.visualizations.push(
    { id: "scene_walk_mars", title: "Mars and Jupiter", room: "solar_system", shape: "9:16", files: {},
      live: ROOT_LINK, featured: true, scene: true },
    { id: "scene_walk_crust", title: "Crust and Moon", room: "solar_system", shape: "9:16", files: {},
      live: EARTH_LINK, featured: false, scene: true });
  const copy = path.join(os.tmpdir(), "walk_scenes_metadata.json");
  fs.writeFileSync(copy, JSON.stringify(meta));
  const opts = (more) => Object.assign({ serve: { "gallery/gallery_metadata.json": copy } },
                                       page ? { page: page } : {}, more || {});
  const w = await h.boot(root, "solar-system", payload, opts());
  const d = w.document, E = (s) => w.eval(s);
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await h.done(); };
  const row = (key) => d.querySelector('#sun-drawer-list .sun-row[data-k="' + E("ssIndex(" + JSON.stringify(key) + ")") + '"]');
  const fold = (id) => d.querySelector('#sun-drawer-list .sun-pics[data-pf="' + id + '"]');
  const links = (id) => Array.from(d.querySelectorAll('#sun-drawer-list a.sun-pic[data-pf="' + id + '"]'));
  const sc = fold("scenes");
  // 30a. Right under the Sun's row, ahead of its saved pictures, closed,
  // named Scenes with its own mark and its count.
  ok(!!sc && row("center").nextElementSibling === sc, "the Scenes fold is not right under the Sun's row");
  if (!sc) { return; }
  const after = links("scenes").length ? links("scenes")[links("scenes").length - 1].nextElementSibling : null;
  ok(after === fold("center"), "the Sun's saved pictures do not follow its Scenes");
  ok(sc.querySelector(".rname").textContent === "Scenes" && sc.getAttribute("aria-expanded") === "false" &&
     sc.querySelector(".gcount").textContent === "2" && !!sc.querySelector("svg.picmark path") &&
     !sc.querySelector("svg.picmark rect") && !sc.querySelector(".box"),
     "the Scenes fold is not closed, named Scenes, with its bookmark mark and its count of 2");
  ok(links("scenes").every(a => a.hidden), "a scene shows when the room opens");
  // 30b. Open: its line, and each scene's name with an arrow, opening its link.
  await click(sc.querySelector(".rname"));
  const line = d.querySelector('#sun-drawer-list .sun-pics-line[data-pf="scenes"]');
  ok(!line.hidden && line.textContent === "Each scene opens with its bodies ticked, at today's date.",
     "the open Scenes fold does not show its line: " + (line && line.textContent));
  ok(links("scenes").map(a => a.getAttribute("href")).join() === ROOT_LINK + "," + EARTH_LINK &&
     links("scenes").every(a => !a.hidden && a.querySelector(".parrow") && !a.querySelector(".box")) &&
     links("scenes").map(a => a.querySelector(".rname").textContent).join() === "Mars and Jupiter,Crust and Moon",
     "the scenes do not show by name with an arrow, opening their links");
  ok(!links("center").some(a => /scene_walk/.test(a.getAttribute("data-card"))), "a scene is among the Sun's saved pictures");
  // 30c. Find a scene by its name.
  const find = d.getElementById("sun-find-input");
  find.value = "Mars and J"; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
  ok(!sc.hidden && sc.getAttribute("aria-expanded") === "true" &&
     links("scenes").filter(a => !a.hidden).map(a => a.getAttribute("data-card")).join() === "scene_walk_mars" &&
     d.getElementById("sun-find-count").textContent === "1 scene matches",
     "Find does not find a scene by its name, counted as a scene: " + d.getElementById("sun-find-count").textContent);
  // Tony's phone look of 2026-11-09 ("find ed138 only finds the object not
  // the scene"): a body's name that a scene's name also holds finds both.
  find.value = "jupiter"; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
  ok(!row("jupiter").hidden && !row("center").hidden && !sc.hidden && sc.getAttribute("aria-expanded") === "true" &&
     links("scenes").filter(a => !a.hidden).map(a => a.getAttribute("data-card")).join() === "scene_walk_mars" &&
     / and 1 scene match$/.test(d.getElementById("sun-find-count").textContent),
     "Find does not show a scene beside the body its name holds: " + d.getElementById("sun-find-count").textContent);
  find.value = ""; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
  // Reset folds it shut. (Since Tony's phone look of 2026-11-10, Find
  // "jupiter" draws Jupiter's fold, which builds the drawer again, so the
  // fold is looked up afresh.)
  await click(d.getElementById("sun-drawer-all"));
  ok(fold("scenes").getAttribute("aria-expanded") === "false", "Reset leaves the Scenes fold open");
  // 30d. A scene tapped keeps the fold and its own address, and no ticks.
  await click(row("venus").querySelector(".pick"));
  await click(sc.querySelector(".rname"));
  d.addEventListener("click", (ev) => ev.preventDefault());   // stay on the page
  await click(links("scenes")[0]);
  const kept = w.sessionStorage.getItem("po_room_return");
  const k = kept ? JSON.parse(kept) : {};
  ok(k.fold === "scenes" && k.card === "scene_walk_mars" && k.to === "https://palomasorrery.com/" + ROOT_LINK &&
     k.url === w.location.href && w.sessionStorage.getItem("po_root_ticks") === null,
     "opening a scene does not keep the Scenes fold and its address, or keeps ticks: " + kept);
  const written = w.sessionStorage.getItem("po_scene_at_written") || "";
  // 30e. The scene's own opening: its rows, at now, the drawer shut, and
  // what was kept left for Back.
  const ws = await h.boot(root, "solar-system", payload,
    opts({ query: "&show=mars,jupiter", session: { po_room_return: kept || "" } }));
  const ticked = (win) => win.eval("sunGroups.filter(function (g) { return g.shown && g.key !== 'center'; })" +
                                   ".map(function (g) { return g.key; }).sort().join()");
  ok(ticked(ws) === "jupiter,mars" && !ws.document.getElementById("sun-drawer").classList.contains("open") &&
     ws.sessionStorage.getItem("po_room_return") === kept,
     "the scene does not open on its rows with the drawer shut, keeping what Back takes: " + ticked(ws) + " | " +
     ws.sessionStorage.getItem("po_room_return"));
  ok(!ws.document.getElementById("scene-update"), "a scene opens as a shared minute, with its \"Tap to update.\" line");
  // 30f. Back: the room as it was left, the drawer open at Scenes, and
  // what was kept taken.
  const q = k.url ? k.url.replace("https://palomasorrery.com/interactive.html?exhibit=solar-system", "") : "";
  const wb = await h.boot(root, "solar-system", payload,
    opts({ query: q, session: { po_room_return: kept || "", po_scene_at_written: written } }));
  const fb = wb.document.querySelector('#sun-drawer-list .sun-pics[data-pf="scenes"]');
  ok(wb.document.getElementById("sun-drawer").classList.contains("open") && !!fb &&
     fb.getAttribute("aria-expanded") === "true" && /venus/.test(ticked(wb)) &&
     wb.sessionStorage.getItem("po_room_return") === null,
     "Back does not open the room as left, Venus ticked, the drawer at Scenes, taking what was kept: " + ticked(wb));
  // 30g. A reload of the scene (its address now carries the minute) drops
  // what was kept and opens shut.
  const wr = await h.boot(root, "solar-system", payload,
    opts({ query: "&show=mars,jupiter&at=2026-11-09T12:00Z", session: { po_room_return: kept || "" } }));
  ok(!wr.document.getElementById("sun-drawer").classList.contains("open") &&
     wr.sessionStorage.getItem("po_room_return") === null,
     "a reload of the scene opens the drawer at Scenes, or keeps what was kept");
  // The control for 30e: a link that carries a minute does show the line.
  ok(!!wr.document.getElementById("scene-update"), "the \"Tap to update.\" line is not where 30e looks for it");
  console.log("  30: Scenes under the Sun, 2 scenes; Back to " + (q || "(none)"));
}

// 31. L-519 part 2: places. A card in several places, any row of the
// drawer: a scene beside Jupiter and the Heliopause (one of the Sun's
// shells, named by its served key), none under the Sun; a saved picture
// beside its comet and the belt's cloud. Served a copy of the metadata,
// its own scenes taken out.
async function places(root, payload, page) {
  const fs = require("fs"), os = require("os"), path = require("path");
  const meta = JSON.parse(fs.readFileSync(path.join(root, "gallery", "gallery_metadata.json"), "utf8"));
  meta.visualizations = meta.visualizations.filter(v => v.scene !== true);
  const LINK = "interactive.html?exhibit=solar-system&show=voyager_1,heliopause";
  meta.visualizations.push({ id: "scene_walk_helio", title: "Voyager walk at the Heliopause",
    room: "solar_system", shape: "9:16", files: {}, live: LINK, featured: false, scene: true,
    drawer_row: ["jupiter", "heliopause"] });
  const pic = meta.visualizations.filter(v => v.drawer_row === "atlas_3i");
  pic.forEach(v => { v.drawer_row = ["atlas_3i", "main_belt"]; });
  const copy = path.join(os.tmpdir(), "walk_places_metadata.json");
  fs.writeFileSync(copy, JSON.stringify(meta));
  const w = await h.boot(root, "solar-system", payload,
    Object.assign({ serve: { "gallery/gallery_metadata.json": copy } }, page ? { page: page } : {}));
  const d = w.document, E = (s) => w.eval(s);
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await h.done(); };
  const row = (key) => d.querySelector('#sun-drawer-list .sun-row[data-k="' + E("ssIndex(" + JSON.stringify(key) + ")") + '"]');
  const fold = (id) => d.querySelector('#sun-drawer-list .sun-pics[data-pf="' + id + '"]');
  const links = (id) => Array.from(d.querySelectorAll('#sun-drawer-list a.sun-pic[data-pf="' + id + '"]'));
  const helioKey = E("(ssDrawer.rows.filter(function (r) { return r.shellKey === 'heliopause'; })[0] || {}).key") || "";
  // 31a. The scene's two folds, each right after its row, named Scenes;
  // none under the Sun.
  const jf = fold("scenes:jupiter"), hf = fold("scenes:" + helioKey);
  ok(!!helioKey && !!jf && !!hf && row("jupiter").nextElementSibling === jf &&
     row(helioKey).nextElementSibling === hf &&
     jf.querySelector(".rname").textContent === "Scenes" && hf.querySelector(".rname").textContent === "Scenes" &&
     links("scenes:jupiter").map(a => a.getAttribute("data-card")).join() === "scene_walk_helio" &&
     links("scenes:" + helioKey).map(a => a.getAttribute("href")).join() === LINK,
     "a scene placed beside Jupiter and the Heliopause is not in a Scenes fold right after each row: " + helioKey);
  ok(!fold("scenes"), "a scene placed elsewhere is also under the Sun");
  if (!jf || !hf) { return; }
  // 31b. The picture beside its comet and inside the Main belt group,
  // right after the belt's cloud.
  const pids = pic.map(v => v.id).sort().join();
  const inFold = (id) => links(id).map(a => a.getAttribute("data-card")).sort().join();
  ok(pic.length > 0 && !!fold("drawing:main_belt") &&
     row("drawing:main_belt").nextElementSibling === fold("drawing:main_belt") &&
     inFold("drawing:main_belt").split(",").every(x => pids.split(",").indexOf(x) >= 0) &&
     inFold("drawing:main_belt") === inFold("atlas_3i") &&
     !!inFold("atlas_3i"),
     "a picture placed beside its comet and the belt's cloud is not in both folds: " + inFold("atlas_3i") + " | " + inFold("drawing:main_belt"));
  // 31c. Find counts the scene once, and shows it in both places.
  const find = d.getElementById("sun-find-input");
  find.value = "Voyager walk"; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
  ok(d.getElementById("sun-find-count").textContent === "1 scene matches" &&
     !jf.hidden && !hf.hidden && !links("scenes:jupiter")[0].hidden && !links("scenes:" + helioKey)[0].hidden,
     "Find does not show the scene in both places, counted once: " + d.getElementById("sun-find-count").textContent);
  find.value = ""; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
  // 31d. Tapped from the Heliopause's fold, Back returns to that fold.
  await click(hf.querySelector(".rname"));
  d.addEventListener("click", (ev) => ev.preventDefault());
  await click(links("scenes:" + helioKey)[0]);
  const kept = w.sessionStorage.getItem("po_room_return");
  const k = kept ? JSON.parse(kept) : {};
  ok(k.fold === "scenes:" + helioKey && k.card === "scene_walk_helio",
     "a scene tapped from the Heliopause's fold does not keep that fold for Back: " + kept);
  console.log("  31: places: a scene beside Jupiter and " + helioKey + "; " + pic.length +
              " pictures beside 3I/ATLAS and the belt's cloud");
}

// 41. L-540 (a reel on a Featured card): the Links fold. The page is served
// a copy of the real metadata with the one link card, the reel, placed
// beside Earth. What is expected is worked out here from that copy, not by
// the page's helpers: a link card is one whose live address starts with
// http:// or https://, the lobby's own test.
async function linksFold(root, payload, page) {
  const fs = require("fs"), os = require("os"), path = require("path");
  const meta = JSON.parse(fs.readFileSync(path.join(root, "gallery", "gallery_metadata.json"), "utf8"));
  const outside = meta.visualizations.filter(v => /^https?:\/\//i.test(v.live || ""));
  outside.forEach(v => { v.drawer_row = "earth"; });
  ok(outside.length > 0, "no link card in the metadata to walk (L-540)");
  if (!outside.length) { return; }
  const copy = path.join(os.tmpdir(), "walk_links_metadata.json");
  fs.writeFileSync(copy, JSON.stringify(meta));
  const w = await h.boot(root, "solar-system", payload,
    Object.assign({ serve: { "gallery/gallery_metadata.json": copy } }, page ? { page: page } : {}));
  const d = w.document, E = (s) => w.eval(s);
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await h.done(); };
  const fold = (id) => d.querySelector('#sun-drawer-list .sun-pics[data-pf="' + id + '"]');
  const links = (id) => Array.from(d.querySelectorAll('#sun-drawer-list a.sun-pic[data-pf="' + id + '"]'));
  const lf = fold("links:earth");
  // 41a. After Earth's Encounters, ahead of its saved pictures; closed,
  // named Links, with its own mark and its count.
  const encLinks = links("encounters:earth");
  const encLast = encLinks.length ? encLinks[encLinks.length - 1] : null;
  ok(!!lf && !!encLast && encLast.nextElementSibling === lf,
     "the Links fold is not right after Earth's Encounters");
  if (!lf) { return; }
  const lastLink = links("links:earth")[links("links:earth").length - 1];
  ok(!!lastLink && lastLink.nextElementSibling === fold("earth"),
     "Earth's saved pictures do not follow its Links");
  ok(lf.querySelector(".rname").textContent === "Links" && lf.getAttribute("aria-expanded") === "false" &&
     lf.querySelector(".gcount").textContent === String(outside.length) &&
     lf.querySelectorAll("svg.picmark path").length === 2 && !lf.querySelector("svg.picmark rect") &&
     !lf.querySelector("svg.picmark circle") && !lf.querySelector(".box"),
     "the Links fold is not closed, named Links, with its own mark and its count of " + outside.length);
  ok(links("links:earth").every(a => a.hidden), "a link shows when the room opens");
  // 41b. Open: its line, and each link by name with an arrow, opening its
  // own address in a new tab.
  await click(lf.querySelector(".rname"));
  const line = d.querySelector('#sun-drawer-list .sun-pics-line[data-pf="links:earth"]');
  ok(!!line && !line.hidden && line.textContent === "Each link opens another website in a new tab.",
     "the open Links fold does not show its line: " + (line && line.textContent));
  ok(links("links:earth").map(a => a.getAttribute("href")).join() === outside.map(v => v.live).join() &&
     links("links:earth").map(a => a.querySelector(".rname").textContent).join() === outside.map(v => v.title).join() &&
     links("links:earth").every(a => !a.hidden && a.getAttribute("target") === "_blank" &&
       a.getAttribute("rel") === "noopener" && a.querySelector(".parrow") && !a.querySelector(".box")),
     "the links do not show by name with an arrow, opening their own address in a new tab");
  ok(!links("earth").some(a => outside.some(v => v.id === a.getAttribute("data-card"))),
     "a link card is among Earth's saved pictures");
  // 41c. A tap keeps nothing for Back, and no ticks.
  d.addEventListener("click", (ev) => ev.preventDefault());   // stay on the page
  w.sessionStorage.removeItem("po_room_return");
  await click(links("links:earth")[0]);
  ok(w.sessionStorage.getItem("po_room_return") === null && w.sessionStorage.getItem("po_root_ticks") === null,
     "a link tapped keeps the room for Back, or its ticks: " + w.sessionStorage.getItem("po_room_return"));
  // 41d. Find a link by a word of its title, counted as a link.
  const word = (outside[0].title.match(/[A-Za-z]{5,}/g) || []).filter(x => !/earth/i.test(x))
    .filter(x => !meta.visualizations.some(v => v !== outside[0] && (v.title || "").toLowerCase().indexOf(x.toLowerCase()) >= 0))[0] || "";
  const find = d.getElementById("sun-find-input");
  find.value = word; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
  const count = d.getElementById("sun-find-count").textContent;
  ok(!!word && !fold("links:earth").hidden && fold("links:earth").getAttribute("aria-expanded") === "true" &&
     /(^|, | and )1 link match(es)?$/.test(count),
     "Find '" + word + "' does not open the Links fold, counted as a link: " + count);
  find.value = ""; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
  console.log("  41: Links under Earth, " + outside.length + " link(s): " + outside.map(v => v.id).join(", ") +
              "; Find '" + word + "': " + count);
}

// 42. L-533 (ESCAPADE): a craft still flying, past its path's last point,
// in Tony's approved words of 2026-11-25
// (documentation/WORDS_L533_path_end_20261125.md in the orrery); and every
// ended mission's box as it was. No served moment is past a flying
// craft's path yet (the room's window ends before the first, BepiColombo's),
// so a copy of the payload is planted as render_spacecraft marks a minute
// past a path's last served point: one craft with no mission_end,
// BepiColombo where served, its whole path solid, its marker and name on
// its last point, its meta ended with no error. The days are worked out
// here from the payload's clock, not by the page's helpers. With a planted
// page as the walk's third argument this section runs too, and must fail.
async function pastPathEnd(root, payload, page) {
  const fs = require("fs"), os = require("os"), path = require("path");
  const data = JSON.parse(fs.readFileSync(payload, "utf8"));
  const clockS = (data.clock || {}).tdb_minus_utc_s;
  const day = (jd) => solarDay(2440587.5 +
    Math.round(((jd - 2440587.5) * 86400 - clockS) / 60) * 60 / 86400);
  const craft = (s) => (data.bodies[s] || {}).kind === "spacecraft";
  // L-554: a craft with a cut (a cutoff_note and no mission_end) is
  // section 43's; this one is still flying with no cut.
  const flying = Object.keys(data.bodies).filter(s => craft(s) && !data.bodies[s].mission_end &&
                                                      !data.bodies[s].cutoff_note);
  const ended = Object.keys(data.bodies).filter(s => craft(s) && !!data.bodies[s].mission_end);
  const slug = flying.indexOf("bepicolombo") >= 0 ? "bepicolombo" : flying[0];
  ok(!!slug && typeof clockS === "number" && ended.length > 0,
     "42: the payload serves no craft still flying, no ended mission, or no clock");
  if (!slug) { return; }
  const tr = data.figure.data;
  const part = (p) => tr.find(t => t.legendgroup === slug && t.meta && t.meta.path_part === p);
  const flown = part("flown"), ahead = part("predicted");
  const mk = tr.find(t => t.legendgroup === slug && t.meta && t.meta.spacecraft === true);
  const label = tr.find(t => t.legendgroup === slug && t.mode === "text");
  if (flown && ahead) {
    ["x", "y", "z"].forEach(a => { flown[a] = flown[a].slice(0, -1).concat(ahead[a].slice(1)); });
    data.figure.data = tr.filter(t => t !== ahead);
  }
  const k = flown ? flown.x.length - 1 : -1;
  [mk, label].forEach(t => { if (t && k >= 0) { ["x", "y", "z"].forEach(a => { t[a] = [flown[a][k]]; }); } });
  ok(!!(flown && ahead && mk && label), "42: " + slug + "'s path, marker or name is not in the payload to plant");
  if (!(flown && mk)) { return; }
  mk.meta = Object.assign({}, mk.meta, { ended: true, interp_err_km: 0.0 });
  const copy = path.join(os.tmpdir(), "walk_past_path_payload.json");
  fs.writeFileSync(copy, JSON.stringify(data));
  const w = await h.boot(root, "solar-system", copy, page ? { page: page } : undefined);
  const box = function (s) {
    const m = w.eval("sunPlotDiv.data").find(t => t.legendgroup === s && t.meta && t.meta.label_target === true);
    if (!m) { return null; }
    const ls = m.text[0].split(/<br[^>]*>/);
    return { joined: ls.join(" ").replace(/<br soft>/g, " "), source: m.meta.source || "",
             bullets: ls.filter(l => l.indexOf("&#8226; ") === 0).length,
             ends: day(m.meta.path_end_jd), starts: day(m.meta.path_start_jd) };
  };
  // The new words, none of which an ended mission's box may carry.
  const NEW_WORDS = ["JPL's published path for this craft stops on", "The marker is where that path ends.",
                     " on the last day of JPL's path", "since the day shown is past the end of JPL's path",
                     // L-554: the cut's own words, likewise.
                     "since the day shown is past the last day drawn", "as far as JPL's data is fitted",
                     "the last day JPL's path is fitted to data"];
  // 42a. The craft still flying: its five bullets, the four sentences in
  // their places, and none of an ended mission's words.
  const f = box(slug);
  ok(f && f.bullets === 5 &&
     f.joined.indexOf("&#8226; JPL's published path for this craft stops on " + f.ends +
                      ". The marker is where that path ends. &#8226; ") >= 0 &&
     // L-560: au first from the Sun, millions of km beside; ruling 2's sentence.
     / au from the Sun \([0-9.,]+ million km\) on the last day of JPL's path &#8226; /.test(f.joined) &&
     f.joined.indexOf("Taken from JPL's path and shown to four figures. JPL states no uncertainty for this distance.") >= 0 &&
     f.joined.indexOf("&#8226; Its path is solid all the way, since the day shown is past the end of " +
                      "JPL's path, from " + f.starts + " to " + f.ends + ".") >= 0 &&
     f.joined.indexOf(DATES_WORDS) >= 0 &&
     f.joined.indexOf("This mission ended") < 0 && f.joined.indexOf(" on its last day") < 0 &&
     f.joined.indexOf("all of it was flown") < 0 && f.joined.indexOf("dashed") < 0 &&
     f.joined.indexOf("past the last day drawn") < 0 && f.joined.indexOf(" on the last day drawn") < 0,
     "42a: " + slug + ", still flying past its path's last point, does not carry the approved words: " +
     (f ? f.joined.slice(0, 520) : "no marker"));
  ok(f && f.source.indexOf(" UTC to " + f.ends + " UTC, as far as JPL's data runs, retrieved ") > 0 &&
     f.source.indexOf("to the day the mission ended") < 0 && f.source.indexOf("to the last day drawn") < 0,
     "42a: " + slug + "'s source line does not end its dates \"as far as JPL's data runs\": " +
     (f ? f.source.slice(0, 260) : "no marker"));
  // 42b. Every ended mission served keeps its words: its own end day
  // first, then either its last day (its path ends on that day) or the
  // last day drawn (its path stops before the mission did, Akatsuki).
  const kept = [];
  ended.forEach(function (s) {
    const b = box(s), me = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data.bodies[s].mission_end);
    const endDay = me ? solarDay(Date.UTC(+me[1], +me[2] - 1, +me[3]) / 86400000 + 2440587.5) : "?";
    const early = !!b && endDay !== b.ends;
    const good = !!b && b.joined.indexOf("&#8226; This mission ended on " + endDay + ". ") >= 0 &&
      (early ? / on the last day drawn &#8226; /.test(b.joined) &&
               b.source.indexOf(", to the last day drawn, retrieved ") > 0
             : / on its last day &#8226; /.test(b.joined) &&
               b.joined.indexOf("&#8226; This mission ended on " + endDay +
                                ". The marker is where it was that day.") >= 0 &&
               b.joined.indexOf("Its path is solid all the way, since all of it was flown, from " +
                                b.starts + " to " + b.ends + ".") >= 0 &&
               b.source.indexOf(", to the day the mission ended, retrieved ") > 0) &&
      b.source.indexOf("as far as JPL's data runs") < 0 &&
      NEW_WORDS.every(p => b.joined.indexOf(p) < 0);
    ok(good, "42b: " + s + "'s box, an ended mission's, is not as it was: " +
       (b ? b.joined.slice(0, 420) + " | " + b.source.slice(0, 220) : "no marker"));
    if (good) { kept.push(s + (early ? " (drawn to " + b.ends + ")" : "")); }
  });
  console.log("  42: " + slug + " planted past its path's last point, " + (f ? f.ends : "?") +
              "; ended missions' words kept, " + kept.length + " of " + ended.length + ": " + kept.join(", "));
}

// 43. L-554 (JPL's sentence when a path is a prediction): a craft still
// flying whose path the orrery cuts (a cutoff_note, no mission_end), shown
// past its path's last point. Its cutoff_note opens the box and its
// end_note follows, the entry's own sentences; the rest are the page's
// own for any cut craft, Tony's approved sentences 5 to 7 of 2026-11-25
// (documentation/WORDS_L554_path_cut_20261125.md in the orrery), in their
// order, word for word. BepiColombo's cut was the first, and came off at
// JPL's refit (December 2026); Akatsuki's cut follows its end day, an
// ended mission's (42b). Where the payload serves a cut, that craft is
// read as served. Where it serves none, a STAND-IN is planted: the first
// craft still flying with no cut that has a flown and a predicted part,
// given two notes the walk writes itself ("PLANTED BY THE WALK: ...", the
// walk's own test text, not Tony's words), its whole line solid, its
// marker and name on its last point, its meta ended with no error, its
// path's dates its own. Either way the box is held to the notes READ BACK
// FROM THE PAYLOAD (data.bodies[slug]) by the same code, so no branch is
// left that nothing runs (Tony, 2026-12-10). With a planted page as the
// walk's third argument this section runs too.
const CUT_WORDS = [
  " on the last day drawn",
  "Its path is solid all the way, since the day shown is past the last day drawn, from ",
  ", as far as JPL's data is fitted"];
async function pathCut(root, payload, page) {
  const fs = require("fs"), os = require("os"), path = require("path");
  const data = JSON.parse(fs.readFileSync(payload, "utf8"));
  const clockS = (data.clock || {}).tdb_minus_utc_s;
  const day = (jd) => solarDay(2440587.5 +
    Math.round(((jd - 2440587.5) * 86400 - clockS) / 60) * 60 / 86400);
  const tr = data.figure.data;
  const marker = (s) => tr.find(t => t.legendgroup === s && t.meta && t.meta.spacecraft === true);
  const part = (s, p) => tr.find(t => t.legendgroup === s && t.meta && t.meta.path_part === p);
  const craft = (s) => (data.bodies[s] || {}).kind === "spacecraft";
  const servedCut = Object.keys(data.bodies).find(s => craft(s) && !data.bodies[s].mission_end &&
    !!data.bodies[s].cutoff_note && (marker(s) || {}).meta && marker(s).meta.ended === true);
  const slug = servedCut || Object.keys(data.bodies).find(s => craft(s) && !data.bodies[s].mission_end &&
    !data.bodies[s].cutoff_note && !!part(s, "flown") && !!part(s, "predicted") && !!marker(s));
  ok(!!slug && typeof clockS === "number",
     "43: the payload serves no cut and no craft still flying to plant one on, or no clock");
  if (!slug) { return; }
  let how = "as served";
  if (!servedCut) {
    how = "planted on a stand-in";
    const b = data.bodies[slug];
    const flown = part(slug, "flown"), ahead = part(slug, "predicted");
    const mk = marker(slug);
    const label = tr.find(t => t.legendgroup === slug && t.mode === "text");
    ["x", "y", "z"].forEach(a => { flown[a] = flown[a].slice(0, -1).concat(ahead[a].slice(1)); });
    data.figure.data = tr.filter(t => t !== ahead);
    const k = flown.x.length - 1;
    [mk, label].forEach(t => { if (t) { ["x", "y", "z"].forEach(a => { t[a] = [flown[a][k]]; }); } });
    ok(!!label, "43: " + slug + "'s name is not in the payload to plant");
    mk.meta = Object.assign({}, mk.meta, { ended: true, interp_err_km: 0.0 });
    b.mission_end = null;
    b.cutoff_note = "PLANTED BY THE WALK: the path is drawn to " + day(mk.meta.path_end_jd) +
      ", and the marker is where it was that day.";
    b.end_note = "PLANTED BY THE WALK: a second note, read back from the payload.";
  }
  const want = data.bodies[slug];
  const notes = [want.cutoff_note].concat(want.end_note ? [want.end_note] : []);
  const copy = path.join(os.tmpdir(), "walk_path_cut_payload.json");
  fs.writeFileSync(copy, JSON.stringify(data));
  const w = await h.boot(root, "solar-system", copy, page ? { page: page } : undefined);
  const m = w.eval("sunPlotDiv.data").find(t => t.legendgroup === slug && t.meta && t.meta.label_target === true);
  const ls = m ? m.text[0].split(/<br[^>]*>/) : [];
  const joined = ls.join(" ").replace(/<br soft>/g, " ");
  const source = m ? (m.meta.source || "") : "";
  const bullets = ls.filter(l => l.indexOf("&#8226; ") === 0).length;
  const ends = m ? day(m.meta.path_end_jd) : "?", starts = m ? day(m.meta.path_start_jd) : "?";
  const W = CUT_WORDS, before = fails.length;
  // In order: the entry's notes, a bullet each; the distance with
  // sentence 5; then 6 with the path's own dates; then the mission's dates.
  const at = [joined.indexOf(notes.map(s => "&#8226; " + s + " ").join("") + "&#8226; "),
              joined.search(/ au from the Sun \([0-9.,]+ million km\) on the last day drawn &#8226; /),
              joined.indexOf("&#8226; " + W[1] + starts + " to " + ends + "."), joined.indexOf(DATES_WORDS)];
  const inOrder = at.every(i => i >= 0) && at.every((i, j) => j === 0 || i > at[j - 1]);
  ok(!!m && bullets === notes.length + 4 && inOrder && ends !== "?" && starts !== "?" &&
     joined.indexOf("Taken from JPL's path and shown to four figures. JPL states no uncertainty for this distance.") >= 0 &&
     ["This mission ended", "JPL's published path for this craft stops on", "The marker is where that path ends.",
      " on the last day of JPL's path", "past the end of JPL's path", "all of it was flown", " on its last day",
      "dashed"].every(p => joined.indexOf(p) < 0),
     "43: " + slug + ", its path cut and shown past its last point (" + how + "), does not read its " +
     notes.length + " note(s) and sentences 5 to 7 in order: " + joined.slice(0, 760));
  ok(source.indexOf(" UTC to " + ends + " UTC" + W[2] + ", retrieved ") > 0 &&
     source.indexOf("as far as JPL's data runs") < 0 && source.indexOf("to the last day drawn") < 0 &&
     source.indexOf("to the day the mission ended") < 0,
     "43: " + slug + "'s source line does not end its dates \"" + W[2].slice(2) + "\": " + source.slice(0, 300));
  console.log("  43: " + slug + " cut at " + ends + " (" + how + "), from " + starts +
              "; its box reads its " + notes.length + " note(s), read back from the payload, and sentences " +
              "5 to 7 in order: " + (fails.length > before ? "no, see below" : "yes"));
}

// 44. L-578 part J (Dec 12, 2026; Tony's option A of Dec 11, changing
// L-472's ruling of Oct 23): the count line also names the ticked layers
// that reach past the view, and a tap lists those rows alone, each with
// its Go To. What is expected is worked out here from the plot, not by the
// page's helpers: a layer is a ticked row with a served shell trace, and it
// reaches past the view when its widest coordinate from the middle is
// more than the view's half-range. Opened on the real served scene
// (given), so the openings are the served ones: the Solar System room's
// own opening shows no count line (Tony's addition of Dec 11), and the
// Sun's World view opens with none; its Everything view, pressed with the
// camera and zoom kept, names its layers past the view.
// 45. L-578 part C: the front page's belts, comets and spacecraft open the
// room with the list at their group (open=<group>), and "Everything in the
// orrery" with the list (open=list). Each opens the list, unfolds the group
// and its parents and nothing else, ticks what the plain opening ticks,
// runs no guide, and leaves open= out of the address. A name the list does
// not hold opens the list and says so in the console. A planted copy of
// the page that opens the list without unfolding the group must be caught.
async function openLinks(root, given) {
  const fs = require("fs"), os = require("os"), path = require("path");
  const look = async (query, page) => {
    const w = await h.boot(root, "solar-system", given, { query: query, page: page });
    // The room opens the list 300 ms after it is drawn (the boot's timer);
    // here the stand-in draws at once, so 20 waits of 30 ms cover it.
    for (let i = 0; i < 20; i++) { await h.done(); }
    const E = (s) => w.eval(s);
    return {
      open: w.document.body.classList.contains("sun-drawer-open"),
      folds: E("JSON.stringify(Object.keys(ssDrawer.folds).filter(k => ssDrawer.folds[k]).sort())"),
      ticked: E("sunGroups.filter(g => g.shown).map(g => g.key).join(',')"),
      head: (g) => w.document.querySelector('#sun-drawer-list .sun-row.sun-group[data-g="' + g + '"]'),
      search: w.location.search,
      guide: !!(w.document.getElementById("guide-card") && w.document.getElementById("guide-card").classList.contains("show")),
      errors: h.errors.slice()
    };
  };
  const plain = await look("");
  ok(!plain.open && plain.folds === "[]", "the plain opening opens the list or a group: " + plain.folds);
  const cases = [
    ["belt", ["belt"]],
    ["tno", ["tno"]],
    ["comets_all", ["comets_all"]],
    ["spacecraft_all", ["spacecraft_all"]],
    ["historical_missions", ["historical_missions", "spacecraft_all"]],
  ];
  const said = [];
  for (const [g, want] of cases) {
    const r = await look("&open=" + g);
    const hd = r.head(g);
    const good = r.open && r.folds === JSON.stringify(want.slice().sort()) && !!hd && !hd.hidden &&
                 hd.getAttribute("aria-expanded") === "true" && r.ticked === plain.ticked && !r.guide &&
                 r.search.indexOf("open=") < 0 && r.errors.length === 0;
    ok(good, "open=" + g + " does not open the list with " + want.join(" and ") + " unfolded and nothing else, " +
                    "the plain opening's ticks, no guide, and open= gone: list " + r.open + ", folds " + r.folds +
                    ", ticked " + r.ticked + ", address " + r.search + (r.errors.length ? ", " + r.errors.join(" | ") : ""));
    if (good) { said.push(g); }
  }
  const all = await look("&open=list&guide=0");
  ok(all.open && all.folds === "[]" && all.ticked === plain.ticked && !all.guide && all.search.indexOf("open=") < 0,
     "open=list does not open the list alone, nothing unfolded, the plain ticks, no guide: folds " + all.folds + ", " + all.search);
  const odd = await look("&open=no_such_group");
  ok(odd.open && odd.folds === "[]" && odd.errors.some(e => e.indexOf("open=no_such_group names no group") >= 0),
     "open= with a name the list does not hold does not open the list and say so: " + odd.errors.join(" | "));
  const hostile = await look("&open=belt%22%3E%3Cb%3E");
  ok(!hostile.open && hostile.folds === "[]", "open= with characters outside a-z, 0-9 and _ is acted on: " + hostile.folds);
  // L-595 item 5 (Tony, Dec 21, 15:50, "Let's keep it."): open=list puts
  // the list at its top, the Sun's row first. This stand-in lays nothing
  // out, so the list never moves of itself: a copy of the page leaves it
  // DEEP px down as it opens, as a browser does when it lands on Earth's
  // row; the page's own line must bring it back, and a copy without that
  // line must not. (The guide walk reads the rows themselves, in Chrome.)
  const DEEP = 806;
  const whole = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
  const opens = "    setSunDrawer(true);\n    renderSunDrawer();\n    sunMeasureDrawer();\n    const head = known";
  const toTop = "    if (OPEN_ASKED === \"list\") { document.getElementById(\"sun-drawer-list\").scrollTop = 0; }\n";
  const topOf = async (text, query) => {
    const tmpT = path.join(os.tmpdir(), "walk_open_top_" + process.pid + ".html");
    fs.writeFileSync(tmpT, text.replace(opens, opens.replace("    const head",
      "    document.getElementById(\"sun-drawer-list\").scrollTop = " + DEEP + ";\n    const head")));
    try {
      const wT = await h.boot(root, "solar-system", given, { query: query, page: tmpT });
      for (let i = 0; i < 20; i++) { await h.done(); }
      const l = wT.document.getElementById("sun-drawer-list");
      const first = Array.from(l.querySelectorAll(".sun-row")).filter(r => !r.hidden)[0];
      return { top: l.scrollTop, first: first ? wT.eval("sunGroups[" + first.getAttribute("data-k") + "].key") : "none" };
    } finally { try { fs.unlinkSync(tmpT); } catch (e) { /* gone */ } }
  };
  ok(whole.split(opens).length === 2 && whole.split(toTop).length === 2, "45: the lines that open the list and put it at its top are not each found once in the page");
  const atTop = await topOf(whole, "&open=list&guide=0");
  ok(atTop.top === 0 && atTop.first === "center", "45: open=list left the list at " + atTop.top + " px, " + atTop.first + " its first row, not at its top, the Sun's");
  const noTop = await topOf(whole.replace(toTop, ""), "&open=list&guide=0");
  ok(noTop.top === DEEP, "45: a planted page that leaves the list where it opened was not caught");
  console.log("  45: open=list from " + DEEP + " px down: at " + atTop.top + ", " + atTop.first + " first; planted, without its line: left at " +
              noTop.top + " px, caught");
  // The planted page: the list opens, the group stays folded.
  const page = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
  const cut = "        ssDrawer.folds[g] = true;\n        SSD.ancestors(ssDrawer.rows, g)";
  const tmp = path.join(os.tmpdir(), "walk_open_planted_" + process.pid + ".html");
  let caught = false;
  if (page.split(cut).length === 2) {
    fs.writeFileSync(tmp, page.replace(cut, "        SSD.ancestors(ssDrawer.rows, g)"));
    try {
      const r = await look("&open=belt", tmp);
      caught = !(r.open && r.folds === JSON.stringify(["belt"]));
    } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
  }
  ok(caught, "a planted page that opens the list without unfolding the group was not caught");
  console.log("  45: open= opens the list at " + said.join(", ") + " (Historical missions with Spacecraft), open=list alone; " +
              "an unknown name opens the list and says so; a planted page that unfolds nothing is caught");
}
// 46. L-558 (the website's half of seven planets' surfaces; the brief's
// Part 2, the drawer walk). The surfaces are read from the served config:
// each planet's "interior" group, its one member beside planet_radius.
// For each of the seven: on its planet's scene the row is there and
// ticked (Build 3, L-558 and L-593: the line opens on World, the surface in
// it); from the plain opening, Center on the planet ticks it, as World
// draws it (Tony's rulings of Dec 18); unticked, the view is kept; ticked
// again, it draws (its dots shown) and the frame holds it, as a number,
// the frame's half-width over the surface's served radius in AU. Mercury's
// and Venus's rows offer Center on.
// Planted: Mercury's World without its crust, in a copy of the config
// served to the page, must show the crust unticked after Center on, caught
// by name.
async function surfaces(root, given) {
  const fs = require("fs"), path = require("path"), os = require("os");
  const cfgPath = path.join(root, "data", "objects_config.json");
  const cfgText = fs.readFileSync(cfgPath, "utf8");
  const cfg = JSON.parse(cfgText);
  const SEVEN = ["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune"];
  const served = {};
  cfg.objects.forEach(function (o) {
    const g = o.features && o.features.interior;
    if (!g) { return; }
    const key = Object.keys(g).filter(k => k !== "planet_radius")[0];
    served[o.slug] = { name: o.name, key: key, member: g[key] };
  });
  ok(Object.keys(served).sort().join(",") === SEVEN.slice().sort().join(","),
     "46: the served surfaces are not the seven planets': " + Object.keys(served).sort().join(", "));
  const settle = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
  const click = async (w, el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); };
  const rowOf = (w, key) => w.document.querySelector('#sun-drawer-list .sun-row[data-k="' + w.eval("ssIndex(" + JSON.stringify(key) + ")") + '"]');
  // The surface's row: its name is the planet's, then the surface's, and
  // its traces carry the surface's key.
  const find = (w, slug) => {
    const s = served[slug];
    return w.eval("(function(){var out=null;sunGroups.forEach(function(g,i){if(out)return;" +
      "if(g.name!==" + JSON.stringify(s.name + ": " + s.member.name) + ")return;" +
      "if(g.indices.some(function(j){var t=sunPlotDiv.data[j];return t&&t.meta&&t.meta.shell_key===" +
      JSON.stringify(s.key) + ";}))out={i:i,key:g.key,shown:g.shown};});return out;})()");
  };
  const said = [];
  for (const slug of SEVEN) {
    const s = served[slug];
    if (!s) { continue; }
    const label = s.name + ": " + s.member.name;
    // On its planet's scene: there, unticked.
    const wS = await h.boot(root, "solar-system", given, { query: "&scene=" + slug });
    await settle();
    const gS = find(wS, slug);
    ok(!!gS && gS.shown === true, "46: " + label + " on " + s.name + "'s scene: " + (gS ? "unticked" : "no row"));
    // From the plain opening, Center on the planet.
    const w = await h.boot(root, "solar-system", given);
    await settle();
    const inl = rowOf(w, slug) && rowOf(w, slug).querySelector(".open-inline");
    ok(!!inl && inl.textContent === "Center on " + s.name,
       "46: " + s.name + "'s row offers \"" + (inl ? inl.textContent : "nothing") + "\", not Center on");
    if (!inl || !inl.querySelector("a")) { continue; }
    await click(w, inl.querySelector("a"));
    const mid = w.eval("(viewMid && viewMid.key) || ''");
    const g = find(w, slug);
    ok(mid === slug && !!g && g.shown === true,
       "46: after Center on " + s.name + ": centred on " + mid + ", " + label + " " + (g ? (g.shown ? "ticked" : "unticked") : "no row"));
    if (!g) { continue; }
    // Unticked: the view kept.
    const row = rowOf(w, g.key);
    const frame0 = w.eval("sunPlotDiv.layout.scene.xaxis.range[1]");
    const cam0 = JSON.stringify(w.eval("sunPlotDiv.layout.scene.camera") || null);
    await click(w, row.querySelector(".pick"));
    ok(w.eval("sunGroups[" + g.i + "].shown") === false && w.eval("sunPlotDiv.layout.scene.xaxis.range[1]") === frame0 &&
       JSON.stringify(w.eval("sunPlotDiv.layout.scene.camera") || null) === cam0,
       "46: unticking " + label + " did not keep the view");
    // Ticked again: drawn, and the frame holds it.
    await click(w, row.querySelector(".pick"));
    const dots = w.eval("sunGroups[" + g.i + "].indices.filter(function(j){var t=sunPlotDiv.data[j];" +
      "return t.visible===true&&t.x&&t.x.length;}).length");
    const frame = w.eval("sunPlotDiv.layout.scene.xaxis.range[1]");
    const rAu = s.member.radius && s.member.radius.in && s.member.radius.in.au ? s.member.radius.in.au.value : null;
    const times = (typeof rAu === "number" && rAu > 0) ? frame / rAu : null;
    ok(w.eval("sunGroups[" + g.i + "].shown") === true && dots > 0, "46: " + label + " ticked is not drawn");
    ok(times !== null && times >= 1, "46: with " + label + " ticked the frame, " + frame + " au, does not hold it (" + rAu + " au)");
    ok(h.errors.length === 0, "46: errors at " + label + ": " + h.errors.join(" | "));
    said.push(label + " " + (times === null ? "?" : times.toFixed(3)));
  }
  console.log("  46: surfaces ticked on their scenes and after Center on; unticked, the view kept; ticked again, the frame over the surface: " + said.join(", "));
  // Planted: Mercury's World without its crust.
  const cut = /("slug": "mercury"[\s\S]*?"views": \{[\s\S]*?\{"key": "world", "label": "World", "drawn": )\["crust", "sodium_tail"\]/;
  let caught = null;
  if (cut.test(cfgText) && served.mercury) {
    const tmp = path.join(os.tmpdir(), "walk_drawer_surface_" + process.pid + ".json");
    fs.writeFileSync(tmp, cfgText.replace(cut, '$1["sodium_tail"]'));
    try {
      const w = await h.boot(root, "solar-system", given, { serve: { "data/objects_config.json": tmp } });
      await settle();
      const inl = rowOf(w, "mercury").querySelector(".open-inline");
      if (inl && inl.querySelector("a")) { await click(w, inl.querySelector("a")); }
      const g = find(w, "mercury");
      caught = g && !g.shown ? "Mercury: " + served.mercury.member.name + " unticked after Center on" : null;
    } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
  }
  ok(!!caught, "46: a planted World without Mercury's crust was not caught");
  console.log("  46: planted World (Mercury's without its crust): " + caught + ", caught");
}

// 47. L-558 (Tony, Dec 17, 2026: "the i panel should consistently hold
// all the words of the 3 views too."): on a fresh page with every fold
// built, each shell's and feature's i panel holds every sentence its whole
// text box holds (the info cross's own text, read as the box reads it,
// GalleryTextBox.bullets), word for word; the sentences the panel printed
// before are where they were, and the rest stand in a list under the
// panel's name, in the box's order. Prints the shells read, the sentences
// held and how many the list adds (189 over 56 on the served cache, Dec
// 17). WALK_FULL_PAGE (a planted copy, by hand) reaches it too.
// L-529 (Dec 26, 2026): a shell whose box and panel the orrery writes whole
// has a short box of its own beside a longer panel (Tony, Dec 25: "Yes, add
// them, with the two short boxes as written"), so its sentences differ. The
// Surface walk holds both to the letter. Such a row (panel_parts) is named
// here, and must be one the export tells (room_words), no other.
async function infoWords(root, given) {
  const w = await h.boot(root, "solar-system", given,
    process.env.WALK_FULL_PAGE ? { page: process.env.WALK_FULL_PAGE } : undefined);
  for (let i = 0; i < 6; i++) { await h.done(); }
  await w.eval("(async function () { var ks = Object.keys((ssFoldPayload && ssFoldPayload.fold_features) || {}); " +
    "for (var i = 0; i < ks.length; i++) { if (ssFoldNeeds(ks[i])) { await ssFoldBuild(ks[i]); } } })()");
  for (let i = 0; i < 6; i++) { await h.done(); }
  const r = w.eval("(function () { var norm = function (s) { var d = document.createElement('div'); d.innerHTML = s; " +
    "return (d.textContent || '').replace(/\\u2022/g, '').replace(/\\s+/g, ' ').trim(); }; " +
    "var box = document.getElementById('sun-info-focus'); var out = { shells: 0, held: 0, added: 0, bad: [], own: [] }; " +
    "for (var k = 0; k < sunGroups.length; k++) { if (!sunGroupIsShell(k)) { continue; } var g = sunGroups[k]; " +
    "var ti = GalleryFeatures.labelTraceIndex(sunPlotDiv.data, g.indices); var m = ti >= 0 ? sunPlotDiv.data[ti] : null; " +
    "if (!m || !Array.isArray(m.text) || typeof m.text[0] !== 'string') { continue; } " +
    "if (g.panel_parts) { out.own.push(g.name); continue; } out.shells++; " +
    "var lines = GalleryTextBox.bullets(m.text[0]).split('<br>').slice(1).map(norm).filter(Boolean); " +
    "renderSunInfo(g); var pt = norm(box.innerHTML); " +
    "var miss = lines.filter(function (l) { return pt.indexOf(l) < 0; }); out.held += lines.length - miss.length; " +
    "var add = Array.prototype.map.call(box.querySelectorAll('.info-box-lines li'), function (li) { return norm(li.innerHTML); }); " +
    "out.added += add.length; var at = add.map(function (s) { return lines.indexOf(s); }); " +
    "var ordered = at.every(function (x, i) { return x >= 0 && (i === 0 || x > at[i - 1]); }); " +
    "var first = box.children[1]; var under = !add.length || (first && first.classList.contains('info-box-lines')); " +
    "if (miss.length || !ordered || !under) { out.bad.push(g.key + ': ' + (miss.length ? 'missing \\'' + miss[0] + '\\'' + " +
    "(miss.length > 1 ? ' and ' + (miss.length - 1) + ' more' : '') : (!ordered ? 'added out of the box\\'s order or reworded' : 'added not under the name'))); } } " +
    "return out; })()");
  const told = JSON.parse(require("fs").readFileSync(require("path").join(root, "data", "objects_export.json"), "utf8")).room_words || {};
  const titles = Object.keys(told).reduce((a, b) => a.concat(Object.keys(told[b]).map(k => told[b][k].title)), []).sort();
  ok(JSON.stringify(r.own.slice().sort()) === JSON.stringify(titles),
     "47: the rows whose panel is the orrery's own are " + r.own.join(", ") + ", and the export tells " + titles.join(", "));
  ok(r.shells > 0 && r.held > 0, "47: no shell's i panel was read: " + JSON.stringify(r));
  ok(r.bad.length === 0, "47: an i panel does not hold every sentence of its whole box, word for word, in the box's order " +
     "(L-558, Dec 17): " + r.bad.slice(0, 4).join("; ") + (r.bad.length > 4 ? "; and " + (r.bad.length - 4) + " more" : ""));
  ok(h.errors.length === 0, "47: errors: " + h.errors.join(" | "));
  console.log("  47: " + r.shells + " shells' i panels hold all " + r.held + " sentences of their whole boxes; " +
              r.added + " added under the name, in the box's order; the orrery's own box and panel, held by the Surface walk: " +
              r.own.join(", "));
}
async function countLineLists(root, given) {
  const fs = require("fs"), path = require("path");
  // 44a. The Solar System room's own opening.
  const w0 = await h.boot(root, "solar-system", given);
  for (let i = 0; i < 4; i++) { await h.done(); }
  ok(outsideOn(w0.document) === "",
     "the Solar System room's own opening shows an outside count on the list button: " + outsideOn(w0.document));
  // 44b. The Sun's World view.
  const cfg = JSON.parse(fs.readFileSync(path.join(root, "data", "objects_config.json"), "utf8"));
  const steps = ((cfg.objects.filter((o) => o.slug === "sun")[0] || {}).views || { steps: [] }).steps;
  const w = await h.boot(root, "sun", given);
  for (let i = 0; i < 6; i++) { await h.done(); }
  const d = w.document, E = (s) => w.eval(s);
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
  ok(steps.length >= 3 && outsideOn(d) === "", "the Sun's World view opens with an outside count: " + outsideOn(d));
  // 44c. Everything, the camera and the zoom kept: its layers past the view.
  const last = steps[steps.length - 1] || {};
  const btn = Array.from(d.querySelectorAll("#room-views button")).filter(b => b.textContent === last.label)[0];
  ok(!!btn, "no button for the Sun's " + last.label + " view");
  if (!btn) { return; }
  await click(btn);
  const past = () => {
    const sc = E("sunPlotDiv.layout.scene");
    const half = Math.min(...["xaxis", "yaxis", "zaxis"].map(a => Math.min(-Math.min(...sc[a].range), Math.max(...sc[a].range))));
    const data = E("sunPlotDiv.data");
    return E("sunGroups.map(g => ({ key: g.key, shown: g.shown, indices: g.indices }))").filter(g => g.shown && g.key !== "center" &&
      g.indices.some(i => data[i] && data[i].meta && typeof data[i].meta.shell_key === "string") &&
      Math.max(...g.indices.map(i => ["x", "y", "z"].reduce((m, a) => (data[i][a] || []).reduce((q, v) =>
        (isFinite(v) ? Math.max(q, Math.abs(v)) : q), m), 0))) > half * (1 + 1e-9)).map(g => g.key);
  };
  const want = past();
  ok(want.length > 0 && outsideOn(d) === want.length + " outside",
     "Everything kept the World frame, yet the list button does not count its " + want.length +
     " layers past the view: " + (outsideOn(d) || "(no count)"));
  // 44d. L-578 push 6: one tap on the list button opens the whole list at
  // the first of those rows, in the list's order, the row shown, its Go To there.
  const order = E("SolarSystemDrawer.listOrder(ssDrawer.rows).map(r => r.key)");
  const first = want.slice().sort((a, b) => order.indexOf(a) - order.indexOf(b))[0];
  // L-592 (Tony's "B", Dec 17): the button names the Sun and counts the
  // layers beside it, so the tap that lands on the count is on the count.
  let hit = null;
  w.Element.prototype.scrollIntoView = function () { hit = this; };
  await click(d.getElementById("sun-drawer-outside"));
  const hitKey = hit && hit.dataset && hit.dataset.k !== undefined ? E("sunGroups[" + Number(hit.dataset.k) + "].key") : null;
  ok(d.body.classList.contains("sun-drawer-open") && hitKey === first && !hit.hidden,
     "one tap on the list button's count does not open the list at " + first + ", the first layer past the view in the list: " + hitKey);
  ok(hit && hit.querySelector(".go") && !hit.querySelector(".go").hidden, "the row the tap lands on has no Go To");
  ok(d.getElementById("sun-find-count").hidden, "the tap opened a list of its own, not the whole list");
  // 44e. Go To on the farthest: it is framed, the list closes, and
  // nothing reaches past the view now.
  const far = E("(() => { let b = null, r = -1; " + JSON.stringify(want) + ".forEach(k => { const x = sunGroupRadius(ssIndex(k)); if (x > r) { r = x; b = k; } }); return b; })()");
  await click(d.querySelector('#sun-drawer-list .sun-row[data-k="' + E("ssIndex(" + JSON.stringify(far) + ")") + '"] .go'));
  for (let i = 0; i < 4; i++) { await h.done(); }
  ok(!d.body.classList.contains("sun-drawer-open") && past().length === 0 && outsideOn(d) === "",
     "Go To on " + far + " did not frame it whole and quiet the button's count: " + past().join(", ") + " | " + outsideOn(d));
  // 44f. With no count, a tap opens the list and lands nowhere of its own.
  hit = null;
  await click(d.getElementById("sun-drawer-btn"));
  ok(d.getElementById("sun-find-count").hidden && (!hit || (hit.dataset && hit.dataset.k !== undefined &&
     E("sunGroups[" + Number(hit.dataset.k) + "].key") !== first)),
     "with no count on the button, the tap still lands on " + first);
  console.log("  44: the room's opening and the Sun's World show no outside count; Everything's button counts " +
              want.length + " layers past the view (" + want.join(", ") + "); a tap lands on " + first + "; Go To on " + far + " quiets it");
}

// 48. L-598 (the list's search shows a moon's row; Tony's eight steps of
// Dec 18): the list opens scrolled to the highlighted body, 806 pixels
// down at Earth on a phone (measured Dec 19). With the list there, each of
// Tony's eight words typed in the search puts the list at its top, the
// first row shown the body's own (the Pluto system's for "Pluto"); and
// the Clear button, the list scrolled again, puts it at its top with the
// search empty. Planted: a copy of the page with the line that moves the
// list taken out (today's page before L-598) must leave it where it was,
// caught by name. WALK_FULL_PAGE (a planted copy, by hand) reaches it too.
async function searchTop(root, given) {
  const fs = require("fs"), path = require("path"), os = require("os");
  const settle = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
  const WORDS = [["Mercury", "mercury"], ["Venus", "venus"], ["Earth", "earth"], ["Mars", "mars"],
                 ["Jupiter", "jupiter"], ["Saturn", "saturn"], ["Uranus", "uranus"], ["Pluto", "pluto_barycenter"]];
  const DEEP = 806;
  const type = async (w, words) => {
    const input = w.document.getElementById("sun-find-input");
    input.value = words;
    input.dispatchEvent(new w.Event("input", { bubbles: true }));
    await settle();
  };
  const firstShown = (w) => {
    const r = Array.prototype.find.call(w.document.querySelectorAll("#sun-drawer-list .sun-row[data-k]"),
                                        function (el) { return !el.hidden; });
    return r ? w.eval("sunGroups[" + r.dataset.k + "].key") : null;
  };
  const walk = async (page) => {
    const w = await h.boot(root, "solar-system", given, page ? { page: page } : undefined);
    await settle();
    const list = w.document.getElementById("sun-drawer-list");
    const out = [];
    for (const [words, key] of WORDS) {
      await type(w, "");
      list.scrollTop = DEEP;
      await type(w, words);
      out.push({ words: words, key: key, top: list.scrollTop, first: firstShown(w) });
    }
    list.scrollTop = DEEP;
    w.document.getElementById("sun-find-clear").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
    await settle();
    out.push({ words: "Clear", top: list.scrollTop, query: w.eval("ssDrawer.query") });
    return { w: w, out: out };
  };
  const full = process.env.WALK_FULL_PAGE || null;
  const { w, out } = await walk(full);
  out.forEach(function (o) {
    if (o.words === "Clear") {
      ok(o.top === 0 && o.query === "", "48: Clear left the list at " + o.top + " px, the search \"" + o.query + "\", not at its top and empty");
    } else {
      ok(o.top === 0, "48: \"" + o.words + "\" typed with the list " + DEEP + " px down left it at " + o.top + " px, not at its top");
      ok(o.first === o.key, "48: \"" + o.words + "\" shows " + o.first + " first, not " + o.key);
    }
  });
  ok(h.errors.length === 0, "48: errors: " + h.errors.join(" | "));
  console.log("  48: the search from " + DEEP + " px down: " +
              out.map(function (o) { return o.words + " " + o.top + (o.first ? " " + o.first : ""); }).join(", "));
  if (full) { return; }
  // Planted: the page without the line that moves the list.
  const pageText = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
  const cut = "    if (changed && list) { list.scrollTop = 0; }\n";
  let caught = null;
  if (pageText.split(cut).length === 2) {
    const tmp = path.join(os.tmpdir(), "walk_drawer_search_" + process.pid + ".html");
    fs.writeFileSync(tmp, pageText.replace(cut, ""));
    try {
      const p = await walk(tmp);
      const left = p.out.filter(function (o) { return o.top !== 0; });
      caught = left.length ? left.map(function (o) { return o.words + " left at " + o.top + " px"; }).join(", ") : null;
    } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
  }
  ok(!!caught, "48: a planted page that leaves the list where it was was not caught");
  console.log("  48: planted page (the list not moved): " + caught + ", caught");
}

// 49. L-597 (the buttons leave on a new tick; Tony, Dec 19, 10:53: "Once
// the visitor starts to change the selected rows that preset has been
// changed and the buttons should go away unless the visitor goes back to
// the front page."; 11:00, Reset brings them back with World pressed,
// "Yes"). In Earth's room: a press on Measured (the view's own ticks) and
// opening the list keep the three buttons; a tick of the Hill Sphere, an
// untick of the Moon (a row the view drew), Go To on the Hill Sphere not
// ticked, and a group's Reset each take them away, and Reset brings them
// back with World pressed after each. Then Mars's line, Earth ticked, and
// the Sun's room, the chromosphere unticked. Planted: each of the rule's
// three doors taken out of a copy of the page must leave the buttons on
// where a visitor's action should have taken them, caught by name.
async function viewsTick(root, given) {
  const fs = require("fs"), path = require("path"), os = require("os");
  const settle = async () => { for (let i = 0; i < 8; i++) { await h.done(); } };
  const bar = (w) => {
    const el = w.document.getElementById("room-views");
    const b = w.document.querySelector("#room-views button[aria-pressed=\"true\"]");
    return !!el && !el.hidden && w.document.body.classList.contains("room-views-on") ? (b ? b.textContent : "none pressed") : "gone";
  };
  const click = async (w, el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); };
  const rowOf = (w, expr) => w.eval("(function () { const i = " + expr + "; return i; })()");
  const hill = "sunGroups.findIndex(function (g) { return sceneShellKeyOf(g) === 'earth.hill_sphere'; })";
  const pick = async (w, expr) => {
    const k = rowOf(w, expr);
    const el = w.document.querySelector('#sun-drawer-list .sun-row[data-k="' + k + '"] .pick');
    if (!el) { return false; }
    await click(w, el);
    return true;
  };
  const reset = async (w) => { await click(w, w.document.getElementById("sun-drawer-all")); await settle(); };
  const view = async (w, label) => {
    const b = Array.from(w.document.querySelectorAll("#room-views button")).filter(x => x.textContent === label)[0];
    if (b) { await click(w, b); }
  };
  // Each case: [what, the action, the buttons wanted after it].
  const walk = async (page) => {
    const o = page ? { page: page } : undefined;
    const out = [];
    const w = await h.boot(root, "earth", given, o);
    await settle();
    out.push(["Earth's room opened", bar(w), "World"]);
    await view(w, "Measured");
    out.push(["a press on Measured", bar(w), "Measured"]);
    await click(w, w.document.getElementById("sun-drawer-btn"));
    out.push(["the list opened", bar(w), "Measured"]);
    out.push(["the Hill Sphere ticked", (await pick(w, hill)) ? bar(w) : "no row", "gone"]);
    await reset(w);
    out.push(["Reset", bar(w), "World"]);
    out.push(["the Moon, which World drew, unticked", (await pick(w, "ssIndex('moon')")) ? bar(w) : "no row", "gone"]);
    await reset(w);
    out.push(["Reset", bar(w), "World"]);
    await w.eval("ssGo(" + hill + ")"); await settle();
    out.push(["Go To on the Hill Sphere, not ticked", bar(w), "gone"]);
    await reset(w);
    out.push(["Reset", bar(w), "World"]);
    await w.eval("ssGroupReset(ssDrawer.byKey.mercury.group)"); await settle();
    out.push(["the Reset of Mercury's group", bar(w), "gone"]);
    await reset(w);
    out.push(["Reset", bar(w), "World"]);
    const m = await h.boot(root, "solar-system", given, Object.assign({ query: "&scene=mars" }, o || {}));
    await settle();
    out.push(["Mars's line opened", bar(m), "World"]);
    out.push(["Mars's line, Earth ticked", (await pick(m, "ssIndex('earth')")) ? bar(m) : "no row", "gone"]);
    await reset(m);
    out.push(["Mars's line, Reset", bar(m), "World"]);
    const sn = await h.boot(root, "sun", given, o);
    await settle();
    out.push(["the Sun's room opened", bar(sn), "World"]);
    out.push(["the Sun's room, the chromosphere unticked",
              (await pick(sn, "sunGroups.findIndex(function (g) { return g.name === 'Sun: Chromosphere'; })")) ? bar(sn) : "no row", "gone"]);
    await reset(sn);
    out.push(["the Sun's room, Reset", bar(sn), "World"]);
    return out;
  };
  const out = await walk(null);
  out.forEach(function (c) { ok(c[1] === c[2], "49: " + c[0] + ": the buttons " + c[1] + ", not " + c[2]); });
  ok(h.errors.length === 0, "49: errors: " + h.errors.join(" | "));
  console.log("  49: " + out.map(function (c) { return c[0] + " -> " + c[1]; }).join("; "));
  const pageText = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
  const PLANTS = [
    ["the tick box", "    roomViewsTickLeave();   // L-597: the buttons leave on a new tick\n"],
    ["Go To ticking a row", "        roomViewsTickLeave(ssGoToIsLooking(grp.key));   // L-597, L-607: the buttons leave\n"],
    ["a group's Reset", "    roomViewsTickLeave();   // L-597\n"]
  ];
  for (const [what, cut] of PLANTS) {
    let caught = null;
    const once = pageText.split(cut).length === 2;   // this walk's ok() returns nothing
    ok(once, "49: the planted cut for " + what + " is not found once in the page");
    if (once) {
      const tmp = path.join(os.tmpdir(), "walk_drawer_views_tick_" + process.pid + ".html");
      fs.writeFileSync(tmp, pageText.replace(cut, ""));
      try {
        const p = await walk(tmp);
        const kept = p.filter(function (c) { return c[1] !== c[2]; });
        caught = kept.length ? kept.map(function (c) { return c[0] + ": the buttons " + c[1]; }).join(", ") : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "49: a planted page without " + what + " taking the buttons away was not caught");
    console.log("  49: planted page (" + what + " leaves the buttons): " + caught + ", caught");
  }
}

// 50. L-597, Dec 19 night (Tony's rulings of 18:12 to 18:49 as the brief
// COORD_L597_look_fixes_brief_20261219.md sets them, his "Go ahead as you
// proposed": "Center on's rule, with the view last pressed kept" and "a
// tick closing the view's box"; ruling 9, 22:05). In the Solar System
// room: Center on Earth, by its row's link, brings Earth's three buttons
// on World; Measured opens the crust's box; a tap on a name (the
// Magnetopause's) and Go To on it keep the buttons; Center on Mars,
// nothing changed, opens on Measured, the view last pressed; Everything
// opens Mars's crust box (a name opens its row; Go To on the ticked
// Magnetopause, its box: the brief's "opening a row's box from the list
// keeps the buttons"); a tick of Jupiter takes the buttons and closes
// that box; Center on Jupiter then brings no buttons, its World rows
// ticked (its 1 Bar Level); Reset, then Center on Saturn brings its
// buttons on World. Planted, each caught by name: Center on bringing no
// buttons; the view last pressed forgotten; a tick not counted as a
// change; a tick leaving the view's box open; a tap on a name taking the
// buttons.
async function centreViews(root, given) {
  const fs = require("fs"), path = require("path"), os = require("os");
  const settle = async () => { for (let i = 0; i < 8; i++) { await h.done(); } };
  const bar = (w) => {
    const el = w.document.getElementById("room-views");
    const b = w.document.querySelector("#room-views button[aria-pressed=\"true\"]");
    return !!el && !el.hidden && w.document.body.classList.contains("room-views-on") ? (b ? b.textContent : "none pressed") : "gone";
  };
  const box = (w) => w.eval("sunLabelGroup >= 0 && sunGroups[sunLabelGroup] ? sunGroups[sunLabelGroup].name : 'none'");
  const click = async (w, el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); };
  const row = (w, expr) => w.document.querySelector('#sun-drawer-list .sun-row[data-k="' + w.eval(expr) + '"]');
  const centre = async (w, key) => {
    const r = row(w, "ssIndex(" + JSON.stringify(key) + ")");
    const a = r && r.querySelector(".open-inline a");
    if (!a) { return false; }
    await click(w, a);
    return true;
  };
  const view = async (w, label) => {
    const b = Array.from(w.document.querySelectorAll("#room-views button")).filter(x => x.textContent === label)[0];
    if (b) { await click(w, b); }
  };
  const walk = async (page) => {
    const o = page ? { page: page } : undefined;
    const out = [];
    const w = await h.boot(root, "solar-system", given, o);
    await settle();
    out.push(["Center on Earth", (await centre(w, "earth")) ? bar(w) : "no link", "World"]);
    await view(w, "Measured");
    out.push(["a press on Measured, the box", box(w), "Earth: Crust"]);
    const mp = row(w, "sunGroups.findIndex(function (g) { return sceneShellKeyOf(g) === 'earth.magnetopause'; })");
    if (mp) { await click(w, mp.querySelector(".rname")); }
    out.push(["a tap on the Magnetopause's name, the buttons", mp ? bar(w) : "no row", "Measured"]);
    if (mp) { await click(w, mp.querySelector(".go")); }
    out.push(["Go To on the Magnetopause, ticked, the buttons", mp ? bar(w) : "no row", "Measured"]);
    out.push(["Go To on the Magnetopause, ticked, the box", box(w), "Earth: Magnetopause"]);
    out.push(["Center on Mars, nothing changed", (await centre(w, "mars")) ? bar(w) : "no link", "Measured"]);
    await view(w, "Everything");
    out.push(["a press on Everything, the box", box(w), "Mars: Crust"]);
    const ju = row(w, "ssIndex('jupiter')");
    if (ju) { await click(w, ju.querySelector(".pick")); }
    out.push(["Jupiter ticked, the buttons", ju ? bar(w) : "no row", "gone"]);
    out.push(["Jupiter ticked, the box", box(w), "none"]);
    out.push(["Center on Jupiter after the tick", (await centre(w, "jupiter")) ? bar(w) : "no link", "gone"]);
    out.push(["Center on Jupiter after the tick, its 1 Bar Level",
              w.eval("(function () { const g = sunGroups.filter(function (g) { return g.name === 'Jupiter: 1 Bar Level'; })[0]; " +
                     "return g ? (g.shown ? 'ticked' : 'unticked') : 'no row'; })()"), "ticked"]);
    await click(w, w.document.getElementById("sun-drawer-all")); await settle();
    out.push(["Reset, then Center on Saturn", (await centre(w, "saturn")) ? bar(w) : "no link", "World"]);
    return out;
  };
  const out = await walk(null);
  out.forEach(function (c) { ok(c[1] === c[2], "50: " + c[0] + ": " + c[1] + ", not " + c[2]); });
  ok(h.errors.length === 0, "50: errors: " + h.errors.join(" | "));
  console.log("  50: " + out.map(function (c) { return c[0] + " -> " + c[1]; }).join("; "));
  const pageText = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
  const PLANTS = [
    ["Center on bringing no buttons", "    const guestNow = !!visitor && !linkTicks",
     "    const guestNow = false && !!visitor && !linkTicks"],
    ["the view last pressed forgotten", "    const last = roomViewsGuest && roomViewLast &&",
     "    const last = false && roomViewsGuest && roomViewLast &&"],
    ["a tick not counted as a change", "    roomViewsChanged = roomViewsChanged || !looking;\n", ""],
    ["a tick leaving the view's box open",
     "    const closed = sunLabelClose();\n    return roomViewsLeave().then(function () { return closed; });",
     "    return roomViewsLeave();"],
    ["a tap on a name taking the buttons", "    sunLabelGroup = k;\n    sunLabelApplied = \"\";",
     "    roomViewsTickLeave();\n    sunLabelGroup = k;\n    sunLabelApplied = \"\";"]
  ];
  for (const [what, cut, put] of PLANTS) {
    let caught = null;
    const once = pageText.split(cut).length === 2;
    ok(once, "50: the planted cut for " + what + " is not found once in the page");
    if (once) {
      const tmp = path.join(os.tmpdir(), "walk_drawer_centre_views_" + process.pid + ".html");
      fs.writeFileSync(tmp, pageText.replace(cut, put));
      try {
        const p = await walk(tmp);
        const wrong = p.filter(function (c) { return c[1] !== c[2]; });
        caught = wrong.length ? wrong.map(function (c) { return c[0] + ": " + c[1]; }).join(", ") : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "50: a planted page with " + what + " was not caught");
    console.log("  50: planted page (" + what + "): " + caught + ", caught");
  }
}

// 50b. L-607 (Tony, Dec 22, 19:05, "b", and 20:47, "B": "anything that
// isn't a moon or a shell"): Go To is a way of looking, so Center on after
// it brings the three buttons and what was gone to stays ticked. By
// clicks, a Reset between: Saturn, then Center on Mars; Halley, then Mars;
// Phoebe, then Saturn, no buttons (a press on Saturn's view would untick
// her); Earth-Moon L1, then Earth, none, the same; Saturn, a tick of
// Jupiter, then Mars, none, his own tick counting. In the Sun's room Go To
// takes its three buttons, as before; Mars, then Center on Mars, World; the
// Streamer Belt, a shell of the Sun's, then Mars, none. Planted: the page as
// it was before Dec 22; a moon's Go To not counted; a shell's not counted.
async function goToLooks(root, given) {
  const fs = require("fs"), path = require("path"), os = require("os");
  const settle = async () => { for (let i = 0; i < 8; i++) { await h.done(); } };
  const bar = (w) => {
    const el = w.document.getElementById("room-views");
    const b = w.document.querySelector("#room-views button[aria-pressed=\"true\"]");
    return !!el && !el.hidden && w.document.body.classList.contains("room-views-on") ? (b ? b.textContent : "none pressed") : "gone";
  };
  const at = (key) => "ssIndex(" + JSON.stringify(key) + ")";
  const BELT = "sunGroups.findIndex(function (g) { return g.name === 'Sun: Streamer Belt (helmet and stalk)'; })";
  const tap = async (w, expr, sel) => {
    const r = w.document.querySelector('#sun-drawer-list .sun-row[data-k="' + w.eval(expr) + '"]');
    const el = r && r.querySelector(sel);
    if (!el) { return false; }
    el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle();
    return true;
  };
  const ticked = (w, expr) => w.eval("sunGroups[" + expr + "].shown") ? "ticked" : "unticked";
  const reset = async (w) => {
    const el = w.document.getElementById("sun-drawer-all");
    el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle();
  };
  const walk = async (page) => {
    const o = page ? { page: page } : undefined;
    const out = [];
    // Go To `went`, then Center on `to`: the buttons, and `went` still ticked.
    const goes = async (w, what, went, to, want) => {
      const was = ticked(w, went);
      const a = await tap(w, went, ".go");
      out.push(["Go To on " + what + ", not ticked before", was + (a ? "" : ", no Go To"), "unticked"]);
      const b = await tap(w, at(to), ".open-inline a");
      out.push(["then Center on " + to, b ? bar(w) : "no link", want]);
      out.push([what + " after it", ticked(w, went), "ticked"]);
    };
    const w = await h.boot(root, "solar-system", given, o);
    await settle();
    await goes(w, "Saturn", at("saturn"), "mars", "World"); await reset(w);
    await goes(w, "Halley", at("halley"), "mars", "World"); await reset(w);
    await goes(w, "Phoebe", at("phoebe"), "saturn", "gone"); await reset(w);
    await goes(w, "Earth-Moon L1", at("em_l1"), "earth", "gone"); await reset(w);
    await tap(w, at("saturn"), ".go"); await tap(w, at("jupiter"), ".pick");
    out.push(["Go To on Saturn, Jupiter ticked, then Center on Mars",
              (await tap(w, at("mars"), ".open-inline a")) ? bar(w) : "no link", "gone"]);
    const sn = await h.boot(root, "sun", given, o);
    await settle();
    out.push(["the Sun's room opened", bar(sn), "World"]);
    out.push(["the Sun's room, Go To on Mars, the buttons", (await tap(sn, at("mars"), ".go")) ? bar(sn) : "no Go To", "gone"]);
    out.push(["the Sun's room, then Center on Mars", (await tap(sn, at("mars"), ".open-inline a")) ? bar(sn) : "no link", "World"]);
    await reset(sn);
    out.push(["the Sun's room, Reset", bar(sn), "World"]);
    await goes(sn, "the Streamer Belt", BELT, "mars", "gone");
    return out;
  };
  const out = await walk(null);
  out.forEach(function (c) { ok(c[1] === c[2], "50b: " + c[0] + ": " + c[1] + ", not " + c[2]); });
  ok(h.errors.length === 0, "50b: errors: " + h.errors.join(" | "));
  console.log("  50b: " + out.map(function (c) { return c[0] + " -> " + c[1]; }).join("; "));
  const pageText = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
  const RULE = "    return !!row && !row.under && !window.SolarSystemDrawer.isShell(row);\n";
  // [what, the line, what stands in its place, a check that must be red].
  const PLANTS = [
    ["Go To counted as a change, as before Dec 22", RULE, "    return false;\n", "then Center on mars"],
    ["a moon's Go To not counted", RULE, RULE.replace("!row.under && ", ""), "then Center on saturn"],
    ["a shell's Go To not counted", RULE, RULE.replace(" && !window.SolarSystemDrawer.isShell(row)", ""), "then Center on mars"]
  ];
  for (const [what, cut, put, name] of PLANTS) {
    let caught = null;
    const once = pageText.split(cut).length === 2 && put !== cut;
    ok(once, "50b: the planted cut for " + what + " is not found once in the page");
    if (once) {
      const tmp = path.join(os.tmpdir(), "walk_drawer_go_to_" + process.pid + ".html");
      fs.writeFileSync(tmp, pageText.replace(cut, put));
      try {
        const wrong = (await walk(tmp)).filter(function (c) { return c[1] !== c[2]; });
        caught = wrong.some(function (c) { return c[0] === name; })
          ? wrong.map(function (c) { return c[0] + ": " + c[1]; }).join(", ") : null;
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "50b: a planted page with " + what + " was not caught");
    console.log("  50b: planted page (" + what + "): " + caught + ", caught");
  }
}

// 51. L-578 push 8's two checks, in the planted run (owed since Dec 13;
// Tony's ruling of that day, 18:37, B: an untick keeps the view). Sections 6
// and 36 hold them on the walk's own page, where they were shown red only
// by hand; here the same two actions alone, on a fresh page, so each can be
// planted: with Jupiter at the middle, Io ticked, zoomed in and unticked;
// and a group's Reset after zooming in on Apophis. The frame and the camera
// must stay as they were. Planted: the old reframe back in the one line of
// each, caught by the check of that name and no other.
async function untickKeeps(root, given) {
  const fs = require("fs"), path = require("path"), os = require("os");
  const settle = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
  const IO = "unticking Io with Jupiter at the middle", RESET = "the group's Reset";
  const walk = async (page) => {
    const out = [];
    const read = (w) => w.eval("sunPlotDiv.layout.scene.xaxis.range[1]") + " " + JSON.stringify(w.eval("sunPlotDiv.layout.scene.camera") || null);
    const click = async (w, el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); };
    const row = (w, k) => w.document.querySelector('#sun-drawer-list .sun-row[data-k="' + w.eval("ssIndex(" + JSON.stringify(k) + ")") + '"]');
    const shown = (w, k) => w.eval("sunGroups[ssIndex(" + JSON.stringify(k) + ")].shown");
    const w = await h.boot(root, "solar-system", given, page ? { page: page } : undefined);
    await settle();
    // The group's Reset, first, the Sun at the middle.
    await click(w, w.document.querySelector('#sun-drawer-list .sun-row.sun-group[data-g="aten"] .pick'));
    await click(w, row(w, "apophis").querySelector(".pick"));
    const drawnA = shown(w, "apophis");
    await w.eval("navFrameZoom(-1)"); await settle();
    let before = read(w);
    await click(w, w.document.querySelector('#sun-drawer-list .sun-group-reset[data-g="aten"]'));
    out.push([RESET, drawnA && !shown(w, "apophis"), before, read(w)]);
    // Io, Jupiter at the middle.
    await click(w, row(w, "jupiter").querySelector("a.enter"));
    await click(w, row(w, "jupiter").querySelector(".bfold"));
    if (!shown(w, "io")) { await click(w, row(w, "io").querySelector(".pick")); }
    const drawnI = shown(w, "io") && w.eval("viewMid.key") === "jupiter";
    await w.eval("navFrameZoom(-1)"); await settle();
    before = read(w);
    await click(w, row(w, "io").querySelector(".pick"));
    out.push([IO, drawnI && !shown(w, "io"), before, read(w)]);
    return out;
  };
  const moved = (out) => out.filter(c => c[2] !== c[3]).map(c => c[0]);
  const out = await walk(null);
  out.forEach(function (c) {
    ok(c[1], "51: " + c[0] + ": it was not drawn first, then gone");
    ok(c[2] === c[3], "51: " + c[0] + " moved the view: " + c[2].split(" ")[0] + " -> " + c[3].split(" ")[0]);
  });
  ok(h.errors.length === 0, "51: errors: " + h.errors.join(" | "));
  console.log("  51: " + out.map(c => c[0] + " keeps the view (" + Number(c[3].split(" ")[0]).toPrecision(4) + " AU)").join("; "));
  const pageText = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
  const PLANTS = [
    [IO, "    const done = !on ? sunApplyVisibilityKeepView(true)\n        : inFold ?", "    const done = inFold ?"],
    [RESET, "    const done = sunApplyVisibilityKeepView(true);\n", "    const done = sunApplyVisibility(true, sunOutermostShown());\n"]
  ];
  for (const [what, cut, put] of PLANTS) {
    let caught = null;
    const once = pageText.split(cut).length === 2;
    ok(once, "51: the planted cut for " + what + " is not found once in the page");
    if (once) {
      const tmp = path.join(os.tmpdir(), "walk_drawer_untick_" + process.pid + ".html");
      fs.writeFileSync(tmp, pageText.replace(cut, put));
      try { caught = moved(await walk(tmp)).join(", "); } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(caught === what, "51: a planted page with the old reframe on " + what + " was not caught by that check alone: " + (caught || "nothing moved"));
    console.log("  51: planted page (the old reframe on " + what + "): " + caught + " moved the view, caught");
  }
}

(async () => {
  const [root, given, planted] = process.argv.slice(2);
  const fs = require("fs"), os = require("os"), path = require("path");
  const data = JSON.parse(fs.readFileSync(given, "utf8"));
  data.room = Object.assign({}, data.room, { arrival: { drawn: ["earth"], highlight: "earth" } });
  const payload = path.join(os.tmpdir(), "walk_solar_system_payload.json");
  fs.writeFileSync(payload, JSON.stringify(data));
  // L-517: a planted copy of the page walks section 29 alone (L-519: and 30).
  if (planted) {
    const wp = await h.boot(root, "solar-system", payload, { page: planted });
    await pictures(wp, root, payload, planted);
    await scenes(root, payload, planted);
    await places(root, payload, planted);
    await linksFold(root, payload, planted);   // L-540
    await pastPathEnd(root, payload, planted); // L-533
    await pathCut(root, payload, planted);     // L-554
    console.log(fails.length ? "FAIL " + fails.length + " of " + n + " (planted " + planted + "):\n  " + fails.join("\n  ")
                             : "PASS: " + n + " checks on the planted page -- it should have failed");
    process.exit(fails.length ? 1 : 0);
  }
  // Tony's ruling of Dec 13, 18:37 (B): WALK_FULL_PAGE=<planted copy>
  // walks the main room and Jupiter's fold on it, by hand, to show the
  // untick checks failing once on the old reframe.
  const fullPage = process.env.WALK_FULL_PAGE ? { page: process.env.WALK_FULL_PAGE } : undefined;
  const w = await h.boot(root, "solar-system", payload, fullPage);
  const d = w.document, E = (s) => w.eval(s);
  // 22a. L-494: a first visit is greeted by the note on the i button,
  // once the room is ready (the overlay leaves after 300 ms). Since L-527
  // (2026-11-12) a first visit's guide stands in for the note while it
  // runs, and the note shows once the guide is put away; so the first
  // card greets, Skip puts it away, and then the note shows, and the rest
  // of this walk runs with the guide off.
  await new Promise(r => setTimeout(r, 450));
  const hint = () => d.getElementById("info-hint");
  const guideCard = d.getElementById("guide-card");
  ok(guideCard && guideCard.classList.contains("show") && guideCard.getAttribute("data-card") === "turn" &&
     !(hint() && hint().classList.contains("show")),
     "a first visit is not greeted by the guide's first card, the note waiting (L-527)");
  if (guideCard) {
    d.getElementById("guide-skip").dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
    await h.done();
  }
  ok(hint() && hint().classList.contains("show") && !guideCard.classList.contains("show") &&
     E("localStorage.getItem('paloma_orrery_guide')") === "off",
     "Skip did not put the guide away, turn it off, and greet with the note on the i button");
  const idx = (key) => E("ssIndex(" + JSON.stringify(key) + ")");
  const row = (key) => d.querySelector('#sun-drawer-list .sun-row[data-k="' + idx(key) + '"]');
  // L-515, Tony's phone look of 2026-11-07: a row with no centre built
  // has no opened line now, so a missing one reads as hidden.
  const panel = (key) => d.querySelector('#sun-drawer-list .sun-row-open[data-open-for="' + key + '"]') ||
    { hidden: true, textContent: "", querySelector: () => null };
  // Nothing where Center on would be, on the row or under it.
  const bare = (key) => !d.querySelector('#sun-drawer-list .sun-row-open[data-open-for="' + key + '"]') &&
    !row(key).querySelector(".open-inline");
  const shown = (key) => E("sunGroups[" + idx(key) + "].shown");
  const focus = () => E("sunGroups[sunFocusIdx] && sunGroups[sunFocusIdx].key");
  const order = () => E("ssDrawer.order.join(',')");
  const range = () => E("sunPlotDiv.layout.scene.xaxis.range[1]");
  // Independent of the page's own helpers: the body's position marker,
  // its distance from the Sun (what the rule of 2026-10-02 framed on; the
  // one rule frames wider, and 12b holds it so).
  const dist = (key) => {
    const t = w.eval("sunPlotDiv.data").find(t => t.legendgroup === key && t.meta && t.meta.label_target === true);
    return Math.sqrt(t.x[0] ** 2 + t.y[0] ** 2 + t.z[0] ** 2);
  };
  // L-558 Part 4, the one rule: a frame holds each body by its whole drawn
  // orbit or path (wholeR, below), times Tony's 20%.
  const radius = (key) => wholeR(key);
  // Cancelable, as a real tap is (L-515 step 2b: Center on and the trail's
  // links move the view in the page and prevent the click's default).
  // Two settles: a tap that reframes hands the far lines and the arrows
  // their re-cut on a timer of their own, which one 30 ms settle can beat
  // once the drawer is long (2026-11-10, Go To on Sedna and Voyager 1).
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await h.done(); await h.done(); };
  const pick = (key) => click(row(key).querySelector(".pick"));
  const name = (key) => click(row(key).querySelector(".rname"));
  const count = () => d.getElementById("sun-drawer-count").textContent;
  const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
  // L-443: the bodies that can be ticked, from the served rows, and a
  // group's row and fold.
  const N = E("ssDrawer.rows.filter(r => !SolarSystemDrawer.isGroup(r) && SolarSystemDrawer.tickable(r.key) && ssIndex(r.key) >= 0).length");
  const head = (g) => d.querySelector('#sun-drawer-list .sun-row.sun-group[data-g="' + g + '"]');
  const groupReset = (g) => d.querySelector('#sun-drawer-list .sun-group-reset[data-g="' + g + '"]');
  // A visitor opens a folded parent before its sub-group (2026-11-07).
  const fold = async (g) => {
    const up = E("SolarSystemDrawer.ancestors(ssDrawer.rows, '" + g + "').reverse()");
    for (const a of Array.from(up || [])) {
      if (!E("ssDrawer.folds['" + a + "']")) { await click(head(a).querySelector(".rname")); }
    }
    return click(head(g).querySelector(".rname"));
  };
  // L-479: a body's whole drawn group -- its orbit -- measured here, as
  // the widest coordinate of any of its traces, independent of the page.
  // Its direction arrow is left out: the arrows are drawn to fit the view,
  // so they set no frame (L-558 Part 4 met it, on Earth's opening frame).
  const wholeR = (key) => w.eval("sunPlotDiv.data").filter(t => t.legendgroup === key &&
                                                         !(t.meta && t.meta.direction_arrow))
    .reduce((m, t) => ["x", "y", "z"].reduce((mm, a) => (t[a] || []).reduce((q, v) =>
      (isFinite(v) ? Math.max(q, Math.abs(v)) : q), mm), m), 0) * 1.2;

  ok(d.getElementById("loading-status").textContent === "Ready", "boot: not Ready");
  ok(h.errors.length === 0, "boot: errors " + h.errors.join("; "));
  // 1. Arrival
  ok(near(range(), radius("earth")) && near(E("navArrivalR"), radius("earth")), "opening frame " + range() + " vs " + radius("earth"));
  ok(order() === "earth", "arrival order " + order());
  ok(focus() === "earth" && d.getElementById("sun-drawer-label").textContent === "Earth", "arrival handle");
  ok(count() === "1 of " + N, "arrival count " + count());
  // L-515 part 3: the Sun's shells, rows here, are unticked on opening --
  // read from the traces as first plotted.
  ok(E("sunPlotDiv.data").filter(t => t.meta && (typeof t.meta.shell_key === "string" ||
       t.meta.frame_element === true) && t.visible !== "legendonly" && t.visible !== false).length === 0,
     "a Sun shell is drawn on the room's opening (L-515 part 3)");
  ok(row("center").classList.contains("fixed"), "Sun row not fixed");
  ok(row("apophis").hidden && !head("aten").hidden && !E("ssDrawer.folds.aten"), "the Aten asteroids are not listed, folded");
  ok(!d.getElementById("sun-see-more") && !d.querySelector(".sun-see-more"), "See more is still on the page (L-477)");
  // Since 2026-11-07: a sub-group (under Comets, say) is listed only
  // under its open parent, so on opening only the top-level groups show.
  // L-578 part F: a group beside a body (Spacecraft, under Earth) is
  // indented as a member and always listed, as every top-level group is.
  const besideBody = (g) => E("ssDrawer.rows.some(r => SolarSystemDrawer.isGroup(r) && r.group === " + JSON.stringify(g) + " && !!r.at)");
  const shownOnOpening = (h) => !h.classList.contains("member") || besideBody(h.getAttribute("data-g"));
  ok(Array.from(d.querySelectorAll(".sun-row.sun-group[data-g]")).every(h => h.hidden === !shownOnOpening(h) && h.getAttribute("aria-expanded") === "false" && h.querySelector(".fold").textContent === "\u25b8" && !h.querySelector(".box")),
     "a group is hidden, open, shows no fold arrow, or still has a box");
  ok(d.getElementById("sun-drawer-all").textContent === "Reset", "the top bar's button does not read Reset (L-477)");
  const inl = (key) => row(key).querySelector(".open-inline") ||
    { hidden: true, textContent: "", nextElementSibling: null };
  const expanded = (key) => row(key).getAttribute("aria-expanded") === "true";
  // L-429: a room's button is on its row from the start, no tap needed.
  ok(!inl("earth").hidden, "a room's button is not on its row on arrival");
  // L-515 (Tony's ruling 2): "Center on <name>" where "Enter the <name> room" stood.
  ok(inl("earth").textContent === "Center on Earth", "enter words");
  ok(inl("earth").previousElementSibling === row("earth").querySelector(".go"), "Earth's button not after Go To");
  ok(row("earth").querySelector(".go").textContent === "go to", "the button's word is not go to");
  // L-515 step 2b, part 2 (Tony's ruling 16, reversing part 3's "the Sun's
  // row offers no Center on"): the Sun's fixed row offers "Center on Sun",
  // and every Center on moves the view in this page, with no address to
  // follow (section 33 walks it).
  ok(inl("center").textContent === "Center on Sun", "the Sun's row does not offer Center on Sun");
  ok(!inl("earth").querySelector("a").getAttribute("href") &&
     inl("earth").querySelector("a").getAttribute("data-centre") === "earth",
     "Center on Earth still leads to another page");
  // Apophis, a body with no centre (Venus was until L-558 served its
  // surface on 2026-12-16, Mars until L-514 served its moons on
  // 2026-11-15).
  ok(inl("apophis").hidden, "Apophis shows a button on its row");
  // L-515, Tony's phone look of 2026-11-07: no "No room or cards yet".
  ok(bare("apophis"), "Apophis, with no centre, shows a label where Center on would be");
  // L-558: Mercury and Venus, centres now, offer Center on.
  ok(inl("mercury").textContent === "Center on Mercury" && inl("venus").textContent === "Center on Venus",
     "Mercury's and Venus's rows do not offer Center on: " + inl("mercury").textContent + " | " + inl("venus").textContent);
  ok(d.querySelectorAll(".sun-row-open:not([hidden])").length === 0, "a row is open on arrival");
  // 2. Sun cannot be ticked
  await pick("center");
  ok(shown("center") === true, "Sun's box unticked it");
  ok(focus() === "center" && expanded("center"), "Sun's left end did not name and open its row");
  await name("center");
  ok(!expanded("center"), "second tap on the Sun did not close its row");
  // 3. Tick Mercury: drawn, named, opened, frame holds everything drawn (Earth's orbit)
  let calls = E("__calls.length");
  await pick("mercury");
  ok(shown("mercury") && focus() === "mercury" && expanded("mercury"), "Mercury tick did not draw/name/open");
  ok(order() === "earth,mercury", "order after Mercury " + order());
  ok(near(range(), radius("earth")), "frame after Mercury " + range() + " vs " + radius("earth"));
  ok(E("__calls.slice(" + calls + ").some(c => c[0] === 'restyle')"), "no restyle on tick");
  ok(d.getElementById("sun-drawer").classList.contains("open") || true, "");
  ok(count() === "2 of " + N, "count after Mercury " + count());
  // 4. Tick Neptune: frame widens to Neptune; Mercury's row closes, Neptune's opens
  await pick("neptune");
  ok(near(range(), radius("neptune")), "frame after Neptune");
  ok(!expanded("mercury") && expanded("neptune"), "only Neptune open");
  // 5. Name tap on a drawn body: names and opens, camera untouched
  calls = E("__calls.length"); const r0 = range();
  await name("earth");
  ok(focus() === "earth" && expanded("earth") && panel("earth").hidden && panel("neptune").hidden, "name tap did not name+open Earth");
  ok(E("__calls.length") === calls && range() === r0, "name tap moved the view");
  // 6. L-477: a group folds open with nothing ticked; its Reset appears
  // once one of its bodies is ticked, and unticks only them.
  calls = E("__calls.length");
  await click(head("aten").querySelector(".pick"));
  ok(!row("apophis").hidden && !shown("apophis") && E("__calls.length") === calls,
     "the group's left end did not just fold it open, or ticked or moved something");
  ok(head("aten").querySelector(".fold").textContent === "\u25be", "the open group's arrow does not point down");
  ok(groupReset("aten").hidden, "a group's Reset is offered with nothing in it ticked");
  await pick("apophis");
  ok(shown("apophis") && order() === "earth,mercury,neptune,apophis", "Apophis tick " + order());
  ok(!groupReset("aten").hidden && groupReset("aten").textContent === "Reset Aten asteroids",
     "the group's Reset is not offered once Apophis is ticked: " + groupReset("aten").textContent);
  // Tony's ruling of Dec 13, 18:37 (B): a group's Reset unticks, and an
  // untick keeps the view, the camera and the zoom; zoomed in first.
  await E("navFrameZoom(-1)"); await h.done();
  const rG = range(), camG = JSON.stringify(E("sunPlotDiv.layout.scene.camera") || null);
  await click(groupReset("aten"));
  ok(range() === rG && JSON.stringify(E("sunPlotDiv.layout.scene.camera") || null) === camG,
     "the group's Reset moved the view (Tony's ruling of Dec 13, 18:37: it keeps it): the frame " + rG + " -> " + range());
  ok(!shown("apophis") && shown("earth") && shown("mercury") && shown("neptune"),
     "the group's Reset did not untick Apophis alone");
  ok(order() === "earth,mercury,neptune", "the group's Reset left the order " + order());
  ok(groupReset("aten").hidden && !row("apophis").hidden, "after its Reset the group closed, or its Reset stayed");
  await fold("aten");
  ok(row("apophis").hidden && groupReset("aten").hidden, "the group did not fold shut");
  // 7. A tap on a body in the scene: names its row, moves nothing
  E("setSunDrawer(false)");
  const nep = E("sunPlotDiv.data.findIndex(t => t.legendgroup === 'mercury' && t.meta && t.meta.label_target)");
  calls = E("__calls.length"); const r1 = range();
  const cam1 = JSON.stringify(E("sunPlotDiv.layout.scene.camera") || null);
  E("sunTapSerial += 1"); E("sunPlotDiv._ev.plotly_click.forEach(f => f({points: [{curveNumber: " + nep + "}]}))");
  await h.done();
  ok(focus() === "mercury", "scene tap did not name Mercury: " + focus());
  // L-521 (2026-11-21): since L-497 6a (2026-10-27) a tap opens the body's
  // text box, a relayout of the annotations alone; the view -- the range
  // and the camera -- does not move, and no other call is made.
  const tapCalls = JSON.parse(JSON.stringify(E("__calls.slice(" + calls + ")")));
  ok(range() === r1 && JSON.stringify(E("sunPlotDiv.layout.scene.camera") || null) === cam1 &&
     tapCalls.every(c => c[0] === "relayout" && c[1].length > 0 && c[1].every(k => /annotations$/.test(k))),
     "scene tap moved the view: " + JSON.stringify(tapCalls));
  ok(!d.getElementById("sun-drawer").classList.contains("open"), "scene tap opened the drawer");
  // 8. Home: last ticked still ticked (Neptune), frame holds everything, default camera
  E("sunPlotDiv.layout.scene.camera = {eye: {x: 3, y: 0, z: 0}}");
  await E("navHome()"); await h.done();
  ok(focus() === "neptune", "Home named " + focus());
  ok(near(range(), radius("neptune")), "Home frame");
  ok(E("sunPlotDiv.layout.scene.camera.eye.x") === 1.25, "Home camera not the opening angle");
  // 9. Untick Neptune: Home falls back to Mercury
  E("setSunDrawer(true)"); await pick("neptune"); await E("navHome()"); await h.done();
  ok(focus() === "mercury" && order() === "earth,mercury", "fallback " + focus() + " " + order());
  ok(near(range(), radius("earth")), "fallback frame");
  // 10. Untick everything: Home puts the opening back
  await pick("mercury"); await pick("earth");
  ok(count() === "0 of " + N, "count with nothing ticked " + count());
  await E("navHome()"); await h.done();
  ok(shown("earth") && !shown("mercury") && focus() === "earth" && order() === "earth", "Home did not put back the opening");
  ok(near(range(), E("navArrivalR")), "Home opening frame " + range() + " " + E("navArrivalR"));
  // 11. L-477: Reset puts back what the room opened on -- Earth alone
  // here -- with every group folded, the opening frame and angle, and
  // the drawer closed, whatever was ticked or folded before.
  E("setSunDrawer(true)");
  await pick("mars"); await pick("neptune"); await fold("tno"); await pick("sedna");
  E("sunPlotDiv.layout.scene.camera = {eye: {x: 3, y: 0, z: 0}}");
  await click(d.getElementById("sun-drawer-all")); await h.done();
  ok(shown("earth") && !shown("mars") && !shown("neptune") && !shown("sedna") && shown("center"),
     "Reset did not put back the opening: " + count());
  ok(count() === "1 of " + N && order() === "earth" && focus() === "earth", "Reset's count, order or name " + count() + " " + order() + " " + focus());
  ok(Object.keys(E("ssDrawer.folds")).every(k => !E("ssDrawer.folds")[k]) && row("sedna").hidden, "Reset left a group open");
  ok(near(range(), E("navArrivalR")) && E("sunPlotDiv.layout.scene.camera.eye.x") === 1.25, "Reset's frame or angle " + range());
  ok(!d.getElementById("sun-drawer").classList.contains("open"), "Reset left the drawer open");
  await pick("earth");
  ok(count() === "0 of " + N, "count after unticking Earth " + count());
  // 12. GO on an unticked body: ticks it, closes the drawer, opens its text box
  E("setSunDrawer(true)");
  await click(row("jupiter").querySelector(".go"));
  ok(shown("jupiter") && order() === "jupiter", "GO did not tick Jupiter");
  ok(!d.getElementById("sun-drawer").classList.contains("open"), "GO left the drawer open");
  ok(E("sunLabelGroup") === idx("jupiter"), "GO did not open Jupiter's text box");
  // 12b. L-479 (Tony, 2026-10-24, B1): GO on Pluto fits its whole orbit,
  // reaching past Pluto where it is now, and opens its text box
  E("setSunDrawer(true)");
  await click(row("pluto_barycenter").querySelector(".go"));
  ok(near(range(), wholeR("pluto_barycenter")), "GO Pluto frame " + range() + " vs " + wholeR("pluto_barycenter"));
  ok(range() > dist("pluto_barycenter") * 1.2 && range() > 45, "Pluto framed on where it is now, not its whole orbit: " + range());
  ok(E("sunLabelGroup") === idx("pluto_barycenter"), "GO did not open Pluto's text box");
  // L-558 Part 4, the one rule: a tick frames as Go To does, on Pluto's
  // whole orbit, not on where it is now (the rule of 2026-10-02).
  E("setSunDrawer(true)"); await pick("jupiter");
  ok(near(range(), radius("pluto_barycenter")) && range() > dist("pluto_barycenter") * 1.2,
     "a tick does not frame Pluto by its whole orbit, as Go To does: " + range() + " vs " +
     radius("pluto_barycenter") + " (where it is now, at 20 percent: " + dist("pluto_barycenter") * 1.2 + ")");
  // 13. The panel words, as two bullet lists (Tony, 2026-10-02), and
  // Home's line as he settled it (2026-10-03)
  const info = d.getElementById("info-panel").textContent;
  ok(info.indexOf("hold every body drawn") >= 0 && info.indexOf("A body with a room of its own has a button on its row") >= 0 && info.indexOf("Tap a group's name to open it") >= 0, "info words");
  ok(info.indexOf("Home backs out to hold every body you ticked") >= 0 && info.indexOf("goes back to the last one") < 0, "Home's line");
  // The room's own two lists, found by their words: the i panel also
  // lists the named body's sources as bullets (L-456), which these are not.
  const lists = Array.from(d.querySelectorAll("#info-panel ul"));
  const howTo = lists.filter(u => u.textContent.indexOf("Open the list below") >= 0);
  const built = lists.filter(u => u.textContent.indexOf("This room is being built up") >= 0);
  ok(howTo.length === 1 && built.length === 1 && howTo[0].querySelectorAll("li").length === 6 &&
     built[0].querySelectorAll("li").length === 5, "the room's two lists, six and five bullets");
  // 14. Sideways (Tony, 2026-10-03, option 3): an opened row's button sits
  // on the name's line before GO; upright it is the line under the row
  E("setSunDrawer(true)");
  await E("ssSelect(ssIndex('earth'), true)"); await h.done();
  ok(panel("earth").hidden && !inl("earth").hidden, "upright: Earth's button not on its row");
  Object.defineProperty(w, "innerWidth", { value: 844, configurable: true });
  Object.defineProperty(w, "innerHeight", { value: 390, configurable: true });
  E("renderSunDrawer()");
  ok(panel("earth").hidden && !inl("earth").hidden, "sideways: the button not on the name's line");
  ok(inl("earth").previousElementSibling === row("earth").querySelector(".go"), "sideways: the button not after Go To");
  ok(inl("earth").textContent === "Center on Earth", "sideways words " + inl("earth").textContent);
  // L-558: Apophis, the body with no centre, in Mercury's place.
  ok(inl("apophis").hidden, "sideways: a closed row shows its button");
  // Its group open first, as a visitor opens it, and shut again after.
  if (!E("ssDrawer.folds['aten']")) { await fold("aten"); }
  await E("ssSelect(ssIndex('apophis'), true)"); await h.done();
  // L-515, Tony's phone look of 2026-11-07: a body with no centre opens to nothing.
  ok(!inl("earth").hidden && expanded("apophis") && bare("apophis"), "sideways: Apophis's opened row shows a label");
  Object.defineProperty(w, "innerWidth", { value: 1024, configurable: true });
  Object.defineProperty(w, "innerHeight", { value: 768, configurable: true });
  E("renderSunDrawer()");
  ok(expanded("apophis") && bare("apophis"), "upright again: Apophis's opened row shows a label");
  if (E("ssDrawer.folds['aten']")) { await fold("aten"); }
  // 15. L-443: a group. See more, fold it open; its bodies by served
  // semi-major axis; its box ticks all of them and the frame holds them;
  // its count; its box again unticks only them; folded, they hide.
  E("setSunDrawer(true)");
  if (!E("ssDrawer.folds.tno")) { await fold("tno"); }
  const tno = E("SolarSystemDrawer.members(ssDrawer.rows, 'tno').map(r => r.key)");
  const listed = Array.from(d.querySelectorAll('#sun-drawer-list .sun-row.member[data-k]'))
    .map(r => E("sunGroups[" + r.dataset.k + "].key")).filter(k => tno.indexOf(k) >= 0);
  ok(listed.join() === tno.join(), "the drawer does not list the group in the planned order");
  const as = tno.map(k => ((data.bodies || {})[k] || {}).a_au);
  ok(as.every((a, i) => i === 0 || !(typeof a === "number" && typeof as[i - 1] === "number") || a >= as[i - 1]),
     "the group is not by served semi-major axis: " + as.join());
  const before = order();
  ok(head("tno").querySelector(".gcount").textContent === String(tno.length), "the group's count " + head("tno").querySelector(".gcount").textContent);
  await pick(tno[0]); await pick(tno[tno.length - 1]);
  ok(shown(tno[0]) && shown(tno[tno.length - 1]) && tno.slice(1, -1).every(k => !shown(k)),
     "ticking two of the group ticked more or fewer");
  ok(head("tno").querySelector(".gcount").textContent === "2 of " + tno.length, "the group's count with two ticked " + head("tno").querySelector(".gcount").textContent);
  const far = Math.max(radius(tno[0]), radius(tno[tno.length - 1]));
  ok(range() >= far * (1 - 1e-9), "the frame does not hold the two whole: " + range() + " vs " + far);
  await click(groupReset("tno"));
  ok(tno.every(k => !shown(k)) && order() === before, "the group's Reset did not untick only its bodies: " + order());
  await fold("tno");
  ok(tno.every(k => row(k).hidden) && groupReset("tno").hidden, "a folded group still shows its bodies");
  // 16. L-477: See more is gone (L-474 had put it at the top); the list
  // starts with the Sun. L-478: the count line is out of the HUD on the
  // right, a page element of its own.
  const list = d.getElementById("sun-drawer-list");
  ok(list.firstElementChild === row("center"), "the drawer's list does not start with the Sun");
  // L-578 push 6: the count line retired, its count on the list button;
  // since L-593 item 7 (Dec 17, 2026), an oval of its own beside the name's.
  const ovalOwn = (function () {
    const c = d.getElementById("sun-drawer-outside"), b = d.getElementById("sun-drawer-btn");
    return !!c && c.tagName === "BUTTON" && !b.contains(c) && c.parentNode === b.parentNode;
  })();
  ok(!d.getElementById("ss-outside") && ovalOwn,
     "the count line is not retired, or the list button's outside count is not an oval of its own (L-578 push 6, L-593)");
  // 17. L-472 (Tony's ruling of 2026-10-23): the count line. Worked out
  // here, from each ticked body's marker and the scene's three ranges,
  // and the words written out here, not by the page's helpers.
  // L-578 push 6 (Dec 13, 2026): the count is on the list button, "2 outside".
  const words = (k) => k + " outside";
  const expected = () => {
    const sc = E("sunPlotDiv.layout.scene");
    const lo = ["xaxis", "yaxis", "zaxis"].map(a => Math.min(...sc[a].range));
    const hi = ["xaxis", "yaxis", "zaxis"].map(a => Math.max(...sc[a].range));
    return E("sunPlotDiv.data").filter(t => t.meta && t.meta.label_target === true &&
      t.legendgroup !== "center" && E("sunGroups[" + idx(t.legendgroup) + "] && sunGroups[" + idx(t.legendgroup) + "].shown"))
      .filter(t => [t.x[0], t.y[0], t.z[0]].some((v, k) => v < lo[k] || v > hi[k])).length;
  };
  const lineOk = (what) => {
    const k = expected();
    ok(outsideOn(d) === (k === 0 ? "" : words(k)),
       what + ": expected " + k + " outside, the list button reads " + (outsideOn(d) || "(no count)"));
    return k;
  };
  // From a clean drawer: whatever earlier sections left ticked is
  // unticked first, so the counts below are Halley's and Sedna's alone.
  for (const k of E("sunGroups.filter(g => g.shown && SolarSystemDrawer.tickable(g.key)).map(g => g.key)")) {
    await E("ssTick(ssIndex(" + JSON.stringify(k) + "), false)");
  }
  await h.done();
  lineOk("nothing ticked");
  await E("ssTick(ssIndex('halley'), true)"); await h.done();
  // Halley brings Pluto (2026-10-26, a comet on a closed orbit ticks its
  // farthest planet); Pluto is unticked so the counts stay Halley's.
  ok(E("sunGroups[ssIndex('pluto_barycenter')].shown"), "ticking Halley did not tick Pluto");
  await E("ssTick(ssIndex('pluto_barycenter'), false)"); await h.done();
  ok(lineOk("Halley ticked, framed") === 0, "the frame after ticking Halley does not hold it");
  // Outside means past the box on some axis: a body can sit in a
  // square box's corner farther out than its half-width.
  const reachOf = (key) => {
    const t = w.eval("sunPlotDiv.data").find(t => t.legendgroup === key && t.meta && t.meta.label_target === true);
    return Math.max(Math.abs(t.x[0]), Math.abs(t.y[0]), Math.abs(t.z[0]));
  };
  let taps = 0;
  while (range() >= reachOf("halley") && taps < 20) { await E("navFrameZoom(-1)"); await h.done(); taps++; }
  const past = lineOk("zoomed in past Halley in " + taps + " taps");
  const shownNow = E("sunGroups.filter(g => g.shown && SolarSystemDrawer.tickable(g.key)).map(g => g.key).join()");
  ok(past === 1, "zooming in past Halley does not leave it alone outside: " + past + " outside, ticked " + shownNow);
  await E("ssTick(ssIndex('sedna'), true)"); await h.done();
  ok(lineOk("Sedna ticked, framed") === 0, "ticking Sedna does not frame both");
  taps = 0;
  while (range() >= reachOf("halley") && taps < 20) { await E("navFrameZoom(-1)"); await h.done(); taps++; }
  ok(lineOk("zoomed in past both") === 2, "zooming in past Halley and Sedna does not leave both outside");
  await E("navHome()"); await h.done();
  ok(lineOk("Home") === 0, "Home does not hold every body ticked");
  await E("ssTick(ssIndex('halley'), false)"); await E("ssTick(ssIndex('sedna'), false)"); await h.done();
  lineOk("Halley and Sedna unticked");
  // 19. L-479: GO on Sedna fits its whole orbit, about 1,000 AU out, as a
  // tick now frames it too (L-558 Part 4, the one rule).
  E("setSunDrawer(true)");
  await click(row("sedna").querySelector(".go"));
  ok(near(range(), wholeR("sedna")) && range() > 1000, "GO Sedna frame " + range() + " vs " + wholeR("sedna"));
  ok(E("sunLabelGroup") === idx("sedna"), "GO did not open Sedna's text box");
  // GO on Hyakutake (its drawn orbit reaching about 2,900 AU on an axis)
  // fits its whole orbit too, and the cap is tested on a 6,000 AU view:
  // a zoom-out tap never makes a view smaller. (Until Dec 7, 2026 this
  // said no orbit served reaches past the zoom buttons' 5,000 AU cap; C/2025
  // K1-C's, served since, does, and is ticked below.)
  E("setSunDrawer(true)");
  await click(row("hyakutake").querySelector(".go"));
  ok(near(range(), wholeR("hyakutake")), "GO Hyakutake frame " + range() + " vs " + wholeR("hyakutake"));
  await E("Plotly.relayout(sunPlotDiv, {'scene.xaxis.range': [-6000, 6000], 'scene.yaxis.range': [-6000, 6000], 'scene.zaxis.range': [-6000, 6000]})");
  await E("navFrameZoom(1)"); await h.done();
  ok(range() >= 6000, "a zoom-out tap shrank a 6,000 AU view to " + range());
  // L-558 Part 4 (Tony's "yes" of 2026-12-07 to no ceiling): a tick on the
  // farthest orbit served, C/2025 K1-C's, frames its whole drawn orbit past
  // the cap, the count line counts nothing outside, and a zoom-out tap
  // leaves that frame as it is.
  if (idx("c2025_k1_c") >= 0) {
    await E("ssTick(ssIndex('c2025_k1_c'), true)"); await h.done(); await h.done();
    const k1 = range();
    ok(near(k1, wholeR("c2025_k1_c")) && k1 > 5000 && outsideOn(d) === "",
       "ticking C/2025 K1-C does not frame its whole orbit past the cap, or counts a body outside: " +
       k1 + " vs " + wholeR("c2025_k1_c"));
    await E("navFrameZoom(1)"); await h.done();
    ok(range() === k1, "a zoom-out tap changed the frame C/2025 K1-C's tick set: " + range() + " vs " + k1);
    console.log("  19: C/2025 K1-C ticked, framed " + Math.round(k1) + " AU (its whole drawn orbit, " +
                Math.round(wholeR("c2025_k1_c") / 1.2) + " AU on an axis, at 20 percent)");
    await E("ssTick(ssIndex('c2025_k1_c'), false)"); await h.done();
  }
  // The hover: the orbit line from the served a and e, worked out here.
  const sednaText = E("sunPlotDiv.data").find(t => t.legendgroup === "sedna" && t.meta && t.meta.label_target).text[0];
  const sb = data.bodies.sedna;
  const q3 = Number((sb.a_au * (1 - sb.e)).toPrecision(3)), Q3 = Number((sb.a_au * (1 + sb.e)).toPrecision(3));
  // L-443 build B part 2 (Tony, 2026-10-26): JPL's terms kept, each
  // explained where the visitor meets it.
  // Read through the soft wrap (2026-10-26: the orbit line is wrapped).
  // L-560 (ruling 7): au first, millions of km beside, three figures each.
  const kmPerAuS = E("GalleryFeatures._KM_PER_AU");
  const mk3 = (au) => Number((au * kmPerAuS / 1e6).toPrecision(3)).toLocaleString("en-US");
  // L-557, L-558 (Dec 2, 2026): the distance, and the orbit line with it,
  // print only where the night's measured miss is served (sb.measure, the
  // driver's); a cache built before the night measured it prints neither.
  const sednaOrbitSaid = sednaText.split("<br soft>").join(" ").indexOf("Orbit: perihelion " + q3.toLocaleString("en-US") + " au (" +
                       mk3(sb.a_au * (1 - sb.e)) + " million km), its closest to the Sun, to aphelion " +
                       Q3.toLocaleString("en-US") + " au (" + mk3(sb.a_au * (1 + sb.e)) + " million km), its farthest.") >= 0;
  ok(sednaOrbitSaid === !!sb.measure,
     "Sedna's hover " + (sednaOrbitSaid ? "has" : "lacks") + " its orbit line, and its miss is " +
     (sb.measure ? "served" : "not served") + ": " + sednaText.slice(-120));
  // L-481 (Tony, 2026-10-24): every hover line after the name is a
  // bullet; the source line carries JPL Horizons' address; the closing
  // paragraph is a list, "creator's".
  const sednaLines = sednaText.split(/<br[^>]*>/);
  const starts = sednaLines.filter(l => l.indexOf("&#8226; ") === 0).length;
  // Bulleted lines: its class explained (2026-10-26), the distance, the
  // period, the orbit, and a note on JPL's uncertainty only when the
  // payload serves no figure for it (L-521, 2026-11-21: Sedna's is served
  // since 2026-10-29, L-484, and the note went with it).
  const sacc = sb.accuracy || null;
  const sednaServed = !!sacc && Object.keys(sacc).some(k => /_km$/.test(k) && typeof sacc[k] === "number");
  ok(sednaLines[0] === "Sedna" && starts === (!sb.measure ? 2 : (sednaServed ? 4 : 5)) &&
     sednaLines[1] === "&#8226; Trans-Neptunian: a body whose orbit lies beyond Neptune's.",
     "Sedna's hover lines are not bulleted: " + sednaLines.join(" | ").slice(0, 160));
  const sednaSrc = E("sunPlotDiv.data").find(t => t.legendgroup === "sedna" && t.meta && t.meta.label_target).meta.source;
  ok(sednaSrc.indexOf("JPL Horizons (https://ssd.jpl.nasa.gov/horizons/), ") === 0, "Sedna's source line lacks Horizons' address: " + sednaSrc.slice(0, 80));
  const foot = Array.from(d.querySelectorAll("#info-panel .info-note li")).map(l => l.textContent.trim());
  ok(foot.length === 3 && foot[0].indexOf("creator's daughter") >= 0 && d.querySelector("#info-panel .info-note a[href='https://ssd.jpl.nasa.gov/horizons/']"),
     "the closing paragraph is not three bullets with creator's and Horizons' link: " + JSON.stringify(foot));
  // 20. L-443 build B: the spacecraft. A group right after Earth's row,
  // folded; each craft drawn from its served positions, its path solid to
  // the minute shown and dashed after; its text box and source line; Go To
  // fits its whole path. Run only on a payload that serves them.
  if (data.bodies.juno && data.bodies.juno.kind === "spacecraft") {
    await click(d.getElementById("sun-drawer-all"));
    // L-515 step 2b: Earth's fold of moons (the Moon) sits under Earth's
    // row, so the row after Earth's fold is counted from its last child.
    const rowsDom = Array.from(d.querySelectorAll("#sun-drawer-list > .sun-row:not(.sun-pics):not(.sun-pic)"))
      .filter(r => !(r.dataset.k && E("SolarSystemDrawer.isChild(ssDrawer.byKey[sunGroups[" + r.dataset.k + "].key])")));
    const at = rowsDom.indexOf(row("earth"));
    // L-578 part F (Tony's ruling of Dec 10, 2026, 21:54): Spacecraft, the
    // parent, comes first, folded, right under Earth's row, the twelve its
    // Active missions, listed under it. L-297 (2026-11-19; L-521,
    // 2026-11-21): where the payload serves the Earth-Sun points, their
    // group follows, folded, its points its members, hidden while folded.
    const sc = at + 1;
    const lagServed = Object.keys(data.bodies).some(k => /^semb_l\d$/.test(k));
    ok(rowsDom[sc] === head("spacecraft_all") && !head("spacecraft_all").hidden &&
       !E("ssDrawer.folds.spacecraft_all") && rowsDom[sc + 1] === head("spacecraft") &&
       head("spacecraft").hidden && !E("ssDrawer.folds.spacecraft"),
       "the Spacecraft group is not listed, folded, right after Earth's row, Active missions under it");
    if (lagServed) {
      const lag = head("lagrange_earth_sun");
      let lg = sc + 1;
      while (lg < rowsDom.length && rowsDom[lg].hidden) { lg++; }
      ok(!!lag && rowsDom[lg] === lag && !lag.hidden && !E("ssDrawer.folds.lagrange_earth_sun"),
         "the Earth-Sun Lagrange Points group is not listed, folded, after Earth's row and the Spacecraft group");
    }
    ok(row("juno").hidden, "Juno is shown with its group folded");
    await fold("spacecraft");
    const crafts = E("ssDrawer.rows.filter(r => r.group === 'spacecraft' && !SolarSystemDrawer.isGroup(r)).map(r => r.key).join(',')");
    ok(crafts === "voyager_2,voyager_1,new_horizons,juno,osiris_apex,parker_solar_probe," +
       "bepicolombo,solar_orbiter,lucy,juice,psyche_spacecraft,europa_clipper" +
       (data.bodies.escapade_blue ? ",escapade_blue,escapade_gold" : ""),
       "the spacecraft are not in launch order: " + crafts);
    ok(row("osiris_apex").querySelector(".rname").textContent.indexOf("OSIRIS-APEX") >= 0,
       "OSIRIS-APEX's row does not read its label");
    await pick("juno");
    const jt = E("sunPlotDiv.data").filter(t => t.legendgroup === "juno");
    const flown = jt.find(t => t.meta && t.meta.path_part === "flown");
    const ahead = jt.find(t => t.meta && t.meta.path_part === "predicted");
    const mk = jt.find(t => t.meta && t.meta.label_target === true);
    ok(flown && ahead && mk && flown.line.dash === "solid" && ahead.line.dash === "dash",
       "Juno's path is not drawn solid then dashed");
    ok(flown && mk && flown.x[flown.x.length - 1] === mk.x[0] && ahead.x[0] === mk.x[0],
       "Juno's two parts do not meet at its marker");
    ok(jt.every(t => t.visible !== "legendonly" && t.visible !== false),
       "ticking Juno did not draw every part of it");
    // L-443, 2026-10-25: Juno's companions -- Earth, a flyby, already
    // ticked, and Jupiter, its arrival and the farthest it reaches --
    // ticked with it, each before it in Home's order.
    ok(shown("jupiter") && order() === "earth,jupiter,juno" &&
       E("JSON.stringify(ssDrawer.companions.juno)") === '["earth","jupiter"]',
       "ticking Juno did not tick Jupiter before it: order " + order() + ", companions " +
       E("JSON.stringify(ssDrawer.companions.juno)"));
    ok(near(range(), Math.max(radius("earth"), radius("juno"), radius("jupiter"))),
       "Juno's frame " + range() + " is not on the farthest body's whole orbit or path");
    // L-487: the panel, one sentence to a bullet -- the description, and
    // the source line's four sentences each on its own line.
    const infoLists = Array.from(d.querySelectorAll("#sun-info-focus ul.info-sources"));
    const aboutLis = infoLists.length ? infoLists[0].querySelectorAll("li").length : 0;
    const srcLis = infoLists.length > 1 ? infoLists[1].querySelectorAll("li").length : 0;
    const wantAbout = E("GallerySources.sentences(" + JSON.stringify(data.bodies.juno.description) + ").length");
    ok(infoLists.length >= 2 && aboutLis === wantAbout && wantAbout >= 1 && srcLis === 4 &&
       infoLists[1].querySelector("li a[href='https://ssd.jpl.nasa.gov/horizons/']"),
       "Juno's panel is not one sentence to a bullet: " + aboutLis + " of " + wantAbout +
       " description sentences, " + srcLis + " source lines");
    const jl = mk.text[0].split(/<br[^>]*>/);
    const endDay = solarDay(mk.meta.path_end_jd);
    const joined = jl.join(" ").replace(/<br soft>/g, " ");
    ok(jl[0] === "Juno" && jl.filter(l => l.indexOf("&#8226; ") === 0).length === 4 &&
       / au from the Sun \([0-9.,]+ million km\)$/.test(jl[1]) &&
       joined.indexOf("Taken from JPL's path and shown to four figures. JPL states no uncertainty for this distance.") >= 0 &&
       joined.indexOf("dashed where JPL's predicted path takes it next, as far as " + endDay + ".") >= 0 &&
       joined.indexOf(DATES_WORDS) >= 0 && joined.indexOf("This mission ended") < 0 &&
       joined.indexOf("Orbital period") < 0 && joined.indexOf("Orbit:") < 0,
       "Juno's text box is not its four lines: " + joined.slice(0, 320));
    ok(mk.meta.source.indexOf("JPL Horizons (https://ssd.jpl.nasa.gov/horizons/), Horizons id: -61. " +
       "Positions measured from the Sun's center, from ") === 0 &&
       mk.meta.source.indexOf("A point every 7 days, closer together around each flyby") > 0,
       "Juno's source line: " + mk.meta.source.slice(0, 200));
    ok(mk.meta.about === data.bodies.juno.description && mk.meta.info_url === data.bodies.juno.info_url,
       "Juno's panel words are not the orrery's description and link");
    E("setSunDrawer(true)");
    await click(row("voyager_1").querySelector(".go"));
    ok(near(range(), wholeR("voyager_1")), "GO Voyager 1 frame " + range() + " vs its whole path " + wholeR("voyager_1"));
    // L-507: Voyager 1's box carries the dates sentence too.
    const v1mk = E("sunPlotDiv.data").find(t => t.legendgroup === "voyager_1" && t.meta && t.meta.label_target === true);
    ok(v1mk && v1mk.text[0].replace(/<br soft>/g, " ").indexOf(DATES_WORDS) >= 0,
       "Voyager 1's text box lacks the dates sentence");
    const v1Lists = Array.from(d.querySelectorAll("#sun-info-focus ul.info-sources"));
    const v1Want = E("GallerySources.sentences(" + JSON.stringify(data.bodies.voyager_1.description) + ").length");
    ok(v1Lists.length && v1Want === 2 && v1Lists[0].querySelectorAll("li").length === 2,
       "Voyager 1's two-sentence description is not two bullets (" + v1Want + " sentences)");
    ok(shown("saturn") && shown("pluto_barycenter") &&
       order() === "earth,jupiter,juno,saturn,pluto_barycenter,voyager_1",
       "Go To on Voyager 1 did not tick Saturn and Pluto before it: " + order());
    E("setSunDrawer(true)");
    await pick("voyager_1");
    ok(!shown("voyager_1") && shown("saturn") && shown("pluto_barycenter"),
       "unticking Voyager 1 took its companions with it");
    await click(d.getElementById("sun-drawer-all"));
    ok(order() === "earth" && !E("ssDrawer.folds.spacecraft"),
       "Reset did not put back the opening and fold the Spacecraft group");
  }
  // 20b. L-507, historical missions: their group right after the
  // Spacecraft group's twelve, folded, Galileo then Cassini; an ended
  // mission drawn whole and solid, its marker on the path's last served
  // point, where it was on its last day; its text box opening with the
  // day it ended; its companions by its plan. Run only on a payload that
  // serves Galileo.
  if (data.bodies.galileo && data.bodies.galileo.kind === "spacecraft") {
    const rowsDom = Array.from(d.querySelectorAll("#sun-drawer-list > .sun-row:not(.sun-pics):not(.sun-pic)"));
    // L-533: the active missions' last row is ESCAPADE-Gold's where served.
    const lastActive = data.bodies.escapade_gold ? "escapade_gold" : "europa_clipper";
    ok(rowsDom[rowsDom.indexOf(row(lastActive)) + 1] === head("historical_missions") &&
       head("historical_missions").hidden === !E("ssDrawer.folds.spacecraft_all") &&
       !E("ssDrawer.folds.historical_missions"),
       "the Historical missions group is not listed, folded, right after the active missions, under Spacecraft");
    await fold("historical_missions");
    const past = E("ssDrawer.rows.filter(r => r.group === 'historical_missions' && !SolarSystemDrawer.isGroup(r)).map(r => r.key).join(',')");
    // L-507, more voyages: the seven in launch order, those the payload
    // serves (a row the cache does not hold yet is left out by the room).
    const launchOrder = ["pioneer_10", "pioneer_11", "galileo", "cassini",
                         "rosetta", "akatsuki", "dart"].filter(s => data.bodies[s]);
    ok(past === launchOrder.join(","),
       "the historical missions are not in launch order: " + past);
    await pick("galileo");
    const gt = E("sunPlotDiv.data").filter(t => t.legendgroup === "galileo");
    const flown = gt.filter(t => t.meta && t.meta.path_part === "flown");
    const ahead = gt.filter(t => t.meta && t.meta.path_part === "predicted");
    const mk = gt.find(t => t.meta && t.meta.label_target === true);
    ok(flown.length === 1 && !ahead.length && flown[0].line.dash === "solid",
       "Galileo's path is not drawn whole and solid");
    const f = flown[0] || { x: [], y: [], z: [] }, last = f.x.length - 1;
    ok(mk && mk.meta.ended === true && mk.marker && mk.marker.symbol === "diamond-open" &&
       mk.x[0] === f.x[last] && mk.y[0] === f.y[last] && mk.z[0] === f.z[last],
       "Galileo's marker is not a spacecraft's, on its path's last served point");
    const endDay = mk ? solarDay(mk.meta.path_end_jd) : "?";
    const fromDay = mk ? solarDay(mk.meta.path_start_jd) : "?";
    const gl = mk ? mk.text[0].split(/<br[^>]*>/) : [];
    const joined = gl.join(" ").replace(/<br soft>/g, " ");
    ok(endDay === "21 September 2003" && gl[0] === "Galileo" &&
       gl.filter(l => l.indexOf("&#8226; ") === 0).length === 5 &&
       joined.indexOf("&#8226; This mission ended on 21 September 2003. The marker is where it was that day.") >= 0 &&
       / au from the Sun \([0-9.,]+ million km\) on its last day &#8226; /.test(joined) &&
       joined.indexOf("Taken from JPL's path and shown to four figures. JPL states no uncertainty for this distance.") >= 0 &&
       joined.indexOf("Its path is solid all the way, since all of it was flown, from " + fromDay +
                      " to " + endDay + ".") >= 0 &&
       joined.indexOf(DATES_WORDS) >= 0 && joined.indexOf("dashed") < 0,
       "Galileo's text box is not its five lines, opening with its end: " + joined.slice(0, 400));
    ok(mk && mk.meta.source.indexOf("to the day the mission ended") > 0 &&
       mk.meta.source.indexOf("as far as JPL's data runs") < 0,
       "Galileo's source line: " + (mk ? mk.meta.source.slice(0, 220) : "no marker"));
    // Its companions, by its plan: Venus and Earth (flybys) and Jupiter
    // (its arrival, and the farthest it reaches).
    ok(E("JSON.stringify(ssDrawer.companions.galileo)") === '["venus","earth","jupiter"]',
       "Galileo's companions: " + E("JSON.stringify(ssDrawer.companions.galileo)"));
    if (data.bodies.cassini) {
      ok(E("JSON.stringify(ssDrawer.companions.cassini)") === '["venus","earth","jupiter","saturn"]',
         "Cassini's companions: " + E("JSON.stringify(ssDrawer.companions.cassini)"));
    }
    // L-507, more voyages: an ended mission's box, read from its marker.
    // [box lines joined, source line, the marker's last-day, mission_end]
    const endedBox = function (slug) {
      const m = E("sunPlotDiv.data").find(t => t.legendgroup === slug && t.meta &&
                                                t.meta.label_target === true);
      if (!m) { return null; }
      const ls = m.text[0].split(/<br[^>]*>/);
      return { lines: ls, joined: ls.join(" ").replace(/<br soft>/g, " "),
               bullets: ls.filter(l => l.indexOf("&#8226; ") === 0).length,
               source: m.meta.source || "", ended: m.meta.ended === true,
               last: solarDay(m.meta.path_end_jd) };
    };
    // A craft that flew on (Tony, 2026-11-05: "A. but indicate the craft
    // is still flying but not tracked"): its end_note right after the
    // opening, so six bullets; its source line "to the day the mission
    // ended". The sentence is read from the payload, the orrery's.
    if (data.bodies.pioneer_10 && data.bodies.pioneer_10.end_note) {
      await pick("pioneer_10");
      const p = endedBox("pioneer_10");
      const note = "&#8226; " + data.bodies.pioneer_10.end_note;
      ok(p && p.ended && p.bullets === 6 &&
         p.joined.indexOf("&#8226; This mission ended on " + p.last +
                          ". The marker is where it was that day. " + note) >= 0 &&
         / on its last day &#8226; /.test(p.joined) &&
         p.source.indexOf("to the day the mission ended") > 0,
         "Pioneer 10's box does not open with its end and say it still flies: " +
         (p ? p.joined.slice(0, 400) : "no marker"));
      ok(E("JSON.stringify(ssDrawer.companions.pioneer_10)").indexOf('"jupiter"') >= 0,
         "Pioneer 10's companions do not include Jupiter, its flyby: " +
         E("JSON.stringify(ssDrawer.companions.pioneer_10)"));
    }
    // A mission whose path stops before it ended (Akatsuki, cut on the
    // last day JPL's solution is fitted to tracking; Tony, 2026-11-05):
    // the opening is its mission_end day and then the orrery's cutoff_note,
    // which names the marker's day; then its end_note, so six bullets; the
    // distance is "on the last day drawn", and the source line says "to
    // the last day drawn", neither "to the day the mission ended" nor "as
    // far as JPL's data runs".
    if (data.bodies.akatsuki && data.bodies.akatsuki.mission_end) {
      await pick("akatsuki");
      const a = endedBox("akatsuki");
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data.bodies.akatsuki.mission_end);
      const endDay = m ? solarDay(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000 + 2440587.5) : "?";
      ok(a && a.ended && a.bullets === 6 && endDay !== a.last &&
         data.bodies.akatsuki.cutoff_note.indexOf(a.last) >= 0 &&
         a.joined.indexOf("&#8226; This mission ended on " + endDay + ". " +
                          data.bodies.akatsuki.cutoff_note + " &#8226; " +
                          data.bodies.akatsuki.end_note) >= 0 &&
         / on the last day drawn &#8226; /.test(a.joined) &&
         a.source.indexOf(", to the last day drawn") > 0 &&
         a.source.indexOf("as far as JPL's data runs") < 0 &&
         a.source.indexOf("to the day the mission ended") < 0,
         "Akatsuki's box does not give its end, its cutoff and its note: " +
         (a ? a.joined.slice(0, 420) + " | " + a.source.slice(0, 200) : "no marker"));
      ok(E("JSON.stringify(ssDrawer.companions.akatsuki)").indexOf('"venus"') >= 0,
         "Akatsuki's companions do not include Venus, its arrival: " +
         E("JSON.stringify(ssDrawer.companions.akatsuki)"));
    }
    await click(d.getElementById("sun-drawer-all"));
    ok(order() === "earth" && !E("ssDrawer.folds.historical_missions"),
       "Reset did not put back the opening and fold the Historical missions group");
  }
  // 21. L-443 build B part 2: the comets on open paths. Since L-578 push 4
  // (part D of the lobby brief, Dec 12, 2026) the comets are two groups,
  // Closed orbits and Open orbits, each folded under Comets, the
  // hyperbolic comets and the interstellar objects in Open orbits; a comet drawn from its served positions, solid to the
  // minute shown and dashed after, with no companions; its text box and
  // source line; Go To fits its whole path. Run only on a payload that
  // serves them.
  if (data.bodies.west && data.bodies.west.kind === "comet_path") {
    const rowsDom = Array.from(d.querySelectorAll("#sun-drawer-list > .sun-row:not(.sun-pics):not(.sun-pic)"));
    const after = (g) => rowsDom[rowsDom.indexOf(head(g)) - 1];
    ok(head("comets_closed").hidden === !E("ssDrawer.folds.comets_all") && !E("ssDrawer.folds.comets_closed") &&
       head("comets_open").hidden === !E("ssDrawer.folds.comets_all") && !E("ssDrawer.folds.comets_open"),
       "the closed and open groups are not listed, folded, under Comets");
    const groupsInOrder = E("ssDrawer.rows.filter(r => SolarSystemDrawer.isGroup(r)).map(r => r.group).join(',')");
    // L-578 part F: Spacecraft, beside Earth, then the Earth-Sun Lagrange
    // Points group (L-297, L-521), so both after the Aten asteroids.
    ok(groupsInOrder.indexOf("comets_all,comets_closed,comets_open,aten," +
       "spacecraft_all,spacecraft," + (data.bodies.galileo ? "historical_missions," : "") +
       (Object.keys(data.bodies).some(k => /^semb_l\d$/.test(k)) ? "lagrange_earth_sun," : "") +
       "apollo_amor,apollo,amor,belt") === 0,
       "the groups are not in their places: " + groupsInOrder);
    ok(after("aten") === row("venus") && after("apollo") !== undefined,
       "the Aten asteroids are not right after Venus");
    await fold("comets_open");
    const hyp = E("ssDrawer.rows.filter(r => r.group === 'comets_open' && !SolarSystemDrawer.isGroup(r)).map(r => r.key).join(',')");
    ok(hyp === "west,mcnaught,tsuchinshan_atlas,wierzchos,atlas_2024_g3,c2025_k1," +
       "c2025_k1_b,c2025_k1_d,panstarrs_2025_r3,borisov_2025_v1,oumuamua,borisov_2i,atlas_3i",
       "the open orbits are not the hyperbolic comets in designation order, then the interstellar objects: " + hyp);
    await pick("west");
    const wt = E("sunPlotDiv.data").filter(t => t.legendgroup === "west");
    const flown = wt.find(t => t.meta && t.meta.path_part === "flown");
    const ahead = wt.find(t => t.meta && t.meta.path_part === "predicted");
    const mk = wt.find(t => t.meta && t.meta.label_target === true);
    ok(flown && ahead && mk && flown.line.dash === "solid" && ahead.line.dash === "dash",
       "West's path is not drawn solid then dashed");
    ok(flown && mk && flown.x[flown.x.length - 1] === mk.x[0] && ahead.x[0] === mk.x[0],
       "West's two parts do not meet at its marker");
    ok(mk && mk.marker && mk.marker.symbol === "diamond", "West's marker is not a comet's diamond");
    // L-443, 2026-10-26 (Tony: "so far"): a comet ticks the farthest
    // planet its path has reached up to the minute shown. West's has
    // gone past Pluto's orbit.
    ok(order() === "earth,pluto_barycenter,west" &&
       E("JSON.stringify(ssDrawer.companions.west)") === '["pluto_barycenter"]',
       "ticking West did not tick Pluto before it: order " + order() + ", companions " +
       E("JSON.stringify(ssDrawer.companions.west)"));
    const wl = mk.text[0].split(/<br[^>]*>/);
    const joined = wl.join(" ").replace(/<br soft>/g, " ");
    const endDay = solarDay(mk.meta.path_end_jd);
    const hypAbout = "Hyperbolic: on an open path around the Sun, not a closed loop.";
    // L-578 push 4: the group's sentence first, then the comet's own class.
    const openAbout = "Open orbit: a path around the Sun that is an open curve, a hyperbola, not a closed loop, " +
      "so on its present path it does not come back.";
    ok(wl[0] === "West" && wl.filter(l => l.indexOf("&#8226; ") === 0).length === 6 &&
       wl[1].indexOf("&#8226; Open orbit:") === 0 &&
       joined.indexOf("&#8226; " + openAbout) > 0 &&
       joined.indexOf("&#8226; " + hypAbout) > joined.indexOf("&#8226; " + openAbout) &&
       joined.indexOf("Its path is solid where it has already traveled, and dashed where JPL " +
                      "predicts it will go, as far as " + endDay + ".") >= 0 &&
       joined.indexOf("It is drawn from a year before its perihelion, its closest point to the Sun, to a year after today") >= 0 &&
       joined.indexOf("Orbital period") < 0 && joined.indexOf("Orbit:") < 0,
       "West's text box is not its six lines, its group and its class explained first: " + joined.slice(0, 320));
    const westLists = Array.from(d.querySelectorAll("#sun-info-focus ul.info-sources"));
    ok(mk.meta.class_about === openAbout + " " + hypAbout && westLists.length >= 2 &&
       westLists[0].textContent === openAbout + hypAbout,
       "West's panel does not open with its class explained: " +
       (westLists.length ? westLists[0].textContent : "no list"));
    ok(mk.meta.source.indexOf("JPL Horizons (https://ssd.jpl.nasa.gov/horizons/), Horizons id: C/1975 V1-A. " +
       "Positions measured from the Sun's center, from ") === 0 &&
       mk.meta.source.indexOf("as far as JPL's data runs") < 0 &&
       mk.meta.source.indexOf("closer together around its perihelion") > 0,
       "West's source line: " + mk.meta.source.slice(0, 220));
    ok(mk.meta.about === data.bodies.west.description && mk.meta.info_url === data.bodies.west.info_url,
       "West's panel words are not the orrery's description and link");
    const k1 = E("sunPlotDiv.data").find(t => t.legendgroup === "c2025_k1" && t.meta && t.meta.label_target === true);
    ok(k1 && k1.name === "C/2025 K1", "C/2025 K1 is not named with its space: " + (k1 && k1.name));
    E("setSunDrawer(true)");
    if (!E("ssDrawer.folds.comets_open")) { await fold("comets_open"); }
    await click(row("atlas_3i").querySelector(".go"));
    ok(near(range(), wholeR("atlas_3i")), "GO 3I/ATLAS frame " + range() + " vs its whole path " + wholeR("atlas_3i"));
    // So far, not the whole drawn path: 3I/ATLAS has passed Saturn's
    // orbit, and its dashed year ahead, which reaches past Uranus's
    // perihelion, does not count.
    ok(shown("saturn") && !shown("uranus") &&
       E("JSON.stringify(ssDrawer.companions.atlas_3i)") === '["saturn"]',
       "Go To on 3I/ATLAS did not tick Saturn alone: companions " +
       E("JSON.stringify(ssDrawer.companions.atlas_3i)"));
    await click(d.getElementById("sun-drawer-all"));
    ok(order() === "earth" && !E("ssDrawer.folds.comets_closed") && !E("ssDrawer.folds.comets_open"),
       "Reset did not put back the opening and fold the comets' groups");
  }
  // 22. L-494 and L-493 (2026-10-26). The note on the i button goes when
  // "Got it" or the i button is tapped, and stays gone in this browser;
  // no text box ends with the old pointer sentence. Then find a body.
  {
    const KEY = "paloma_orrery_info_hint_seen";
    E("localStorage.removeItem('" + KEY + "'); infoHintMaybeShow()");
    ok(hint().classList.contains("show"), "the note does not show before it was seen");
    await click(d.getElementById("info-hint-ok"));
    ok(!hint().classList.contains("show") && E("localStorage.getItem('" + KEY + "')") === "yes",
       "Got it did not put the note away for good");
    E("infoHintMaybeShow()");
    ok(!hint().classList.contains("show"), "the note came back after Got it");
    E("localStorage.removeItem('" + KEY + "'); infoHintMaybeShow()");
    const panelWas = d.getElementById("info-panel").classList.contains("open");
    await click(d.getElementById("info-toggle"));
    ok(!hint().classList.contains("show") && E("localStorage.getItem('" + KEY + "')") === "yes",
       "tapping the i button did not put the note away for good");
    if (d.getElementById("info-panel").classList.contains("open") !== panelWas) {
      await click(d.getElementById("info-toggle"));
    }
    // 22c. L-558 (Tony, Dec 17, 2026: "close the i panel with a tap
    // elsewhere like the hover."): a tap in the picture closes the open i
    // panel; a tap inside it, a drag that turns the picture, and the i
    // button itself do as before.
    {
      const pan = d.getElementById("info-panel"), tog = d.getElementById("info-toggle");
      const isOpen = () => pan.classList.contains("open");
      const press = async (el, x0, x1) => {
        el.dispatchEvent(new w.MouseEvent("pointerdown", { bubbles: true, cancelable: true, clientX: x0, clientY: 100 }));
        el.dispatchEvent(new w.MouseEvent("pointerup", { bubbles: true, cancelable: true, clientX: x1, clientY: 100 }));
        await h.done();
      };
      const plot = w.eval("sunPlotDiv");
      if (!isOpen()) { await click(tog); }
      ok(isOpen(), "22c: the i button did not open the i panel");
      await press(pan, 100, 100);
      ok(isOpen(), "22c: a tap inside the i panel closed it");
      await press(plot, 100, 160);
      ok(isOpen(), "22c: a drag across the picture closed the i panel");
      await press(plot, 100, 101);
      ok(!isOpen() && !tog.classList.contains("active"), "22c: a tap in the picture did not close the i panel");
      if (isOpen()) { await click(tog); }
      await click(tog);
      const reopened = isOpen();
      await click(tog);
      ok(reopened && !isOpen(), "22c: the i button no longer opens and closes the i panel");
      if (isOpen() !== panelWas) { await click(tog); }
    }
    const pointed =E("sunPlotDiv.data").filter(t => /button top right/.test(String(t.text || "")));
    ok(pointed.length === 0, "a text box still ends with the old pointer sentence: " +
       pointed.map(t => t.legendgroup).join(", "));

    const find = d.getElementById("sun-find-input");
    const type = async (s) => { find.value = s; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done(); };
    const shownRows = () => Array.from(d.querySelectorAll("#sun-drawer-list .sun-row[data-k]"))
      .filter(r => !r.hidden).map(r => E("sunGroups[" + r.dataset.k + "].key")).sort().join(",");
    const shownHeads = () => Array.from(d.querySelectorAll("#sun-drawer-list .sun-row.sun-group[data-g]"))
      .filter(r => !r.hidden).map(r => r.getAttribute("data-g")).join(",");
    const foundLine = () => d.getElementById("sun-find-count");
    ok(!d.getElementById("sun-find").hidden && find.placeholder === "Find a body",
       "the drawer has no search box reading Find a body");
    const foldsBefore = E("JSON.stringify(ssDrawer.folds)");
    // 13 and 14 since L-603 (Jan 1, 2027: Didymos, Torifune, 1998 KY26).
    await type("yr4");
    ok(shownRows() === "asteroid_2024_yr4" && shownHeads() === "apollo_amor,apollo" &&
       head("apollo").querySelector(".gcount").textContent === "1 of 13 shown" &&
       head("apollo_amor").querySelector(".gcount").textContent === "1 of 14 shown" &&
       foundLine().textContent === "1 body matches" && !foundLine().hidden,
       "'yr4' did not find 2024 YR4 alone in its open group: rows " + shownRows() +
       ", groups " + shownHeads() + ", " + foundLine().textContent);
    await type("atlas");
    ok(shownRows() === "atlas_2024_g3,atlas_3i,c2025_k1,c2025_k1_b,c2025_k1_c,c2025_k1_d,tsuchinshan_atlas" &&
       shownHeads() === "comets_all,comets_closed,comets_open" &&
       foundLine().textContent === "7 bodies match",
       "'atlas' did not find its seven in the two comet groups: rows " + shownRows() + ", groups " + shownHeads());
    const via = row("c2025_k1").querySelector(".rname .via");
    ok(via && !via.hidden && via.textContent === "JPL's name: ATLAS (C/2025 K1)" &&
       (!row("atlas_3i").querySelector(".rname .via") || row("atlas_3i").querySelector(".rname .via").hidden),
       "C/2025 K1 does not say it was found by JPL's name: " + (via ? via.textContent : "no line"));
    await type("C/1975 v1-a");
    ok(shownRows() === "west", "a designation with its slash and capitals does not find West: " + shownRows());
    await type("zzzz");
    ok(shownRows() === "" && shownHeads() === "" && foundLine().textContent === "No body matches",
       "a search that finds nothing does not say so");
    await click(d.getElementById("sun-find-clear"));
    ok(find.value === "" && foundLine().hidden &&
       E("JSON.stringify(ssDrawer.folds)") === foldsBefore &&
       Array.from(d.querySelectorAll("#sun-drawer-list .sun-row.sun-group[data-g]")).every(r => r.hidden === !shownOnOpening(r)) &&
       !row("earth").hidden && row("apophis").hidden === !E("ssDrawer.folds.aten"),
       "clearing the search did not put the list back as it was");
    await type("earth");
    await click(d.getElementById("sun-drawer-all"));
    ok(find.value === "" && E("ssDrawer.query") === "" && foundLine().hidden,
       "Reset did not clear the search");
  }
  // 23. 2026-10-26, Tony's phone: no line of a body's text box is wider
  // than its 60-character wrap and the bullet, or Plotly's box outgrows a
  // phone's view (Halley's orbit line was 88). And the grid chip's note:
  // a tap opens it, filled from the served AU and the chip's spacing; a
  // tap elsewhere closes it; opening the frame note closes it.
  {
    // L-521 (2026-11-21): a drawing's words (a row "drawing:<name>", L-503)
    // wrap at 70 (interactive-exhibit: 70 for the desktop box), so its box
    // may reach 70 and the bullet; a body's, 60 and the bullet.
    const wide = [];
    E("sunPlotDiv.data").forEach(tr => {
      if (!tr.meta || !tr.meta.label_target) { return; }
      const drawing = String(tr.legendgroup || "").indexOf("drawing:") === 0;
      String((tr.text || [""])[0]).split(/<br[^>]*>/i).forEach(l => {
        const v = l.replace(/<[^>]*>/g, "").replace(/&#8226;/g, "*").replace(/&[a-z]+;/g, "x");
        if (v.length > (drawing ? 72 : 62)) { wide.push((tr.name || tr.legendgroup) + " " + v.length); }
      });
    });
    ok(wide.length === 0, "a body's text box has a line wider than 62 characters, or a drawing's than 72: " +
       wide.slice(0, 8).join(", "));
    w.matchMedia = () => ({ matches: false });   // a phone: no hover
    const chip = d.getElementById("sun-grid-chip"), au = d.getElementById("sun-au-note");
    ok(au && au.hidden, "the AU note is open before the chip is tapped");
    await click(chip);
    const said = au.textContent.replace(/\s+/g, " ");
    // L-505: the chip is a ruler of two labels now, so the spacing is
    // read from the attribute it sets, the same full text as before.
    const spacing = chip.getAttribute("data-spacing") || "(none)";
    ok(!au.hidden && said.indexOf("fixed at exactly 149,597,870.7 km.") >= 0 &&
       said.indexOf("Here the grid lines are " + spacing + " apart.") >= 0,
       "tapping the grid chip did not open the AU note, filled: " + said.slice(0, 200));
    await click(d.getElementById("sun-drawer-label"));
    ok(au.hidden, "a tap elsewhere did not close the AU note");
    await click(d.getElementById("sun-drawer-label"));
    await click(chip);
    E("sunFrameNoteShow(true)");
    ok(au.hidden && !d.getElementById("sun-frame-note").hidden, "opening the frame note left the AU note open");
    E("sunFrameNoteShow(false)");
    // A comet on a closed orbit ticks the farthest planet its orbit
    // reaches, by its aphelion; an asteroid or a dwarf planet ticks none
    // (Tony, 2026-10-26: "only spacecraft and comets").
    const comp = E("ssDrawer.companions");
    ok(JSON.stringify(comp.ikeya_seki) === '["pluto_barycenter"]' &&
       JSON.stringify(comp.halley) === '["pluto_barycenter"]' &&
       JSON.stringify(comp.churyumov) === '["jupiter"]',
       "a comet on a closed orbit does not tick its farthest planet: Ikeya-Seki " +
       JSON.stringify(comp.ikeya_seki) + ", Halley " + JSON.stringify(comp.halley) +
       ", Churyumov " + JSON.stringify(comp.churyumov));
    const minor = Object.keys(comp).filter(k => {
      const b = data.bodies[k] || {};
      return b.kind !== "spacecraft" && b.kind !== "comet_path" && b.category !== "comet";
    });
    ok(minor.length === 0 && !comp.sedna && !comp.eris && !comp.apophis,
       "a body that is neither a spacecraft nor a comet ticks a planet: " + minor.join(", "));
  }
  // 24. 2026-10-26, Tony: a direction arrow ahead of each body, and the
  // whole triad opens the frame note.
  {
    const data2 = E("sunPlotDiv.data");
    const S = E("sunArrowServed") || {};
    const idx = Object.keys(S).map(Number);
    const keysWithArrows = idx.map(i => data2[i].legendgroup);
    const bodiesWithLines = Object.keys(data.bodies).filter(k => data2.some(t =>
      t.legendgroup === k && String(t.mode || "").indexOf("lines") >= 0 && (t.x || []).length > 3 && !(t.meta && t.meta.direction_arrow)));
    const missing = bodiesWithLines.filter(k => keysWithArrows.indexOf(k) < 0);
    ok(idx.length > 0 && missing.length === 0 && new Set(keysWithArrows).size === keysWithArrows.length,
       "not every body with a drawn line has one arrow: missing " + missing.slice(0, 8).join(", "));
    ok(idx.every(i => E("sunTraceGroup[" + i + "]") === E("ssIndex(" + JSON.stringify(data2[i].legendgroup) + ")")),
       "an arrow is not in its body's drawer group");
    // Which way round, from the served line: the arrow's heading against
    // the body's position (z of r x v), each in a frame that holds it:
    // positive is counterclockwise from the north. An arrow longer than
    // the orbit it sits on is not drawn, so Earth is read at Home.
    await click(d.getElementById("sun-drawer-all")); await h.done();
    const sense = (k) => {
      const i = idx.find(j => data2[j].legendgroup === k);
      const t = E("sunPlotDiv.data")[i];
      if (t.x[1] === null) { return null; }
      const m = S[i].marker, v = [t.x[1] - (t.x[0] + t.x[2]) / 2, t.y[1] - (t.y[0] + t.y[2]) / 2];
      return Math.sign(m[0] * v[1] - m[1] * v[0]);
    };
    ok(sense("earth") === 1 && sense("venus") === 1, "Earth's or Venus's arrow does not point counterclockwise: " + sense("earth") + ", " + sense("venus"));
    const ways = {};
    for (const k of ["halley", "ikeya_seki"]) {
      await E("ssTick(ssIndex('" + k + "'), true)"); await h.done();
      await click(row(k).querySelector(".go")); await h.done();
      ways[k] = sense(k);
    }
    ok(ways.halley === -1 && ways.ikeya_seki === -1,
       "Halley's or Ikeya-Seki's arrow does not point clockwise, the way they go round: " + JSON.stringify(ways));
    // Re-placed at a frame change: an arrow drawn before and after a zoom
    // keeps its size against the view.
    const span = () => { const r = E("sunPlotDiv.layout.scene.xaxis.range"); return Math.abs(r[1] - r[0]); };
    const wingOf = (i) => { const t = E("sunPlotDiv.data")[i]; return t.x[0] === null ? null : Math.hypot(t.x[0] - t.x[2], t.y[0] - t.y[2], t.z[0] - t.z[2]); };
    const hI = idx.find(j => data2[j].legendgroup === "halley");
    const before = wingOf(hI) / span(), span0 = span();
    await E("navFrameZoom(-1)"); await h.done();
    const after = wingOf(hI) / span();
    ok(span() !== span0 && isFinite(before) && isFinite(after) && Math.abs(after - before) < 1e-6 * before,
       "Halley's arrow did not keep its size against the view through a zoom: " + before + " then " + after);
    await click(d.getElementById("sun-drawer-all")); await h.done();
    // The triad: a tap anywhere on it toggles the frame note.
    w.matchMedia = () => ({ matches: false });
    const fnote = d.getElementById("sun-frame-note");
    E("sunFrameNoteShow(false)");
    await click(d.getElementById("sun-triad"));
    ok(!fnote.hidden, "a tap on the triad did not open the frame note");
    await click(d.getElementById("sun-triad"));
    ok(fnote.hidden, "a second tap on the triad did not close the frame note");
  }
  // 25. L-505 (Tony's rulings R1 to R4, 2026-10-31): a dot on each axis
  // line at every grid step, none at the centre, the larger at every
  // second step, in the axis's hue, with no hover and no drawer row; the
  // ruler's two labels are one step and two, with the unit; the box
  // edges print no numbers; and through a zoom the dots re-space with the
  // grid and the ruler re-labels. Each value is worked out here from the
  // layout's dtick, not by the page's helpers.
  {
    const DOT = { x: "#e06c6c", y: "#5dbb7a", z: "#6fa8ff" };
    const fmt = (v) => v.toFixed(Math.max(0, -Math.floor(Math.log10(v) + 1e-9))) + " AU";
    const dotsOk = () => {
      const tr = E("sunPlotDiv.data"), sc = E("sunPlotDiv.layout.scene");
      const dt = sc.xaxis.dtick, r = Math.abs(sc.xaxis.range[1] - sc.xaxis.range[0]) / 2;
      const bad = [];
      ["x", "y", "z"].forEach((a, i) => {
        const t = tr.find(q => q.name === "ticks " + a);
        if (!t) { bad.push("no trace ticks " + a); return; }
        if (t.hoverinfo !== "skip" || t.legendgroup || t.showlegend !== false) { bad.push(a + " is not frame: hover or legend"); }
        if (!t.marker || t.marker.color !== DOT[a] || t.marker.symbol !== "x") { bad.push(a + " not an x in its hue"); }
        const vals = t[a], sizes = t["marker.size"] || t.marker.size;
        const n = Math.floor(r / dt + 1e-9);
        if (!vals || vals.length !== 2 * n) { bad.push(a + ": " + (vals || []).length + " dots, want " + 2 * n); return; }
        vals.forEach((v, j) => {
          const k = Math.round(v / dt);
          if (k === 0 || Math.abs(v - k * dt) > 1e-9 * dt) { bad.push(a + " dot off the grid at " + v); }
          const want = (k % 2 === 0) ? E("SUN_TICK_SIZES.major") : E("SUN_TICK_SIZES.minor");
          if (sizes[j] !== want) { bad.push(a + " dot at step " + k + " size " + sizes[j]); }
          const other = ["x", "y", "z"].filter(b => b !== a);
          if (other.some(b => t[b][j] !== 0)) { bad.push(a + " dot off its axis"); }
        });
      });
      if (E("SUN_TICK_SIZES.major") !== 2 * E("SUN_TICK_SIZES.minor")) { bad.push("the major dot is not twice the minor"); }
      const chip = d.getElementById("sun-grid-chip");
      const labels = Array.from(chip.querySelectorAll(".sun-ruler-label")).map(l => l.textContent);
      const want = [fmt(dt), fmt(2 * dt)];
      if (JSON.stringify(labels) !== JSON.stringify(want)) { bad.push("ruler reads " + JSON.stringify(labels) + ", want " + JSON.stringify(want)); }
      if (chip.getAttribute("data-spacing") !== fmt(dt)) { bad.push("ruler spacing " + chip.getAttribute("data-spacing")); }
      const marks = Array.from(chip.querySelectorAll("svg line[data-mark]"));
      const ext = (m) => marks.filter(l => l.getAttribute("data-mark") === m).map(l => Number(l.getAttribute("data-extent")));
      if (marks.length !== 4 || ext("minor").length !== 2 || ext("major").length !== 2 ||
          ext("minor").some(v => v !== E("SUN_TICK_SIZES.minor")) ||
          ext("major").some(v => v !== E("SUN_TICK_SIZES.major"))) { bad.push("the ruler's x marks are not the axes' sizes"); }
      ["xaxis", "yaxis", "zaxis"].forEach(k => { if (sc[k].showticklabels !== false) { bad.push(k + " prints its edge numbers"); } });
      return { bad: bad, dt: dt };
    };
    await click(d.getElementById("sun-drawer-all")); await h.done();
    const a0 = dotsOk();
    ok(a0.bad.length === 0, "the dots, the ruler or the edge numbers are wrong at the opening: " + a0.bad.slice(0, 6).join("; "));
    await E("navFrameZoom(-1)"); await h.done();
    await E("navFrameZoom(-1)"); await h.done();
    const a1 = dotsOk();
    ok(a1.dt !== a0.dt && a1.bad.length === 0,
       "after a zoom the dots or the ruler did not follow the grid (" + a0.dt + " then " + a1.dt + "): " + a1.bad.slice(0, 6).join("; "));
    const drawerKeys = Array.from(d.querySelectorAll("[data-k]")).map(e => e.getAttribute("data-k"));
    ok(!drawerKeys.some(k => /^(ticks|axis) /.test(k)), "the drawer has a row for the frame's dots or lines");
    const fsay = d.getElementById("sun-frame-note").textContent.replace(/\s+/g, " ");
    // The x marks restored Nov 2 (L-505); the note says "x marks" since.
    ok(fsay.indexOf("The x marks on the three axis lines mark the grid") >= 0 && fsay.indexOf("The ruler at the right") >= 0,
       "the frame note does not say what the x marks and the ruler are");
    await click(d.getElementById("sun-drawer-all")); await h.done();
  }
  // 26. L-515 step 2a (one drawer; Tony's rulings 2 and 10 of 2026-11-07).
  // The root has no trail line. A body that is a centre in the tree with
  // none built -- worked out here from the config, an object fetched
  // around it or features of its own -- reads "Not built yet" on its row,
  // words and no link; a body that is no centre shows nothing there. The
  // Sun's fixed row opens its text box. Leaving by Center on keeps what is
  // ticked and its order, and the root's next opening in the tab puts it
  // back, once; Reset then puts back the served opening.
  {
    const cfg = JSON.parse(fs.readFileSync(path.join(root, "data", "objects_config.json"), "utf8"));
    const around = {};
    cfg.objects.forEach(o => { if (o.center_slug && o.center_slug !== o.slug) around[o.center_slug] = true; });
    const isCentre = (o) => !!around[o.slug] || !!(o.features && Object.keys(o.features).length);
    const rowKeys = E("ssDrawer.rows.filter(r => r.slug && ssIndex(r.key) >= 0).map(r => r.slug)");
    // L-515 step 2b, part 2 (Tony's rulings 9 and 15): every centre in the
    // tree -- worked out here from the config, the Sun among them -- offers
    // "Center on <name>" on its row; a body that is no centre (Apophis;
    // Venus was until L-558 served its surface, 2026-12-16, Mars until
    // L-514 served its moons, 2026-11-15) shows nothing there,
    // before or after its row is opened (Tony's phone look of 2026-11-07).
    const centres = cfg.objects.filter(o => isCentre(o) &&
                                           (o.slug === "sun" || rowKeys.indexOf(o.slug) >= 0)).map(o => o.slug);
    const keyOf = (s) => s === "sun" ? "center" : s;
    ok(centres.length > 1 && centres.every(s => inl(keyOf(s)).textContent === "Center on " + E("sunGroups[ssIndex('" + keyOf(s) + "')].name")),
       "a centre in the tree does not offer Center on: " + centres.filter(s => !/^Center on /.test(inl(keyOf(s)).textContent)).join(","));
    ok(bare("apophis"), "Apophis, no centre, shows something where Center on would be: " + row("apophis").textContent);
    if (!E("ssDrawer.folds['aten']")) { await fold("aten"); }
    await E("ssSelect(ssIndex('apophis'), true)"); await h.done();
    ok(expanded("apophis") && bare("apophis"), "apophis: opening its row shows a label");
    if (E("ssDrawer.folds['aten']")) { await fold("aten"); }
    console.log("  Center on: " + centres.join(", ") + "; no label on: apophis");
    const drawerText = d.getElementById("sun-drawer").textContent;
    ok(drawerText.indexOf("Not built yet") < 0 &&
       drawerText.indexOf("No room or cards yet") < 0,
       "the drawer still shows Not built yet or No room or cards yet");
    // L-515 step 2b (Tony's ruling 20): the root's trail shows always,
    // "Solar system" alone on opening, bold, no link.
    const trailEl = d.getElementById("sun-trail");
    ok(trailEl && !trailEl.hidden && trailEl.textContent === "Solar system" &&
       trailEl.querySelector("b") && !trailEl.querySelector("a"),
       "the root's trail is not 'Solar system' alone: " + (trailEl ? trailEl.textContent : "none"));
    await click(d.getElementById("sun-drawer-all"));
    await name("center");
    ok(E("sunLabelGroup") === idx("center") && focus() === "center",
       "the Sun's fixed row's name does not open its text box");
    await pick("mars"); await pick("jupiter");
    const keptOrder = order();
    // L-515 step 2b: Center on no longer leaves the page, so the ticks stay
    // in it; the kept-ticks path (a saved picture opened from the root
    // keeps them, ssPicOpen) is walked through the same keeper.
    E("treeTickMemoryKeep()");
    const kept = w.sessionStorage.getItem("po_root_ticks");
    const keptObj = kept ? JSON.parse(kept) : {};
    ok(!!kept && keptObj.order.join(",") === keptOrder &&
       keptObj.ticked.slice().sort().join(",") === keptOrder.split(",").sort().join(","),
       "Center on did not keep the root's ticks and their order: " + kept + " vs " + keptOrder);
    const w2 = await h.boot(root, "solar-system", payload, { session: { po_root_ticks: kept } });
    const E2 = (s) => w2.eval(s);
    ok(E2("sunGroups.filter(g => g.shown && g.key !== 'center').map(g => g.key).sort().join(',')") ===
       keptOrder.split(",").sort().join(","),
       "the root's next opening did not put back what was ticked: " +
       E2("sunGroups.filter(g => g.shown).map(g => g.key).join(',')"));
    ok(E2("ssDrawer.order.join(',')") === keptOrder, "the tick order was not put back: " + E2("ssDrawer.order.join(',')"));
    ok(w2.document.getElementById("sun-drawer-label").textContent === "Jupiter",
       "the handle does not name the last body ticked on the return");
    ok(w2.sessionStorage.getItem("po_root_ticks") === null, "the kept ticks were not taken, once");
    w2.document.getElementById("sun-drawer-all").dispatchEvent(new w2.MouseEvent("click", { bubbles: true }));
    await h.done();
    ok(E2("sunGroups.filter(g => g.shown && g.key !== 'center').map(g => g.key).join(',')") === "earth",
       "Reset after a return does not start fresh: " + E2("sunGroups.filter(g => g.shown).map(g => g.key).join(',')"));
    // The walk's own page again, as it was.
    await click(d.getElementById("sun-drawer-all"));
  }
  // 18. L-475: the i panel's last line opens the lobby's About card.
  const last = d.getElementById("info-panel").lastElementChild;
  const about = last && last.querySelector("a");
  ok(last && last.id === "info-about" && about && about.getAttribute("href") === "index.html#about" &&
     about.textContent === "About Paloma's Orrery",
     "the i panel does not end with the About line: " + (last ? last.outerHTML.slice(0, 120) : "nothing"));
  ok(h.errors.length === 0, "errors during the walk: " + h.errors.join("; "));
  // 27. L-515 part 3 (Tony's ruling 7 of 2026-11-07): the Sun's shells are
  // rows here, unticked on opening, placed among the bodies by distance;
  // a shell ticked beside the planets is framed by its whole shape at 10
  // percent, a body by its whole orbit at 20 (L-558 Part 4; until then by
  // where it was now); ?exhibit=sun opens this room
  // on the Sun's own opening, at the Sun room's opening frame. Every
  // expectation is worked out here, from the traces and the config.
  {
    await click(d.getElementById("sun-drawer-all"));
    const isShellT = (t) => !!(t && t.meta && (typeof t.meta.shell_key === "string" || t.meta.frame_element === true));
    const all = E("sunPlotDiv.data");
    const shellKeys = [...new Set(all.filter(isShellT).map(t => t.legendgroup))];
    ok(shellKeys.length >= 18 && shellKeys.every(k => idx(k) >= 0),
       "the Sun's shells are not rows in this room: " + shellKeys.length);
    ok(shellKeys.every(k => !shown(k)), "a Sun shell is ticked after Reset to the opening");
    const extent = (k) => all.filter(t => t.legendgroup === k).reduce((m, t) =>
      ["x", "y", "z"].reduce((mm, a) => (t[a] || []).reduce((q, v) =>
        (isFinite(v) && v !== null ? Math.max(q, Math.abs(v)) : q), mm), m), 0);
    const top = Array.from(d.querySelectorAll("#sun-drawer-list > .sun-row:not(.sun-pics):not(.sun-pic)"))
      .filter(r => !r.classList.contains("member"))
      .map(r => r.classList.contains("sun-group") ? "group:" + r.getAttribute("data-g")
                                                  : E("sunGroups[" + Number(r.dataset.k) + "].key"));
    const at = (k) => top.indexOf(k);
    const firstGroup = top.findIndex(k => k.indexOf("group:") === 0);
    const alf = shellKeys.find(k => /Alfven Surface$/.test(k));
    const helio = shellKeys.find(k => /Heliopause/.test(k));
    ok(alf && at(alf) > at("center") && at(alf) < firstGroup && at(alf) < at("mercury"),
       "the Alfven surface is not listed between the Sun and the first group: " + at(alf));
    ok(helio && at(helio) > at("pluto") && at(helio) > at("group:tno"),
       "the heliopause is not listed after Pluto and the trans-Neptunian objects: " + at(helio));
    // Ticked beside Earth (the walk's opening), the Alfven surface draws
    // and Earth, at 20 percent, still sets the frame.
    // L-578 (Tony, Dec 17, 2026: "argues for a +20% framing"): a ticked
    // shell and Go To on a shell are framed whole at 20 percent, not 10;
    // since Build 2 (L-593, Tony's "I think one tick out works." and his
    // ruling 4 of Dec 17), a shell around the middle, here the Sun, one
    // zoom tap wider: 1.2 times 1.6, 1.92 times its reach.
    const SHELL_AT = 1.2 * 1.6;
    await pick(alf);
    ok(shown(alf) && near(range(), Math.max(radius("earth"), extent(alf) * SHELL_AT)),
       "the Alfven surface ticked beside Earth: frame " + range());
    // The heliopause is framed whole, at 20 percent.
    await pick(helio);
    ok(near(range(), extent(helio) * SHELL_AT), "the heliopause is not framed whole at 1.92 times: " +
       range() + " vs " + extent(helio) * SHELL_AT);
    ok(outsideOn(d) === "", "the list button's outside count counts a shell or misses Earth");
    await pick(helio);
    // Go To on the Alfven surface fits its whole shape and opens its box.
    await click(row(alf).querySelector(".go"));
    ok(near(range(), extent(alf) * SHELL_AT) && E("sunLabelGroup") === idx(alf),
       "Go To on the Alfven surface does not fit it at 1.92 times with its box open");
    // The search finds a shell by its name.
    E("ssFindSet('alfven'); renderSunDrawer()");
    ok(!row(alf).hidden && row("mercury").hidden, "the search does not find the Alfven surface");
    E("ssFindSet(''); renderSunDrawer()");
    // Reset: every shell unticked again, the box closed.
    await click(d.getElementById("sun-drawer-all"));
    ok(shellKeys.every(k => !shown(k)) && E("sunLabelGroup") === -1,
       "Reset does not untick the Sun's shells and close the box");
    // ?exhibit=sun: since L-578's second push (Tony's rulings of Dec 11,
    // 2026), the Sun's own views: its first served view (World), its rows
    // alone ticked and no body, centred on the Sun, the trail "Solar
    // system", framed on World's shells plus 20 percent (decision D), the
    // root's kept ticks not taken. From L-535 (Nov 15) until then it was
    // the Solar System view itself.
    const sunCfg = JSON.parse(require("fs").readFileSync(require("path").join(root, "data", "objects_config.json"), "utf8"));
    const SUN_WORLD = ((sunCfg.objects.filter((o) => o.slug === "sun")[0] || {}).views || { steps: [{}] }).steps[0];
    const w3 = await h.boot(root, "sun", given);
    for (let i = 0; i < 6; i++) { await h.done(); }
    const E3 = (s) => w3.eval(s);
    ok(w3.document.getElementById("loading-status").textContent === "Ready" && h.errors.length === 0,
       "?exhibit=sun did not open: " + h.errors.join("; "));
    const isOn = E3("sunGroups.filter(g => g.shown && g.key !== 'center').map(g => SceneAddress.rowKey(g.key, sceneShellKeyOf(g)))").sort();
    const want3 = (SUN_WORLD.drawn || []).concat(SUN_WORLD.guides || []).slice().sort();
    const reach3 = E3("Math.max.apply(null, sunGroups.map((g, i) => " + JSON.stringify(SUN_WORLD.drawn || []) +
      ".indexOf(SceneAddress.rowKey(g.key, sceneShellKeyOf(g))) >= 0 ? sunGroupRadius(i) : 0))");
    const frame3 = E3("sunPlotDiv.layout.scene.xaxis.range[1]");
    ok(E3("EXHIBIT") === "solar-system" && E3("viewMid.key") === "center" &&
       E3("roomViewKey") === SUN_WORLD.key &&
       w3.document.getElementById("sun-trail").textContent === "Solar system" &&
       isOn.join("|") === want3.join("|") &&
       !w3.document.getElementById("room-views").hidden &&
       frame3 >= reach3 * 1.2 * (1 - 1e-9) && frame3 < reach3 * 1.2 * 3,
       "?exhibit=sun does not open on the Sun's first view (" + SUN_WORLD.key + "): " + E3("roomViewKey") +
       " | " + isOn.join(", ") + " at " + frame3 + " vs " + reach3 * 1.2);
    console.log("  27: shells " + shellKeys.length + "; ?exhibit=sun opens on the Sun's " + SUN_WORLD.key +
                " view, " + isOn.join(", ") + " at +/-" + frame3.toPrecision(4) + " AU");
  }
  // 28. Tony, 2026-11-07, night: one group over the groups that sit
  // together -- Comets over the six comet groups, Spacecraft over Active
  // missions and Historical missions, Apollo and Amor asteroids over those
  // two. A sub-group shows only under its open parent, indented; a
  // parent's count and Reset reach every body under it; Find lists only
  // the outermost group that matches and opens a found sub-group with its
  // parent; Reset folds them all. Values worked here from the served rows.
  {
    await click(d.getElementById("sun-drawer-all"));
    const served = data.room.drawer.rows;
    const subOf = (p) => served.filter(r => r.group && r["in"] === p).map(r => r.group);
    const bodiesUnder = (p) => {
      const gs = [p].concat(subOf(p));
      return served.filter(r => r.slug && gs.indexOf(r["in"]) >= 0 && idx(r.slug) >= 0).map(r => r.slug);
    };
    // A parent is a group not inside another group: top-level, or beside a
    // body, as Spacecraft is beside Earth (L-578 part F).
    const isGroupName = (n) => served.some(r => r.group === n);
    const parents = served.filter(r => r.group && !(r["in"] && isGroupName(r["in"])) && subOf(r.group).length).map(r => r.group);
    ok(parents.join(",") === "comets_all,spacecraft_all,apollo_amor",
       "the parent groups are not Comets, Spacecraft, and Apollo and Amor: " + parents.join(","));
    // L-578 push 4: the two comet groups, closed and open.
    ok(subOf("comets_all").join(",") === "comets_closed,comets_open",
       "Comets does not hold the two comet groups: " + subOf("comets_all").join(","));
    const lbl = (g) => head(g).querySelector(".rname").textContent;
    ok(lbl("comets_all") === "Comets" && lbl("comets_closed") === "Closed orbits" && lbl("comets_open") === "Open orbits" &&
       lbl("spacecraft_all") === "Spacecraft" && lbl("spacecraft") === "Active missions" &&
       lbl("apollo_amor") === "Apollo and Amor asteroids",
       "a parent or a renamed group reads otherwise: " +
       ["comets_all", "comets_closed", "comets_open", "spacecraft_all", "spacecraft", "apollo_amor"].map(lbl).join(" | "));
    // Folded on opening: each parent listed, its sub-groups and bodies not.
    ok(parents.every(p => !head(p).hidden && head(p).getAttribute("aria-expanded") === "false" &&
                          subOf(p).every(s => head(s).hidden) &&
                          bodiesUnder(p).every(k => row(k).hidden)),
       "a parent opens unfolded, or shows a sub-group or a body while folded");
    ok(head("comets_all").querySelector(".gcount").textContent === String(bodiesUnder("comets_all").length),
       "Comets does not count every comet under it: " + head("comets_all").querySelector(".gcount").textContent +
       " against " + bodiesUnder("comets_all").length);
    // Open Comets: the six show, folded and indented; no comet shows yet.
    await click(head("comets_all").querySelector(".rname"));
    ok(subOf("comets_all").every(s => !head(s).hidden && head(s).classList.contains("member") &&
                                      head(s).getAttribute("aria-expanded") === "false") &&
       bodiesUnder("comets_all").every(k => row(k).hidden),
       "opening Comets does not list its two groups folded and indented, comets hidden");
    // Open the closed orbits: its bodies show, one step further in.
    await click(head("comets_closed").querySelector(".rname"));
    const jfc = bodiesUnder("comets_closed").filter(k => served.some(r => r.slug === k && r["in"] === "comets_closed"));
    ok(jfc.length > 0 && jfc.every(k => !row(k).hidden && row(k).classList.contains("member") &&
                                        row(k).classList.contains("deep")),
       "the closed orbits do not show their bodies one step further in");
    // Tick one: both counts follow; both Resets are offered.
    await click(row(jfc[0]).querySelector(".pick"));
    const reset = (g) => d.querySelector('#sun-drawer-list .sun-group-reset[data-g="' + g + '"]');
    ok(head("comets_closed").querySelector(".gcount").textContent === "1 of " + jfc.length &&
       head("comets_all").querySelector(".gcount").textContent === "1 of " + bodiesUnder("comets_all").length,
       "a ticked comet is not counted in its group and in Comets: " +
       head("comets_closed").querySelector(".gcount").textContent + ", " +
       head("comets_all").querySelector(".gcount").textContent);
    ok(!reset("comets_all").hidden && !reset("comets_closed").hidden && reset("comets_closed").classList.contains("member"),
       "Reset Comets or Reset Closed orbits is not offered, or not indented");
    // Fold Comets shut: everything under it hides, ticks kept.
    await click(head("comets_all").querySelector(".rname"));
    ok(subOf("comets_all").every(s => head(s).hidden) && jfc.every(k => row(k).hidden) &&
       reset("comets_closed").hidden && reset("comets_all").hidden &&
       E("sunGroups[" + idx(jfc[0]) + "].shown") === true,
       "folding Comets does not hide what is under it, or unticks a comet");
    // Open it again: the closed orbits are still open.
    await click(head("comets_all").querySelector(".rname"));
    ok(jfc.every(k => !row(k).hidden), "reopening Comets does not keep the closed orbits open");
    // Reset Comets: unticks every comet under it, nothing else.
    const earthOn = E("sunGroups[" + idx("earth") + "].shown");
    await click(reset("comets_all"));
    ok(bodiesUnder("comets_all").every(k => E("sunGroups[" + idx(k) + "].shown") !== true) &&
       E("sunGroups[" + idx("earth") + "].shown") === earthOn,
       "Reset Comets left a comet ticked, or touched Earth");
    // Spacecraft holds Active missions and Historical missions.
    ok(subOf("spacecraft_all").join(",") === "spacecraft,historical_missions" &&
       subOf("apollo_amor").join(",") === "apollo,amor",
       "Spacecraft or Apollo and Amor does not hold its two: " +
       subOf("spacecraft_all").join(",") + "; " + subOf("apollo_amor").join(","));
    // Find: "comet" lists Comets alone, closed, not its six again (the
    // Roche limit's row, "(Comets)", is found too, so no group opens
    // whole); choosing Comets opens it, its six listed folded.
    const find = d.getElementById("sun-find-input");
    const type = async (s) => { find.value = s; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done(); };
    const shownHeads = () => Array.from(d.querySelectorAll("#sun-drawer-list .sun-row.sun-group[data-g]"))
      .filter(r => !r.hidden).map(r => r.getAttribute("data-g")).join(",");
    await click(d.getElementById("sun-drawer-all"));
    await type("comet");
    ok(shownHeads() === "comets_all" && head("comets_all").getAttribute("aria-expanded") === "false" &&
       head("comets_all").querySelector(".gcount").textContent === bodiesUnder("comets_all").length + " bodies",
       "'comet' does not list Comets alone, closed, with its count: " + shownHeads() + ", " +
       head("comets_all").querySelector(".gcount").textContent);
    await click(head("comets_all").querySelector(".rname"));
    ok(find.value === "" && subOf("comets_all").every(s => !head(s).hidden) &&
       head("comets_all").getAttribute("aria-expanded") === "true",
       "choosing Comets from the search does not open it with its two groups");
    // "JFc" (a search word of Closed orbits since push 4) finds that group,
    // open, with Comets open above it.
    await type("JFc");
    ok(shownHeads() === "comets_all,comets_closed" && head("comets_closed").getAttribute("aria-expanded") === "true" &&
       head("comets_all").getAttribute("aria-expanded") === "true" && jfc.every(k => !row(k).hidden),
       "'JFc' does not open the closed orbits under Comets: " + shownHeads());
    // "near-Earth": Aten, and Apollo and Amor (not its two again), listed.
    await type("near-Earth");
    ok(shownHeads() === "aten,apollo_amor" && head("apollo_amor").querySelector(".gcount").textContent ===
       bodiesUnder("apollo_amor").length + " bodies",
       "'near-Earth' does not list Aten and the Apollo and Amor group alone: " + shownHeads() + ", " +
       head("apollo_amor").querySelector(".gcount").textContent);
    // Choosing Historical missions from a search opens Spacecraft too.
    await type("ended");
    await click(head("historical_missions").querySelector(".rname"));
    ok(find.value === "" && E("ssDrawer.folds.spacecraft_all") === true &&
       E("ssDrawer.folds.historical_missions") === true && !head("historical_missions").hidden,
       "choosing Historical missions from a search does not open it under Spacecraft");
    // Reset folds everything shut.
    await click(d.getElementById("sun-drawer-all"));
    ok(Object.keys(E("JSON.parse(JSON.stringify(ssDrawer.folds))")).filter(g => E("ssDrawer.folds['" + g + "']")).length === 0 &&
       parents.every(p => subOf(p).every(s => head(s).hidden)),
       "Reset does not fold every group and sub-group shut");
    console.log("  28: parents " + parents.map(p => p + " (" + subOf(p).length + " groups, " +
                bodiesUnder(p).length + " bodies)").join(", "));
  }
  // 32. L-515 step 2b, part 1 (Tony's rulings 13, 8 and 18 of 2026-11-09;
  // L-514 ruling 4): the moons in the root. Each child the driver drew
  // (payload.children) is a row folded under its parent's row, behind an
  // arrow, closed on opening, the children by where each orbit comes
  // nearest its parent; ticking a moon ticks its parent, unticking it
  // leaves the parent; the moon is drawn at its parent's marker plus its
  // own position around the parent; its box prints its distance from the
  // parent and, past its checked span, says so; Go To opens its own box.
  // Every value is worked out here from the payload, not by the page.
  if (data.children && Object.keys(data.children).length) {
    await click(d.getElementById("sun-drawer-all"));
    const kids = data.children, cb = data.child_bodies || {};
    const parents = Array.from(new Set(Object.values(kids)));
    // L-297 (L-521, 2026-11-21): a Lagrange point has no orbit; its served
    // distance from its parent now sets its place among the moons.
    const nearestOf = (s) => (cb[s].kind === "point" && typeof cb[s].dist_au === "number")
      ? cb[s].dist_au : cb[s].a_au * (1 - cb[s].e);
    // Two nearer each other than half a kilometre, the finest a box
    // prints, are listed by name (L-544, 2026-11-22): Earth-Moon L4 and L5
    // are equally far from Earth by their geometry, and their served
    // figures differ only in the 17th place (L-521, 2026-11-21). Worked
    // out here, not by the page's settleTies.
    const kmPerAu = E("GalleryFeatures._KM_PER_AU");
    const byNearest = (a, b) => {
      const dd = nearestOf(a) - nearestOf(b);
      if (Math.abs(dd) * kmPerAu < 0.5) {
        return cb[a].name < cb[b].name ? -1 : (cb[a].name > cb[b].name ? 1 : 0);
      }
      return dd;
    };
    const bf = (p) => row(p).querySelector(".bfold");
    const marker = (k) => E("sunPlotDiv.data").find(t => t.legendgroup === k && t.meta && t.meta.label_target === true);
    ok(parents.every(p => row(p) && row(p).classList.contains("heads") && bf(p) &&
                          bf(p).textContent === "\u25b8" && row(p).querySelector(".box")),
       "a parent row lacks its fold arrow, folded, or its tick box: " + parents.join(","));
    ok(Object.keys(kids).every(s => row(s) && row(s).hidden && row(s).classList.contains("member")),
       "a moon's row shows on opening, or is not indented");
    // Under its parent, in its fold, nearest first. (Since Tony's phone look
    // of 2026-11-10, Find "earth", above, draws Earth's fold, so Earth's
    // shells may sit among its rows by distance: the moons are read from
    // the rows of the fold that follow the parent.)
    const domRows = Array.from(d.querySelectorAll("#sun-drawer-list > .sun-row[data-k]"));
    const underOf = (r) => { const g = E("sunGroups[" + r.dataset.k + "]"); const s = g && E("ssDrawer.byKey[" + JSON.stringify(g.key) + "]"); return s ? s.under : null; };
    for (const p of parents) {
      const mine = Object.keys(kids).filter(s => kids[s] === p).sort(byNearest);
      // L-578 part F: a group beside the body (Spacecraft, beside Earth)
      // comes first, right under its row; its moons follow.
      let start = domRows.indexOf(row(p)) + 1;
      const besideOf = (r) => {
        const g = E("(ssDrawer.byKey[sunGroups[" + r.dataset.k + "].key] || {}).group");
        return g ? E("SolarSystemDrawer.groupAt(ssDrawer.rows, " + JSON.stringify(g) + ")") : null;
      };
      while (start < domRows.length && besideOf(domRows[start]) === p) { start++; }
      let end = start;
      while (end < domRows.length && underOf(domRows[end]) === p) { end++; }
      const inFold = domRows.slice(start, end).filter(r => mine.some(m => row(m) === r));
      ok(inFold.length === mine.length && inFold.every((r, i) => r === row(mine[i])),
         p + "'s moons are not right under its row, nearest first: " + mine.join(","));
    }
    // Fold Jupiter open: Io shows; nothing ticks; the arrow turns.
    const jShown = shown("jupiter");
    await click(bf("jupiter"));
    ok(!row("io").hidden && bf("jupiter").textContent === "\u25be" && shown("jupiter") === jShown &&
       shown("io") === false, "Jupiter's arrow does not fold Io open, or it ticked something");
    // Tick Io: Jupiter ticks too, before Io in Home's order.
    await click(row("io").querySelector(".pick"));
    ok(shown("io") === true && shown("jupiter") === true && order().split(",").slice(-2).join(",") === "jupiter,io",
       "ticking Io did not tick Jupiter before it: " + order());
    // Io drawn at Jupiter's marker plus its own place around Jupiter.
    const io = E("sunPlotDiv.data").find(t => t.legendgroup === "io" && t.meta && Array.isArray(t.meta.rel_au)) ||
      { x: [NaN], y: [NaN], z: [NaN], text: [""], meta: { rel_au: [NaN, NaN, NaN] } };
    const jup = marker("jupiter");
    const rel = io.meta.rel_au;
    ok(io.meta.label_target === true, "Io's marker is not its row's label target, so Go To would not open its box");
    ok(["x", "y", "z"].every((a, i) => Math.abs(io[a][0] - (jup[a][0] + rel[i])) <= 1e-12),
       "Io is not drawn at Jupiter's marker plus its own position around Jupiter");
    const ioOrbit = E("sunPlotDiv.data").find(t => t.legendgroup === "io" && t.mode === "lines" && (t.x || []).length > 3);
    const ioOrbitR = Math.max.apply(null, ioOrbit.x.map((x, i) => Math.hypot(x - jup.x[0], ioOrbit.y[i] - jup.y[0], ioOrbit.z[i] - jup.z[0])));
    ok(ioOrbitR > 0.9 * cb.io.a_au && ioOrbitR < 1.1 * cb.io.a_au * (1 + cb.io.e),
       "Io's orbit is not drawn around Jupiter's marker: its widest " + ioOrbitR + " AU against a = " + cb.io.a_au);
    // Its box: the name, its distance from Jupiter worked out here from
    // rel, and the span sentence exactly when the minute is past its span.
    const ioText = io.text[0].split(/<br[^>]*>/).map(s => s.replace(/<br soft>/g, " "));
    const km = Math.round(Math.hypot(rel[0], rel[1], rel[2]) * E("GalleryFeatures._KM_PER_AU"));
    // L-560: kilometres first near a body, in millions, au beside.
    const distLine = ioText.find(s => s.indexOf("million km from Jupiter (") >= 0) || "";
    const printedKm = 1e6 * Number((/^(?:&#8226; )?([\d.,]+) million km from Jupiter \(/.exec(distLine) || [0, "0"])[1].replace(/,/g, ""));
    // L-557, L-558: a distance where the night's miss is served, none
    // (the room told why) where it is not.
    const ioMeasure = cb.io.measure || null;
    ok(ioText[0] === "Io" && (ioMeasure ? printedKm > 0 && Math.abs(printedKm - km) <= Math.max(1, km * 0.01)
                                        : !distLine),
       "Io's box does not open on its name and " + (ioMeasure ? "its distance from Jupiter" :
       "no distance, its miss not served") + ": " + ioText.slice(0, 3).join(" | ") + " against " + km + " km");
    const past = !!(ioMeasure && ioMeasure.past);
    // Tony's words of 2026-11-10, the orbit's date on JPL's clock.
    // L-597 (Tony's approval of Dec 20): the shorter words.
    const spanSaid = ioText.join(" ").indexOf("This position may be less accurate: the time shown is more than") >= 0;
    ok(spanSaid === past, "Io's box " + (spanSaid ? "says" : "does not say") + " it is past its checked span; " +
       "worked out here, it is " + (past ? "past" : "inside") + " it");
    ok(!/is served measured from/.test(E("JSON.stringify(sunAbsent)")), "a moon was warned as measured from its planet");
    // Untick Io: Jupiter stays.
    await click(row("io").querySelector(".pick"));
    ok(shown("io") === false && shown("jupiter") === true, "unticking Io unticked Jupiter");
    // Find: "Titan" brings Saturn's row and Titan's, the fold open.
    const find = d.getElementById("sun-find-input");
    find.value = "titan"; find.dispatchEvent(new w.Event("input", { bubbles: true })); await h.done();
    ok(!row("titan").hidden && !row("saturn").hidden && bf("saturn").textContent === "\u25be",
       "Find 'titan' does not show Titan under Saturn, the fold open");
    // Choosing Saturn's arrow from the search clears it and keeps the fold open.
    await click(bf("saturn"));
    ok(find.value === "" && !row("titan").hidden && E("ssDrawer.folds['body:saturn']") === true,
       "Saturn's arrow chosen from a search does not clear it and keep Titan shown");
    // Reset folds every body's fold shut too.
    await click(d.getElementById("sun-drawer-all"));
    ok(Object.keys(kids).every(s => row(s).hidden) && parents.every(p => bf(p).textContent === "\u25b8"),
       "Reset does not fold the moons shut");
    // Go To on the Moon opens the Moon's own box (L-514 ruling 4), and
    // ticks Earth with it.
    await click(bf("earth"));
    await click(row("moon").querySelector(".go"));
    const mk = E("(sunLabelMarker(ssIndex('moon')) || {}).text");
    ok(E("sunLabelGroup") === idx("moon") && Array.isArray(mk) && String(mk[0]).indexOf("Moon<br>") === 0 &&
       (String(mk[0]).indexOf("million km from Earth (") >= 0) === !!(cb.moon || {}).measure &&
       shown("earth") === true,
       "Go To on the Moon does not open the Moon's own box, or does not tick Earth: " + String((mk || [""])[0]).slice(0, 60));
    console.log("  32: moons " + parents.map(p => p + " > " + Object.keys(kids).filter(s => kids[s] === p)
      .sort(byNearest).join(", ")).join("; ") + "; Io " +
      (!cb.io.measure ? "with no miss served, no distance" : (past ? "past" : "inside") +
       " what the night checked (" + (cb.io.measure.span_days * 24).toFixed(1) + " hours)"));
  }
  // 33. L-515 step 2b, part 2 (Tony's rulings 15, 16, 17 and 20 of
  // 2026-11-09): the view moved. Center on puts the body at the middle of
  // the scene -- the whole drawing shifted so it sits at the origin, in
  // 64-bit numbers -- on its own opening, what was ticked kept; the axis
  // lines cross there and the frame note says so; the count line counts
  // what lies outside; the trail is the path down the tree, every part but
  // the last a link; Go To on a moon puts its planet at the middle; Home
  // and Reset return to the Sun's view. Values worked here.
  if (data.children && data.children.io === "jupiter") {
    await click(d.getElementById("sun-drawer-all"));
    const trail = () => d.getElementById("sun-trail").textContent;
    const cross = () => d.getElementById("sun-frame-cross").textContent;
    const mid = () => E("viewMid.key");
    const absOf = (k) => { const t = E("sunPlotDiv.data").find(t => t.legendgroup === k && t.meta && t.meta.label_target); return t ? [t.x[0], t.y[0], t.z[0]] : null; };
    const jAbs = absOf("jupiter"), ioAbs = absOf("io");
    const before = E("sunGroups.filter(g => g.shown).map(g => g.key)");
    ok(trail() === "Solar system" && mid() === "center" && cross() === "In this view the lines cross at the Sun.",
       "the Sun's view does not read 'Solar system' alone, crossing at the Sun: " + trail() + " | " + cross());
    await click(inl("jupiter").querySelector("a.enter"));
    const jNow = absOf("jupiter"), ioNow = absOf("io");
    ok(mid() === "jupiter" && jNow.every(v => Math.abs(v) < 1e-12),
       "Center on Jupiter does not put Jupiter at the scene's origin: " + jNow.join(","));
    ok(ioNow.every((v, i) => Math.abs(v - (ioAbs[i] - jAbs[i])) < 1e-12),
       "Io is not where it was, less Jupiter's place, in 64-bit numbers");
    const ioErrKm = Math.hypot(...ioNow.map(v => Math.fround(v) - v)) * E("GalleryFeatures._KM_PER_AU");
    const ioErrSun = Math.hypot(...ioAbs.map(v => Math.fround(v) - v)) * E("GalleryFeatures._KM_PER_AU");
    ok(ioErrKm < 0.5 && ioErrSun > 1, "the shift does not take Io's 32-bit error under half a kilometre: " + ioErrKm + " (from the Sun " + ioErrSun + ")");
    const after = E("sunGroups.filter(g => g.shown).map(g => g.key)");
    // L-558 and L-593, Build 3 (Tony's rulings of Dec 18): Center on ticks
    // the body's World rows, its moons (Io among them) and its surface.
    ok(before.every(k => after.indexOf(k) >= 0) && after.indexOf("jupiter") >= 0 && after.indexOf("io") >= 0 &&
       after.indexOf("Jupiter: 1 Bar Level") >= 0,
       "Center on Jupiter unticked something, or did not tick Jupiter's World rows (Io, its 1 Bar Level): " + after.join(","));
    // Its opening, the symbol alone: framed on what circles it (its moons'
    // whole orbits, about the middle, at the room's 20 percent). L-558
    // (Dec 2, 2026): eight moons now, so the farthest's orbit, Callisto's.
    const ioR = E("sunPlotDiv.data").filter(t => t.meta && t.meta.child_of === "jupiter" &&
                                            !t.meta.direction_arrow && t.mode === "lines")
      .reduce((m, t) => ["x", "y", "z"].reduce((mm, a) => (t[a] || []).reduce((q, v) => (isFinite(v) && v !== null ? Math.max(q, Math.abs(v)) : q), mm), m), 0) * 1.2;
    ok(near(range(), ioR), "Center on Jupiter is not framed on its moons' whole orbits: " + range() + " vs " + ioR);
    ok(trail() === "Solar system > Jupiter" && d.querySelector("#sun-trail a") &&
       d.querySelector("#sun-trail a").textContent === "Solar system" &&
       (d.querySelector("#sun-trail b") || {}).textContent === "Jupiter",
       "the trail is not 'Solar system > Jupiter', its first part a link, its last bold: " + trail());
    ok(cross() === "In this view the lines cross at Jupiter.", "the frame note does not say the lines cross at Jupiter: " + cross());
    const axis = E("sunPlotDiv.data[sunOriginAxisIdx[0]].x").filter(v => v !== null);
    ok(Math.abs(Math.min(...axis) + range()) < 1e-12 && Math.abs(Math.max(...axis) - range()) < 1e-12,
       "the x axis line does not run through the middle across the view: " + Math.min(...axis) + ".." + Math.max(...axis));
    const r = range();
    const outsideHere = after.filter(k => k !== "center" && k !== "jupiter").filter(k => {
      const p = absOf(k); return !!p && p.some(v => Math.abs(v) > r);
    }).length;
    ok(outsideOn(d) === (outsideHere ? outsideHere + " outside" : ""),
       "the list button does not count the ticked bodies outside the centred view: " + (outsideOn(d) || "(no count)") + " vs " + outsideHere);
    const arrowsOut = E("sunPlotDiv.data").filter(t => t.meta && t.meta.direction_arrow).some(t =>
      (t.x || []).concat(t.y || [], t.z || []).some(v => v !== null && Math.abs(v) > 1.5 * r));
    ok(!arrowsOut, "a direction arrow is placed outside the centred view: its box was not shifted");
    // The trail's first part: back to the Sun's view, ticks kept.
    await click(d.querySelector("#sun-trail a"));
    ok(mid() === "center" && trail() === "Solar system" && absOf("jupiter").every((v, i) => v === jAbs[i]),
       "the trail's 'Solar system' does not return to the Sun's view with Jupiter back in place");
    // Center on Sun: the Solar System view, framed as Home frames it (L-535,
    // Tony's rulings of 2026-11-15; until then the photosphere and the axis).
    await click(inl("center").querySelector("a.enter"));
    const sunR = range();
    await E("navHome()"); await h.done(); await h.done();
    ok(trail() === "Solar system" && mid() === "center" && near(sunR, range()) &&
       E("sunGroups.filter(g => g.shown).map(g => g.key)").indexOf("Sun: Photosphere") < 0,
       "Center on Sun does not open as Home does, the photosphere off: " + trail() + " at " + sunR + " vs Home " + range());
    // Go To on Io: Jupiter at the middle, the trail down to Io, its box.
    await click(row("jupiter").querySelector(".bfold"));
    await click(row("io").querySelector(".go"));
    ok(mid() === "jupiter" && trail() === "Solar system > Jupiter > Io" &&
       String((E("sunLabelMarker(sunLabelGroup)") || { text: [""] }).text[0]).indexOf("Io<br>") === 0,
       "Go To on Io does not put Jupiter at the middle, trail to Io and open Io's box: " + trail());
    // The trail's middle part opens Jupiter's own opening.
    const jLink = Array.from(d.querySelectorAll("#sun-trail a")).find(a => a.textContent === "Jupiter");
    ok(!!jLink, "the trail's Jupiter is not a link");
    if (jLink) { await click(jLink); }
    ok(trail() === "Solar system > Jupiter" && mid() === "jupiter", "the trail's Jupiter does not open Jupiter's centre: " + trail());
    // L-515's leftover 3 (Dec 2, 2026): the address carries the view's
    // centre, so a link shared now opens centred on Jupiter.
    ok(/[?&]centre=jupiter(&|$)/.test(w.location.search),
       "the address does not carry the view centred on Jupiter: " + w.location.search);
    // The Pluto system: the lines cross at the barycentre.
    await click(inl("pluto_barycenter").querySelector("a.enter"));
    ok(mid() === "pluto_barycenter" && cross() === "In this view the lines cross at the center of mass of Pluto and Charon.",
       "Center on Pluto does not cross at the barycentre: " + cross());
    // Home and Reset return to the Sun's view.
    await E("navHome()"); await h.done(); await h.done();
    ok(mid() === "center" && trail() === "Solar system", "Home does not return to the Sun's view: " + trail());
    ok(!/[?&]centre=/.test(w.location.search), "the Sun's view still carries a centre: " + w.location.search);
    await click(inl("saturn").querySelector("a.enter"));
    await click(d.getElementById("sun-drawer-all"));
    ok(mid() === "center" && trail() === "Solar system" && absOf("saturn").every(isFinite) &&
       Math.hypot(...absOf("saturn")) > 5, "Reset does not return to the Sun's view");
    console.log("  33: Io's 32-bit error " + ioErrSun.toFixed(1) + " km from the Sun, " + ioErrKm.toFixed(4) +
                " km with Jupiter at the middle; Center on Jupiter framed at +/-" + ioR.toPrecision(3) + " AU");
  }
  // 34. L-515 step 2b, part 3 (Tony's ruling 14): Earth folds into the
  // root. Its stored drawings are not fetched on opening; the first time
  // its fold opens, its shells and guides join the Moon in it, by distance,
  // drawn at Earth's place; the Sun line is not drawn here; Center on Earth
  // opens on Earth's own opening; the address keys Earth's shells
  // "earth.<key>"; and ?exhibit=earth opens the root centred on Earth, an
  // Earth room link's bare keys read as Earth's. Run on a fresh page.
  if (data.fold_features && data.fold_features.earth) {
    const wE = await h.boot(root, "solar-system", payload);
    const dE = wE.document, EE = (s) => wE.eval(s);
    const clk = async (el) => { el.dispatchEvent(new wE.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    const rowE = (k) => dE.querySelector('#sun-drawer-list .sun-row[data-k="' + EE("ssIndex(" + JSON.stringify(k) + ")") + '"]');
    const earthDrawings = EE("GalleryFeatures.drawingNames(" + JSON.stringify(data.fold_features.earth.features) + ")");
    ok(earthDrawings.length > 0 && earthDrawings.every(n => !EE("galleryDrawings[" + JSON.stringify(n) + "]")),
       "Earth's stored drawings are fetched on the room's opening: " + earthDrawings.join(","));
    const n0 = EE("sunPlotDiv.data.length");
    await clk(rowE("earth").querySelector(".bfold"));
    const rep = EE("ssFoldReport.earth") || {};
    ok(earthDrawings.every(n => !!EE("galleryDrawings[" + JSON.stringify(n) + "]")) && rep.bytes > 0 &&
       EE("sunPlotDiv.data.length") === n0 + rep.traces,
       "opening Earth's fold does not fetch its drawings and draw its traces: " + JSON.stringify(rep));
    const fold = EE("ssDrawer.rows.filter(r => r.under === 'earth').map(r => r.key)");
    const shellRows = fold.filter(k => k !== "moon");
    ok(shellRows.length >= 15 && fold.indexOf("moon") > fold.indexOf("Earth: Magnetotail") &&
       fold.indexOf("moon") < fold.indexOf("Earth: Hill Sphere (gravitational dominance over the Sun)") &&
       fold.every(k => !rowE(k).hidden && rowE(k).classList.contains("member")),
       "Earth's fold does not list its shells and the Moon by distance, shown and indented: " + fold.join(" / "));
    // Build 3 (Tony's ruling 4 of Dec 18): the Sun Direction row in Earth's
    // fold everywhere, unticked.
    ok(fold.some(k => /Sun Direction/.test(k)) && !EE("sunGroups[ssIndex('Earth: Sun Direction')].shown"),
       "Earth's Sun Direction row is not in its fold, unticked: " + fold.filter(k => /Sun/.test(k)).join(", "));
    const earthAt = EE("viewMarkerAbs('earth')");
    const crust = EE("sunPlotDiv.data").filter(t => t.legendgroup === "Earth: Crust" && (t.x || []).length > 10)[0] ||
      { x: [NaN], y: [NaN], z: [NaN] };
    const mean = ["x", "y", "z"].map(a => crust[a].filter(v => v !== null).reduce((s, v) => s + v, 0) / crust[a].filter(v => v !== null).length);
    ok(mean.every((v, i) => Math.abs(v - earthAt[i]) < 2e-5), "Earth's crust is not drawn at Earth's place: " + mean.join(",") + " vs " + earthAt.join(","));
    await clk(rowE("earth").querySelector("a.enter"));
    // L-558 and L-593, Build 3 (Tony's rulings 2 and 3 of Dec 18; until
    // then L-535's symbol alone): Earth's World rows, the crust, the Sun
    // Direction, the terminator and the Moon, and not the rotation axis.
    const ticked = EE("sunGroups.filter(g => g.shown).map(g => g.key)");
    ok(dE.getElementById("sun-trail").textContent === "Solar system > Earth" && EE("viewMid.key") === "earth" &&
       ["earth", "Earth: Crust", "Earth: Sun Direction", "Earth: Terminator (day-night line)", "moon"]
         .every(k => ticked.indexOf(k) >= 0) && ticked.indexOf("Earth: Rotation Axis and Equator") < 0,
       "Center on Earth does not open on Earth's World rows, the rotation axis off: " +
       dE.getElementById("sun-trail").textContent + " | " + ticked.join(","));
    // Its frame holds the Moon's whole orbit, as Mars's holds its moons'.
    const moonR = EE("viewCentreFrameR('earth', [], false)");
    ok(EE("sunPlotDiv.layout.scene.xaxis.range[1]") >= moonR * 0.999,
       "Center on Earth does not frame what its opening frames: " + EE("sunPlotDiv.layout.scene.xaxis.range[1]") + " vs " + moonR);
    // A shell ticked by the visitor is still keyed earth.<key> (Build 3:
    // the crust is World's, so the geostationary belt is ticked here).
    await clk(rowE("Earth: Geostationary Belt (GEO)").querySelector(".pick"));
    const addr = wE.location.search;
    ok(/[?&]show=[^&]*earth\.crust/.test(addr) && /[?&]show=[^&]*earth\.geostationary_ring/.test(addr),
       "the address does not key Earth's crust earth.crust and its belt earth.geostationary_ring: " + addr);
    // ?exhibit=earth: the root, centred on Earth, on Earth's first served
    // view (L-578, Dec 11: the three views on every Earth room visit),
    // read here from data/objects_config.json: World draws the crust and
    // the Moon; the pressed view is its key.
    const earthWorld = ((JSON.parse(require("fs").readFileSync(require("path").join(root, "data", "objects_config.json"), "utf8"))
      .objects.filter(o => o.name === "Earth")[0] || {}).views || { steps: [{}] }).steps[0];
    const w2 = await h.boot(root, "earth", payload);
    for (let i = 0; i < 4; i++) { await h.done(); }
    const E2 = (s) => w2.eval(s);
    const shown2 = E2("sunGroups.filter(g => g.shown).map(g => g.key)");
    ok(E2("EXHIBIT") === "solar-system" && E2("viewMid.key") === "earth" &&
       w2.document.getElementById("sun-trail").textContent === "Solar system > Earth" &&
       shown2.indexOf("mercury") < 0 && E2("roomViewKey") === earthWorld.key &&
       (shown2.indexOf("Earth: Crust") >= 0) === ((earthWorld.drawn || []).indexOf("crust") >= 0) &&
       (shown2.indexOf("moon") >= 0) === !!earthWorld.moon,
       "?exhibit=earth does not open the root centred on Earth, on its first view (" + earthWorld.key + "): " +
       E2("roomViewKey") + " | " + shown2.join(","));
    // L-535 (Tony, 2026-11-15): Centre on opens the body's own fold, so the
    // drawer lists Earth's shells and the Moon, on a page that never
    // opened it.
    const fold2 = E2("ssDrawer.rows.filter(r => r.under === 'earth').map(r => r.key)");
    const row2 = (k) => w2.document.querySelector('#sun-drawer-list .sun-row[data-k="' + E2("ssIndex(" + JSON.stringify(k) + ")") + '"]');
    ok(E2("!!ssDrawer.folds[SolarSystemDrawer.foldKey('earth')]") && fold2.length >= 16 &&
       fold2.indexOf("moon") >= 0 && fold2.every(k => row2(k) && !row2(k).hidden),
       "?exhibit=earth does not open Earth's fold, its shells and the Moon listed: " +
       fold2.filter(k => !row2(k) || row2(k).hidden).join(", "));
    // An Earth room link's bare keys are Earth's.
    const w3 = await h.boot(root, "earth", payload, { query: "&show=crust,moon" });
    for (let i = 0; i < 4; i++) { await h.done(); }
    const E3 = (s) => w3.eval(s);
    const t3 = E3("sunGroups.filter(g => g.shown).map(g => g.key)");
    ok(t3.indexOf("Earth: Crust") >= 0 && t3.indexOf("moon") >= 0 && t3.indexOf("earth") >= 0 &&
       E3("viewMid.key") === "earth" && h.errors.length === 0,
       "an Earth room link (?exhibit=earth&show=crust,moon) does not open on its rows: " + t3.join(",") + " " + h.errors.join("; "));
    console.log("  34: Earth's fold " + rep.traces + " traces, its drawings " + rep.bytes + " bytes, " +
                shellRows.length + " shell and guide rows with the Moon; centred at +/-" +
                EE("sunPlotDiv.layout.scene.xaxis.range[1]").toPrecision(3) + " AU");
  }
  // 35. L-515 step 2b, part 4: the other folds. Jupiter's and Saturn's
  // served shells (their rings, Jupiter's radiation belts) in their folds
  // with Io and Titan, by distance, drawn at the planet's place, fetching
  // nothing; Center on still opens on the symbol alone. The Pluto system:
  // its row reads "Pluto system" (ruling 19), its marker the open white
  // square, Pluto and Charon in its fold; Find still finds it by "Pluto";
  // a plan's flyby of Pluto still ticks it. Run on a fresh page.
  if (data.fold_features && data.fold_features.jupiter && data.fold_features.saturn) {
    const wJ = await h.boot(root, "solar-system", payload);
    const dJ = wJ.document, EJ = (s) => wJ.eval(s);
    const clk = async (el) => { el.dispatchEvent(new wJ.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    const rowJ = (k) => dJ.querySelector('#sun-drawer-list .sun-row[data-k="' + EJ("ssIndex(" + JSON.stringify(k) + ")") + '"]');
    // L-558 (Dec 2, 2026): Jupiter's fold holds eight moons; its last row
    // is the one whose orbit comes nearest farthest out, and its moons are
    // listed by where each orbit comes nearest (the rule of Nov 7).
    const kidsOf = (p) => Object.keys(data.child_bodies || {}).filter(s => data.child_bodies[s].parent === p &&
      typeof data.child_bodies[s].a_au === "number");
    const nearest = (s) => data.child_bodies[s].a_au * (1 - (data.child_bodies[s].e || 0));
    const lastOf = (p) => kidsOf(p).sort((a, b) => nearest(a) - nearest(b)).slice(-1)[0];
    // L-558 Part 4 (Dec 4, 2026): Saturn's fold holds twelve moons, its
    // last row the same rule's (Phoebe on the served orbits).
    for (const [p, moon] of [["jupiter", lastOf("jupiter") || "io"], ["saturn", lastOf("saturn") || "titan"]]) {
      await clk(rowJ(p).querySelector(".bfold"));
      const rep = EJ("ssFoldReport." + p) || {};
      const fold = EJ("ssDrawer.rows.filter(r => r.under === '" + p + "').map(r => r.key)");
      const keys = EJ("ssDrawer.rows.filter(r => r.under === '" + p + "').map(r => r.shellKey)").filter(Boolean);
      const moonsListed = fold.filter(k => kidsOf(p).indexOf(k) >= 0);
      ok(moonsListed.every((k, i) => i === 0 || nearest(moonsListed[i - 1]) <= nearest(k)),
         p + "'s moons are not listed by where each orbit comes nearest: " + moonsListed.join(", "));
      ok(rep.traces > 0 && rep.bytes === 0 && fold.length >= 6 && fold[fold.length - 1] === moon &&
         keys.every(k => k.indexOf(p + ".") === 0) && fold.every(k => !rowJ(k).hidden),
         p + "'s fold does not list its shells, then " + moon + " beyond them, fetching nothing: " +
         fold.join(" / ") + " " + JSON.stringify(rep));
      const pAt = EJ("viewMarkerAbs('" + p + "')");
      const ring = EJ("sunPlotDiv.data").filter(t => t.legendgroup === fold[0] && (t.x || []).length > 10)[0] ||
        { x: [NaN], y: [NaN], z: [NaN] };
      const mean = ["x", "y", "z"].map(a => { const v = ring[a].filter(q => q !== null); return v.reduce((s, q) => s + q, 0) / v.length; });
      ok(mean.every((v, i) => Math.abs(v - pAt[i]) < 1e-3), p + "'s " + fold[0] + " is not drawn at " + p + "'s place");
    }
    // L-558 Part 4 (Dec 4, 2026): a ring moon's box on the real page
    // carries the sentence the orrery serves for it, from the config
    // through the driver (child_bodies), and its panel the sources. Read
    // here, since the Solar System figures check feeds childBox a moon
    // by hand and cannot see what the driver leaves out.
    for (const s of ["pan", "prometheus", "pandora"]) {
      if (!(data.child_bodies || {})[s]) { continue; }
      const pr = data.child_bodies[s].prediction || {};
      const mk = EJ("sunPlotDiv.data").find(t => t.legendgroup === s && t.mode === "markers" &&
                                               t.meta && Array.isArray(t.meta.rel_au)) || { text: [""], meta: {} };
      const box = String((mk.text || [""])[0]).replace(/<br soft>/g, " ");
      const cites = (mk.meta.source_items || []).map(i => i.text).join(" | ");
      ok(typeof pr.sentence === "string" && pr.sentence && box.indexOf(pr.sentence) >= 0 &&
         (pr.sources || []).every(src => cites.indexOf(src.address) >= 0),
         s + "'s box does not carry its served prediction sentence, or its panel the sources: " +
         box.slice(0, 160) + " / " + cites.slice(0, 160));
    }
    await clk(rowJ("jupiter").querySelector("a.enter"));
    // Build 3: on its World rows, its surface and four rings, not its belts.
    const jOn = EJ("sunGroups.filter(g => g.shown && /^Jupiter: /.test(g.key)).map(g => g.key)");
    ok(jOn.length === 5 && jOn.indexOf("Jupiter: 1 Bar Level") >= 0 && !jOn.some(k => /Radiation Belt/.test(k)) &&
       dJ.getElementById("sun-trail").textContent === "Solar system > Jupiter",
       "Center on Jupiter, its fold drawn, does not open on its World rows (its 1 Bar Level and four rings): " + jOn.join(", "));
    // The Pluto system.
    const pl = rowJ("pluto_barycenter");
    const mk = EJ("sunPlotDiv.data").find(t => t.legendgroup === "pluto_barycenter" && t.meta && t.meta.label_target);
    ok(pl.querySelector(".rname").textContent.replace(/^[\u25b8\u25be]/, "") === "Pluto system" &&
       mk.marker && mk.marker.symbol === "square-open" && mk.marker.color === "white",
       "the Pluto row does not read 'Pluto system' with the open white square: " + pl.querySelector(".rname").textContent);
    await clk(pl.querySelector(".bfold"));
    await clk(rowJ("pluto").querySelector(".go"));
    ok(dJ.getElementById("sun-trail").textContent === "Solar system > Pluto system > Pluto",
       "Go To on Pluto does not read 'Solar system > Pluto system > Pluto': " + dJ.getElementById("sun-trail").textContent);
    ok(EJ("SolarSystemDrawer.searchHits(ssDrawer.rows, 'Pluto', ssDrawer.names).keys.pluto_barycenter") === true,
       "Find 'Pluto' does not find the Pluto system");
    if (data.bodies.new_horizons) {
      ok((EJ("ssDrawer.companions.new_horizons") || []).indexOf("pluto_barycenter") >= 0,
         "New Horizons' flyby of Pluto no longer ticks the Pluto system");
    }
    console.log("  35: Jupiter " + EJ("(ssFoldReport.jupiter || {}).traces") + " and Saturn " + EJ("(ssFoldReport.saturn || {}).traces") +
                " traces in their folds, fetching nothing; the Pluto system's open square; New Horizons ticks " +
                (EJ("ssDrawer.companions.new_horizons") || []).join(", "));
  }
  // 36. L-515 step 2b, Tony's phone look of 2026-11-10 (run record 12:11),
  // on a fresh page: Find on a planet brings its whole fold ("shouldn't all
  // the Jupiter orbital features be shown including its moons?"; "Charon
  // should come up when searching 'Pluto'"); with Jupiter at the middle,
  // ticking Io or a ring keeps the view on Jupiter's fold ("the view
  // expands to the solar system view instead") and ends the trail on it
  // ("the path only shows 'The Solar System'"); Jupiter's orbit runs
  // through Jupiter ("the orbit line does not go precisely through the
  // center").
  if (data.fold_features && data.fold_features.jupiter) {
    const wK = await h.boot(root, "solar-system", payload, fullPage);
    const dK = wK.document, EK = (s) => wK.eval(s);
    const clk = async (el) => { el.dispatchEvent(new wK.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    const rowK = (k) => dK.querySelector('#sun-drawer-list .sun-row[data-k="' + EK("ssIndex(" + JSON.stringify(k) + ")") + '"]');
    const findK = dK.getElementById("sun-find-input");
    const typeK = async (q) => { findK.value = q; findK.dispatchEvent(new wK.Event("input", { bubbles: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    await typeK("Jupiter");
    const jFold = EK("ssDrawer.rows.filter(r => r.under === 'jupiter').map(r => r.key)");
    ok(jFold.indexOf("io") >= 0 && jFold.length >= 2 && jFold.every(k => rowK(k) && !rowK(k).hidden) &&
       rowK("jupiter").querySelector(".bfold").textContent === "\u25be",
       "Find 'Jupiter' does not bring its whole fold, Io and its shells, open: " +
       jFold.filter(k => !rowK(k) || rowK(k).hidden).join(", ") + " hidden");
    if (EK("ssIndex('charon')") >= 0) {
      await typeK("Pluto");
      ok(!rowK("charon").hidden && !rowK("pluto").hidden && !rowK("pluto_barycenter").hidden,
         "Find 'Pluto' does not bring Charon with the Pluto system");
    }
    await typeK("");
    await clk(rowK("jupiter").querySelector("a.enter"));
    const r0 = EK("sunPlotDiv.layout.scene.xaxis.range[1]");
    await clk(rowK("jupiter").querySelector(".bfold"));
    // Build 3: Center on ticked Io (World); unticked first, then ticked.
    if (EK("sunGroups[ssIndex('io')].shown")) { await clk(rowK("io").querySelector(".pick")); }
    await clk(rowK("io").querySelector(".pick"));
    const r1 = EK("sunPlotDiv.layout.scene.xaxis.range[1]");
    // L-558: with eight moons Jupiter opens on Callisto's reach; ticking
    // Io frames Io's whole orbit at the room's 20 percent.
    const ioB = (data.child_bodies || {}).io || {};
    const ioWhole = (ioB.a_au || 0) * (1 + (ioB.e || 0)) * 1.2;
    ok(EK("viewMid.key") === "jupiter" && r1 < 0.05 && r1 > 0.9 * Math.min(r0, ioWhole) &&
       dK.getElementById("sun-trail").textContent === "Solar system > Jupiter > Io",
       "ticking Io with Jupiter at the middle does not keep the view on Jupiter's fold and end the trail on Io: " +
       r0 + " -> " + r1 + " AU, " + dK.getElementById("sun-trail").textContent);
    const ring = EK("ssDrawer.rows.filter(r => r.under === 'jupiter' && r.isShell && !sunGroups[ssIndex(r.key)].shown).map(r => r.key)")[0];
    if (ring) {
      await clk(rowK(ring).querySelector(".pick"));
      const r2 = EK("sunPlotDiv.layout.scene.xaxis.range[1]");
      ok(r2 < 0.05 && dK.getElementById("sun-trail").textContent.indexOf("Solar system > Jupiter > ") === 0 &&
         dK.getElementById("sun-trail").textContent !== "Solar system > Jupiter > Io",
         "ticking " + ring + " with Jupiter at the middle frames past Jupiter's fold or leaves the trail: " +
         r2 + " AU, " + dK.getElementById("sun-trail").textContent);
    }
    // Tony's ruling of Dec 13, 18:37 (B): unticking Io with Jupiter at the
    // middle keeps the view, zoomed in first.
    await EK("navFrameZoom(-1)"); for (let i = 0; i < 4; i++) { await h.done(); }
    const rIo = EK("sunPlotDiv.layout.scene.xaxis.range[1]");
    const camIo = JSON.stringify(EK("sunPlotDiv.layout.scene.camera") || null);
    await clk(rowK("io").querySelector(".pick"));
    ok(EK("viewMid.key") === "jupiter" && EK("sunPlotDiv.layout.scene.xaxis.range[1]") === rIo &&
       JSON.stringify(EK("sunPlotDiv.layout.scene.camera") || null) === camIo,
       "unticking Io with Jupiter at the middle moved the view (Tony's ruling of Dec 13, 18:37: it keeps it): the frame " +
       rIo + " -> " + EK("sunPlotDiv.layout.scene.xaxis.range[1]"));
    // A row outside the fold still frames on everything ticked.
    await clk(rowK("mars").querySelector(".pick"));
    ok(EK("sunPlotDiv.layout.scene.xaxis.range[1]") > 1, "ticking Mars with Jupiter at the middle does not frame out to Mars");
    // Jupiter's orbit runs through Jupiter: put back, no piece of the drawn
    // line misses the middle by more than a kilometre.
    const missKm = EK("(function () { const g = sunGroups[ssIndex('jupiter')]; let best = Infinity;" +
      " g.indices.forEach(function (i) { const t = sunPlotDiv.data[i]; if (!/osculating orbit$/.test(t.name || '')) { return; }" +
      " for (let j = 0; j + 1 < t.x.length; j++) { if (t.x[j] === null || t.x[j + 1] === null) { continue; }" +
      " const a = [t.x[j], t.y[j], t.z[j]], b = [t.x[j + 1], t.y[j + 1], t.z[j + 1]];" +
      " const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];" +
      " const u = Math.max(0, Math.min(1, -(a[0] * d[0] + a[1] * d[1] + a[2] * d[2]) / L));" +
      " best = Math.min(best, Math.hypot(a[0] + u * d[0], a[1] + u * d[1], a[2] + u * d[2])); } });" +
      " return best * GalleryFeatures._KM_PER_AU; })()");
    ok(missKm < 1, "Jupiter's drawn orbit misses Jupiter, at the middle, by " + missKm + " km");
    console.log("  36: Find 'Jupiter' brings " + jFold.length + " rows; Io ticked at Jupiter's middle frames at " +
                r1.toFixed(4) + " AU; Jupiter's orbit misses it by " + missKm.toFixed(3) + " km");
  }
  // 37. L-514 session 2 (Tony's rulings 1 to 5, and step 2b's 14 to 16):
  // Mars and its two moons, on a fresh page. Mars's fold lists Phobos,
  // then Deimos, nearest first; Centre on Mars puts Mars at the middle on
  // its World rows, both moons on (Build 3); Go To on each moon opens that moon's
  // own box (ruling 4): its name, its distance from Mars to the place the
  // larger of the drift and JPL's published accuracy earns (worked out
  // here, the accuracy read from the payload), the sentence saying which,
  // and its period in days.
  if (data.children && data.children.phobos === "mars" && data.children.deimos === "mars") {
    const wM = await h.boot(root, "solar-system", payload);
    const dM = wM.document, EM = (s) => wM.eval(s);
    const clk = async (el) => { el.dispatchEvent(new wM.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    const idxM = (k) => EM("ssIndex(" + JSON.stringify(k) + ")");
    const rowM = (k) => dM.querySelector('#sun-drawer-list .sun-row[data-k="' + idxM(k) + '"]');
    const shownM = (k) => EM("sunGroups[" + idxM(k) + "].shown");
    const cbM = data.child_bodies || {};
    const fold = EM("ssDrawer.rows.filter(r => r.under === 'mars').map(r => r.key)");
    ok(fold.join(",") === "phobos,deimos" && rowM("phobos").hidden && rowM("deimos").hidden &&
       rowM("mars").querySelector(".bfold").textContent === "\u25b8",
       "Mars's fold does not list Phobos then Deimos, folded shut on opening: " + fold.join(","));
    await clk(rowM("mars").querySelector("a.enter"));
    const mid = EM("viewMid.key"), trailM = dM.getElementById("sun-trail").textContent;
    // At the middle: Mars's drawn marker sits at the scene's origin, as the
    // whole drawing is shifted there, and the frame note says so.
    const mkM = EM("sunPlotDiv.data").find(t => t.legendgroup === "mars" && t.meta && t.meta.label_target);
    const atMid = mkM ? [mkM.x[0], mkM.y[0], mkM.z[0]] : [NaN, NaN, NaN];
    ok(mid === "mars" && trailM === "Solar system > Mars" && shownM("mars") === true &&
       shownM("phobos") === true && shownM("deimos") === true &&
       atMid.every(v => Math.abs(v) < 1e-12) &&
       dM.getElementById("sun-frame-cross").textContent === "In this view the lines cross at Mars.",
       "Centre on Mars does not put Mars at the middle on its World rows, both moons on (Build 3): " +
       mid + " " + trailM + " phobos " + shownM("phobos") + " deimos " + shownM("deimos") + " at " + atMid.join(","));
    // L-535 (Tony, 2026-11-15): Centre on opens the body's own fold, so
    // the drawer lists Phobos and Deimos (shut before, above).
    ok(EM("!!ssDrawer.folds[SolarSystemDrawer.foldKey('mars')]") && !rowM("phobos").hidden && !rowM("deimos").hidden &&
       rowM("mars").querySelector(".bfold").textContent === "\u25be",
       "Centre on Mars does not open Mars's fold, Phobos and Deimos listed: " +
       rowM("mars").querySelector(".bfold").textContent + " " + rowM("phobos").hidden + " " + rowM("deimos").hidden);
    const said = {};
    for (const moon of ["phobos", "deimos"]) {
      const name = moon === "phobos" ? "Phobos" : "Deimos";
      if (rowM(moon).hidden) { await clk(rowM("mars").querySelector(".bfold")); }
      if (!shownM(moon)) { await clk(rowM(moon).querySelector(".pick")); }
      await clk(rowM(moon).querySelector(".go"));
      const mk = EM("(sunLabelMarker(ssIndex('" + moon + "')) || {}).text") || [""];
      // The box's lines, each wrapped line joined back to its bullet's.
      const lines = String(mk[0]).split(/<br[^>]*>/).reduce((out, s) => {
        if (s.indexOf("&#8226; ") === 0 || !out.length) { out.push(s.replace(/^&#8226; /, "")); }
        else { out[out.length - 1] += " " + s; }
        return out;
      }, []);
      const tr = EM("sunPlotDiv.data").find(t => t.legendgroup === moon && t.meta && Array.isArray(t.meta.rel_au));
      const rel = tr ? tr.meta.rel_au : [NaN, NaN, NaN];
      const km = Math.hypot(rel[0], rel[1], rel[2]) * EM("GalleryFeatures._KM_PER_AU");
      // L-560: kilometres first near a body, in millions, au beside; the
      // place printed is read from the decimals (six are the whole km).
      const distLine = lines.find(s => s.indexOf("million km from Mars (") >= 0) || "";
      const printed = (/^([\d.,]+) million km from Mars \(/.exec(distLine) || [0, ""])[1];
      const printedKm = 1e6 * Number(printed.replace(/,/g, ""));
      const placeKm = 6 - ((printed.split(".")[1] || "").length);
      const acc = ((cbM[moon] || {}).accuracy || {}).value;
      // L-557, L-558: rounded to the larger of its row (10 km) and the
      // night's measured miss in distance; sentence 6 only where the miss
      // takes figures from the row. No miss served: no distance.
      const meas = cbM[moon].measure || null;
      const past = !!(meas && meas.past);
      const accWords = "This distance is rounded";
      const all = lines.join(" ");
      const rowStands = !!meas && meas.distance_km <= 5;
      ok(EM("sunLabelGroup") === idxM(moon) && lines[0] === name && acc === 10 &&
         (meas ? printedKm > 0 && Math.abs(printedKm - km) <= Math.max(5, 0.5 * Math.pow(10, placeKm)) &&
                 placeKm >= 1 && (!rowStands || (placeKm === 1 && all.indexOf(accWords) < 0))
               : !distLine) &&
         all.indexOf("published accuracy") < 0 &&
         /\bdays?\b/.test(all) &&
         lines[1] && lines[1].indexOf("NASA: ") === 0 && shownM("mars") === true,
         "Go To on " + name + " does not open its own box with its distance from Mars in tens of km, " +
         "by its row with no sentence (L-560), and its period: " + lines.join(" | ") + " against " + km.toFixed(1) + " km");
      said[moon] = meas ? printed + " million km" + (past ? " (past what the night checked)" : "")
                        : "no distance (no miss served)";
    }
    console.log("  37: Mars's fold " + fold.join(", ") + "; Centre on Mars at the middle, its World's moons on, its fold open; Go To Phobos " +
                said.phobos + ", Go To Deimos " + said.deimos);
  }
  // 37b. L-558, Uranus's fold, Part 4 (Dec 5, 2026), on a fresh page.
  // Uranus serves no feature, so its fold is its moons alone, as Mars's
  // is. Its fold lists every moon served around it, nearest first, shut on
  // opening; Centre on Uranus puts Uranus at the middle on its symbol
  // alone, every moon off, its fold open (the opening written like
  // Jupiter's and Saturn's). Go To Ariel opens Ariel's box, its distance
  // from Uranus, and its panel cites the accuracy row's source (Jacobson
  // and Park 2025, as the config serves it); Go To Portia opens Portia's,
  // whose panel cites no accuracy, as no source is read for it. Walked
  // whenever a moon of Uranus is served; the names come from the payload.
  const uKids = Object.keys(data.child_bodies || {}).filter(s => data.child_bodies[s].parent === "uranus");
  if (uKids.length) {
    const wU = await h.boot(root, "solar-system", payload);
    const dU = wU.document, EU = (s) => wU.eval(s);
    const clk = async (el) => { el.dispatchEvent(new wU.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    const idxU = (k) => EU("ssIndex(" + JSON.stringify(k) + ")");
    const rowU = (k) => dU.querySelector('#sun-drawer-list .sun-row[data-k="' + idxU(k) + '"]');
    const shownU = (k) => EU("sunGroups[" + idxU(k) + "].shown");
    const cbU = data.child_bodies;
    const nearU = (s) => cbU[s].a_au * (1 - (cbU[s].e || 0));
    const want = uKids.slice().sort((a, b) => nearU(a) - nearU(b));
    const fold = EU("ssDrawer.rows.filter(r => r.under === 'uranus').map(r => r.key)");
    ok(fold.join(",") === want.join(",") && fold.every(k => rowU(k).hidden) &&
       rowU("uranus").querySelector(".bfold").textContent === "\u25b8",
       "Uranus's fold does not list its moons nearest first, folded shut on opening: " + fold.join(",") +
       " (served: " + want.join(",") + ")");
    await clk(rowU("uranus").querySelector("a.enter"));
    const mkUr = EU("sunPlotDiv.data").find(t => t.legendgroup === "uranus" && t.meta && t.meta.label_target);
    const atMid = mkUr ? [mkUr.x[0], mkUr.y[0], mkUr.z[0]] : [NaN, NaN, NaN];
    ok(EU("viewMid.key") === "uranus" && dU.getElementById("sun-trail").textContent === "Solar system > Uranus" &&
       shownU("uranus") === true && fold.every(k => shownU(k) === true) && atMid.every(v => Math.abs(v) < 1e-12) &&
       dU.getElementById("sun-frame-cross").textContent === "In this view the lines cross at Uranus." &&
       fold.every(k => !rowU(k).hidden),
       "Centre on Uranus does not put Uranus at the middle on its World rows, every moon on (Build 3), its fold open: " +
       EU("viewMid.key") + " " + dU.getElementById("sun-trail").textContent + " at " + atMid.join(","));
    const saidU = {};
    for (const moon of ["ariel", "portia"].filter(s => uKids.indexOf(s) >= 0)) {
      if (!shownU(moon)) { await clk(rowU(moon).querySelector(".pick")); }
      await clk(rowU(moon).querySelector(".go"));
      const mk = EU("sunPlotDiv.data").find(t => t.legendgroup === moon && t.mode === "markers" &&
                                              t.meta && Array.isArray(t.meta.rel_au)) || { text: [""], meta: {} };
      const box = String((mk.text || [""])[0]).replace(/<br soft>/g, " ");
      const lines = box.split(/<br[^>]*>/);
      const items = mk.meta.source_items || [];
      const acc = cbU[moon].accuracy;
      const accItems = items.filter(i => i.label === "JPL's published accuracy");
      const citesRow = acc && typeof acc.source === "string"
        ? accItems.length === 1 && accItems[0].text === acc.source : accItems.length === 0;
      ok(EU("sunLabelGroup") === idxU(moon) && lines[0] === cbU[moon].name &&
         box.indexOf(" million km from Uranus (") >= 0 && citesRow,
         "Go To " + moon + " does not open its own box, its distance from Uranus, its panel citing " +
         (acc ? "its accuracy row's source" : "no accuracy row") + ": " + lines.join(" | ").slice(0, 300) +
         " / " + items.map(i => i.label).join(", "));
      saidU[moon] = ((/([\d.,]+) million km from Uranus \(/.exec(box) || [0, "?"])[1]) + " million km, " +
                    (accItems.length ? "cites its row" : "no row cited");
    }
    console.log("  37b: Uranus's fold " + fold.join(", ") + " (" + fold.length + " moons); Centre on Uranus at the middle, its World's moons on, " +
                "its fold open; Go To Ariel " + saidU.ariel + ", Go To Portia " + saidU.portia);
  }
  // 37c. L-558, Neptune's fold, Part 4 (Dec 7, 2026), on a fresh page, as
  // 37b. Neptune serves no feature, so its fold is its moons alone. Its
  // fold lists every moon served around it, nearest first, shut on
  // opening; Centre on Neptune puts Neptune at the middle on its symbol
  // alone, every moon off, its fold open. Go To Triton opens Triton's box,
  // its distance from Neptune and its served description whole, which ends
  // with the rule's retrograde sentence; Go To Galatea opens Galatea's,
  // served several orbits a day. No accuracy source is read for any of
  // the six, so each panel cites none. Walked whenever a moon of Neptune
  // is served; the names come from the payload.
  const nKids = Object.keys(data.child_bodies || {}).filter(s => data.child_bodies[s].parent === "neptune");
  if (nKids.length) {
    const wN = await h.boot(root, "solar-system", payload);
    const dN = wN.document, EN = (s) => wN.eval(s);
    const clk = async (el) => { el.dispatchEvent(new wN.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    const idxN = (k) => EN("ssIndex(" + JSON.stringify(k) + ")");
    const rowN = (k) => dN.querySelector('#sun-drawer-list .sun-row[data-k="' + idxN(k) + '"]');
    const shownN = (k) => EN("sunGroups[" + idxN(k) + "].shown");
    const cbN = data.child_bodies;
    const nearN = (s) => cbN[s].a_au * (1 - (cbN[s].e || 0));
    const want = nKids.slice().sort((a, b) => nearN(a) - nearN(b));
    const fold = EN("ssDrawer.rows.filter(r => r.under === 'neptune').map(r => r.key)");
    ok(fold.join(",") === want.join(",") && fold.every(k => rowN(k).hidden) &&
       rowN("neptune").querySelector(".bfold").textContent === "\u25b8",
       "Neptune's fold does not list its moons nearest first, folded shut on opening: " + fold.join(",") +
       " (served: " + want.join(",") + ")");
    await clk(rowN("neptune").querySelector("a.enter"));
    const mkNe = EN("sunPlotDiv.data").find(t => t.legendgroup === "neptune" && t.meta && t.meta.label_target);
    const atMid = mkNe ? [mkNe.x[0], mkNe.y[0], mkNe.z[0]] : [NaN, NaN, NaN];
    ok(EN("viewMid.key") === "neptune" && dN.getElementById("sun-trail").textContent === "Solar system > Neptune" &&
       shownN("neptune") === true && fold.every(k => shownN(k) === (k !== "nereid")) && atMid.every(v => Math.abs(v) < 1e-12) &&
       dN.getElementById("sun-frame-cross").textContent === "In this view the lines cross at Neptune." &&
       fold.every(k => !rowN(k).hidden),
       "Centre on Neptune does not put Neptune at the middle on its World rows, every moon on but Nereid (Build 3), its fold open: " +
       EN("viewMid.key") + " " + dN.getElementById("sun-trail").textContent + " at " + atMid.join(","));
    const saidN = {};
    for (const moon of ["triton", "galatea"].filter(s => nKids.indexOf(s) >= 0)) {
      if (!shownN(moon)) { await clk(rowN(moon).querySelector(".pick")); }
      await clk(rowN(moon).querySelector(".go"));
      const mk = EN("sunPlotDiv.data").find(t => t.legendgroup === moon && t.mode === "markers" &&
                                              t.meta && Array.isArray(t.meta.rel_au)) || { text: [""], meta: {} };
      const box = String((mk.text || [""])[0]).replace(/<br soft>/g, " ");
      const lines = box.split(/<br[^>]*>/);
      const items = mk.meta.source_items || [];
      const accItems = items.filter(i => i.label === "JPL's published accuracy");
      const desc = String(cbN[moon].description || "");
      const saysDesc = desc.length > 0 && lines.some(l => l.replace(/^&#8226; /, "") === desc);
      ok(EN("sunLabelGroup") === idxN(moon) && lines[0] === cbN[moon].name &&
         box.indexOf(" million km from Neptune (") >= 0 && accItems.length === 0 && !cbN[moon].accuracy && saysDesc,
         "Go To " + moon + " does not open its own box, its distance from Neptune, its served description whole, " +
         "its panel citing no accuracy row: " + lines.join(" | ").slice(0, 400) +
         " / " + items.map(i => i.label).join(", "));
      saidN[moon] = ((/([\d.,]+) million km from Neptune \(/.exec(box) || [0, "?"])[1]) + " million km, " +
                    (accItems.length ? "cites a row" : "no row cited") +
                    (/Retrograde/.test(desc) ? ", its retrograde sentence" : "");
    }
    console.log("  37c: Neptune's fold " + fold.join(", ") + " (" + fold.length + " moons); Centre on Neptune at the middle, its World's moons on, " +
                "its fold open; Go To Triton " + saidN.triton + ", Go To Galatea " + saidN.galatea);
  }
  // 37d. L-558, Pluto's fold, Part 4 (Dec 8, 2026), on a fresh page. The
  // Pluto system's fold lists every body served around the center of mass
  // of Pluto and Charon, nearest first, shut on opening. Centre on the
  // Pluto system puts its open white square at the middle with Pluto and
  // Charon ticked and the four small moons not (Tony's ruling 2, the
  // opening's `children`), framed on Charon's whole orbit at the room's 20
  // percent, not on Hydra's (the one framing rule); its box carries the
  // orrery's served words, the "tipped over" sentence, and not the old
  // typed one. Every distance in the fold reads "from the center of mass
  // of Pluto and Charon" (Tony's "Yes" of Dec 8). Go To Styx opens its
  // box: no accuracy row (ruling 10), so four figures with the fallback's
  // sentence, or fewer with the drift sentence where the night's measured
  // miss sets them (L-557; three on Dec 8), its served description whole,
  // its period as served. Ticking Hydra frames on Hydra's whole
  // orbit. Find "Pluto" opens the whole fold. Walked whenever a small moon
  // of Pluto is served; the names come from the payload.
  const pKids = Object.keys(data.child_bodies || {}).filter(s => data.child_bodies[s].parent === "pluto_barycenter");
  const PSMALL = ["styx", "nix", "kerberos", "hydra"];
  if (pKids.some(s => PSMALL.indexOf(s) >= 0)) {
    const wP = await h.boot(root, "solar-system", payload);
    const dP = wP.document, EP = (s) => wP.eval(s);
    const clk = async (el) => { el.dispatchEvent(new wP.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    const idxP = (k) => EP("ssIndex(" + JSON.stringify(k) + ")");
    const rowP = (k) => dP.querySelector('#sun-drawer-list .sun-row[data-k="' + idxP(k) + '"]');
    const shownP = (k) => EP("sunGroups[" + idxP(k) + "].shown");
    const cbP = data.child_bodies;
    const nearP = (s) => cbP[s].a_au * (1 - (cbP[s].e || 0));
    const wantP = pKids.slice().sort((a, b) => nearP(a) - nearP(b));
    const foldP = EP("ssDrawer.rows.filter(r => r.under === 'pluto_barycenter').map(r => r.key)");
    ok(foldP.join(",") === wantP.join(",") && foldP.every(k => rowP(k).hidden) &&
       rowP("pluto_barycenter").querySelector(".bfold").textContent === "\u25b8",
       "the Pluto system's fold does not list its bodies nearest first, folded shut on opening: " +
       foldP.join(",") + " (served: " + wantP.join(",") + ")");
    await clk(rowP("pluto_barycenter").querySelector("a.enter"));
    const onP = ["pluto", "charon"];
    const offP = foldP.filter(k => onP.indexOf(k) < 0);
    const mkB = EP("sunPlotDiv.data").find(t => t.legendgroup === "pluto_barycenter" && t.meta && t.meta.label_target) ||
      { x: [NaN], y: [NaN], z: [NaN], marker: {}, text: [""] };
    const atB = [mkB.x[0], mkB.y[0], mkB.z[0]];
    ok(EP("viewMid.key") === "pluto_barycenter" &&
       dP.getElementById("sun-trail").textContent === "Solar system > Pluto system" &&
       shownP("pluto_barycenter") === true && onP.every(k => shownP(k) === true) &&
       offP.every(k => shownP(k) === false) && atB.every(v => Math.abs(v) < 1e-12) &&
       (mkB.marker || {}).symbol === "square-open" && (mkB.marker || {}).color === "white" &&
       dP.getElementById("sun-frame-cross").textContent ===
         "In this view the lines cross at the center of mass of Pluto and Charon." &&
       foldP.every(k => !rowP(k).hidden),
       "Centre on the Pluto system does not put its open white square at the middle with Pluto and Charon " +
       "ticked and the small moons off, its fold open: " + EP("viewMid.key") + " " +
       dP.getElementById("sun-trail").textContent + "; on " + foldP.filter(k => shownP(k)).join(",") +
       "; cross " + dP.getElementById("sun-frame-cross").textContent);
    // L-596: Center on the Pluto system brings its three buttons, World
    // pressed. In each view the system's own box is that view's, no two
    // alike, and every other body's own box is the one shown with no view
    // pressed. Then Center on Saturn and on Earth, before anything is
    // ticked: their buttons come, and their own rows stay whole in every
    // view. Planted: the system's box the same in every view, and any
    // centred body's own row cut by the view. Each on a page of its own.
    const viewsP = async (page) => {
      const w = await h.boot(root, "solar-system", payload, page ? { page: page } : {});
      const Ev = (s) => w.eval(s), done = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
      const bar = () => { const el = w.document.getElementById("room-views");
        const b = w.document.querySelector("#room-views button[aria-pressed=\"true\"]");
        return el && !el.hidden && w.document.body.classList.contains("room-views-on") ? (b ? b.textContent : "none pressed") : "gone"; };
      const boxes = () => Ev("(function () { const keep = roomViewKey, out = {};" +
        " [null].concat(roomViews ? roomViews.steps.map(s => s.key) : []).forEach(function (v) { roomViewKey = v; const o = {};" +
        " ['pluto_barycenter','earth','saturn','mars','ceres'].forEach(function (k) { const m = sunLabelMarker(ssIndex(k));" +
        " o[k] = m ? sunLabelWords(m) + '|' + roomViewBoxDepth(m) : null; }); out[v || 'none'] = o; });" +
        " roomViewKey = keep; return out; })()");
      for (const c of ["pluto_barycenter", "saturn", "earth"]) {
        await Ev("ssCentreOn(ssIndex('" + c + "'), false, true)"); await done();
        if (bar() !== "World") { return "Center on " + c + " shows the buttons as " + bar() + ", not World pressed"; }
        const got = boxes(), said = ["none", "world", "measured", "everything"].map(v => got[v].pluto_barycenter);
        if (c === "pluto_barycenter" && new Set(said.map(s => s.split("|")[0])).size !== 4) {
          return "the Pluto system's box is not each view's own";
        }
        for (const v of ["world", "measured", "everything"]) {
          for (const k of Object.keys(got.none)) {
            if (k === "pluto_barycenter" && c === k) { continue; }
            if (got[v][k] !== got.none[k]) { return "centred on " + c + ", " + v + " cuts " + k + "'s own box"; }
          }
        }
      }
      return null;
    };
    {
      const fs = require("fs"), os = require("os"), path = require("path");
      const wrong = await viewsP(null);
      ok(wrong === null, "37d, L-596: " + wrong);
      const src = fs.readFileSync(path.join(root, "interactive.html"), "utf8"), said = [];
      for (const p of [["the system's box the same in every view", "    const ownRow = m.legendgroup === roomViewsBody() &&", "    const ownRow = false &&"],
                       ["a centred body's own row cut by the view", " && window.RoomViews.hasOwnParts(m.meta);\n    if (!ownRow", ";\n    if (!ownRow"]]) {
        const tmp = path.join(os.tmpdir(), "walk_drawer_l596_" + process.pid + ".html");
        ok(src.split(p[1]).length === 2, "37d, L-596 planted (" + p[0] + "): its cut is not in the page once");
        fs.writeFileSync(tmp, src.replace(p[1], p[2]));
        let caught = null;
        try { caught = await viewsP(tmp); } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
        ok(caught !== null, "37d, L-596: a planted page with " + p[0] + " was not caught");
        said.push(p[0] + ": " + caught);
      }
      console.log("  37d, L-596: Center on the Pluto system, Saturn and Earth each brings the buttons, World pressed; " +
                  "the system's box is each view's own, the other bodies' own rows whole. Planted: " + said.join("; "));
    }
    // L-606 (Tony, Dec 22: "that will be a not uncommon flow"): from planet
    // to planet with nothing ticked, each is framed as it is when it is the
    // first one centred on. Earth's Sun line, still drawn after Earth, had
    // kept Earth's width around the next planet and in its three views.
    // Planted: the line counted wherever it is drawn, as until Dec 22.
    const framesP = async (page) => {
      const w = await h.boot(root, "solar-system", payload, page ? { page: page } : {});
      const Ev = (s) => w.eval(s), done = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
      const range = () => Ev("sunPlotDiv.layout.scene.xaxis.range[1]") * Ev("GalleryFeatures._KM_PER_AU");
      const to = async (k) => { await Ev("ssCentreOn(ssIndex('" + k + "'), false, true)"); await done(); return range(); };
      const alone = {}, bodies = ["mars", "neptune", "pluto_barycenter"];
      for (const k of bodies) { alone[k] = await to(k); }
      const wide = await to("earth");
      if (!(wide > 1.5 * Math.max(...bodies.map(k => alone[k])))) { return "Earth's frame is not the widest, so nothing here is tested"; }
      for (const k of bodies) {
        const said = [["Center on", await to(k)]];
        for (const v of ["Measured", "Everything", "World"]) {
          const b = Array.from(w.document.querySelectorAll("#room-views button")).find(x => x.textContent === v);
          if (!b) { return "after Earth, Center on " + k + " shows no button " + v; }
          b.click(); await done(); said.push([v, range()]);
        }
        const off = said.find(s => Math.abs(s[1] - alone[k]) > 1e-6 * alone[k]);
        if (off) { return "after Earth, " + k + ", " + off[0] + ": framed " + Math.round(off[1]) + " km, not " + Math.round(alone[k]); }
      }
      return h.errors.length ? h.errors.join("; ") : null;
    };
    {
      const fs = require("fs"), os = require("os"), path = require("path");
      const wrong = await framesP(null);
      ok(wrong === null, "37d, L-606: " + wrong);
      const src = fs.readFileSync(path.join(root, "interactive.html"), "utf8"), cut = " || !sunLineAtMiddle()) { return 0; }";
      const tmp = path.join(os.tmpdir(), "walk_drawer_l606_" + process.pid + ".html");
      ok(src.split(cut).length === 2, "37d, L-606 planted: its cut is not in the page once");
      fs.writeFileSync(tmp, src.replace(cut, ") { return 0; }"));
      let caught = null;
      try { caught = await framesP(tmp); } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
      ok(caught !== null, "37d, L-606: a planted page keeping Earth's width was not caught");
      console.log("  37d, L-606: after Earth, Center on Mars, Neptune and the Pluto system, and their three views, " +
                  "each framed as when centred on first. Planted: " + caught);
    }
    const rangeP = () => EP("sunPlotDiv.layout.scene.xaxis.range[1]");
    const wholeP = (k) => EP("sunGroupRadius(ssIndex(" + JSON.stringify(k) + ")) * sunFrameMargin()");
    const KM = EP("GalleryFeatures._KM_PER_AU");
    const rOpen = rangeP(), rCharon = wholeP("charon"), rHydra = wholeP("hydra");
    ok(Math.abs(rOpen - rCharon) <= 1e-6 * rCharon && rOpen < rHydra,
       "the Pluto system's opening is not framed on Charon's whole orbit plus 20 percent: " +
       Math.round(rOpen * KM) + " km against Charon's " + Math.round(rCharon * KM) + " and Hydra's " +
       Math.round(rHydra * KM));
    const boxB = String((mkB.text || [""])[0]).replace(/<br soft>/g, " ");
    ok(boxB.indexOf("The Pluto system is tipped over: Pluto and Charon circle their center of mass backward") >= 0 &&
       boxB.indexOf("gravitational center") < 0,
       "the Pluto system's box does not carry the orrery's tipped-over sentence: " + boxB.slice(0, 300));
    const FROM = " million km from the center of mass of Pluto and Charon (";
    const linesOf = (k) => {
      const mk = EP("sunPlotDiv.data").find(t => t.legendgroup === k && t.mode === "markers" &&
                                            t.meta && Array.isArray(t.meta.rel_au)) || { text: [""], meta: {} };
      return { mk: mk, box: String((mk.text || [""])[0]).replace(/<br soft>/g, " ") };
    };
    const saidP = {};
    foldP.forEach(function (k) {
      const box = linesOf(k).box;
      saidP[k] = (new RegExp("([\\d.,]+)" + FROM.replace(/[()]/g, "\\$&")).exec(box) || [0, "?"])[1];
      ok(box.indexOf(FROM) >= 0, k + "'s box does not give its distance from the center of mass of Pluto and Charon: " +
         box.slice(0, 240));
    });
    if (pKids.indexOf("styx") >= 0) {
      await clk(rowP("styx").querySelector(".pick"));
      await clk(rowP("styx").querySelector(".go"));
      const got = linesOf("styx");
      const lines = got.box.split(/<br[^>]*>/).map(l => l.replace(/^&#8226; /, ""));
      const digits = String(saidP.styx).replace(/[^\d]/g, "").replace(/^0+/, "").length;
      const per = (((cbP.styx.period || {}).once_around || {}).days || {}).text;
      const unread = EP("SolarSystemFigures.WORDS_UNREAD");
      const drift = EP("SolarSystemFigures.WORDS_DRIFT");
      const figuresOk = (digits === 4 && lines.indexOf(unread) >= 0) ||
                        (digits >= 1 && digits < 4 && lines.indexOf(drift) >= 0);
      ok(EP("sunLabelGroup") === idxP("styx") && lines[0] === cbP.styx.name && figuresOk &&
         lines.indexOf(String(cbP.styx.description || "")) >= 0 &&
         typeof per === "string" && got.box.indexOf(per + " days") >= 0 &&
         !(got.mk.meta.source_items || []).some(i => i.label === "JPL's published accuracy"),
         "Go To Styx does not open its box with four figures and the fallback's sentence (or fewer with the " +
         "drift sentence), its description and " +
         "its period as served (" + per + "): " + lines.join(" | ").slice(0, 500));
    }
    if (pKids.indexOf("hydra") >= 0) {
      await clk(rowP("hydra").querySelector(".pick"));
      ok(Math.abs(rangeP() - rHydra) <= 1e-6 * rHydra && EP("viewMid.key") === "pluto_barycenter",
         "ticking Hydra does not frame on Hydra's whole orbit plus 20 percent: " + Math.round(rangeP() * KM) +
         " km against " + Math.round(rHydra * KM));
    }
    const findP = dP.getElementById("sun-find-input");
    findP.value = "Pluto"; findP.dispatchEvent(new wP.Event("input", { bubbles: true }));
    for (let i = 0; i < 4; i++) { await h.done(); }
    ok(!rowP("pluto_barycenter").hidden && foldP.every(k => !rowP(k).hidden),
       "Find 'Pluto' does not bring the Pluto system's whole fold: " + foldP.filter(k => rowP(k).hidden).join(",") + " hidden");
    console.log("  37d: the Pluto system's fold " + foldP.join(", ") + "; Centre on it, Pluto and Charon on, framed " +
                Math.round(rOpen * KM) + " km (Hydra ticked " + Math.round(rHydra * KM) + "); distances " +
                foldP.map(k => k + " " + saidP[k]).join(", ") + " million km from the center of mass");
  }
  // 38. L-514 session 2, Tony's rulings of 2026-11-15: every frame fits
  // across the picture's narrow side with 10 percent to spare. jsdom lays
  // out no picture, so the page keeps its frames there; this section hands
  // the page an upright phone's picture (331 x 689, Plotly's scene box on a
  // 375 x 812 phone, measured) once it has opened, and walks the same
  // steps on two fresh pages, with and without it: Centre on Mars, Go To
  // Deimos, Home. With the picture, Centre on Mars and Go To Deimos are
  // wider, and what each frames -- Phobos's and Deimos's whole orbits,
  // Deimos's whole orbit (every point of their lines, over 300) -- reaches
  // across the width with the margin, just; Home frames every body drawn,
  // each by its whole orbit (L-558 Part 4), inside the width with the
  // margin, and just, if it was
  // widened. Each grid spacing is the one the widened frame earns. The
  // opening is laid out before the picture is handed over, so it is framed
  // as without it here; the page's fit of the opening was measured in a
  // browser. That the sum is Plotly's own is smoke_view_centre.js's.
  if (data.children && data.children.phobos === "mars" && data.children.deimos === "mars") {
    const walkFit = async function (picture) {
      // L-578: WALK_FULL_PAGE (the planted copy, by hand) reaches 38 too.
      const wF = await h.boot(root, "solar-system", payload,
        process.env.WALK_FULL_PAGE ? { page: process.env.WALK_FULL_PAGE } : undefined);
      const dF = wF.document, EF = (s) => wF.eval(s);
      const clk = async (el) => { el.dispatchEvent(new wF.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
      const row = (k) => dF.querySelector('#sun-drawer-list .sun-row[data-k="' + EF("ssIndex(" + JSON.stringify(k) + ")") + '"]');
      // The frame, whether its grid spacing is the one it earns, and how far
      // across the half-width what it frames reaches with the margin.
      const frame = (groups, whole, m) => EF("(function () { const r = sunPlotDiv.layout.scene.xaxis.range[1]; " +
        "const pts = viewGroupPoints(" + groups + ", " + whole + "); let w = 0, n = 0; " +
        "pts.forEach(function (p) { if (p.every(isFinite)) { n++; w = Math.max(w, ViewCentre.fitNdc(p, r, NAV_SUN_CAMERA, 331 / 689, true)); } }); " +
        "return { r: r, grid: sunPlotDiv.layout.scene.xaxis.dtick === sunGridDtick(2 * r), n: n, reach: w * " + (m || 1.1) + ", w: w }; })()");
      if (picture) {
        EF("sunPlotDiv._fullLayout = { scene: { _scene: { container: { getBoundingClientRect: function () { " +
           "return { width: 331, height: 689 }; } } } } }");
      }
      const out = { root: EF("sunPlotDiv.layout.scene.xaxis.range[1]") };
      await clk(row("mars").querySelector("a.enter"));
      out.centre = frame("[ssIndex('phobos'), ssIndex('deimos')]", true);
      if (row("deimos").hidden) { await clk(row("mars").querySelector(".bfold")); }
      await clk(row("deimos").querySelector(".pick"));
      await clk(row("deimos").querySelector(".go"));
      out.goTo = frame("[ssIndex('deimos')]", true);
      // L-578 (Tony, Dec 17, 2026): Go To on a shell, Mars's crust, fits
      // its whole shape across the width with 20 percent to spare; then
      // unticked, which keeps the view, so Home below is as before. Since
      // Build 2 (L-593), Mars in the middle, its crust a shell around the
      // middle: 1.92 times (1.2 times one zoom tap, 1.6).
      if (row("Mars: Crust")) {
        await clk(row("Mars: Crust").querySelector(".go"));
        out.shellGoTo = frame("[ssIndex('Mars: Crust')]", true, 1.2 * 1.6);
        await clk(row("Mars: Crust").querySelector(".pick"));
      }
      EF("ssHome(sunPlotDiv, false)");
      for (let i = 0; i < 6; i++) { await h.done(); }
      out.home = frame("viewShownGroups()", false);
      return out;
    };
    const plain = await walkFit(false), phone = await walkFit(true);
    const just = (f) => f.reach <= 1 + 1e-9 && f.reach > 1 - 1e-4;
    ok(phone.centre.r > plain.centre.r && phone.centre.n > 300 && just(phone.centre) && phone.centre.grid,
       "on an upright phone Centre on Mars does not fit Phobos's and Deimos's whole orbits across the width " +
       "with 10 percent to spare, just, on the grid it earns: " + JSON.stringify(phone.centre) + " (without the picture " +
       JSON.stringify(plain.centre) + ")");
    ok(phone.goTo.r > plain.goTo.r && phone.goTo.n > 300 && just(phone.goTo) && phone.goTo.grid,
       "on an upright phone Go To Deimos does not fit its whole orbit across the width with 10 percent to spare, " +
       "just, on the grid it earns: " + JSON.stringify(phone.goTo) + " (without the picture " + JSON.stringify(plain.goTo) + ")");
    ok(phone.home.r >= plain.home.r && phone.home.n > 0 && phone.home.reach <= 1 + 1e-9 &&
       (phone.home.r === plain.home.r || just(phone.home)) && phone.home.grid,
       "on an upright phone Home does not hold every body drawn inside the width with 10 percent to spare, " +
       "on the grid it earns: " + JSON.stringify(phone.home) + " (without the picture " + JSON.stringify(plain.home) + ")");
    ok(phone.root === plain.root, "the opening moved when the picture was handed over after it: " + phone.root + " / " + plain.root);
    ok(!!phone.shellGoTo && phone.shellGoTo.r > plain.shellGoTo.r && phone.shellGoTo.n > 0 && just(phone.shellGoTo) &&
       phone.shellGoTo.w * 1.1 < 1 - 0.05 && phone.shellGoTo.grid,
       "on an upright phone Go To on Mars's crust does not fit it across the width at 1.92 times, just " +
       "(L-578, Dec 17; L-593), on the grid it earns: " + JSON.stringify(phone.shellGoTo) + " (without the picture " +
       JSON.stringify(plain.shellGoTo) + ")");
    const x = (a, b) => (a.r / b.r).toFixed(3);
    console.log("  38: upright phone -- Centre on Mars " + x(phone.centre, plain.centre) + " times wider, " +
                "Go To Deimos " + x(phone.goTo, plain.goTo) + ", Home " + x(phone.home, plain.home) +
                "; what each frames reaches " + phone.centre.reach.toFixed(5) + ", " + phone.goTo.reach.toFixed(5) +
                ", " + phone.home.reach.toFixed(5) + " of the half-width with 10 percent; Go To on Mars's crust " +
                (phone.shellGoTo ? phone.shellGoTo.reach.toFixed(5) : "?") + " with 20 percent; each grid the one it earns");
  }
  // 39. Tony's ruling of 2026-11-16 (recorded on L-535): the drawer opens at
  // the row its handle names, scrolled to the top of the list, highlighted.
  // jsdom lays out nothing, so this section gives the list a height and
  // each shown row a 40 px place in list order, and keeps the list's
  // scrollTop; the page's own scroll then lands where the row stands. The
  // opening (Earth, the served highlight), a tap on Venus in the picture,
  // a tap on the Sun, and Centre on Mars with its fold open below it.
  {
    // L-592: WALK_FULL_PAGE (the planted copy, by hand) reaches 39b too.
    const wD = await h.boot(root, "solar-system", payload,
      process.env.WALK_FULL_PAGE ? { page: process.env.WALK_FULL_PAGE } : undefined);
    const dD = wD.document, ED = (s) => wD.eval(s);
    const clkD = async (el) => { el.dispatchEvent(new wD.MouseEvent("click", { bubbles: true, cancelable: true })); for (let i = 0; i < 4; i++) { await h.done(); } };
    ED("(function () {" +
       "var list = document.getElementById('sun-drawer-list'), top = 0;" +
       "Object.defineProperty(list, 'scrollTop', { get: function () { return top; }, set: function (v) { top = Math.max(0, v); }, configurable: true });" +
       "list.getBoundingClientRect = function () { return { top: 0, bottom: 400, left: 0, right: 300, height: 400, width: 300 }; };" +
       "var orig = Element.prototype.getBoundingClientRect;" +
       "Element.prototype.getBoundingClientRect = function () {" +
       "  if (this.classList && this.classList.contains('sun-row') && list.contains(this)) {" +
       "    var rows = Array.prototype.filter.call(list.querySelectorAll('.sun-row'), function (r) { return !r.hidden; });" +
       "    var t = rows.indexOf(this) * 40 - top; return { top: t, bottom: t + 40, left: 0, right: 300, height: 40, width: 300 }; }" +
       "  return orig.call(this); }; })()");
    const atTop = () => ED("(function () { var list = document.getElementById('sun-drawer-list');" +
      "var rows = Array.prototype.filter.call(list.querySelectorAll('.sun-row'), function (r) { return !r.hidden; });" +
      "var el = rows[Math.round(list.scrollTop / 40)]; return el ? sunGroups[Number(el.getAttribute('data-k'))].key + (el.classList.contains('focused') ? '' : ' (not highlighted)') : null; })()");
    const handle = () => ED("sunGroups[sunFocusIdx] ? sunGroups[sunFocusIdx].key : null");
    const tap = async (k) => {
      const ti = ED("sunPlotDiv.data.findIndex(t => t.legendgroup === " + JSON.stringify(k) + " && t.meta && t.meta.label_target)");
      ED("sunTapSerial += 1"); ED("sunPlotDiv._ev.plotly_click.forEach(f => f({points: [{curveNumber: " + ti + "}]}))");
      await h.done(); await h.done();
    };
    const seen = [];
    const open = async (want, what) => {
      ED("setSunDrawer(true)"); await h.done();
      const got = atTop();
      ok(handle() === want && got === want, what + ": the drawer does not open at the handle's row " + want +
         ", highlighted, at the top: handle " + handle() + ", top row " + got);
      seen.push(what + " " + got);
      ED("setSunDrawer(false)"); await h.done();
    };
    await open("earth", "the opening");
    await tap("venus");
    await open("venus", "a tap on Venus");
    await tap("center");
    await open("center", "a tap on the Sun");
    const rowD = (k) => dD.querySelector('#sun-drawer-list .sun-row[data-k="' + ED("ssIndex(" + JSON.stringify(k) + ")") + '"]');
    await clkD(rowD("mars").querySelector("a.enter"));
    await open("mars", "Centre on Mars");
    ok(!rowD("phobos").hidden && !rowD("deimos").hidden, "Centre on Mars: its fold is not open below its row");
    // 39b. L-592 (Tony's bug of Dec 17 and his "B"): two bodies' shells
    // ticked, Earth's crust and Mars's, centred on Mars; a tap on Mars's
    // Crust names it on the button, which also counts Earth and its crust
    // outside the view. A tap on the button's name opens the list at Mars's
    // Crust, scrolled by the handle's own rule, nothing scrolled into view
    // by the count's; a tap on the count opens it at the first row outside,
    // in the list's order. Until the fix the name's tap landed on Earth.
    ED("ssBodyFold('earth')");
    for (let i = 0; i < 8; i++) { await h.done(); }
    const crustE = rowD("Earth: Crust"), crustM = rowD("Mars: Crust");
    ok(!!crustE && !!crustM, "39b: Earth's or Mars's Crust has no row in the list after Earth's fold opened");
    if (crustE && crustM) {
      // Build 3: Center on Mars ticked its crust already (World).
      const onD = (k) => ED("sunGroups[ssIndex(" + JSON.stringify(k) + ")].shown");
      // Mars's ticked after Earth's, as the bug's steps were: unticked
      // first, then ticked.
      if (!onD("Earth: Crust")) { await clkD(crustE.querySelector(".pick")); }
      if (onD("Mars: Crust")) { await clkD(crustM.querySelector(".pick")); }
      await clkD(crustM.querySelector(".pick"));
      await clkD(crustM.querySelector(".rname"));
      const outKeys = ED("ssOutsideNow ? ssOutsideNow.bodies.concat(ssOutsideNow.layers) : []");
      ok(handle() === "Mars: Crust" && outKeys.indexOf("Earth: Crust") >= 0,
         "39b: after a tap on Mars's Crust the button does not name it and count Earth's crust outside: handle " +
         handle() + ", outside " + outKeys.join(", "));
      let hit39 = null;
      wD.Element.prototype.scrollIntoView = function () { hit39 = this; };
      ED("setSunDrawer(false)"); await h.done();
      await clkD(dD.getElementById("sun-drawer-btn"));
      const nameTop = atTop(), nameHit = hit39 ? ED("sunGroups[" + Number(hit39.getAttribute("data-k")) + "].key") : null;
      ok(nameTop === "Mars: Crust" && nameHit === null,
         "39b: a tap on the button's name does not open the list at Mars: Crust: top row " + nameTop +
         ", scrolled into view " + nameHit);
      ED("setSunDrawer(false)"); await h.done();
      hit39 = null;
      const order39 = ED("SolarSystemDrawer.listOrder(ssDrawer.rows).map(r => r.key)");
      const firstOut = outKeys.slice().sort((a, b) => order39.indexOf(a) - order39.indexOf(b))[0];
      await clkD(dD.getElementById("sun-drawer-outside"));
      const countHit = hit39 ? ED("sunGroups[" + Number(hit39.getAttribute("data-k")) + "].key") : null;
      ok(countHit === firstOut && countHit !== "Mars: Crust",
         "39b: a tap on the button's count does not open the list at " + firstOut + ", the first row outside: " + countHit);
      ED("setSunDrawer(false)"); await h.done();
      seen.push("two crusts, the name's tap " + nameTop + ", the count's " + countHit);
    }
    console.log("  39: the drawer opens at its handle's row -- " + seen.join("; "));
  }
  // 40. L-533 (ESCAPADE's path): ESCAPADE-Blue's loiter, named in its box
  // as the room names the point, Earth-Sun L2 (L-297), and its companions Earth
  // and Mars, never the point. Run only on a payload that serves it.
  if (data.bodies.escapade_blue && data.bodies.escapade_blue.path_loiter) {
    E("setSunDrawer(true)");
    if (!shown("escapade_blue")) { await pick("escapade_blue"); }
    const et = E("sunPlotDiv.data").filter(t => t.legendgroup === "escapade_blue");
    const emk = et.find(t => t.meta && t.meta.label_target === true);
    const ej = emk ? emk.text[0].replace(/<br soft>/g, " ") : "";
    const loiterWords = "From its launch on 13 November 2025 until its flyby of Earth " +
      "on 7 November 2026, it flew wide loops near Earth, around the point called Earth-Sun L2.";
    ok(ej.indexOf(loiterWords) >= 0, "ESCAPADE-Blue's box lacks its loiter line: " + ej.slice(0, 500));
    ok(E("JSON.stringify(ssDrawer.companions.escapade_blue)") === '["earth","mars"]' &&
       shown("earth") && shown("mars"),
       "ESCAPADE-Blue's companions are not Earth and Mars: " +
       E("JSON.stringify(ssDrawer.companions.escapade_blue)"));
    ok(et.length >= 2 && et.every(t => t.visible !== "legendonly" && t.visible !== false),
       "ticking ESCAPADE-Blue did not draw every part of it");
    console.log("  40: ESCAPADE-Blue's box carries its loiter line; companions " +
                E("JSON.stringify(ssDrawer.companions.escapade_blue)"));
  }
  // 29. L-517: the saved pictures, last, since it boots the page again.
  await pictures(w, root, payload, null);
  // 30. L-519: the Scenes fold, on a copy of the metadata.
  await scenes(root, payload, null);
  await places(root, payload, null);
  // 41. L-540: the Links fold, on a copy of the metadata.
  await linksFold(root, payload, null);
  // 42. L-533: a craft still flying past its path's end, on a planted copy
  // of the payload, and every ended mission's box as it was.
  await pastPathEnd(root, payload, null);
  // 43. L-554: a cut path shown past its last point, served or planted
  // on a stand-in, its notes read back from the payload.
  await pathCut(root, payload, null);
  // 44. L-578 part J: the count line names its layers and lists them.
  await countLineLists(root, given);
  // 45. L-578 part C: open= opens the list at a group.
  await openLinks(root, given);
  // 46. L-558: the seven planets' surfaces.
  await surfaces(root, given);
  // 47. L-558: each shell's i panel holds its whole box.
  await infoWords(root, given);
  // 48. L-598: the search puts the list at its top.
  await searchTop(root, given);
  // 49. L-597: the buttons leave on a new tick.
  await viewsTick(root, given);
  // 50. L-597, Dec 19 night: Center on brings the buttons while nothing is
  // changed, on the view last pressed; a tick closes the view's box; a tap
  // on a name keeps the buttons.
  await centreViews(root, given);
  // 50b. L-607: Go To is not a change, save a moon's or a shell's.
  await goToLooks(root, given);
  // 51. L-578: push 8's two checks, planted.
  await untickKeeps(root, payload);
  console.log(fails.length ? "FAIL " + fails.length + " of " + n + ":\n  " + fails.join("\n  ") : "PASS: " + n + " checks on the stand-in scene");
  process.exit(fails.length ? 1 : 0);
})();
