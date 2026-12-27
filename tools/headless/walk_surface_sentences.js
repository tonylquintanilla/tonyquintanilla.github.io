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
// L-588 (Dec 23, 2026): EARTH'S CRUST AND THE SUN'S PHOTOSPHERE are held the
// same way, and in three ways more, all from the record:
// - their panel's sources: as many lines as the orrery's list, each its text
//   and its address, to the letter; and the Sun's two measured colors, on
//   the page and, for the chromosphere, its source in its panel;
// - their box in their own room, Earth's and the Sun's, with no view pressed
//   and in each view: World what we see and the radius line, Measured what
//   we measure, Everything what we infer, in the short box's sentences;
// - every other row of the room's own there: its box still grows from view
//   to view, and Everything's is the box with no view pressed.
// Planted at every run, and caught by name: one source taken from the
// crust's list in the scene; the crust's box growing like any other row's
// (a planted copy of gallery/room_views.js).
//
// L-610 (Dec 24, 2026): EVERY PLANET'S SURFACE is held to the orrery's list of
// sources and its color. And A PLANET'S LINE SPEAKS FOR THE PLANET (Tony's
// ruling B of Dec 24): the seven planets' lines and Earth's room are opened as
// a visitor opens them, and the i panel is read before any press and after
// each: the planet's name, its own text, then its surface's three parts whole
// and to the letter, then its own sources and its surface's; each button's
// box is titled with the planet's name, its words the surface's in that view.
// Go To the surface gives the surface's own box and panel ("Mars: Crust"),
// and a press after it the planet's again. Planted on Mars's line, each
// caught by name: a panel that stays on the planet's own text; a box still
// titled "Mars: Crust". The Sun's room and the Pluto system's line are not
// read here: the Sun was not asked about, and the Pluto system's own row
// already holds its three parts (walk_line_scenes.js, words).
//
// Written December 16, 2026 with Anthropic's Claude Opus 5.5 (L-558).
// Updated December 23, 2026 with Anthropic's Claude Opus 5.6 (L-588, above).
// Updated December 24, 2026 with Anthropic's Claude Opus 5.6 (L-610, above).
// Updated December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529):
// A SHELL WHOSE BOX AND PANEL THE ORRERY WRITES WHOLE (Mercury's sodium
// tail and Hill sphere; the export's room_words, data/objects_export.json)
// is held to it bullet for bullet: its panel's three parts and its sources,
// its box with no view pressed (all three parts, each under its heading)
// and in each view, that part alone. Every shell the export tells must be a
// row here. Planted at every run, one word of the tail's changed in the
// scene, and caught by name.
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

