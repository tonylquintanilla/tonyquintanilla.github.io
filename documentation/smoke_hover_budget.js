// smoke_hover_budget.js -- no hover outgrows the phone.
//
// node documentation/smoke_hover_budget.js gallery/feature_renderers.js \
//      gallery/earth_geometry.js interactive.html
//
// WHY THIS EXISTS (L-231 follow-up, 2026-09-15)
//
// On 2026-09-15 Tony reported from the phone that the hover boxes were
// larger than the screen could hold at any position. Measured afterwards,
// the magnetopause hover was 29 lines, the bow shock 32 and the outer belt
// 27, against a house ceiling of 14 among the shells and 6 for a plain one.
// Nothing had caught it, because the sibling check that existed measured
// line WIDTH -- no line over 90 characters -- and every one of those lines
// was comfortably inside 90. A hover can be perfectly narrow and still run
// off the bottom of a phone.
//
// So this is the width rule's missing twin: a budget on the number of
// lines, checked on every hover the renderers produce, in every fixture
// the other suites already carry.
//
// A RATCHET, NOT A TARGET. The ceiling below is the worst hover in the
// scene as it stands. It may be lowered and must never be raised: raising
// it to admit a new hover is how the old ones got to 32.
//
// 2026-09-15, second pass: Tony ruled the split. The hover is the glance
// and the i panel is the record -- every citation, the model equations and
// the served caveats now live in the panel, and every hover ends with a
// line pointing there. That took the worst from 23 to 17, and the ceiling
// followed it down. What is left is each hover's OWN prose, which is the
// author's to shorten, not a structural problem to fix here.
//
// THIS SUITE IS NOT AN INSTRUCTION TO KEEP CUTTING. Tony, same day: "we
// should not remove so much information that it is less useful." The
// budget exists so a hover does not quietly grow to twice its neighbours
// again, not to grind them all down.
//
// SOFT BREAKS (L-318 round 4, 2026-09-15). The phone showed the belts'
// labels running off the screen, full of orphan words. The text was being
// wrapped twice: at 70 characters for the desktop box, by hand in places,
// and again at 34 by the phone's label. A break that only keeps a desktop
// line short is now SOFT (GalleryFeatures.SOFT_BR) and the label rejoins
// it. So this suite now also counts a soft break as a line of the box, and
// fails on a HARD break inside a sentence, which is how the double wrap
// got in. Given interactive.html as a third file, it measures each label
// the way the page wraps it, with the page's own function.
//
// THE SUN ROOM (L-331, 2026-09-16). This suite built the Earth room,
// Earth's features and the two ringed planets, and never the Sun -- so its
// "every hover points at the i panel" leg passed while four Sun hovers
// (the streamer belt, the Hills torus, the Oort clumps, the galactic tide)
// still carried their citations and no pointer line. A checker passes on
// what it does not look at. The Sun is built below the way
// smoke_sun_shells.js builds it, straight from data/objects_config.json,
// which is the served store rather than a fixture and so cannot go stale
// the way the Earth fixtures can (L-231 follow-up, 2026-09-15).
//
// ONE TEXT BOX (L-497, 2026-10-27, Tony's ruling 6a). Plotly's own hover
// box is gone from the rooms; a tap opens the page's text box with the
// marker's words, one sentence to a bullet, by gallery/text_box.js. Given
// interactive.html, this suite checks the page loads that file, turns
// Plotly's box off and prints the box through it; works five cases of the
// box's words by hand, and shows they fail on a copy of the file that
// does not cut sentences; and measures the phone's boxes bulleted.
//
// Exit code 0 on pass, 1 on failure, the same as its siblings.

// Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-541, the
// rooms' clock: the recorded Earth scene's date is the driver's
// moment_utc_jd, the date line's minute on UTC, since the old epochJd is
// gone.)
// Updated December 9, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// pilot of a room's three views: the page prints the box through
// roomViewBoxText, which is the marker's own text without ?views=pilot.)
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's first push: the pilot's switch is ROOM_VIEWS_ON, on every
// ?exhibit=earth; the box is the marker's own text outside that room.)
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's second push: the Sun's room has views too; outside the
// two rooms the box is the marker's own text.)
// Updated December 13, 2026 with Anthropic's Claude Opus 5.5 (L-578, push
// 7: the guide's Center on Earth opens Earth's World view in the Solar
// System room, its boxes cut as there; set only under that card.)
// Updated December 16, 2026 with Anthropic's Claude Opus 5.5 (L-558, the
// website's half of seven planets' surfaces): each planet's served
// "interior" group is measured, its surface's box among the rest, and the
// seven boxes' lines are printed, at the hover's width and on the phone,
// by name; the ceiling stays 17.)
// Updated December 18, 2026 with Anthropic's Claude Opus 5.5 (L-558 and
// L-593, Build 3: each surface's Measured and Everything boxes, the name
// and what we measure, the name and what we infer (box_parts), are
// measured under the same ceiling and printed by name; a planet's
// front-page line cuts its boxes as the rooms do, its body set in one
// place, sceneLineApply.)
// Updated December 23, 2026 with Anthropic's Claude Opus 5.6 (L-588: Earth's
// crust and the Sun's photosphere measured with the seven planets'.)

