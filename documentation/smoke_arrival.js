// smoke_arrival.js -- both rooms open on the right things (L-334).
//
// RUN:  node documentation/smoke_arrival.js      (from the gallery root)
//
// WHAT IT CHECKS
//   It builds the Sun room's shells and the Earth room's whole scene
//   with the real renderers, requires the real gallery/arrival.js,
//   applies it with the real data/objects_config.json, and compares
//   what is left drawn against the names below.
//
//   Since L-334 stage B it also checks the thing the arrival rule now
//   depends on: EVERY trace the feature renderers build carries
//   meta.shell_key. A shell trace without one reads as a frame element
//   and is drawn, so an unstamped shell is a silent change to what a
//   visitor sees on opening. Any that lack one are named by legend
//   group.
//
// WHAT MAKES IT FAIL
//   - a trace from the feature renderers with no shell key
//   - anything drawn on arrival that is not on the expected list
//   - anything expected that is not drawn
//   - the Moon drawn
//   - the arrival block naming a key the room does not draw
//   - the fallback changing: with the arrival block removed, visibility
//     must be exactly what the composer produced
//   - the page still carrying its own copy of the arrival function
//
//   A SELF-TEST runs first and makes the check fail on purpose four
//   ways, so a green run has shown it can go red rather than only
//   having declined to.
//
// The Earth scene comes from documentation/payload_earth_scene.json, a
// recorded payload, because the sandbox and this check have no Pyodide.
//
// Written September 2026 with Anthropic's Claude Opus 5, from the
// version written September 17, 2026 with Claude Fable 5.1.
// Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515 step
// 2a: Earth's fixed centre row is expected drawn on arrival, with a
// planted centre stamped as a shell.)
// Updated November 15, 2026 with Anthropic's Claude Opus 5.5 (L-535: the
// Sun's and Earth's arrival blocks draw no shell, by Tony's ruling of that
// day; the expected lists lose the photosphere and the crust.)
// Updated October 22, 2026 with Anthropic's Claude Opus 5.5 (L-465: the
// Sun's rotation axis, a frame element the renderers mark, is drawn on
// arrival and must carry no shell key).
// Updated December 9, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// pilot of a room's three views: a views section at the end checks Earth's
// served steps against the real scene, their nesting, the box cuts, and
// that the page reads them behind ?views=pilot only.)
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's first push: the views are read on every ?exhibit=earth,
// with or without the old ?views=pilot, and nowhere else; a shared scene
// keeps its rows, the control mounted with no view pressed.)
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's second push: the views section checks the Sun's served
// steps as it checks Earth's, against the real Sun scene, with a planted
// misspelt Sun key; ?exhibit=sun opens on the Sun's views; a view's
// opening frames what the step draws plus 20 percent, roomViewFrameR.)
// Updated December 17, 2026 with Anthropic's Claude Opus 5.5 (L-593 and
// L-578, Build 2): a view's opening frames each row at its own margin
// (sunGroupMargin), a shell around the middle one zoom tap wider.

"use strict";
const fs = require("fs");
const path = require("path");
const root = path.dirname(__dirname);

global.window = global;
require(path.join(root, "gallery", "feature_renderers.js"));
require(path.join(root, "gallery", "earth_geometry.js"));
require(path.join(root, "gallery", "arrival.js"));
// L-431 build 3: loaded as the page loads it (Earth's period).
require(path.join(root, "gallery", "solar_system_figures.js"));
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

const failures = [];
function fail(msg) { failures.push(msg); }

if (!global.GalleryArrival ||
    typeof GalleryArrival.applyArrival !== "function") {
  console.log("FAIL: gallery/arrival.js did not attach " +
              "GalleryArrival.applyArrival.");
  process.exit(1);
}
const applyArrival = GalleryArrival.applyArrival;

// The page must NOT keep a second copy. Two copies is how they come to
// disagree, which is the whole reason the function moved.
const page = fs.readFileSync(path.join(root, "interactive.html"), "utf8");
if (page.indexOf("function sunApplyArrival") >= 0) {
  fail("interactive.html still defines sunApplyArrival: there are two " +
       "copies of the arrival rule");
}
if (page.indexOf("gallery/arrival.js") < 0) {
  fail("interactive.html does not load gallery/arrival.js");
}

