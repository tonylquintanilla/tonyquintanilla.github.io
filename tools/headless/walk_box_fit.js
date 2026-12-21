// walk_box_fit.js -- every text box fits the small phone (L-597).
//
// Tony's ruling of Dec 19, 2026, 20:59, on his phone look's first
// finding: "Yes the Small phone" -- every box fits a phone of 375 x 667.
// There the band between the arrow buttons' foot and the views bar's top
// holds SUN_LABEL_BAND_LINES lines (21, measured in Chrome on Dec 19; the
// page's constant says how). A box too tall shows its short box: chosen
// whole sentences, by the numbers served beside its words (his ruling 2,
// "A", 21:27), the page's sunLabelWords.
//
// This walk opens the nine lines -- the Sun's room, the Earth room, and
// each planet's line (?scene=mercury ... ?scene=neptune) -- and in each,
// with no view pressed and in every view the line serves, wraps every
// row's box as the phone wraps it (sunLabelWrap at SUN_LABEL_WRAP_CHARS)
// and counts its lines. A box over the band fails, by line, view and row.
// It prints how many boxes it measured in each line, and the tallest.
//
// WHICH BOXES: each line's own rows, the ones Part 1 of the build measured
// (documentation/COORD_L597_look_fixes_brief_20261219.md in the orrery):
// the rows its views decide (roomViewOwnTrace: the Sun's shells and axis,
// a body's fold of shells, guides and surface), the line's body itself
// and the bodies folded under it (its moons). Every other body of the
// Solar System room (a comet, a craft, a Lagrange point) is not this
// build's: those over the band are printed, by name, as the walk's
// finding, and do not fail it (L-597's ledger note records the class).
//
// Claude-only tooling (L-405), in jsdom like the other walks
// (page_harness.js, the real driver's payload from run_room_driver.py).
// Run by tools/headless/run_walk.py fit, which plants its fault: the page
// showing the whole box where a short box is served, which must fail at
// Jupiter's line. Given an older page as its third argument (git show
// HEAD:interactive.html), with no sunLabelWords, it measures that page's
// boxes whole, as the page drew them.
//   node tools/headless/walk_box_fit.js . <payload.json> [planted page]
//        [--night] [--hold=<slug>[,<slug>]]
//
// AT NIGHT (--night; L-597, Tony's "Yes" of Dec 20, 2026, 18:11, to the
// plan's first part): a box of the nine lines' own rows over the band is
// printed by name, "OVER <line>, <view>: <row> ...", and does not fail
// the walk; the last line names them. Why: a night that holds a body
// (L-525 (hold the bad data), his ruling of Dec 12, 20:22: one body is
// not cause to fail the whole night) gives its box the held sentence and
// runs the pass again, and a walk that failed on that longer box would
// fail the night. Every other check still fails at night. By day, with
// no --night, a box over the band fails as before. --hold=<slug> opens
// each line with the page's Mode 5 knob, &hold=<slug>, so a held box can
// be planted by hand (the night's own holds come in the served data).
//
// Written December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597,
// after Tony's phone look; his "Go ahead as you proposed": "the check
// that every box fits the band, shown red on today's page").
const h = require("./page_harness.js");

const PLANETS = ["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune"];
const fails = []; let n = 0;
function ok(c, m) { n++; if (!c) { fails.push(m); console.log("  FAIL " + m); } return !!c; }