"use strict";

const fs = require("fs");
const path = require("path");

// The worst hover in the scene at the time of writing: the outer radiation
// belt, whose bulk is its served note. LOWER THIS WHEN IT CAN BE LOWERED.
// Never raise it. If a new hover needs more than this, shorten the hover.
const CEILING = 17;

// The intended budget, for the message only. Nothing gates on it.
const TARGET = 14;

// The assembler's own traces (render_orbits.py) arrive inside the payload's
// FIGURE, not from these renderers, so they carry no pointer to the panel
// and it is not this file's business to add one. They are identified by
// being in the figure rather than by a name list: a list would have to be
// kept in step with the assembler, and the first version of this leg named
// one trace when there were two. smoke_features.js excludes the same
// traces from its border leg for the same reason.

const code = fs.readFileSync(process.argv[2], "utf8");
const geomPath = process.argv[3];
const pagePath = process.argv[4];
global.window = global;
eval(code);
if (geomPath) { eval(fs.readFileSync(geomPath, "utf8")); }
// L-431 build 3: the page loads gallery/solar_system_figures.js, and the
// Earth room's Sun Direction hover prints Earth's period through it, so
// its lines are counted as the page shows them.
eval(fs.readFileSync(require("path").join(__dirname, "..", "gallery",
                                          "solar_system_figures.js"), "utf8"));
// L-497 (2026-10-27): the one text box's words, as the page builds them:
// the panel's sentence cut, then the box's bullets.
eval(fs.readFileSync(path.join(__dirname, "..", "gallery", "source_list.js"), "utf8"));
eval(fs.readFileSync(path.join(__dirname, "..", "gallery", "text_box.js"), "utf8"));
const GF = global.GalleryFeatures;
const EG = global.EarthGeometry;