const cfgText = fs.readFileSync(
  path.join(root, "data", "objects_config.json"), "utf8");
const cfg = JSON.parse(cfgText);

function extent(t) {
  let m = 0;
  ["x", "y", "z"].forEach(function (a) {
    (t[a] || []).forEach(function (v) {
      if (typeof v === "number" && Math.abs(v) > m) { m = Math.abs(v); }
    });
  });
  return m;
}
function shown(t) { return t.visible !== "legendonly" && t.visible !== false; }
function groupsShown(traces) {
  const g = {};
  traces.forEach(function (t) { if (shown(t)) { g[t.legendgroup] = true; } });
  return Object.keys(g).sort();
}
function same(a, b) {
  return a.length === b.length && a.every(function (v, i) { return v === b[i]; });
}
function featureRequests(slug) {
  const o = cfg.objects.filter(function (x) { return x.slug === slug; })[0];
  return Object.keys(o.features).map(function (k) {
    return { object: slug, feature: k, params: o.features[k] };
  });
}

// Everything buildFeatureTraces returns belongs to a served shell, but
// one kind: a trace the renderers mark meta.frame_element, a guide drawn
// from an orientation block -- the Sun's rotation axis since L-465
// (2026-10-22). Earth's frame elements -- the axis, the Sun direction, the
// terminator, the Moon -- are built by earth_geometry.js and never come
// through here. A frame element must carry NO shell key: one that did
// would be hidden by the arrival rule while its mark said it was always
// drawn, so frameKeyed() names it as a failure.
function allTraces(slug, bodies, opts) {
  return GalleryFeatures.buildFeatureTraces(
    featureRequests(slug), bodies, opts).traces;
}
function isFrameElement(t) { return !!(t && t.meta && t.meta.frame_element); }
function shellTraces(slug, bodies, opts) {
  return allTraces(slug, bodies, opts).filter(function (t) {
    return !isFrameElement(t);
  });
}
function frameKeyed(slug, traces) {
  traces.filter(isFrameElement).forEach(function (t) {
    if (t.meta.shell_key) {
      fail(slug + ": a frame element carries a shell key, so the arrival " +
           "rule would hide it: " + t.legendgroup);
    }
  });
}

function earthPayload() {
  const payload = JSON.parse(fs.readFileSync(
    path.join(root, "documentation", "payload_earth_scene.json"), "utf8"));
  // The recorded payload carries its own copy of the served features.
  // Use today's config instead, so a renamed shell is seen here.
  payload.features = featureRequests("earth");
  // L-431 build 3: Earth's orbital period, from the config, as the page's
  // driver hands it over.
  payload.earthPeriod = ((JSON.parse(fs.readFileSync(path.join(root, "data",
    "objects_config.json"), "utf8")).objects || []).filter(function (o) {
      return o && o.slug === "earth"; })[0] || {}).period || null;
  return payload;
}
function sunTraces() {
  return allTraces("sun", { sun: { name: "Sun", position: [0, 0, 0] } },
                   { sceneHalfRangeAu: 0.25 });
}
function sunShellTraces() {
  return sunTraces().filter(function (t) { return !isFrameElement(t); });
}
function earthTraces() {
  return EarthGeometry.composeScene(earthPayload(), {
    GF: GalleryFeatures, halfRangeAu: 6.155e-5, epochIso: "2026-09-09" }).traces;
}
// The same feature list the composer hands to the renderers, INCLUDING
// the Sun direction. Without it the magnetopause and the bow shock draw
// nothing, and a stamp check run on the rest would pass while never
// looking at two of Earth's sixteen shells.
function earthShellTraces() {
  const payload = earthPayload();
  return shellTraces("earth", { earth: { name: "Earth", position: [0, 0, 0] } },
                     { sceneHalfRangeAu: 6.155e-5,
                       sunDir: (payload.sun && Array.isArray(payload.sun.dir))
                         ? payload.sun.dir : null });
}

