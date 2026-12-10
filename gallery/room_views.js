// gallery/room_views.js -- a room's three views, the pilot (L-578).
//
// WHAT IT IS. Tony's rulings of December 9, 2026 (the orrery's design
// record DESIGN_L578_rooms_in_the_tree_20261208.md, its section "A room's
// three views", and the brief BRIEF_L578_earth_views_pilot_20261209.md,
// its survey approved with option A for the Measured box): a room can be
// seen three ways, World, Measured and Everything, and one control moves
// between them. Each step changes what is drawn and how far a tapped
// feature's text box goes. The pilot puts them in the real Earth room,
// behind ?exhibit=earth&views=pilot only; without that link nothing here
// is read and the room is unchanged.
//
// WHAT A STEP IS. Served, never typed: Earth's `views` block in
// data/objects_config.json, written by tools/store_writer.py (add_views).
// Each step names the shells it draws by key, as an arrival block does;
// the guides the page builds by the key a shared link gives their rows
// (gallery/scene_address.js, rowKey); whether the Moon is drawn; whether
// the grid is shown; and the box's depth: description (the name and the
// description), figures (and the lines printing the numbers) or whole.
//
// WHY ITS OWN FILE. Tony's ruling of 2026-09-18 (L-338): logic that needs
// no browser lives in its own file, so a check reaches it as a file
// (documentation/smoke_arrival.js, the views section). Pure: no page
// elements and no Plotly.
//
// Written December 9, 2026 with Anthropic's Claude Opus 5.5.

(function (global) {
  "use strict";

  var BOXES = ["description", "figures", "whole"];
  var STEP_FIELDS = ["key", "label", "drawn", "guides", "moon", "grid", "box"];

  // Is the pilot asked for? ?views=pilot, in any room address.
  function asked(search) {
    var s = String(search || "");
    var p = new URLSearchParams(s.charAt(0) === "?" ? s.slice(1) : s);
    return p.get("views") === "pilot";
  }

  function isStringList(v) {
    return Array.isArray(v) && v.every(function (x) { return typeof x === "string"; });
  }

  // The served steps for one body, or null with no block. problems names
  // every step that cannot be read; such a step is left out, never guessed.
  function read(cfgText, slug) {
    var cfg = null;
    try { cfg = typeof cfgText === "string" ? JSON.parse(cfgText) : cfgText; }
    catch (e) { return null; }
    var objs = (cfg && Array.isArray(cfg.objects)) ? cfg.objects : [];
    var entry = null;
    for (var i = 0; i < objs.length; i++) {
      if (objs[i] && objs[i].slug === slug) { entry = objs[i]; }
    }
    var views = entry ? entry.views : null;
    if (!views || !Array.isArray(views.steps)) { return null; }
    var out = { steps: [], problems: [] };
    views.steps.forEach(function (s, n) {
      var bad = [];
      if (!s || typeof s !== "object") { bad.push("not an object"); s = {}; }
      STEP_FIELDS.forEach(function (f) { if (!(f in s)) { bad.push("no " + f); } });
      if (typeof s.key !== "string" || !s.key) { bad.push("key"); }
      if (typeof s.label !== "string" || !s.label) { bad.push("label"); }
      if (!isStringList(s.drawn)) { bad.push("drawn"); }
      if (!isStringList(s.guides)) { bad.push("guides"); }
      if (typeof s.moon !== "boolean") { bad.push("moon"); }
      if (typeof s.grid !== "boolean") { bad.push("grid"); }
      if (BOXES.indexOf(s.box) < 0) { bad.push("box"); }
      if (bad.length) {
        out.problems.push("step " + n + ": " + bad.join(", "));
        return;
      }
      out.steps.push({ key: s.key, label: s.label, drawn: s.drawn.slice(),
                       guides: s.guides.slice(), moon: s.moon, grid: s.grid,
                       box: s.box });
    });
    return out;
  }

  function stepOf(views, key) {
    var steps = (views && views.steps) || [];
    for (var i = 0; i < steps.length; i++) { if (steps[i].key === key) { return steps[i]; } }
    return null;
  }

  // Does the step draw this row? row: {key, shellKey, isMoon}. shellKey is
  // the served shell key the renderers stamped (meta.shell_key); a row
  // with none is a guide, matched by its address key (keyOf: SceneAddress
  // .rowKey, so a view names a guide exactly as a shared link does).
  function draws(step, row, keyOf) {
    if (!step || !row) { return null; }
    if (row.isMoon) { return !!step.moon; }
    if (typeof row.shellKey === "string" && row.shellKey) {
      return step.drawn.indexOf(row.shellKey) >= 0;
    }
    var k = keyOf ? keyOf(row.key, null) : row.key;
    return step.guides.indexOf(k) >= 0;
  }

  // The text a tapped feature's box shows in this step: the trace's own
  // text, cut at the served depth by the renderers' marks (meta.box_cut,
  // feature_renderers.js markBox). Nothing is rewritten: a cut ends where
  // a part of the text ends, and its trailing breaks are dropped. A trace
  // with no marks (a guide, the Moon, Earth's own row) shows its whole box.
  function boxText(text, meta, box) {
    var t = String(text == null ? "" : text);
    if (box === "whole" || !meta || typeof meta !== "object") { return t; }
    var cut = meta.box_cut;
    if (!cut || typeof cut !== "object") { return t; }
    var at = box === "description" ? cut.description
      : box === "figures" ? cut.figures : null;
    if (typeof at !== "number" || !(at > 0) || at >= t.length) { return t; }
    return t.slice(0, at).replace(/(\s|<br>|<br soft>)+$/, "");
  }

  global.RoomViews = {
    BOXES: BOXES, STEP_FIELDS: STEP_FIELDS,
    asked: asked, read: read, stepOf: stepOf, draws: draws, boxText: boxText
  };

})(typeof window !== "undefined" ? window : globalThis);
