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
// Updated December 18, 2026 with Anthropic's Claude Opus 5.5 (L-558 and
// L-593, Build 3): the seven planets' three views, and the one store
// (Tony's ruling 5 of Dec 18): no scene or opening of a body serving
// views names rows; the views read once, by roomViewsOf.
// Updated December 23, 2026 with Anthropic's Claude Opus 5.6 (L-588): Earth's
// crust and the Sun's photosphere show their view's own part and do not
// grow; planted, one that grows.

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

  const surfaceOf = { earth: "crust", sun: "photosphere" };   // L-588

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
      // L-588: a surface's box does not grow. Each depth is its view's own
      // part: World's its whole text, what we see; Measured's what we
      // measure; Everything's what we infer.
      if (k === surfaceOf[slug]) {
        const bad = surfaceBad(m);
        if (bad) { fail("views: " + label + "'s " + k + bad); }
        else { console.log("  views, " + label + ": " + k + "'s box is each view's own part"); }
        if (!surfaceBad({ text: m.text, meta: Object.assign({}, m.meta, { box_parts: null }) })) {
          fail("views planted: " + label + "'s " + k + " whose box grows was not caught");
        }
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

  // L-588: the row in each room that is a surface, and what is wrong with
  // its boxes, or null.
  function surfaceBad(m) {
    const p = m.meta.box_parts || {}, t = String(m.text[0]);
    if (!p.measure || !p.infer || p.measure === t || p.infer === t || p.measure === p.infer) {
      return " does not carry a surface's Measured and Everything boxes";
    }
    return RV.boxText(t, m.meta, "description") === t && RV.boxText(t, m.meta, "figures") === p.measure &&
      RV.boxText(t, m.meta, "whole") === p.infer ? null : "'s box is not its view's own part";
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
      !/roomViews = roomViewsOf\(body\);/.test(opener[0]) ||
      !/function roomViewsOf\(body, cfg\) \{\s*return body && window\.RoomViews \? window\.RoomViews\.read\(cfg \|\| ssFoldCfgText, body\) : null;\s*\}/.test(page)) {
    fail("views: a shared scene is not kept, or the room's own block is not read (roomViewsOpen, roomViewsOf)");
  }
  // Build 3: one reader, roomViewsOf, for the rooms, a planet's line and
  // Center on alike.
  const reads = page.split("RoomViews.read(").length - 1;
  if (reads !== 1) { fail("views: the page reads the views " + reads + " times, not once (roomViewsOf)"); }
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

// ---------------------------------------------------------------------
// L-558 and L-593, Build 3: a planet's three views (the orrery's brief
// COORD_L558_build3_planet_views_brief_20261218.md; Tony's rulings 1 to 6
// of Dec 18 on its Part 1). Each of the seven planets serves a views
// block; its line (?scene=<planet>) opens on World, and Center on ticks
// World's rows. What makes this section fail, for each planet:
//   - no block, a step that does not read, or not World, Measured and
//     Everything, in that order
//   - a step naming a shell the planet does not serve (its surface, a
//     ring by its own key, "radiation_belts"), or a moon that does not
//     circle it (children), or a guide (a planet has none)
//   - a step that does not sit inside the next (shells and moons)
//   - a box that is not see, measure and infer, in that order, or a
//     surface with no Measured or Everything words (measure, about)
// and for every body that serves views outside the Earth and Sun rooms,
// the one store (Tony's ruling 5): its line's scene names no rows, and
// its opening (arrival) names no shells, no moons and no children; the
// page reading the line's rows anywhere but the World step.
// Planted: a scene naming rows (Mars), a ring Mercury does not serve and
// a moon of Saturn's under Jupiter must each be caught by name.
// L-596 (Dec 22, 2026): the Pluto system too, which has no surface. Its
// steps name no shell, and its three boxes are the parts of its own box,
// so in the surface's place it must serve the orrery's two sentences,
// measured_note and inferred_note. Planted: a crust under it, and each
// sentence dropped.
// ---------------------------------------------------------------------
(function () {
  const RV = global.RoomViews;
  console.log("");
  if (!RV) { fail("planet views: gallery/room_views.js did not attach"); return; }
  const PLANETS = ["mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune"];
  const NO_SURFACE = ["pluto_barycenter"];   // L-596
  const KEYS = ["world", "measured", "everything"];
  const BOXES = ["see", "measure", "infer"];
  const byslug = {};
  cfg.objects.forEach(function (o) { if (o && o.slug) { byslug[o.slug] = o; } });
  const scenes = ((cfg.rooms || {})["solar-system"] || {}).scenes || {};

  // What a planet may draw: its surface and the served shells with a
  // name, each ring by its own key, its radiation belts as one.
  function servedKeys(o) {
    const keys = {};
    const f = (o && o.features) || {};
    Object.keys(f).forEach(function (fk) {
      const block = f[fk];
      if (!block || typeof block !== "object") { return; }
      if (fk === "ring_system") {
        Object.keys(block).forEach(function (k) { if (block[k] && typeof block[k] === "object") { keys[k] = true; } });
      } else if (fk === "radiation_belts") {
        keys.radiation_belts = true;
      } else {
        Object.keys(block).forEach(function (k) {
          if (block[k] && typeof block[k] === "object" && typeof block[k].name === "string") { keys[k] = true; }
        });
      }
    });
    return keys;
  }
  function moonsOf(slug) {
    return cfg.objects.filter(function (o) { return o && o.center_slug === slug && o.slug !== slug; })
      .map(function (o) { return o.slug; });
  }
  // A step's names that are not the planet's: returns ["shell x", ...].
  function strangers(slug, step) {
    const keys = servedKeys(byslug[slug]), moons = moonsOf(slug), out = [];
    (step.drawn || []).forEach(function (k) { if (!keys[k]) { out.push("shell " + k); } });
    (step.children || []).forEach(function (k) { if (moons.indexOf(k) < 0) { out.push("moon " + k); } });
    (step.guides || []).forEach(function (k) { out.push("guide " + k); });
    return out;
  }
  // The one store: a scene or an opening that names rows.
  function storeBreaks(slug, scene, arrival) {
    const out = [];
    if (scene && Object.prototype.hasOwnProperty.call(scene, "drawn")) { out.push("its scene names rows"); }
    if (arrival && ((arrival.drawn || []).length || arrival.moon || arrival.children)) {
      out.push("its opening names rows");
    }
    return out;
  }
  function inside(a, b) { return (a || []).every(function (k) { return (b || []).indexOf(k) >= 0; }); }

  // L-596: what a body with no surface lacks for its Measured and
  // Everything boxes, by name; and any shell a step names.
  function noSurfaceBreaks(o, steps) {
    const out = [];
    ["measured_note", "inferred_note"].forEach(function (k) {
      if (typeof o[k] !== "string" || !o[k]) { out.push("serves no " + k); }
    });
    steps.forEach(function (s) {
      if ((s.drawn || []).length) { out.push("its " + s.key + " names a shell, " + s.drawn.join(", ")); }
    });
    return out;
  }
  const parsed = {};
  PLANETS.concat(NO_SURFACE).forEach(function (slug) {
    const views = RV.read(cfgText, slug);
    if (!views) { fail("planet views: " + slug + " serves no views block"); return; }
    parsed[slug] = views;
    views.problems.forEach(function (p) { fail("planet views: " + slug + "'s step does not read -- " + p); });
    const keys = views.steps.map(function (s) { return s.key; });
    if (keys.join() !== KEYS.join()) { fail("planet views: " + slug + "'s steps are " + keys.join(", ") + ", not " + KEYS.join(", ")); }
    views.steps.forEach(function (s, i) {
      strangers(slug, s).forEach(function (x) { fail("planet views: " + slug + "'s " + s.key + " names " + x + ", which is not the planet's"); });
      if (s.box !== BOXES[i]) { fail("planet views: " + slug + "'s " + s.key + " box is " + s.box + ", not " + BOXES[i]); }
      if (s.moon) { fail("planet views: " + slug + "'s " + s.key + " sets moon; a planet names its moons (children)"); }
      if (!Array.isArray(s.children)) { fail("planet views: " + slug + "'s " + s.key + " names no children list"); }
      const next = views.steps[i + 1];
      if (next && (!inside(s.drawn, next.drawn) || !inside(s.children, next.children))) {
        fail("planet views: " + slug + "'s " + s.key + " does not sit inside " + next.key);
      }
    });
    const surf = ["crust", "one_bar_level"].map(function (k) {
      return ((byslug[slug].features || {}).interior || {})[k];
    }).filter(Boolean)[0];
    if (NO_SURFACE.indexOf(slug) >= 0) {
      noSurfaceBreaks(byslug[slug], views.steps).forEach(function (x) { fail("planet views: " + slug + " " + x); });
    } else if (!surf || typeof surf.measure !== "string" || typeof surf.about !== "string") {
      fail("planet views: " + slug + "'s surface has no words for its Measured or Everything box (measure, about)");
    }
    const w = views.steps[0] || {};
    console.log("  planet views, " + slug + ": World draws " + (w.drawn || []).length + " shell(s) (" +
                (w.drawn || []).join(", ") + ") and " + (w.children || []).length + " moon(s)" +
                ((w.children || []).length ? " (" + w.children.join(", ") + ")" : "") +
                "; Measured adds " + ((views.steps[1] || {}).drawn || []).filter(function (k) {
                  return (w.drawn || []).indexOf(k) < 0; }).join(", ").replace(/^$/, "nothing") +
                "; boxes " + views.steps.map(function (s) { return s.box; }).join(", "));
  });

  // The one store, for every body serving views outside the two rooms.
  cfg.objects.forEach(function (o) {
    if (!o || !o.views || o.slug === "earth" || o.slug === "sun") { return; }
    const sceneOf = Object.keys(scenes).filter(function (k) {
      return scenes[k] && typeof scenes[k] === "object" && scenes[k].centre === o.slug;
    }).map(function (k) { return scenes[k]; })[0] || null;
    storeBreaks(o.slug, sceneOf, o.arrival).forEach(function (x) {
      fail("one store: " + o.slug + " serves views, and " + x + " (Tony's ruling 5 of Dec 18)");
    });
  });
  const lineApply = /function sceneLineApply\([\s\S]*?\n\}/.exec(page);
  if (!lineApply ||
      !/const world = \(sc && typeof sc\.centre === "string" && sc\.centre\)\s*\? roomViewsWorld\(sc\.centre, cfgTree\) : null;/.test(lineApply[0]) ||
      !/const drawn = world \? window\.RoomViews\.worldKeys\(world, sc\.centre\)/.test(lineApply[0]) ||
      page.indexOf("if (roomViewsLineBody) {\n        await roomViewsOpen(!!(ssScene && ssScene.linkRows));") < 0) {
    fail("one store: a planet's line does not open on its World step (sceneLineApply, roomViewsWorld), " +
         "or its views are not opened at the boot");
  }
  // L-597 (Dec 19): a visitor's Center on is told apart (visitor), so the
  // function's head carries a third argument.
  const centre = /function ssCentreOn\(k, linkTicks, visitor\) \{[\s\S]*?\n\}/.exec(page);
  if (!centre || !/\? roomViewsWorld\(key\) : null;/.test(centre[0]) ||
      !/window\.RoomViews\.worldKeys\(world, key\)/.test(centre[0])) {
    fail("one store: Center on does not tick a body's World rows (ssCentreOn, roomViewsWorld)");
  }
  console.log("  one store: every body serving views outside the Earth and Sun rooms names no rows in its " +
              "scene or its opening; its line and Center on read its World step");

  // Planted.
  const planted = [];
  if (storeBreaks("mars", { centre: "mars", drawn: ["mars", "phobos"] }, byslug.mars.arrival).indexOf("its scene names rows") < 0) {
    planted.push("Mars's scene naming rows");
  }
  if (parsed.mercury && strangers("mercury", Object.assign({}, parsed.mercury.steps[0], { drawn: ["crust", "main_ring"] }))
      .indexOf("shell main_ring") < 0) {
    planted.push("a ring Mercury does not serve (main_ring)");
  }
  if (parsed.jupiter && strangers("jupiter", Object.assign({}, parsed.jupiter.steps[0], { children: ["io", "titan"] }))
      .indexOf("moon titan") < 0) {
    planted.push("Saturn's Titan under Jupiter");
  }
  // L-596: the Pluto system, each fault in turn.
  if (parsed.pluto_barycenter) {
    const pb = byslug.pluto_barycenter, st = parsed.pluto_barycenter.steps;
    ["measured_note", "inferred_note"].forEach(function (k) {
      const without = Object.assign({}, pb); delete without[k];
      if (noSurfaceBreaks(without, st).join() !== "serves no " + k) { planted.push("the Pluto system without its " + k); }
    });
    if (noSurfaceBreaks(pb, [Object.assign({}, st[0], { drawn: ["crust"] })]).join() !== "its world names a shell, crust" ||
        strangers("pluto_barycenter", Object.assign({}, st[0], { drawn: ["crust"] })).indexOf("shell crust") < 0) {
      planted.push("a crust under the Pluto system");
    }
  }
  planted.forEach(function (p) { fail("planet views planted: " + p + " was not caught by name"); });
  console.log("  planet views planted: Mars's scene naming rows, a ring Mercury does not serve (main_ring) " +
              "and Saturn's Titan under Jupiter are each caught by name; so are a crust under the Pluto " +
              "system and each of its two sentences dropped (L-596)");
})();

console.log("");
if (failures.length) {
  console.log("FAILURES (" + failures.length + "):");
  failures.forEach(function (f) { console.log("  " + f); });
  process.exit(1);
}
console.log("Arrival: both rooms open on the right things; every shell trace " +
            "carries its key; the fallback with no arrival block is unchanged.");