/*
 * L-334 stage B: the key that makes the arrival rule work at all.
 *
 * Which traces MUST carry one is decided by what the feature renderers
 * built, not by a list of names kept here: any legend group they
 * produced is a served shell, and everything else in the scene is a
 * frame element the composer added. Both sets are printed, so a pass
 * says what it looked at and what it set aside.
 */
function checkStamps(slug, sceneTraces, shellOnly) {
  const shellGroups = {};
  shellOnly.forEach(function (t) {
    if (t && typeof t.legendgroup === "string") { shellGroups[t.legendgroup] = true; }
  });
  const bad = {};
  const frame = {};
  let stamped = 0;
  sceneTraces.forEach(function (t) {
    const g = (t && t.legendgroup) || "(no legend group)";
    if (!Object.prototype.hasOwnProperty.call(shellGroups, g)) {
      frame[g] = true;
      return;
    }
    if (t.meta && typeof t.meta.shell_key === "string" && t.meta.shell_key) {
      stamped += 1;
    } else {
      bad[g] = true;
    }
  });
  Object.keys(bad).sort().forEach(function (g) {
    fail(slug + ": a shell trace carries no shell key, so the arrival rule " +
         "would draw it as a frame element: " + g);
  });
  if (!Object.keys(shellGroups).length) {
    fail(slug + ": the feature renderers built nothing, so the stamp check " +
         "examined nothing");
  }
  return { stamped: stamped, shells: Object.keys(shellGroups).length,
           frame: Object.keys(frame).sort() };
}

// L-465 (2026-10-22): the Sun's rotation axis is a frame element, always
// drawn, as Earth's axis is.
// L-515 step 2a (2026-11-07, one drawer): every centre has a fixed row,
// always drawn. Earth's is the assembler's centre marker, legend group
// "center", which earth_geometry.js now keeps; the Sun's comes from the
// Sun room's driver, which this check does not run (its Sun traces are the
// renderers' alone), so only Earth's is held here.
// L-535 (Tony's ruling of 2026-11-15: Centre on a body opens on its
// symbol alone, never a shell; "the crust view is a legacy default. we
// should remove it"): the Sun's and Earth's arrival blocks draw no shell,
// so only the frame elements and Earth's fixed row are expected.
const EXPECTED = {
  sun: ["Sun: Rotation Axis"],
  earth: ["Earth: Rotation Axis and Equator",
          "Earth: Sun Direction", "Earth: Terminator (day-night line)",
          "center"]
};

function room(slug, build) {
  const traces = build();
  const total = {};
  traces.forEach(function (t) { total[t.legendgroup] = true; });
  const result = applyArrival(traces, cfgText, slug);
  if (!result.applied) { fail(slug + ": the arrival block was not applied"); }
  result.unknown.forEach(function (u) {
    fail(slug + ": the arrival block names \"" + u + "\", which the room " +
         "does not draw");
  });
  const got = groupsShown(traces);
  const want = EXPECTED[slug].slice().sort();
  got.forEach(function (g) {
    if (want.indexOf(g) < 0) { fail(slug + ": drawn on arrival but not expected: " + g); }
  });
  want.forEach(function (g) {
    if (got.indexOf(g) < 0) { fail(slug + ": expected on arrival but not drawn: " + g); }
  });
  if (got.indexOf("moon") >= 0) { fail(slug + ": the Moon is drawn on arrival"); }

  let widest = 0;
  traces.forEach(function (t) { if (shown(t)) { widest = Math.max(widest, extent(t)); } });
  // Printed, not judged: the page computes its own opening view inside
  // initSunExhibit, which needs a browser. This is the same arithmetic
  // on the same traces, so Tony knows what width to expect on the phone.
  const view = Math.max(widest * 1.1, result.minHalfRangeAu);
  if (!(widest > 0)) { fail(slug + ": nothing is drawn on arrival"); }
  console.log("  " + slug + ": " + got.length + " of " +
              Object.keys(total).length + " groups drawn on arrival; expect " +
              "a view half-width near " + view.toExponential(3) + " AU");
  got.forEach(function (g) { console.log("      " + g); });

  // Fallback: no arrival block, nothing changes.
  const before = build();
  const after = build();
  const bare = JSON.parse(cfgText);
  bare.objects.forEach(function (o) { delete o.arrival; });
  const r2 = applyArrival(after, JSON.stringify(bare), slug);
  if (r2.applied) { fail(slug + ": applied with no arrival block served"); }
  if (!same(groupsShown(before), groupsShown(after))) {
    fail(slug + ": the fallback changed what is drawn");
  }
}

