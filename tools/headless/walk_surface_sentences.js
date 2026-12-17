// walk_surface_sentences.js -- each planet's surface says in its i panel
// what the orrery says, to the letter and in number (L-558, the website's
// half of seven planets' surfaces; the brief
// COORD_L558_surfaces_build_brief_20261213.md, Half 2, Part 2: "the
// page's bullets for each stored part equal the orrery's sentences").
//
// The orrery's sentences are its own: tools/surface_words.py runs the
// orrery's modules and records each planet's three parts, sentence by
// sentence, in documentation/fixture_surface_words_L558.json, with the
// headings and the orrery's commit. No export carries them yet, and at
// night the orrery is not beside the website, so the record is what this
// walk reads; on Tony's computer, where it is, the gallery run's row
// first holds the orrery's words now to the record (run_walk.py surface).
//
// The walk opens the real interactive.html in the Solar System room, as a
// visitor does, and for each planet the record serves: Center on the
// planet, which builds its fold; its surface's row by its served name
// ("Mercury: Crust"); the row named, which shows its i panel. In the panel
// it reads each heading and the bullets under it, and holds them to the
// record: the three headings in order, then each part's bullets, one to a
// sentence, equal in number and to the letter. A difference is named:
// the planet, the heading, the sentence's number, both texts. It prints
// the counts by planet (Mercury 6+3+8, ...) and the total, 156 today.
//
// Pluto's surface waits on L-587 (a feature of a body drawn at another's
// place): the record carries its words marked waiting, and the walk names
// it, by name, as not served -- no row, no group in the config. A Pluto
// surface served while the record says it waits is a failure, so the
// record moves with it.
//
// The words reach the page in the scene (the payload the room's driver
// makes from the served cache), not from data/objects_config.json, so a
// planted word goes there: the walk copies the scene with one word of
// Mercury's changed ("Smooth plains are widespread." becomes "... are
// common.") and must name Mercury's fifth "What we see" sentence.
//
// Claude-only tooling (L-405); needs jsdom (see page_harness.js).
//   node tools/headless/walk_surface_sentences.js . <payload> [planted page]
// prints "SURFACE SENTENCES: N checks, all pass", or each failure as
// "FAIL <planet>, <heading>, ...". Given a planted copy of
// interactive.html as its third argument, it opens that copy and must
// fail; the gallery run's "Surface walk" row plants a panel that prints
// "What we infer" under "What we measure" at every run
// (tools/headless/run_walk.py surface).
//
// Written December 16, 2026 with Anthropic's Claude Opus 5.5 (L-558).
const fs = require("fs"), path = require("path");
const h = require("./page_harness.js");
const RECORD = path.join("documentation", "fixture_surface_words_L558.json");
const PARTS = ["see", "measure", "infer"];
const fails = []; let n = 0;
function ok(c, m) { n++; if (!c) { fails.push(m); console.log("  FAIL " + m); } return !!c; }
// The i panel, in order: each heading, then the bullets of the list under it.
function panelParts(d) {
  const box = d.getElementById("sun-info-focus");
  const got = [];
  let cur = null;
  Array.from(box.children).forEach(function (el) {
    if (el.classList.contains("info-focus-part")) { cur = { head: el.textContent, ss: [] }; got.push(cur); return; }
    if (cur && el.tagName === "UL" && el.classList.contains("info-sources") && !cur.done) {
      cur.ss = Array.from(el.querySelectorAll("li")).map(li => li.textContent);
      cur.done = true;
    }
  });
  return got;
}