// Five worked cases for gallery/text_box.js, by hand. Returns what failed.
function textBoxCases(TB) {
    const bad = [];
    const want = function (name, got, expected) {
        if (got !== expected) { bad.push(name + ": got " + JSON.stringify(got)); }
    };
    if (!TB || typeof TB.bullets !== "function") { return ["no GalleryTextBox.bullets"]; }
    const B = "&#8226; ";
    want("title and sentences",
         TB.bullets("Sun: Corona<br><br>The outer air. It is hot."),
         "<b>Sun: Corona</b><br>" + B + "The outer air.<br>" + B + "It is hot.");
    want("a '=' line joins the one before",
         TB.bullets("X<br>Cusp: 4 solar radii<br>= 3,000,000 km (0.02 AU)"),
         "<b>X</b><br>" + B + "Cusp: 4 solar radii = 3,000,000 km (0.02 AU)");
    want("a bulleted line stays",
         TB.bullets("<b>Mars</b><br>&#8226; Distance: 1.5 AU. Now."),
         "<b>Mars</b><br>&#8226; Distance: 1.5 AU. Now.");
    want("a soft break is a space",
         TB.bullets("T<br>one" + (global.GalleryFeatures || {}).SOFT_BR + "two."),
         "<b>T</b><br>" + B + "one two.");
    want("an initial is not a sentence's end",
         TB.bullets("T<br>Found by J. Smith. Then lost."),
         "<b>T</b><br>" + B + "Found by J. Smith.<br>" + B + "Then lost.");
    return bad;
}
// L-322 Stage D, patch D7: the renderers take KM_PER_AU and the frame's
// angle from the SERVED cache, exactly as the page does. A missing row
// fails this check rather than letting it test nothing.
const FRAME_NOTES = GF.setFrameConstants(JSON.parse(require("fs").readFileSync(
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
  GF.setDrawings(map);
})();

let failures = 0;
function check(label, ok, note) {
    console.log("  " + (ok ? "OK  " : "FAIL") + " " + label +
                (note ? "  [" + note + "]" : ""));
    if (!ok) { failures++; }
}

function fixture(name) {
    return JSON.parse(fs.readFileSync(path.join(__dirname, name), "utf8"));
}

// Every trace that carries hover text, from every scene the other suites
// already compose. A trace with hoverinfo "skip" is not counted: geometry
// is silent by convention and only the info markers speak.
const hovers = [];
function collect(scene, traces, notOurs) {
    for (const t of traces) {
        if (!t || t.hoverinfo === "skip") { continue; }
        const txt = Array.isArray(t.text) ? t.text[0] : t.text;
        if (typeof txt !== "string" || !txt.length) { continue; }
        hovers.push({
            scene: scene,
            // The trace's own name as well as its group: the assembler's
            // marker sits in the "moon" group but is named for itself, and
            // that name is how it is told apart from ours.
            ours: !(notOurs && notOurs.has(t.name)),
            name: t.legendgroup || t.name || "(unnamed)",
            // A soft break is a line of the Plotly box as well.
            lines: txt.split(/<br[^>]*>/i).length,
            txt: txt,
            chars: txt.length,
            pointed: txt.indexOf("button top right") >= 0
        });
    }
}

// L-331 (2026-09-16). The two Earth fixtures were captured before the
// store carried `description` and `about`, so on their own they would
// measure hovers the page no longer shows -- shorter ones. Overlay those
// two fields (and the belts' two lists) from the served store onto the
// fixture features by object, feature and shell key, and nothing else:
// the numbers stay the fixture's. A fixture recaptured later carries the
// fields itself and the overlay changes nothing.
const storeObjects = JSON.parse(fs.readFileSync(
    path.join(__dirname, "..", "data", "objects_config.json"), "utf8")).objects;
const PROSE = ["description", "about", "descriptions", "abouts"];
function overlayProse(features) {
    for (const f of features) {
        const obj = storeObjects.find(o => o.slug === f.object);
        const src = obj && obj.features ? obj.features[f.feature] : null;
        if (!src || !f.params) { continue; }
        for (const k of PROSE) { if (k in src) { f.params[k] = src[k]; } }
        for (const key of Object.keys(src)) {
            const sub = src[key];
            if (sub && typeof sub === "object" && !Array.isArray(sub) &&
                f.params[key] && typeof f.params[key] === "object") {
                for (const k of PROSE) { if (k in sub) { f.params[key][k] = sub[k]; } }
            }
        }
    }
    return features;
}

// 1. The Earth room, composed the way the page composes it -- this is the
//    only path with a Sun direction, so it is the only one where the
//    magnetopause and bow shock hovers exist at all.
if (EG) {
    const p = fixture("payload_earth_scene.json");
    overlayProse(p.features);
    // L-431 build 3: Earth's orbital period, from the config, as the
    // page's driver hands it over, so the Sun Direction hover is counted
    // with its period line.
    p.earthPeriod = (JSON.parse(fs.readFileSync(require("path").join(__dirname,
        "..", "data", "objects_config.json"), "utf8")).objects || [])
        .filter(o => o && o.slug === "earth")
        .map(o => o.period === undefined ? null : o.period)[0] || null;
    // L-379 (2026-10-06): the recording is remade by
    // tools/record_earth_scene.py, so it carries the magnetotail, the
    // rotation period and the pole of date itself, as the page's driver
    // hands them over. Until then the first two were laid over it from
    // the cache and the pole of date was never measured at all, which
    // is how the axis hover's length on the live page went unseen.
    const rec = {};
    for (const f of p.features) {
        if (f.object === "earth") { rec[f.feature] = f.params; }
    }
    if (!rec.earth_magnetosphere || !rec.earth_magnetosphere.magnetotail ||
        !(rec.orientation || {}).rotation_period || !p.poleOfDate) {
        console.log("  FAIL  the recorded scene has no magnetotail, rotation " +
                    "period or pole of date for earth; the Earth room was not " +
                    "fully measured. Re-record it with tools/record_earth_scene.py");
        failures++;
    }
    const out = EG.composeScene(p, {
        GF: GF,
        halfRangeAu: 6.155e-5,
        epochIso: new Date((p.moment_utc_jd - 2440587.5) * 86400000)
            .toISOString().slice(0, 10)
    });
    const fromAssembler = new Set(
        (p.figure && p.figure.data ? p.figure.data : [])
            .map(d => d.name).filter(Boolean));
    collect("earth room", out.traces, fromAssembler);
} else {
    console.log("  NOTE  no earth_geometry.js given; the Earth room's own " +
                "traces (axis, Sun line, terminator, Moon) are not measured");
}

// 2. The feature renderers on their own, which is what the other fixtures
//    exercise: Earth's shells and belts, and the two ringed planets.
const pe = fixture("payload_earth.json");
collect("earth features", GF.buildFeatureTraces(
    overlayProse(pe.features), pe.bodies).traces);

const js = fixture("payload_jupiter_saturn.json");
collect("jupiter+saturn", GF.buildFeatureTraces(js.features, js.bodies).traces);

// 3. The Sun room, from the served store (L-331). The scene half-range is
//    Artifact 1's 1.1 AU, as smoke_sun_shells.js uses; the Oort shapes
//    then arrive visible:"legendonly", which changes nothing about their
//    hover text.
const sunObj = storeObjects.find(o => o.slug === "sun");
if (sunObj && sunObj.features) {
    const sunFeatures = Object.keys(sunObj.features).map(k =>
        ({object: "sun", feature: k, params: sunObj.features[k]}));
    const sunBodies = {sun: {name: "Sun", position: [0, 0, 0]}};
    collect("sun room", GF.buildFeatureTraces(
        sunFeatures, sunBodies, {sceneHalfRangeAu: 1.1}).traces);
} else {
    console.log("  FAIL  data/objects_config.json has no sun object with " +
                "features; the Sun room was not measured");
    failures++;
}

// 3b. L-558 (Dec 16, 2026): the seven planets' surfaces, from the served
//     store, each planet's "interior" group built as the page builds it,
//     at the planet's place. Fewer than seven is a failure: a box not
//     measured is not a box within the budget.
const surfaceHovers = [];
const partHovers = [];
{
    const planets = storeObjects.filter(o => o && o.features && o.features.interior);
    // Build 3: a surface's Measured and Everything boxes, each a box of its
    // own, under the same ceiling.
    const addParts = function (o, t) {
        const parts = t && t.meta && t.meta.box_parts;
        if (!parts) { return; }
        [["measure", "Measured"], ["infer", "Everything"]].forEach(function (p) {
            const txt = parts[p[0]];
            if (typeof txt !== "string" || !txt) { return; }
            const h = { scene: o.slug + " surface", ours: true,
                        name: (t.legendgroup || o.name) + " (" + p[1] + ")",
                        lines: txt.split(/<br[^>]*>/i).length, txt: txt,
                        chars: txt.length, pointed: false };
            hovers.push(h);
            partHovers.push(h);
        });
    };
    for (const o of planets) {
        const bodies = {};
        bodies[o.slug] = { name: o.name, position: [0, 0, 0] };
        const before = hovers.length;
        const built = GF.buildFeatureTraces(
            [{ object: o.slug, feature: "interior", params: o.features.interior }],
            bodies, { sceneHalfRangeAu: 1 }).traces;
        collect(o.slug + " surface", built);
        hovers.slice(before).forEach(h => surfaceHovers.push(h));
        built.forEach(t => addParts(o, t));
    }
    // L-588: Earth's crust and the Sun's photosphere, served in their
    // rooms' own groups; their other shells are measured above.
    const held = [["earth", "earth_interior"], ["sun", "sun_structures"]];
    for (const [slug, group] of held) {
        const o = storeObjects.find(x => x && x.slug === slug);
        const bodies = {};
        bodies[slug] = { name: o.name, position: [0, 0, 0] };
        const own = GF.buildFeatureTraces(
            [{ object: slug, feature: group, params: o.features[group] }],
            bodies, { sceneHalfRangeAu: 1 }).traces.filter(t => t.meta && t.meta.box_parts);
        const before = hovers.length;
        collect(slug + " surface", own);
        hovers.slice(before).forEach(h => surfaceHovers.push(h));
        own.forEach(t => addParts(o, t));
    }
    check("the nine surfaces were measured",
          planets.length === 7 && surfaceHovers.length === 9,
          planets.length + " served, " + surfaceHovers.length + " boxes: " +
          surfaceHovers.map(h => h.name).join(", "));
    check("the nine surfaces' Measured and Everything boxes were measured",
          partHovers.length === 18,
          partHovers.length + " boxes: " + partHovers.map(h => h.name).join(", "));
}

// 3c. L-529 (Dec 26, 2026): Mercury's sodium tail and Hill sphere, whose
//     boxes the orrery writes whole: each with no view pressed, and in
//     each view, that part alone. Fewer than two rows is a failure.
{
    const o = storeObjects.find(x => x && x.slug === "mercury");
    const feats = Object.keys(o.features).filter(k => ["orientation", "sodium_tail", "hill_sphere"].indexOf(k) >= 0)
        .map(k => ({ object: "mercury", feature: k, params: o.features[k] }));
    const built = GF.buildFeatureTraces(feats, { mercury: { name: "Mercury", position: [0, 0, 0] } },
        { sceneHalfRangeAu: 1, sunDir: [-0.31, 0.12, 0.04] });
    const before = hovers.length;
    collect("mercury", built.traces);
    built.traces.filter(t => t.meta && t.meta.box_parts).forEach(function (t) {
        ["see", "measure", "infer"].forEach(p => collect("mercury, " + p,
            [{ legendgroup: t.legendgroup, name: t.name, hoverinfo: t.hoverinfo, text: t.meta.box_parts[p] }]));
    });
    check("Mercury's sodium tail and Hill sphere were measured, each whole and in three views",
          hovers.length - before === 8 && !built.warnings.length,
          (hovers.length - before) + " boxes" + (built.warnings.length ? "; " + built.warnings.join("; ") : ""));
}

// 4. L-529 (2026-11-20, guided encounters): the encounter, built by
//    gallery/encounter.js from its real package (named on its card) and
//    the served config, its Hill sphere by the renderers, as the page
//    builds it. Each frame sets the moving bodies' box words, so the box
//    words of the first, a middle and the last frame are counted too. A
//    checker passes on what it does not look at: no encounter card, or a
//    build with no traces, fails.
eval(fs.readFileSync(path.join(__dirname, "..", "gallery", "encounter.js"), "utf8"));
{
    const ENC = global.Encounter;
    const meta = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "gallery",
        "gallery_metadata.json"), "utf8"));
    const card = (meta.visualizations || []).find(v => v && v.encounter && v.encounter.package && !v.encounter.story);
    if (!card) {
        console.log("  FAIL  no encounter card in gallery_metadata.json; no encounter was measured");
        failures++;
    } else {
        const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "..",
            card.encounter.package), "utf8"));
        const cfg = { objects: storeObjects };
        const fc = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data",
            "solar-system", "feature_configs.json"), "utf8")).features || {};
        const slug = pkg.centre.slug;
        const bodies = {};
        bodies[slug] = { name: pkg.centre.name, position: [0, 0, 0] };
        const hill = (fc[slug] || {}).hill_sphere;
        const hillTraces = hill ? GF.buildFeatureTraces(
            [{ object: slug, feature: "hill_sphere", params: hill }], bodies,
            { sceneHalfRangeAu: null }).traces : [];
        const built = ENC.compose(pkg, { kmPerAu: GF._KM_PER_AU, cfg: cfg, hillTraces: hillTraces });
        if (!built.traces.length) {
            console.log("  FAIL  the encounter built no traces: " + built.warnings.join("; "));
            failures++;
        }
        const before = hovers.length;
        collect("encounter", built.traces);
        const fr = built.frames;
        [0, Math.floor(fr.length / 2), fr.length - 1].forEach(function (k) {
            if (!fr[k]) { return; }
            collect("encounter, frame " + k, fr[k].data.map(function (d, j) {
                const t = built.traces[fr[k].traces[j]];
                return { legendgroup: t.legendgroup, name: t.name, hoverinfo: t.hoverinfo,
                         text: d.text };
            }));
        });
        const mine = hovers.slice(before);
        console.log("  encounter " + pkg.id + ": " + mine.length + " hovers measured (its " +
                    "bodies' boxes and the Hill sphere's, and three frames' box words); " +
                    "the longest " + Math.max.apply(null, mine.map(h => h.lines)) + " lines");
        check("the encounter was measured", mine.length > 0);
    }

    // 5. L-529 (2026-12-26): each encounter that is a story, its boxes
    //    built by gallery/encounter_story.js from the orrery's served words
    //    and its package. They are the page's own boxes, not hovers, and
    //    wrap in type of 14 px at about 45 characters a line on a phone, 43
    //    behind a bullet; the budget there is 19 lines.
    if (!global.GallerySources) {
        eval(fs.readFileSync(path.join(__dirname, "..", "gallery", "source_list.js"), "utf8"));
    }
    eval(fs.readFileSync(path.join(__dirname, "..", "gallery", "encounter_story.js"), "utf8"));
    const told = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data",
        "objects_export.json"), "utf8")).encounter_words || {};
    const boxLines = html => html.split(/<\/(?:li|h4|h5)>/).map(s => [/<li>/.test(s), s.replace(/<[^>]+>/g, "").trim()])
        .filter(x => x[1]).reduce((n, x) => n + Math.ceil(x[1].length / (x[0] ? 43 : 45)), 0);
    const over = boxLines("<li>" + "word ".repeat(200) + "</li>");
    check("a box of 200 words would be over the 19 lines", over > 19, over + " lines");
    const stories = (meta.visualizations || []).filter(v => v && v.encounter && v.encounter.story);
    check("there is a story to measure", stories.length > 0, stories.length + " found");
    for (const s of stories) {
        const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "..", s.encounter.package), "utf8"));
        const words = told[s.encounter.words];
        const sizes = Object.keys(words.features).map(k =>
            [k, boxLines(global.EncounterStory.featureBoxHtml(words, k))]);
        sizes.push(["craft", boxLines(global.EncounterStory.craftBoxHtml(pkg, words, pkg.moments.utc.length - 1))]);
        check(s.encounter.id + ": every box is 19 lines at the most",
              sizes.length === 3 && sizes.every(x => x[1] > 0 && x[1] <= 19),
              sizes.map(x => x[0] + " " + x[1]).join(", "));
    }
}