// ---------------------------------------------------------------------
// Self-test: four deliberate breaks, so a pass has shown it can fail.
// ---------------------------------------------------------------------
function selfTest() {
  const notes = [];
  function trace(group, key) {
    const t = { legendgroup: group, x: [1], y: [0], z: [0] };
    if (key !== null) { t.meta = { shell_key: key }; }
    return t;
  }
  function config(drawn, moon) {
    return JSON.stringify({ objects: [
      { slug: "t", arrival: { drawn: drawn, moon: moon } }] });
  }

  // 1. An unstamped shell trace is drawn, because nothing tells the
  //    rule it is a shell. This is what checkStamps exists to catch.
  let ts = [trace("Body: Crust", "crust"), trace("Body: Core", null)];
  applyArrival(ts, config(["crust"], false), "t");
  if (ts[1].visible !== true) {
    notes.push("an unstamped trace was not drawn as a frame element");
  }
  if (checkStampsCount(ts) !== 1) {
    notes.push("the stamp check did not see the unstamped trace");
  }

  // 2. A misspelled key in the block is reported, not swallowed.
  ts = [trace("Body: Crust", "crust")];
  let r = applyArrival(ts, config(["crsut"], false), "t");
  if (r.unknown.indexOf("crsut") < 0) {
    notes.push("a misspelled key was not reported as unknown");
  }
  if (ts[0].visible !== "legendonly") {
    notes.push("a shell was drawn on a key that does not name it");
  }

  // 3. The Moon switches on only when the block says so.
  ts = [trace("moon", null)];
  applyArrival(ts, config([], false), "t");
  if (ts[0].visible !== "legendonly") { notes.push("the Moon was drawn with moon:false"); }
  ts = [trace("moon", null)];
  applyArrival(ts, config([], true), "t");
  if (ts[0].visible !== true) { notes.push("the Moon was hidden with moon:true"); }

  // 4. A rule that drew every shell would leave nothing hidden.
  ts = [trace("Body: Crust", "crust"), trace("Body: Core", "core")];
  applyArrival(ts, config(["crust"], false), "t");
  if (ts[1].visible !== "legendonly") {
    notes.push("a shell the block does not name was drawn");
  }

  // Unreadable config text is refused quietly.
  if (applyArrival([], "{not json", "t").applied) {
    notes.push("unreadable config text was treated as applied");
  }

  notes.forEach(function (n) { fail("self-test: " + n); });
  return notes.length === 0;
}
function checkStampsCount(traces) {
  let bad = 0;
  traces.forEach(function (t) {
    if (!(t && t.meta && typeof t.meta.shell_key === "string" && t.meta.shell_key)) {
      bad += 1;
    }
  });
  return bad;
}

console.log("======================================================================");
console.log("  ARRIVAL -- what each room opens on (L-334)");
console.log("======================================================================");
console.log("");
const selfOk = selfTest();
console.log("  self-test: four deliberate breaks" +
            (selfOk ? " all produced the wrong-looking result they should"
                    : " DID NOT all behave"));
console.log("");
const sunScene = sunTraces();
frameKeyed("sun", sunScene);
const sunStamp = checkStamps("sun", sunScene, sunShellTraces());
const earthStamp = checkStamps("earth", earthTraces(), earthShellTraces());
[["sun", sunStamp], ["earth", earthStamp]].forEach(function (p) {
  console.log("  " + p[0] + ": " + p[1].stamped + " trace(s) across " +
              p[1].shells + " served shell(s) carry a shell key");
  if (p[1].frame.length) {
    console.log("      not shell traces, so not checked: " +
                p[1].frame.join(", "));
  }
});
console.log("");
room("sun", sunTraces);
room("earth", earthTraces);

