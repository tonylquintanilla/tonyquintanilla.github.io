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
// and counts its lines. A box over the limit fails, by line, view and row.
// It prints how many boxes it measured in each line, and the tallest.
//
// WHICH BOXES: until Dec 20, each line's own rows only (its views' rows,
// its body and its moons), the other bodies printed as a finding; since
// Part B of L-597, every box (EVERY BOX, AT 19 LINES, below).
//
// Claude-only tooling (L-405), in jsdom like the other walks
// (page_harness.js, the real driver's payload from run_room_driver.py).
// Run by tools/headless/run_walk.py fit, which plants its fault: the page
// showing the whole box where a short box is served, which must fail at
// Jupiter's line. Given an older page as its third argument (git show
// HEAD:interactive.html), with no sunLabelWords, it measures that page's
// boxes whole, as the page drew them.
//   node tools/headless/walk_box_fit.js . <payload.json> [planted page]
//        [--night] [--hold=<slug>[,<slug>] | --hold=all]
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
//
// EVERY BOX, AT 19 LINES (L-597, Tony's "Yes" of Dec 20, 18:11, to the
// plan's items 3 and 4, and his "Then build." to Part B): the walk holds
// every box of every row the nine lines draw -- a comet, a craft, a
// Lagrange point, the belt's cloud as much as a line's own rows -- to the
// band less SUN_LABEL_BUFFER_LINES (2): 19 lines; a box of 19 passes, 20
// fails. Each line prints its rows and the
// boxes measured; a row of the drawer with no box the walk could measure
// is named and fails (a check that cannot see a row cannot pass it).
// run_walk.py walks it twice: on the scene of the minute it runs, and on
// the served window's last minute with ?hold=all (every body the room
// can hold held), so each box is measured on a warning day too: held,
// and past what the night checked, both sentences at once, the tallest
// a warning day makes.
//
// THE PLUTO LINE JOINS THE NINE (L-596, Dec 22, 2026, with Anthropic's
// Claude Opus 5.6): ?scene=pluto serves the three views too, so there are
// ten lines, each measured in every view, on both scenes. "The nine lines"
// above are those of Dec 19.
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
    .concat(PLANETS.concat("pluto").map(p => [p, "solar-system", "&scene=" + p]));
  let measured = 0, rowsSeen = 0, limit = 0, tallest = { lines: 0, what: "" };
  const nightOver = [];   // at night, a box over the limit: named, not failed
  for (const [name, room, query] of lines) {
    const opts = { query: query + hold };
    if (plantedPage) { opts.page = plantedPage; }
    const w = await h.boot(root, room, payload, opts);
    await settle();
    const E = (s) => w.eval(s);
    const band = E("typeof SUN_LABEL_BAND_LINES === 'number' ? SUN_LABEL_BAND_LINES : 21");
    const buffer = E("typeof SUN_LABEL_BUFFER_LINES === 'number' ? SUN_LABEL_BUFFER_LINES : 0");
    limit = band - buffer;
    const steps = E("roomViews ? roomViews.steps.map(s => s.key) : []");
    if (!ok(steps.length > 0, name + ": the line serves no views")) { continue; }
    // Every row's box, measured as the phone wraps it, with no view
    // pressed and in each view the line serves; and every row of the
    // drawer, so a row with no box is named.
    const got = E("(function (views) {" +
      "  const out = [], rows = [], keep = roomViewKey;" +
      "  const words = (m) => (typeof sunLabelWords === 'function') ? sunLabelWords(m)" +
      "    : (window.GalleryTextBox ? GalleryTextBox.bullets(roomViewBoxText(m)) : roomViewBoxText(m));" +
      "  sunGroups.forEach(function (g) { rows.push(g.name); });" +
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
      "        out.push({ view: v, row: g.name, lines: html.split('<br>').length });" +
      "      });" +
      "    });" +
      "  });" +
      "  roomViewKey = keep;" +
      "  return { boxes: out, rows: rows };" +
      "})(" + JSON.stringify([null].concat(steps)) + ")");
    let over = 0, top = 0;
    const boxed = {};
    got.boxes.forEach(function (b) {
      boxed[b.row] = true;
      const view = b.view || "no view";
      if (b.lines > top) { top = b.lines; }
      if (b.lines > tallest.lines) { tallest = { lines: b.lines, what: name + ", " + view + ": " + b.row }; }
      const what = name + ", " + view + ": " + b.row + " runs to " + b.lines +
                   " lines; the small phone's band less its buffer holds " + limit;
      if (night && b.lines > limit) {
        n++; over++;
        nightOver.push(name + ", " + view + ": " + b.row + " " + b.lines);
        console.log("  OVER " + what + " (named at night, not failed)");
      } else if (!ok(b.lines <= limit, what)) { over++; }
    });
    // A row of the drawer the walk measured no box of: named, and failed.
    const unseen = got.rows.filter(r => !boxed[r]);
    unseen.forEach(r => ok(false, name + ": the row " + r + " has no box the walk could measure"));
    ok(h.errors.length === 0, name + ": errors: " + h.errors.join(" | ").slice(0, 400));
    measured += got.boxes.length;
    rowsSeen += got.rows.length;
    console.log(name + ": " + got.rows.length + " rows, " + got.boxes.length + " boxes in " +
                (steps.length + 1) + " views (" + ["no view"].concat(steps).join(", ") +
                "), the tallest " + top + " lines" + (over ? ", " + over + " over " + limit : ""));
  }
  const held = hold ? " (held: " + decodeURIComponent(hold.slice(6)) + ")" : "";
  if (fails.length) {
    console.log("BOX FIT" + held + ": " + fails.length + " of " + n + " checks FAIL");
    process.exit(1);
  }
  const tonight = !night ? "" : nightOver.length
    ? "; AT NIGHT " + nightOver.length + " boxes over " + limit + " lines, named, not failed (L-525): " +
      nightOver.join(", ")
    : "; at night, none over " + limit + " lines";
  console.log("BOX FIT" + held + ": " + n + " checks, all pass; " + (measured - nightOver.length) +
              " of " + measured + " boxes of " + rowsSeen + " rows in the ten lines fit " + limit +
              " lines (the small phone's band less its buffer), the tallest " + tallest.lines +
              " lines (" + tallest.what + ")" + tonight);
})().catch(function (e) { console.log("WALK FAILED:", e.message); console.log(h.errors.join("\n").slice(0, 2000)); process.exit(1); });