// ---- the report ------------------------------------------------------
hovers.sort((a, b) => b.lines - a.lines);

console.log("");
console.log("  " + hovers.length + " hovers measured. The longest ten:");
for (const h of hovers.slice(0, 10)) {
    console.log("    " + String(h.lines).padStart(3) + " lines  " +
                String(h.chars).padStart(5) + " chars  " +
                h.name + "  (" + h.scene + ")");
}
console.log("");

const worst = hovers.length ? hovers[0] : null;

check("at least one hover was found to measure", hovers.length > 0,
      hovers.length + " found");

// L-494 (Tony's choice of 2026-10-26, option C): no hover ends with the
// pointer sentence any more; the page's first-visit note points at the i
// button instead, and that note is checked below with the page.
check("no hover we build still ends with the old pointer sentence",
      hovers.filter(h => h.ours && h.pointed).length === 0,
      hovers.filter(h => h.ours && h.pointed)
            .map(h => h.name).join(", ") || "none does");

// L-318 round 4. Every break in our hovers is one of two tags, so a
// second way of writing "soft" cannot creep in and go unrejoined.
const SOFT = GF.SOFT_BR;
const oddBreaks = [];
for (const h of hovers.filter(x => x.ours)) {
    for (const tag of (h.txt.match(/<br[^>]*>/gi) || [])) {
        if (tag !== "<br>" && tag !== SOFT) { oddBreaks.push(h.name + ": " + tag); }
    }
}
check("every line break in our hovers is <br> or the renderers' soft break",
      typeof SOFT === "string" && SOFT.length > 0 && oddBreaks.length === 0,
      oddBreaks.length ? [...new Set(oddBreaks)].join("; ") : "SOFT_BR is " + SOFT);