// L-588: the lines of the panel's list of sources, the last list in it.
function panelSourceLines(d) {
  const lists = d.querySelectorAll("#sun-info-focus ul.info-sources");
  return lists.length ? Array.from(lists[lists.length - 1].querySelectorAll("li")).map(li => li.textContent) : [];
}
const sourceLine = (s) => (s.color ? "Color: " : "") + s.text + ". " + s.url;
// [problem] with a panel's list of sources against the orrery's.
function sourceProblems(slug, have, want) {
  const out = [];
  if (have.length !== want.length) {
    out.push(slug + ", Sources: " + have.length + " on the page, " + want.length + " in the orrery's list");
  }
  want.forEach(function (s, i) {
    if (have.indexOf(sourceLine(s)) < 0) { out.push(slug + ", source " + (i + 1) + " is not on the page as written: " + JSON.stringify(sourceLine(s))); }
  });
  return out;
}
// L-529: [problem] of the rows whose words the orrery writes whole, on a
// page whose body has been centered on; said gets one line a row.
function toldProblems(w, told, objs, heads, said) {
  const out = [];
  Object.keys(told).forEach(function (slug) {
    Object.keys(told[slug]).forEach(function (key) {
      const t = told[slug][key], at = t.title;
      const gi = w.eval("sunGroups.findIndex(g => g.name === " + JSON.stringify(t.title) + ")");
      if (gi < 0) { out.push(at + ": no row on the page"); return; }
      w.eval("renderSunInfo(sunGroups[" + gi + "])");
      const parts = panelParts(w.document);
      if (JSON.stringify(parts.map(g => g.head)) !== JSON.stringify(heads)) {
        out.push(at + ": its panel's headings are " + JSON.stringify(parts.map(g => g.head)));
      }
      parts.forEach(function (g, i) {
        if (JSON.stringify(g.ss) !== JSON.stringify(t.panel[PARTS[i]])) {
          out.push(at + ", its panel, " + g.head + ": " + JSON.stringify(g.ss) + ", not the orrery's bullets");
        }
      });
      sourceProblems(at, panelSourceLines(w.document), t.sources).forEach(p => out.push(p));
      const box = w.eval("(function () { const keep = roomViewKey, m = sunLabelMarker(" + gi + "), r = {};" +
        " [null, 'world', 'measured', 'everything'].forEach(function (k) { roomViewKey = k;" +
        " r[k || 'none'] = sunLabelWords(m).split('<br>'); }); roomViewKey = keep; return JSON.parse(JSON.stringify(r)); })()");
      const title = "<b>" + t.title + "</b>", dots = (p) => t.box[p].map(x => "&#8226; " + x);
      const want = { none: [title], world: [title].concat(dots("see")), measured: [title].concat(dots("measure")),
                     everything: [title].concat(dots("infer")) };
      PARTS.forEach(function (p, i) { want.none = want.none.concat(["<b>" + heads[i] + "</b>"], dots(p)); });
      Object.keys(want).forEach(function (k) {
        const have = box[k].map(x => x.replace(/^\u2022 /, "&#8226; "));
        if (JSON.stringify(have) !== JSON.stringify(want[k])) {
          out.push(at + ", its box, " + (k === "none" ? "no view pressed" : k) + ": " + JSON.stringify(have) + ", not the orrery's bullets");
        }
      });
      said.push(at + " (" + PARTS.map(p => t.panel[p].length).join("+") + " in its panel, " + t.sources.length + " sources)");
    });
  });
  return out;
}

// L-588: a room's own rows, each box as the page shows it with no view
// pressed and in each view: {steps, rows: [{name, shown: {view: [line]},
// text: {view: text}, surface}]}.
const READ_BOXES = `(function () {
  const keep = roomViewKey, out = { steps: roomViews.steps.map(s => s.key), rows: [] };
  sunPlotDiv.data.forEach(function (t) {
    if (!t.meta || !Array.isArray(t.text) || typeof t.text[0] !== "string" ||
        !Array.isArray(t.x) || t.x.length !== 1 || !roomViewOwnTrace(t)) { return; }
    const r = { name: t.legendgroup, shown: {}, text: {}, surface: !!t.meta.box_parts };
    [null].concat(out.steps).forEach(function (k) {
      roomViewKey = k;
      r.shown[k || "none"] = sunLabelWords(t).split("<br>").map(x => x.replace(/^(&#8226;|\u2022) /, ""));
      r.text[k || "none"] = roomViewBoxText(t);
    });
    out.rows.push(r);
  });
  roomViewKey = keep;
  return JSON.parse(JSON.stringify(out));
})()`;
// {problems, others, grew}: the surface's box in each view against the
// record, and every other row's box growing from view to view.
function viewProblems(got, label, r) {
  const out = [];
  let grew = 0, others = 0;
  const kept = (part) => (r.short && r.short[part] ? r.short[part].map(n => r[part][n - 1]) : r[part]);
  const mine = got.rows.filter(x => x.name === label);
  if (mine.length !== 1) { out.push(label + ": " + mine.length + " boxes in its room, not one"); }
  mine.forEach(function (x) {
    ["none"].concat(got.steps).forEach(function (k, i) {
      const part = PARTS[Math.max(i - 1, 0)];
      const have = x.shown[k].slice(1);
      let radius = null;
      if (part === "see") { radius = have.pop() || ""; }
      if (x.shown[k][0].replace(/<[^>]*>/g, "") !== label || JSON.stringify(have) !== JSON.stringify(kept(part)) ||
          (radius !== null && radius.indexOf("Radius: ") !== 0)) {
        out.push(label + ", " + (k === "none" ? "no view pressed" : k) + ": its box is not its name and " +
                 "what we " + part + (part === "see" ? " and its radius" : "") + ": " + JSON.stringify(x.shown[k]).slice(0, 200));
      }
    });
  });
  got.rows.filter(x => x.name !== label).forEach(function (x) {
    others++;
    const t = got.steps.map(k => x.text[k]);
    const grows = t.every((s, i) => i === 0 || s.indexOf(t[i - 1]) === 0);
    if (x.surface || !grows || t[t.length - 1] !== x.text.none) {
      out.push(x.name + ": its box no longer grows from view to view");
    }
    if (t[0].length < t[t.length - 1].length) { grew++; }
  });
  if (!grew) { out.push(label + "'s room: no other row's box grows, so nothing was compared"); }
  return { problems: out, others: others, grew: grew };
}