(async () => {
  const [root, payload, plantedPage] = process.argv.slice(2);
  const rec = JSON.parse(fs.readFileSync(path.join(root, RECORD), "utf8"));
  const cfg = JSON.parse(fs.readFileSync(path.join(root, "data", "objects_config.json"), "utf8"));
  const objs = {};
  cfg.objects.forEach(o => { objs[o.slug] = o; });
  console.log("the record: " + RECORD + ", the orrery's " + String(rec.orrery_sha).slice(0, 8) +
              "; headings " + rec.headings.join(" | "));
  const settle = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
  const w = await h.boot(root, "solar-system", payload, plantedPage ? { page: plantedPage } : {});
  await settle();
  const E = (s) => w.eval(s), d = w.document;
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); };
  const rowOf = (key) => d.querySelector('#sun-drawer-list .sun-row[data-k="' + E("ssIndex(" + JSON.stringify(key) + ")") + '"]');
  // The page's own copy of the headings.
  const pageHeadings = E("(GalleryFeatures.SURFACE_PARTS || []).map(p => p[1])");
  ok(JSON.stringify(pageHeadings) === JSON.stringify(rec.headings),
     "the page's headings (GalleryFeatures.SURFACE_PARTS) " + JSON.stringify(pageHeadings) +
     " are not the orrery's " + JSON.stringify(rec.headings));

  const counts = [];
  let total = 0;
  for (const slug of Object.keys(rec.planets)) {
    const r = rec.planets[slug];
    const o = objs[slug];
    const name = o ? o.name : slug;
    const label = name + ": " + r.name;
    if (r.waiting) {
      // Not served: no group in the config, no row on the page.
      const inCfg = !!(o && o.features && o.features.interior);
      const rows = E("sunGroups.filter(g => g.name === " + JSON.stringify(label) + ").length");
      ok(!inCfg && rows === 0, slug + ": " + label + " is served (in the config: " + inCfg + ", rows: " + rows +
         "), and the record says it waits on " + r.waiting + "; record it again with the words served");
      console.log(slug + ": " + label + " waits on " + r.waiting + "; not served, as the record says");
      continue;
    }
    const want = PARTS.map(p => r[p] || []);
    const inl = rowOf(slug) && rowOf(slug).querySelector(".open-inline a");
    if (!ok(!!inl, slug + ": its row offers no Center on, so its surface cannot be reached")) { continue; }
    await click(inl);
    const gi = E("sunGroups.findIndex(g => g.name === " + JSON.stringify(label) + ")");
    if (!ok(gi >= 0, slug + ": no row named " + label + " after Center on " + name)) { continue; }
    await E("ssSelect(" + gi + ", true)"); await settle();
    const got = panelParts(d);
    ok(JSON.stringify(got.map(g => g.head)) === JSON.stringify(rec.headings),
       slug + ", the panel's headings: " + JSON.stringify(got.map(g => g.head)) + ", not the orrery's");
    for (let p = 0; p < PARTS.length; p++) {
      const head = rec.headings[p];
      const have = (got.filter(g => g.head === head)[0] || { ss: [] }).ss;
      ok(have.length === want[p].length, slug + ", " + head + ": " + have.length +
         " sentences on the page, " + want[p].length + " in the orrery's");
      for (let i = 0; i < Math.max(have.length, want[p].length); i++) {
        if (have[i] !== want[p][i]) {
          ok(false, slug + ", " + head + ", sentence " + (i + 1) + ": the page's " + JSON.stringify(have[i] || null) +
             ", the orrery's " + JSON.stringify(want[p][i] || null));
          break;
        }
      }
      total += have.length;
    }
    ok(h.errors.length === 0, slug + ": errors: " + h.errors.join(" | "));
    counts.push(name + " " + want.map(x => x.length).join("+"));
  }
  console.log("sentences by planet: " + counts.join(", ") + "; " + total + " on the page");

  // Planted in the scene: one word of Mercury's served words changed.
  if (!plantedPage && rec.planets.mercury && !rec.planets.mercury.waiting) {
    const os = require("os");
    const text = fs.readFileSync(payload, "utf8");
    const was = "Smooth plains are widespread.", now = "Smooth plains are common.";
    const tmp = path.join(os.tmpdir(), "walk_surface_sentences_" + process.pid + ".json");
    let caught = null;
    if (text.indexOf(was) >= 0) {
      fs.writeFileSync(tmp, text.split(was).join(now));
      try {
        const wp = await h.boot(root, "solar-system", tmp);
        await settle();
        const rp = wp.document.querySelector('#sun-drawer-list .sun-row[data-k="' + wp.eval("ssIndex('mercury')") + '"]');
        const a = rp && rp.querySelector(".open-inline a");
        if (a) { a.dispatchEvent(new wp.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); }
        const gi = wp.eval("sunGroups.findIndex(g => g.name === 'Mercury: ' + " + JSON.stringify(rec.planets.mercury.name) + ")");
        if (gi >= 0) {
          await wp.eval("ssSelect(" + gi + ", true)"); await settle();
          const see = (panelParts(wp.document).filter(g => g.head === rec.headings[0])[0] || { ss: [] }).ss;
          const at = see.findIndex((x, i) => x !== rec.planets.mercury.see[i]);
          caught = at >= 0 ? "Mercury, " + rec.headings[0] + ", sentence " + (at + 1) + ": " + JSON.stringify(see[at]) : null;
        }
      } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    }
    ok(!!caught, "a planted scene with one word of Mercury's changed was not caught");
    console.log("planted word (\"widespread\" to \"common\" in Mercury's words): " + caught + ", caught");
  }

  if (fails.length) {
    console.log("SURFACE SENTENCES: " + fails.length + " of " + n + " checks FAIL");
    process.exit(1);
  }
  console.log("SURFACE SENTENCES: " + n + " checks, all pass; " + total + " sentences of " + counts.length +
              " surfaces to the letter, as the orrery's " + String(rec.orrery_sha).slice(0, 8) + " says them");
})().catch(function (e) { console.log("WALK FAILED:", e.message); console.log(h.errors.join("\n").slice(0, 2000)); process.exit(1); });