// L-515 step 2a: the fixed row is drawn whatever the block names, because
// it carries no shell key. Planted: Earth's centre stamped as a shell. The
// arrival rule must then hide it, and the expected list above must see it
// gone -- so a green run has shown the list can catch a hidden centre.
(function () {
  const traces = earthTraces();
  traces.forEach(function (t) {
    if (t.legendgroup === "center") {
      t.meta = Object.assign({}, t.meta || {}, { shell_key: "planted_centre" });
    }
  });
  applyArrival(traces, cfgText, "earth");
  if (groupsShown(traces).indexOf("center") >= 0) {
    fail("planted: Earth's fixed row stamped as a shell stayed drawn, so " +
         "this check could not see a hidden centre");
  } else {
    console.log("  planted: Earth's fixed row stamped as a shell is hidden " +
                "by the arrival rule, and the expected list would name it");
  }
})();

// ---------------------------------------------------------------------
// L-578: a room's three views (Tony's rulings of Dec 9, 2026; the pilot
// became the Earth room on Dec 11; the Sun's views, Tony's rulings of Dec
// 11, the lobby build's second push). Earth and the Sun each serve a
// `views` block; the page reads Earth's on every ?exhibit=earth and the
// Sun's on every ?exhibit=sun, and nowhere else (gallery/room_views.js,
// bodyOf). What makes this section fail, for each room:
//   - a step that does not read, or not three steps
//   - a step naming a shell the room's scene does not draw, or a guide no
//     row of the scene carries (by the key a shared link gives the row)
//   - a step that does not sit inside the next (drawn, guides, box depth)
//   - a shell a step draws whose box carries no cut, or a cut that does
//     not fall inside its text after the name
// and for both: the views not read on a room's address, or read on
// another room's, an encounter's or a centred link's; the page reading
// them outside the two rooms, or opening the first view over a shared
// scene.
// Planted: a misspelled guide key and a step's shell list with one key
// changed (Earth), and a misspelt Sun key (the Sun), must each be caught
// by name, so a green run has shown it can go red.
// ---------------------------------------------------------------------
require(path.join(root, "gallery", "scene_address.js"));
require(path.join(root, "gallery", "room_views.js"));
(function () {
  const RV = global.RoomViews, SA = global.SceneAddress;
  console.log("");
  if (!RV || !SA) { fail("views: gallery/room_views.js or scene_address.js did not attach"); return; }

  // One room's steps against its real scene. Returns unknownIn, for the
  // planted breaks, or null if the room serves no views.
  function checkRoom(slug, label, scene, shellOnly) {
    const views = RV.read(cfgText, slug);
    if (!views) { fail("views: " + label + " serves no views block"); return null; }
    views.problems.forEach(function (p) { fail("views: " + label + "'s step does not read -- " + p); });
    if (views.steps.length !== 3) { fail("views: " + label + " has " + views.steps.length + " steps, not 3"); }

    const shellKeys = {}, guideKeys = {};
    scene.forEach(function (t) {
      if (t.meta && typeof t.meta.shell_key === "string") { shellKeys[t.meta.shell_key] = true; }
      else if (typeof t.legendgroup === "string" && t.legendgroup !== "moon" &&
               t.legendgroup !== "center") {
        guideKeys[SA.rowKey(t.legendgroup, null)] = true;
      }
    });
    function unknownIn(step) {
      const bad = [];
      step.drawn.forEach(function (k) { if (!shellKeys[k]) { bad.push("shell " + k); } });
      step.guides.forEach(function (k) { if (!guideKeys[k]) { bad.push("guide " + k); } });
      return bad;
    }
    views.steps.forEach(function (s) {
      unknownIn(s).forEach(function (u) {
        fail("views: " + label + "'s " + s.key + " names " + u + ", which the " + label +
             " scene does not draw");
      });
      console.log("  views, " + label + ": " + s.label + " draws " + s.drawn.length + " shell(s) (" +
                  s.drawn.join(", ") + "), " + s.guides.length + " guide(s) (" +
                  s.guides.join(", ") + "), the Moon " + (s.moon ? "yes" : "no") +
                  ", the grid " + (s.grid ? "yes" : "no") + ", the box to " + s.box);
    });
    console.log("      guide keys the " + label + " scene carries: " + Object.keys(guideKeys).sort().join(", "));

    // Each step inside the next.
    function inside(a, b) { return a.every(function (k) { return b.indexOf(k) >= 0; }); }
    for (let n = 1; n < views.steps.length; n++) {
      const a = views.steps[n - 1], b = views.steps[n];
      if (!inside(a.drawn, b.drawn)) { fail("views: " + label + "'s " + a.key + " draws a shell " + b.key + " does not"); }
      if (!inside(a.guides, b.guides)) { fail("views: " + label + "'s " + a.key + " draws a guide " + b.key + " does not"); }
      if (RV.BOXES.indexOf(a.box) > RV.BOXES.indexOf(b.box)) {
        fail("views: " + label + "'s " + a.key + "'s box goes deeper than " + b.key + "'s");
      }
    }

    // The box's cuts: every shell any step draws carries them, and each cut
    // falls inside its text, after its name, the first before the second.
    const markers = {};
    shellOnly.forEach(function (t) {
      if (t.meta && t.meta.box_cut && Array.isArray(t.text) && t.meta.shell_key) {
        markers[t.meta.shell_key] = t;
      }
    });
    const anyDrawn = {};
    views.steps.forEach(function (s) { s.drawn.forEach(function (k) { anyDrawn[k] = true; }); });
    let longest = { description: null, figures: null };
    Object.keys(anyDrawn).sort().forEach(function (k) {
      const m = markers[k];
      if (!m) { fail("views: " + label + "'s shell " + k + " has no box cut, so its box shows whole in every view"); return; }
      const t = String(m.text[0]), c = m.meta.box_cut, name = t.split("<br>")[0];
      if (!(c.description > name.length && c.description <= c.figures && c.figures <= t.length)) {
        fail("views: " + label + "'s " + k + "'s box cuts fall outside its text (" + c.description + ", " +
             c.figures + " of " + t.length + ")");
        return;
      }
      ["description", "figures"].forEach(function (box) {
        const cut = RV.boxText(t, m.meta, box);
        if (t.indexOf(cut) !== 0 || cut.length <= name.length) {
          fail("views: " + label + "'s " + k + "'s " + box + " box is not the start of its whole box");
        }
        const lines = cut.split(/<br[^>]*>/).length;
        if (!longest[box] || lines > longest[box].lines) { longest[box] = { key: k, lines: lines }; }
      });
    });
    console.log("  views, " + label + ": " + Object.keys(anyDrawn).length + " shell box(es) carry their cuts; " +
                "the tallest description box " + (longest.description ? longest.description.lines +
                " lines (" + longest.description.key + ")" : "none") + ", the tallest figures box " +
                (longest.figures ? longest.figures.lines + " lines (" + longest.figures.key + ")" : "none"));
    return { views: views, unknownIn: unknownIn };
  }

  const earth = checkRoom("earth", "Earth", earthTraces(), earthShellTraces());
  const sun = checkRoom("sun", "Sun", sunTraces(), sunShellTraces());

  // Which addresses open on whose views: every Earth room address on
  // Earth's, every ?exhibit=sun on the Sun's, and nothing else.
  [["?exhibit=earth", "earth"], ["?exhibit=EARTH", "earth"],
   ["?exhibit=earth&views=pilot", "earth"], ["?exhibit=earth&show=crust,moon", "earth"],
   ["?exhibit=sun", "sun"], ["?exhibit=SUN", "sun"],
   ["?exhibit=sun&show=photosphere,sun-rotation-axis", "sun"],
   ["?exhibit=solar-system", null], ["", null], ["?centre=earth", null],
   ["?exhibit=earth&encounter=escapade-earth-2026", null],
   ["?exhibit=sun&encounter=escapade-earth-2026", null],
   ["?exhibit=jupiter", null]
  ].forEach(function (c) {
    if (RV.bodyOf(c[0]) !== c[1] || RV.shown(c[0]) !== (c[1] !== null)) {
      fail("views: " + (c[0] || "a bare address") + " opens on " + RV.bodyOf(c[0]) +
           "'s views, not " + c[1] + "'s");
    }
  });
  if (RV.boxText("A<br><br>B", null, "description") !== "A<br><br>B") {
    fail("views: a box with no cut was changed");
  }
  if (!/const ROOM_VIEWS_BODY = \(EXHIBIT_ASKED === "earth" \|\| EXHIBIT_ASKED === "sun"\) &&\s*window\.RoomViews \? window\.RoomViews\.bodyOf\(window\.location\.search\) : null;/.test(page) ||
      !/const ROOM_VIEWS_ON = !!ROOM_VIEWS_BODY &&\s*window\.RoomViews\.shown\(window\.location\.search\);/.test(page) ||
      page.indexOf("if (ROOM_VIEWS_ON) { await roomViewsOpen(!!(st && st.show)); }") < 0 ||
      !/if \(ROOM_VIEWS_BODY === "sun"\) \{\s*await roomViewsOpen\(!!\(st && \(st\.show \|\| st\.centre\)\)\);/.test(page) ||
      page.indexOf('<script src="gallery/room_views.js"></script>') < 0) {
    fail("views: the page does not load room_views.js, or opens the views outside the Earth and Sun rooms");
  }
  if (/ROOM_VIEWS_PILOT\s*(&&|\)|=)/.test(page)) { fail("views: the page still reads the pilot's old switch"); }
  const opener = /function roomViewsOpen\(linkRows\) \{[\s\S]*?\n\}/.exec(page);
  if (!opener || !/if \(linkRows\) \{\s*roomViewKey = null;\s*roomViewsMount\(\);\s*return Promise\.resolve\(\);\s*\}/.test(opener[0]) ||
      !/RoomViews\.read\(ssFoldCfgText, body\)/.test(opener[0])) {
    fail("views: a shared scene is not kept, or the room's own block is not read (roomViewsOpen)");
  }
  const reads = page.split("RoomViews.read(").length - 1;
  if (reads !== 1) { fail("views: the page reads the views " + reads + " times, not once (roomViewsOpen)"); }
  // Decision D (Tony, Dec 11, his ruling of Dec 9 and 10): a view's
  // opening frames the farthest thing the step draws plus 20 percent;
  // since Build 2 (L-593, Tony, Dec 17, 20:34, "Yes"), a shell around the
  // middle one zoom tap wider, its margin set per row (sunGroupMargin).
  const framer = /function roomViewFrameR\(keys\) \{[\s\S]*?\n\}/.exec(page);
  if (!framer || !/sunGroupRadius\(i\) \* sunGroupMargin\(i\)/.test(framer[0]) ||
      !/farShell \? SHELL_FRAME_MARGIN : VIEW_FIT_MARGIN/.test(framer[0]) ||
      page.indexOf("const r = roomViewFrameR(keys) || viewCentreFrameR(centre, keys, false);") < 0) {
    fail("views: a view's opening is not framed on what the step draws plus the room's 20 percent, a shell around the middle at its own margin (roomViewFrameR)");
  }

  // Planted.
  if (earth) {
    const s0 = earth.views.steps[0];
    [{ label: "a misspelled guide key", step: Object.assign({}, s0, { guides: ["earth-sun-directoin"] }) },
     { label: "a shell key changed", step: Object.assign({}, s0, { drawn: ["crsut"] }) }
    ].forEach(function (p) {
      if (earth.unknownIn(p.step).length === 0) { fail("views planted: " + p.label + " was not caught"); }
    });
  }
  if (sun) {
    const t0 = sun.views.steps[0];
    const caught = sun.unknownIn(Object.assign({}, t0, { drawn: ["photospere"] }));
    if (caught.indexOf("shell photospere") < 0) {
      fail("views planted: a misspelt Sun key (photospere) was not caught by name");
    }
  }
  console.log("  views planted: Earth's misspelled guide key and changed shell key, and the Sun's " +
              "misspelt photospere, are each caught");
})();

console.log("");
if (failures.length) {
  console.log("FAILURES (" + failures.length + "):");
  failures.forEach(function (f) { console.log("  " + f); });
  process.exit(1);
}
console.log("Arrival: both rooms open on the right things; every shell trace " +
            "carries its key; the fallback with no arrival block is unchanged.");