// L-610: a line as it stands: {name, own, parts, sources, title, words, want}.
const READ_LINE = `(function () {
  const box = document.getElementById("sun-info-focus"), li = (u) => Array.from(u.querySelectorAll("li")).map(x => x.textContent);
  const c = sunGroups[ssIndex(roomViewCentre())], out = { name: "", own: [], sources: [], title: null, words: null, want: null };
  let heads = 0;
  Array.from(box.children).forEach(function (e) {
    if (e.classList.contains("info-focus-name")) { out.name = e.textContent; }
    if (e.classList.contains("info-focus-part")) { heads++; }
    if (e.tagName === "UL" && !heads) { out.own = out.own.concat(li(e)); }
    if (e.tagName === "UL") { out.sources = li(e); }
  });
  out.said = GallerySources.sentences(c.about || "");
  out.cited = GallerySources.sourceBullets(GallerySources.panelSources(c).items).map(x => x.text);
  if (sunLabelGroup >= 0) {
    const l = sunPlotDiv.layout, flat = (s) => s.replace(/<br[^>]*>/g, " ").replace(/\\s+/g, " ");
    const a = ((l.scene && l.scene.annotations) || []).concat(l.annotations || []).filter(x => /^<b>/.test(x.text || ""))[0];
    if (a) {
      out.title = a.text.replace(/<\\/b>[^]*$/, "").replace(/<[^>]*>/g, " ").replace(/\\s+/g, " ").trim();
      out.words = flat(a.text.replace(/^<b>[^]*?<\\/b>/, ""));
      out.want = flat(sunLabelWords(sunLabelMarker(sunLabelGroup)).replace(/^<b>[^]*?<\\/b>/, ""));
    }
  }
  return JSON.parse(JSON.stringify(out));
})()`;
// [problem] of one line, opened as a visitor opens it and each button pressed.
async function lineProblems(w, slug, name, r, heads, settle) {
  const d = w.document, out = [], label = name + ": " + r.name;
  const click = async (el) => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); };
  const said = (at, m) => { out.push(slug + "'s line, " + at + ": " + m); };
  const panel = function (at) {
    const s = w.eval(READ_LINE), parts = panelParts(d);
    if (s.name !== name) { said(at, "the i panel is " + s.name + "'s, not " + name + "'s"); }
    if (!s.said.length || s.said.some(x => s.own.indexOf(x) < 0)) { said(at, "the panel does not open with " + name + "'s own text"); }
    if (JSON.stringify(parts.map(g => g.head)) !== JSON.stringify(heads)) {
      said(at, "the panel stays on " + name + "'s own text: its headings are " + JSON.stringify(parts.map(g => g.head)));
    }
    parts.forEach(function (g, i) {
      if (JSON.stringify(g.ss) !== JSON.stringify(r[PARTS[i]])) { said(at, "under " + g.head + ", not the orrery's sentences"); }
    });
    const want = s.cited.concat(r.sources.map(sourceLine));
    if (JSON.stringify(s.sources) !== JSON.stringify(want)) {
      said(at, "its sources are not " + name + "'s " + s.cited.length + " lines, then the surface's " + r.sources.length + ": " + s.sources.length + " on the page");
    }
    return s;
  };
  const press = async function (v, at) {
    const b = Array.from(d.querySelectorAll("#room-views button")).filter(x => x.textContent === v)[0];
    if (!b) { said(at, "no " + v + " button"); return; }
    await click(b);
    const s = panel(at);
    if (s.title !== name) { said(at, "the box is titled " + JSON.stringify(s.title) + ", not " + name); }
    if (!s.words || s.words !== s.want) { said(at, "the box's words are not the surface's in that view"); }
  };
  panel("before any press");
  for (const v of ["World", "Measured", "Everything"]) { await press(v, v); }
  const gi = w.eval("sunGroups.findIndex(g => g.name === " + JSON.stringify(label) + ")");
  const row = d.querySelector('#sun-drawer-list .sun-row[data-k="' + gi + '"]');
  if (!row) { said("Go To", "no row " + label); return out; }
  await click(row.querySelector(".go"));
  const g = w.eval(READ_LINE);
  if (g.title !== label || g.name !== label) { said("Go To " + label, "the box is titled " + JSON.stringify(g.title) + " and the panel " + g.name + "'s, not " + label); }
  await press("Measured", "Measured after Go To");
  return out;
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

  const counts = [], sourceCounts = [];
  let total = 0;
  for (const slug of Object.keys(rec.planets)) {
    const r = rec.planets[slug];
    const o = objs[slug];
    const name = o ? o.name : slug;
    const label = name + ": " + r.name;
    if (r.waiting) {
      // Not served: no group in the config, no row on the page.
      const inCfg = !!(o && o.features && o.features[r.group || "interior"]);
      const rows = E("sunGroups.filter(g => g.name === " + JSON.stringify(label) + ").length");
      ok(!inCfg && rows === 0, slug + ": " + label + " is served (in the config: " + inCfg + ", rows: " + rows +
         "), and the record says it waits on " + r.waiting + "; record it again with the words served");
      console.log(slug + ": " + label + " waits on " + r.waiting + "; not served, as the record says");
      continue;
    }
    const want = PARTS.map(p => r[p] || []);
    const inl = rowOf(slug) && rowOf(slug).querySelector(".open-inline a");
    // The Sun's shells are the room's own from the start (L-588).
    if (!ok(!!inl || slug === "sun", slug + ": its row offers no Center on, so its surface cannot be reached")) { continue; }
    if (inl) { await click(inl); }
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
    if (r.sources) {
      const lines = panelSourceLines(d);
      sourceProblems(slug, lines, r.sources).forEach(p => ok(false, p));
      ok(lines.length > 0, slug + ": no sources read");
      const color = E("sunGroups[" + gi + "].color");
      ok(color === r.color, slug + ": drawn " + color + ", the orrery's " + r.color);
      sourceCounts.push(name + " " + lines.length);
    }
    ok(h.errors.length === 0, slug + ": errors: " + h.errors.join(" | "));
    counts.push(name + " " + want.map(x => x.length).join("+"));
  }
  // L-588: a shell whose color is measured: its color and that color's source.
  for (const key of Object.keys(rec.colored || {})) {
    const c = rec.colored[key];
    const gi = E("sunGroups.findIndex(g => g.indices.some(i => (sunPlotDiv.data[i].meta || {}).shell_key === " + JSON.stringify(key) + "))");
    if (!ok(gi >= 0, key + ": no row on the page")) { continue; }
    await E("ssSelect(" + gi + ", true)"); await settle();
    const before = fails.length;
    const got = E("(function () { const g = sunGroups[" + gi + "]; const m = g.indices.map(i => sunPlotDiv.data[i])" +
      ".filter(t => t.x && t.x.length === 1 && t.marker && t.marker.line)[0]; return [g.color, m ? m.marker.line.color : null]; })()");
    ok(got[0] === c.color, key + ": drawn " + got[0] + ", the orrery's " + c.color);
    ok(got[1] === c.info_border, key + ": its info cross is outlined " + got[1] + ", the orrery's " + c.info_border);
    // Its panel ends on its note, a list too, so every line is read here.
    const said = Array.from(d.querySelectorAll("#sun-info-focus ul.info-sources li")).map(li => li.textContent).join(" ");
    ok(said.indexOf(sourceLine(Object.assign({ color: true }, c))) >= 0,
       key + ": its color's source is not in its panel");
    if (fails.length === before) { console.log(key + ": " + got[0] + ", its cross outlined " + got[1] + ", its color's source in its panel"); }
  }
  if (sourceCounts.length) { console.log("sources in the panel: " + sourceCounts.join(", ") + ", each as the orrery lists it"); }

  // L-610: each planet's line, opened as a visitor opens it.
  const lineOf = (slug) => slug === "earth" ? ["earth", {}] : ["solar-system", { query: "&scene=" + slug }];
  const linesRead = [];
  if (!plantedPage) {
    for (const slug of Object.keys(rec.planets).filter(s => s !== "sun" && !rec.planets[s].waiting)) {
      const [room, opts] = lineOf(slug);
      const wl = await h.boot(root, room, payload, opts); await settle();
      const bad = await lineProblems(wl, slug, objs[slug].name, rec.planets[slug], rec.headings, settle);
      bad.forEach(b => ok(false, b));
      ok(h.errors.length === 0, slug + "'s line: errors: " + h.errors.join(" | "));
      if (!bad.length) { n++; linesRead.push(objs[slug].name); }
      wl.close();
    }
    console.log("a planet's line speaks for the planet, before any press and after each: " + linesRead.join(", "));
    const os = require("os"), html = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
    for (const [what, was, now, expect] of [
      ["a panel that stays on the planet's own text", "if (surface) { sunSurfaceParts(box, surface); }", "", "mars's line, before any press: the panel stays on Mars's own text"],
      ["the box titled with the surface's name", 'const planet = sunLabelBy === "view" && !roomViewsSunOwn()', "const planet = false", "mars's line, World: the box is titled \"Mars: Crust\""]]) {
      const tmp = path.join(os.tmpdir(), "walk_surface_lines_" + process.pid + ".html");
      let caught = [];
      if (ok(html.split(was).length === 2, "the planted cut for " + what + " is not found once in the page")) {
        fs.writeFileSync(tmp, html.replace(was, now));
        try {
          const wp = await h.boot(root, "solar-system", payload, { query: "&scene=mars", page: tmp }); await settle();
          caught = await lineProblems(wp, "mars", objs.mars.name, rec.planets.mars, rec.headings, settle);
          wp.close();
        } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
      }
      ok(caught.some(x => x.indexOf(expect) === 0), "planted, " + what + ": not caught by name: " + JSON.stringify(caught.slice(0, 2)));
      console.log("planted, " + what + ": " + String(caught[0]).slice(0, 150) + ", caught");
    }
  }

  // L-588: the two boxes in their own rooms, view by view.
  const roomsRead = [];
  if (!plantedPage) {
    for (const slug of Object.keys(rec.planets).filter(s => rec.planets[s].group)) {
      const wr = await h.boot(root, slug, payload); await settle();
      const label = objs[slug].name + ": " + rec.planets[slug].name;
      const v = viewProblems(wr.eval(READ_BOXES), label, rec.planets[slug]);
      ok(v.problems.length === 0, v.problems.join("; "));
      ok(h.errors.length === 0, slug + "'s room: errors: " + h.errors.join(" | "));
      roomsRead.push(label + " its view's own part, " + v.others + " other rows growing as before (" + v.grew + " grow)");
    }
    console.log("the views: " + roomsRead.join("; "));
  }

  console.log("sentences by planet: " + counts.join(", ") + "; " + total + " on the page");

  // L-529: the shells the orrery writes whole, and one word planted.
  const told = JSON.parse(fs.readFileSync(path.join(root, "data", "objects_export.json"), "utf8")).room_words || {};
  if (!plantedPage) {
    const toldPage = async (scene, said) => {
      const wt = await h.boot(root, "solar-system", scene); await settle();
      for (const slug of Object.keys(told)) {
        const a = wt.document.querySelector('#sun-drawer-list .sun-row[data-k="' + wt.eval("ssIndex(" + JSON.stringify(slug) + ")") + '"] .open-inline a');
        if (a) { a.dispatchEvent(new wt.MouseEvent("click", { bubbles: true, cancelable: true })); await settle(); }
      }
      const bad = toldProblems(wt, told, objs, rec.headings, said);
      wt.close();
      return bad;
    };
    const said = [];
    (await toldPage(payload, said)).forEach(p => ok(false, p));
    ok(said.length > 0 && h.errors.length === 0, "the shells the orrery writes whole: " + said.length + " read; errors: " + h.errors.join(" | "));
    console.log("the orrery's own bullets, box and panel: " + said.join(", "));
    const os = require("os"), was = "comet-like tail.", now = "comet-like plume.";
    const tmp = path.join(os.tmpdir(), "walk_surface_told_" + process.pid + ".json");
    const text = fs.readFileSync(payload, "utf8");
    let caught = [];
    try {
      fs.writeFileSync(tmp, text.split(was).join(now));
      caught = text.indexOf(was) >= 0 ? await toldPage(tmp, []) : [];
    } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
    ok(caught.some(p => p.indexOf("Mercury: Sodium Tail, its box, world") === 0),
       "a planted scene with one word of the sodium tail's changed was not caught by name");
    console.log("planted word (\"tail\" to \"plume\" in the sodium tail's words): " + String(caught[0]).slice(0, 170) + ", caught");
  }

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

  // L-588, planted: a source taken from the crust's list; the crust's box
  // growing like any other row's.
  if (!plantedPage && rec.planets.earth) {
    const os = require("os"), r = rec.planets.earth, label = objs.earth.name + ": " + r.name;
    const scene = JSON.parse(fs.readFileSync(payload, "utf8"));
    let took = 0;
    const gone = r.sources[3];
    (function cut(node) {
      if (!node || typeof node !== "object") { return; }
      Object.keys(node).forEach(function (k) {
        if (k === "source_items" && Array.isArray(node[k])) {
          const at = node[k].findIndex(s => s && s.text === gone.text);
          if (at >= 0) { node[k].splice(at, 1); took++; }
        } else { cut(node[k]); }
      });
    })(scene);
    const tmp = path.join(os.tmpdir(), "walk_surface_sources_" + process.pid + ".json");
    const js = path.join(os.tmpdir(), "walk_surface_views_" + process.pid + ".js");
    const was = "return (surface && PART_OF[box]) || box;";
    const code = fs.readFileSync(path.join(root, "gallery", "room_views.js"), "utf8");
    let caughtSource = [], caughtView = [];
    try {
      fs.writeFileSync(tmp, JSON.stringify(scene));
      const ws = await h.boot(root, "earth", tmp); await settle();
      const gi = ws.eval("sunGroups.findIndex(g => g.name === " + JSON.stringify(label) + ")");
      ws.eval("renderSunInfo(sunGroups[" + gi + "])");
      caughtSource = sourceProblems("earth", panelSourceLines(ws.document), r.sources);
      if (code.split(was).length === 2) {
        fs.writeFileSync(js, code.replace(was, "return box;"));
        const wv = await h.boot(root, "earth", payload, { scripts: { "gallery/room_views.js": js } }); await settle();
        caughtView = viewProblems(wv.eval(READ_BOXES), label, r).problems;
      }
    } finally { [tmp, js].forEach(f => { try { fs.unlinkSync(f); } catch (e) { /* gone */ } }); }
    ok(took > 0 && caughtSource.length === 2 && caughtSource[1].indexOf(JSON.stringify(gone.text).slice(1, -1)) >= 0,
       "a planted scene with one of the crust's sources gone was not caught by name");
    console.log("planted source gone: " + caughtSource.join("; ").slice(0, 220) + ", caught");
    ok(caughtView.length > 0 && caughtView.every(p => p.indexOf(label) === 0),
       "a planted room_views.js whose crust's box grows was not caught");
    console.log("planted view, the crust's box growing: " + String(caughtView[0]).slice(0, 160) + ", caught");
  }

  if (fails.length) {
    console.log("SURFACE SENTENCES: " + fails.length + " of " + n + " checks FAIL");
    process.exit(1);
  }
  console.log("SURFACE SENTENCES: " + n + " checks, all pass; " + total + " sentences of " + counts.length +
              " surfaces to the letter" +
              (sourceCounts.length ? ", sources " + sourceCounts.join(" and ") : "") +
              (roomsRead.length ? ", Earth's and the Sun's each view its own part" : "") +
              (linesRead.length ? ", " + linesRead.length + " planets' lines speaking for the planet" : "") + ", as the orrery's " + String(rec.orrery_sha).slice(0, 8) + " says them");
})().catch(function (e) { console.log("WALK FAILED:", e.message); console.log(h.errors.join("\n").slice(0, 2000)); process.exit(1); });