(async () => {
  const argv = process.argv.slice(2);
  const [root, payload, plantedPage] = argv.filter(a => !a.startsWith("--"));
  const night = argv.indexOf("--night") >= 0;
  const holdArg = argv.filter(a => a.startsWith("--hold="));
  const hold = holdArg.length ? "&hold=" + encodeURIComponent(holdArg[0].slice(7)) : "";
  const settle = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
  const lines = [["sun", "sun", ""], ["earth", "earth", ""]]
    .concat(PLANETS.map(p => [p, "solar-system", "&scene=" + p]));
  const said = [];
  let measured = 0, tallest = { lines: 0, what: "" };
  const otherOver = {};   // a body not of a line's own rows: its lines, with no view
  const nightOver = [];   // at night, a line's own box over the band: named, not failed
  for (const [name, room, query] of lines) {
    const opts = { query: query + hold };
    if (plantedPage) { opts.page = plantedPage; }
    const w = await h.boot(root, room, payload, opts);
    await settle();
    const E = (s) => w.eval(s);
    const band = E("typeof SUN_LABEL_BAND_LINES === 'number' ? SUN_LABEL_BAND_LINES : 21");
    const steps = E("roomViews ? roomViews.steps.map(s => s.key) : []");
    if (!ok(steps.length > 0, name + ": the line serves no views")) { continue; }
    // Every row's box, measured as the phone wraps it, with no view
    // pressed and in each view the line serves.
    let got = E("(function (views) {" +
      "  const out = [], keep = roomViewKey;" +
      "  const words = (m) => (typeof sunLabelWords === 'function') ? sunLabelWords(m)" +
      "    : (window.GalleryTextBox ? GalleryTextBox.bullets(roomViewBoxText(m)) : roomViewBoxText(m));" +
      "  const SSD = window.SolarSystemDrawer, centre = roomViewCentre();" +
      "  const folded = (g) => g.key === centre || (ssDrawer && SSD.parentOf(ssDrawer.rows, g.key) === centre);" +
      "  views.forEach(function (v) {" +
      "    roomViewKey = v;" +
      "    sunGroups.forEach(function (g, k) {" +
      "      const seen = {};" +
      "      g.indices.forEach(function (ti) {" +
      "        const t = sunPlotDiv.data[ti];" +
      "        if (!t || !Array.isArray(t.text) || typeof t.text[0] !== 'string' ||" +
      "            !Array.isArray(t.x) || t.x.length !== 1 || seen[t.text[0]]) { return; }" +
      "        seen[t.text[0]] = true;" +
      "        const html = sunLabelWrap(words(t), SUN_LABEL_WRAP_CHARS);" +
      "        out.push({ view: v, row: g.name, lines: html.split('<br>').length," +
      "                   own: roomViewOwnTrace(t) || folded(g) });" +
      "      });" +
      "    });" +
      "  });" +
      "  roomViewKey = keep;" +
      "  return out;" +
      "})(" + JSON.stringify([null].concat(steps)) + ")");
    let over = 0, top = 0;
    const others = got.filter(b => !b.own);
    others.forEach(function (b) {
      if (b.lines > band && b.view === null && !otherOver[b.row]) { otherOver[b.row] = b.lines; }
    });
    got = got.filter(b => b.own);
    got.forEach(function (b) {
      const view = b.view || "no view";
      if (b.lines > top) { top = b.lines; }
      if (b.lines > tallest.lines) { tallest = { lines: b.lines, what: name + ", " + view + ": " + b.row }; }
      const what = name + ", " + view + ": " + b.row + " runs to " + b.lines +
                   " lines; the small phone's band holds " + band;
      if (night && b.lines > band) {
        n++; over++;
        nightOver.push(name + ", " + view + ": " + b.row + " " + b.lines);
        console.log("  OVER " + what + " (named at night, not failed)");
      } else if (!ok(b.lines <= band, what)) { over++; }
    });
    ok(h.errors.length === 0, name + ": errors: " + h.errors.join(" | ").slice(0, 400));
    measured += got.length;
    said.push(name + " " + got.length + " (tallest " + top + ")");
    console.log(name + ": " + got.length + " boxes in " + (steps.length + 1) + " views (" +
                ["no view"].concat(steps).join(", ") + "), the tallest " + top + " lines" +
                (over ? ", " + over + " over the band" : ""));
  }
  // The finding: the other bodies' boxes over the band, by name.
  const names = Object.keys(otherOver).sort();
  console.log("outside the nine lines' own rows (not this build's): " + names.length +
              " boxes over the small phone's band, with no view pressed" +
              (names.length ? ": " + names.map(k => k + " " + otherOver[k]).join(", ") : ""));
  if (fails.length) {
    console.log("BOX FIT: " + fails.length + " of " + n + " checks FAIL");
    process.exit(1);
  }
  const tonight = !night ? "" : nightOver.length
    ? "; AT NIGHT " + nightOver.length + " of their boxes over the band, named, not failed (L-525): " +
      nightOver.join(", ")
    : "; at night, none of their boxes over the band";
  console.log("BOX FIT: " + n + " checks, all pass; " + (measured - nightOver.length) + " of " + measured +
              " boxes of the nine lines' own rows fit the " +
              "small phone's band, the tallest " + tallest.lines + " lines (" + tallest.what + "); " + names.length +
              " other bodies' boxes over it, named above" + tonight);
})().catch(function (e) { console.log("WALK FAILED:", e.message); console.log(h.errors.join("\n").slice(0, 2000)); process.exit(1); });