// A HARD break between a word and a lower-case word (or a "(") is a
// sentence broken by hand. It must be soft, or the phone breaks the line a
// second time. A line such as "r = 0.0025 AU" is a statement, not a
// continuation, and is let through.
const HAND_WRAP = /([A-Za-z0-9,;:)'"-])<br>(?=[a-z(])(?![a-z]\s*=)/g;
const handWraps = [];
for (const h of hovers.filter(x => x.ours)) {
    let m;
    HAND_WRAP.lastIndex = 0;
    while ((m = HAND_WRAP.exec(h.txt))) {
        handWraps.push(h.name + ": ..." +
            h.txt.slice(Math.max(0, m.index - 16), m.index + 1) + " | " +
            h.txt.slice(m.index + 5, m.index + 20) + "...");
    }
}
check("no hard line break splits a sentence (write it as the soft break)",
      handWraps.length === 0,
      handWraps.length ? [...new Set(handWraps)].join("; ") : "none");

// The phone's label, wrapped by the page's own function rather than a copy.
if (pagePath) {
    const page = fs.readFileSync(pagePath, "utf8");
    // L-494: the note that took the sentence's place, under the i button,
    // shown on a first visit and put away by "Got it" or the button. Since
    // L-527 (2026-11-12) a first visit's guide stands in for it in the
    // exhibit rooms while it runs, and it shows once the guide is put away;
    // the three places it is shown are named, not counted: the Explorer's
    // opening, a room's opening when no guide runs, and the guide's end.
    check("the page greets a first visit with a note pointing at the i button",
          page.indexOf('id="info-hint"') >= 0 &&
          page.indexOf("More information and the sources for everything you see are here.") >= 0 &&
          page.indexOf("function infoHintMaybeShow()") >= 0 &&
          (page.match(/infoHintMaybeShow\(\);/g) || []).length === 3 &&
          page.indexOf("            infoHintMaybeShow();   // L-494") >= 0 &&
          // L-578 part C: a list asked for by open= stands in for the note too.
          page.indexOf("if (!guideStart() && !ssOpenAsked()) { infoHintMaybeShow(); }   // L-494") >= 0 &&
          (function () {
              const at = page.indexOf("\nfunction guideClose() {");
              return at >= 0 && page.slice(at, page.indexOf("\n}", at)).indexOf("infoHintMaybeShow();") >= 0;
          })(),
          pagePath);
    const start = page.indexOf("\nfunction sunLabelWrap(");
    const widthM = page.match(/const SUN_LABEL_WRAP_CHARS = (\d+);/);
    let wrapFn = null;
    if (start >= 0) {
        let i = page.indexOf("{", start), depth = 0;
        for (; i < page.length; i++) {
            if (page[i] === "{") { depth++; }
            else if (page[i] === "}") { depth--; if (depth === 0) { break; } }
        }
        wrapFn = new Function("window",
            page.slice(start, i + 1) + "\nreturn sunLabelWrap;")(global);
    }
    check("the page's label wrapper and its width were found",
          !!wrapFn && !!widthM, pagePath);
    // L-497 (2026-10-27, Tony's ruling 6a): ONE TEXT BOX for a tap and for
    // Go To. Plotly's own hover box is off (scene.hovermode false), a tap
    // opens the page's box with the tapped marker's words, and the words
    // are one sentence to a bullet, by gallery/text_box.js. The page must
    // load the file, turn Plotly's box off, and print the box through it.
    check("the page loads gallery/text_box.js, turns Plotly's own box off, " +
          "and bullets the one text box",
          page.indexOf('<script src="gallery/text_box.js"></script>') >= 0 &&
          /hovermode:\s*false/.test(page) &&
          // L-597 (Dec 19): bulleted in sunLabelWords, then shortened.
          page.indexOf("const words = sunLabelWords(m);") >= 0 &&
          page.indexOf("const shown = roomViewBoxText(m);") >= 0 &&
          page.indexOf("const words = TB.bullets(shown);") >= 0 &&
          page.indexOf("sunLabelShow(k, ti)") >= 0,
          pagePath);
    // L-578 (a room's three views): the box's words pass through
    // roomViewBoxText, which gives the marker's own text outside the Earth
    // and Sun rooms or with no view pressed, and then cuts only the room's
    // own features, Earth's fold or the Sun's shells (roomViewOwnTrace; the
    // pilot's switch became ROOM_VIEWS_ON on Dec 11, the Sun's views the
    // same day).
    // A cut box is a part of the whole one, so the ceiling above still
    // holds every box; where each cut lands is smoke_arrival.js's views
    // section.
    // L-578 push 7 (Tony's ruling of Dec 13, 13:42, his option A): the
    // guide's Center on Earth opens the Earth room's World view in the
    // Solar System room, its boxes cut as that view cuts them, while the
    // middle is Earth (roomViewsGuest, set only under the guide's Center on
    // Earth card). L-558 and L-593, Build 3: a planet's front-page line
    // the same, its body set only where the line's scene is read
    // (roomViewsLineBody, sceneLineApply). Everywhere else, the whole text.
    // L-597 (Tony's rulings of Dec 19): the guide's case is gone; a body a
    // visitor's Center on brought, while nothing was changed, the same
    // (roomViewsGuest, set only where guestNow holds, in ssCentreOn), and
    // the depth decided apart (roomViewBoxDepth).
    check("outside the Earth and Sun rooms, the guide's Earth view and a " +
          "planet's line, the box's words are the marker's own text (roomViewBoxText)",
          /function roomViewBoxText\(m\) \{\s*const text = m\.text\[0\];\s*const box = roomViewBoxDepth\(m\);\s*return box \? window\.RoomViews\.boxText\(text, m\.meta, box\) : text;/.test(page) &&
          /function roomViewBoxDepth\(m\) \{\s*if \(!roomViewsOnNow\(\) \|\| !roomViews \|\| !roomViewKey\) \{ return null; \}/.test(page) &&
          page.indexOf("function roomViewsOnNow() { return ROOM_VIEWS_ON || !!roomViewsLineBody || !!roomViewsGuest; }") >= 0 &&
          page.split("roomViewsLineBody = ").length === 3 &&
          page.indexOf("if (world) { roomViewsLineBody = sc.centre; }") >= 0 &&
          page.split("roomViewsGuest = key;").length === 2 &&
          /const guestNow = !!visitor && !linkTicks && !roomViewsChanged && !barHere &&/.test(page) &&
          /if \(!guestNow\) \{ return null; \}\s*roomViewsGuest = key;/.test(page),
          pagePath);
    const boxCases = textBoxCases(global.GalleryTextBox);
    check("the box's words: title bold, one sentence to a bullet, a '=' line " +
          "joined to the one before, a bulleted line kept, soft breaks joined",
          boxCases.length === 0, boxCases.join("; ") || "five cases");
    // The self-test: the same file with its sentence cut taken out must
    // fail the cases above, or they could not catch a box that stops
    // bulleting sentences.
    (function () {
        const src = fs.readFileSync(path.join(__dirname, "..", "gallery",
                                              "text_box.js"), "utf8");
        const broken = src.replace("return ss.length ? ss : [line];",
                                   "return [line];");
        const sandbox = {};
        if (broken === src) {
            check("self-test: the text box's sentence cut was found to break", false,
                  "the line to break was not found in gallery/text_box.js");
            return;
        }
        new Function("window", "globalThis", broken)(sandbox, sandbox);
        sandbox.GallerySources = global.GallerySources;
        sandbox.GalleryFeatures = global.GalleryFeatures;
        check("self-test: the box's cases fail on a copy that does not cut sentences",
              textBoxCases(sandbox.GalleryTextBox).length > 0,
              textBoxCases(sandbox.GalleryTextBox).join("; ") || "it passed");
    })();
    // Tony, 2026-11-07, night: "Text box background: fully opaque, so the
    // triad and axes don't show through the words." The box is opaque; the
    // HUD row (page chrome stacked above the plot) hides while the open
    // box covers its triad or ruler, by GalleryTextBox.overlaps, checked
    // each frame. Five worked cases, the page's wiring, and a copy of the
    // file whose test always says no, which must fail.
    function overlapCases(TB) {
        const bad = [];
        const R = function (l, t, w, h) { return { left: l, top: t, right: l + w, bottom: t + h, width: w, height: h }; };
        const hud = R(150, 700, 80, 90);
        const want = function (name, got, exp) { if (got !== exp) { bad.push(name + ": got " + got); } };
        want("a box over the triad", TB.overlaps(R(40, 500, 300, 260), hud), true);
        want("a box above the triad", TB.overlaps(R(40, 100, 300, 300), hud), false);
        want("a box touching only its top edge", TB.overlaps(R(40, 400, 300, 300), hud), false);
        want("a box beside it", TB.overlaps(R(240, 650, 100, 200), hud), false);
        want("an empty rectangle", TB.overlaps(R(150, 700, 0, 0), hud), false);
        return bad;
    }
    const ovCases = overlapCases(global.GalleryTextBox);
    check("the box covers what is behind it: opaque, and the HUD row hidden " +
          "while the box overlaps its triad or ruler (five cases)",
          ovCases.length === 0, ovCases.join("; ") || "five cases");
    check("the page draws the box opaque and hides the HUD row under it, " +
          "every frame, the site credit passed over",
          page.indexOf('align: "left", bgcolor: "rgb(17, 24, 39)",') >= 0 &&
          page.indexOf("body.sun-exhibit.sun-box-over-hud .sun-hud { visibility: hidden; }") >= 0 &&
          /function sunHudWatch\(\) \{\s*if \(!sunHudBound \|\| !sunPlotDiv\) \{ return; \}\s*sunHudBoxCheck\(\);/.test(page) &&
          page.indexOf('over = parts.some(function (p) { return GalleryTextBox.overlaps(r, p); });') >= 0 &&
          page.indexOf('=== "palomasorrery.com") { continue; }') >= 0,
          pagePath);
    (function () {
        const src = fs.readFileSync(path.join(__dirname, "..", "gallery", "text_box.js"), "utf8");
        const from = "return a.left < b.right && b.left < a.right &&";
        if (src.split(from).length !== 2) {
            check("self-test: the overlap test was found to break", false,
                  "the line to break was not found in gallery/text_box.js");
            return;
        }
        const sandbox = {};
        new Function("window", "globalThis", src.replace(from, "return false && a.left < b.right && b.left < a.right &&"))(sandbox, sandbox);
        const caught = overlapCases(sandbox.GalleryTextBox).length > 0;
        check("self-test: the overlap cases fail on a copy whose test always says no",
              caught, caught ? "caught" : "the broken copy passed");
    })();
    if (wrapFn && widthM) {
        const W = Number(widthM[1]);
        check("the label joins a soft break and keeps a hard one",
              wrapFn("one" + SOFT + "two<br>three", W) === "one two<br>three",
              wrapFn("one" + SOFT + "two<br>three", W));
        const box = function (txt) {
            return wrapFn(global.GalleryTextBox.bullets(txt), W);
        };
        const labels = hovers.filter(h => h.ours).map(h => ({
            name: h.name,
            lines: box(h.txt).split(/<br[^>]*>/i).length
        })).sort((a, b) => b.lines - a.lines);
        console.log("");
        console.log("  The tallest text boxes on the phone, bulleted (" + W +
                    " characters a line):");
        for (const l of labels.slice(0, 5)) {
            console.log("    " + String(l.lines).padStart(3) + " lines  " + l.name);
        }
        // L-558: the seven surfaces' boxes, by name, at the hover's width
        // and on the phone.
        console.log("  The seven surfaces' boxes (lines at " + 70 + " | on the phone at " + W + "):");
        for (const h of surfaceHovers.concat(partHovers)) {
            console.log("    " + String(h.lines).padStart(3) + " | " +
                        String(box(h.txt).split(/<br[^>]*>/i).length).padStart(3) + "  " + h.name);
        }
        console.log("");
    }
} else {
    console.log("  NOTE  no interactive.html given; the phone's labels are not measured");
}

check("no hover exceeds the ceiling of " + CEILING + " lines",
      !worst || worst.lines <= CEILING,
      worst ? worst.lines + " lines: " + worst.name : "none");

// Not a failure. A ratchet that has slack should be tightened, and saying
// so every run is how it gets tightened rather than forgotten.
if (worst && worst.lines < CEILING) {
    console.log("  NOTE  the worst hover is " + worst.lines + " lines and " +
                "the ceiling is " + CEILING + ".");
    console.log("        Lower CEILING to " + worst.lines +
                " in this file; it is a ratchet.");
}
if (worst && worst.lines > TARGET) {
    console.log("  NOTE  the intended budget is about " + TARGET +
                " lines (what the geostationary belt costs).");
    console.log("        " + (worst.lines - TARGET) + " lines above it, in " +
                worst.name + ".");
}

// L-342 (2026-09-19), from Fable's review of L-322 Stage C1.
//
// Earth's geocorona hover read "Radius: 1e+2 Earth radii" on the live
// site, and all fourteen gallery checks passed over it, because none of
// them reads the numbers inside a hover. This is the missing one.
//
// IT TESTS THE FORMATTER, NOT THE PROSE, and that is deliberate. A check
// that fails on any hover containing exponent notation fails on twenty
// hovers that are RIGHT: the Oort cloud's "2.00e+3 AU", the Sun's
// gravitational influence at "1.50e+5", Jupiter's main ring at
// "2.01e-7", the Moon at "3.684e+05". Those are written by other code at
// magnitudes where the notation is how a number should be shown. A check
// with twenty standing exceptions is not a check. So this runs every
// served value that DECLARES a figure count through the renderers' own
// fmtServed and fails if that comes back as an exponent -- exactly the
// class of fault that hit the geocorona, and nothing else.
//
// The counts come from data/objects_config.json, so the check grows by
// itself as the store's slices close. C2 adds Earth's magnetosphere.
const declared = [];
(function findDeclared(node, trail) {
    if (Array.isArray(node)) {
        node.forEach(function (item, i) {
            findDeclared(item, trail + "[" + i + "]");
        });
        return;
    }
    if (!node || typeof node !== "object") { return; }
    if (typeof node.figures === "number" && typeof node.value === "number") {
        declared.push({ where: trail, value: node.value,
                        figures: node.figures });
    }
    Object.keys(node).forEach(function (k) {
        findDeclared(node[k], trail + "/" + k);
    });
}(storeObjects, ""));

const EXPONENT = /[eE][+-]?\d/;
const exponentiated = declared.filter(function (d) {
    return EXPONENT.test(String(GF._fmtServed(d.value, d.figures, 4)));
});
check("no served figure count formats as an exponent",
      exponentiated.length === 0,
      exponentiated.length
          ? exponentiated.map(function (d) {
                return d.where + " " + d.value + " at " + d.figures +
                       " -> " + GF._fmtServed(d.value, d.figures, 4);
            }).join("; ")
          : declared.length + " declared count(s) checked");

console.log("");
console.log(failures ? "=== " + failures + " FAILURE(S) ===" :
            "=== ALL CHECKS PASSED ===");
process.exit(failures ? 1 : 0);
