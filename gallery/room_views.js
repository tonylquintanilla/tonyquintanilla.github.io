// gallery/room_views.js -- a room's three views (L-578): Earth's, since
// Dec 11, 2026 for every visitor, and the Sun's, since the lobby build's
// second push of the same day.
//
// WHAT IT IS. Tony's rulings of December 9, 2026 (the orrery's design
// record DESIGN_L578_rooms_in_the_tree_20261208.md, its section "A room's
// three views", and the brief BRIEF_L578_earth_views_pilot_20261209.md,
// its survey approved with option A for the Measured box): a room can be
// seen three ways, World, Measured and Everything, and one control moves
// between them. Each step changes what is drawn and how far a tapped
// feature's text box goes. The pilot put them in the real Earth room,
// behind ?exhibit=earth&views=pilot only; Tony's phone look of Dec 10
// passed it ("looks right"), and his ruling of that day ("connect the
// three views to the earth room", the lobby brief's amendment B) puts
// them on every ?exhibit=earth from Dec 11 (shown). The Sun's three views
// (Tony's rulings of Dec 11, 10:10 to 10:29, BRIEF_L578_sun_views_20261211.md:
// what we can see, what we can measure, what we infer of the Sun's own
// structure) are on every ?exhibit=sun (bodyOf). Elsewhere nothing here is
// read.
//
// WHAT A STEP IS. Served, never typed: the room's `views` block in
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
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's first push: asked, the pilot's ?views=pilot, is replaced
// by shown, every Earth room address; the old parameter changes nothing).
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's second push: bodyOf names the room whose views an address
// opens, Earth's or the Sun's; shown is true for both).
// Updated December 18, 2026 with Anthropic's Claude Opus 5.5 (L-558 and
// L-593, Build 3; the orrery's brief
// COORD_L558_build3_planet_views_brief_20261218.md and Tony's rulings of
// Dec 18 on its Part 1): the seven planets serve views too, read on their
// front-page lines (?scene=<planet>), not by bodyOf, which stays the two
// rooms' address rule. A step may name its moons by slug (`children`,
// Saturn's nine of twelve, Neptune's five of six); with none, `moon` says
// whether the Moon is drawn, as Earth's do. Three more box depths, for a
// row that serves a surface's three parts: see (the box as built: name,
// what we see, the radius line), measure (the name and what we measure)
// and infer (the name and what we infer), each the renderers' own text
// (meta.box_parts); a row without them keeps its whole box. worldKeys
// names a step's rows by the keys a shared link gives them, the one way
// a planet's line and Center on read what World draws.
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597, after
// Tony's phone look; his rulings of Dec 19, 18:10 to 23:18): a box too
// tall for the small phone (375 x 667) shows its SHORT box, chosen whole
// sentences, while the i panel keeps every word. shortOf picks the row's
// served numbers for the box a view shows (meta.box_short, by the step's
// box depth; with no view pressed, the row's own text: "see" for a
// surface, "whole" for any other row), and shorten keeps those bullets of
// the box as GalleryTextBox.bullets wrote it. The numbers live beside the
// words they count (the orrery's surface_box(), the served config, or
// the page's own code for words it builds), never a second copy.
// Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-596, the
// Pluto system's three views): a body with no surface may carry its OWN
// box in the three parts (meta.box_parts with a `see`, built by the page's
// bodyBoxParts). hasOwnParts tells such a row; boxText gives its World box
// as it does the other two, and shortOf keeps its short numbers for the
// box shown with no view pressed. A surface's row reads as before.
// Updated December 23, 2026 with Anthropic's Claude Opus 5.6 (L-588): in
// Earth's and the Sun's rooms, whose steps grow the box, a row that carries
// a surface's parts reads the step's own part (depthOf): Earth's crust and
// the Sun's photosphere. Every other row there grows as before.

(function (global) {
  "use strict";

  // The depths in order, shallow to deep: Earth's and the Sun's first
  // three; then a surface's three parts (Build 3), each a whole box of its
  // own, not a cut of the next.
  var BOXES = ["description", "figures", "whole", "see", "measure", "infer"];
  var STEP_FIELDS = ["key", "label", "drawn", "guides", "moon", "grid", "box"];
  // Build 3: a member a step may carry besides, the moons it draws by slug.
  var STEP_OPTIONAL = ["children"];

  // The rooms that serve views, by the address's exhibit key; the served
  // block is read from the body of the same slug.
  var ROOMS = ["earth", "sun"];

  // Whose views does this address open on? "earth" on every Earth room
  // address (?exhibit=earth, any case, with or without the pilot's old
  // ?views=pilot), "sun" on every ?exhibit=sun; null for an encounter's
  // address, the Solar System room's and any other.
  function bodyOf(search) {
    var s = String(search || "");
    var p = new URLSearchParams(s.charAt(0) === "?" ? s.slice(1) : s);
    if (p.has("encounter")) { return null; }
    var ex = String(p.get("exhibit") || "").toLowerCase();
    return ROOMS.indexOf(ex) >= 0 ? ex : null;
  }

  // Does this address open on the views?
  function shown(search) { return bodyOf(search) !== null; }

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
      if ("children" in s && !isStringList(s.children)) { bad.push("children"); }
      if (bad.length) {
        out.problems.push("step " + n + ": " + bad.join(", "));
        return;
      }
      var step = { key: s.key, label: s.label, drawn: s.drawn.slice(),
                   guides: s.guides.slice(), moon: s.moon, grid: s.grid,
                   box: s.box };
      if ("children" in s) { step.children = s.children.slice(); }
      out.steps.push(step);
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
  // .rowKey, so a view names a guide exactly as a shared link does). A
  // body circling the room's own (isMoon) is drawn if the step names it in
  // `children`; a step with no `children` draws the Moon by `moon`.
  function draws(step, row, keyOf) {
    if (!step || !row) { return null; }
    if (row.isMoon) {
      return Array.isArray(step.children) ? step.children.indexOf(row.key) >= 0 : !!step.moon;
    }
    if (typeof row.shellKey === "string" && row.shellKey) {
      return step.drawn.indexOf(row.shellKey) >= 0;
    }
    var k = keyOf ? keyOf(row.key, null) : row.key;
    return step.guides.indexOf(k) >= 0;
  }

  // L-596: does this trace's box_parts hold a World box of its own (see)?
  // A surface's do not: its whole text is what we see. A body's own box
  // (the Pluto system's) does, and its whole text is the box shown with no
  // view pressed. The test is the parts the row carries, not which body.
  function hasOwnParts(meta) {
    var p = meta && typeof meta === "object" ? meta.box_parts : null;
    return !!(p && typeof p === "object" && typeof p.see === "string" && p.see);
  }

  // L-588: the depth a step's box asks of this row. In Earth's and the Sun's
  // rooms a step's box grows (description, figures, whole). A row that
  // carries a surface's parts reads the step's own part instead, as a
  // planet's surface does: what we see, what we measure, what we infer.
  // The test is the parts the row carries, never which body it is; a body's
  // own box in three parts (hasOwnParts) is not a surface.
  var PART_OF = { description: "see", figures: "measure", whole: "infer" };
  function depthOf(meta, box) {
    var surface = meta && typeof meta === "object" && meta.box_parts &&
      typeof meta.box_parts === "object" && !hasOwnParts(meta);
    return (surface && PART_OF[box]) || box;
  }

  // The text a tapped feature's box shows in this step: the trace's own
  // text, cut at the served depth by the renderers' marks (meta.box_cut,
  // feature_renderers.js markBox). Nothing is rewritten: a cut ends where
  // a part of the text ends, and its trailing breaks are dropped. A trace
  // with no marks (a guide, the Moon, Earth's own row) shows its whole box.
  function boxText(text, meta, box) {
    var t = String(text == null ? "" : text);
    if (!meta || typeof meta !== "object") { return t; }
    box = depthOf(meta, box);
    // L-596: a body's own box in three parts (the Pluto system's, which
    // has no surface): each view's box is its own, World's too.
    if (hasOwnParts(meta) && typeof meta.box_parts[box] === "string" && meta.box_parts[box]) {
      return meta.box_parts[box];
    }
    if (box === "whole" || box === "see") { return t; }
    // Build 3: a surface's Measured and Everything boxes, built whole by
    // the renderers (feature_renderers.js, box_parts); a row with none
    // keeps its whole box.
    if (box === "measure" || box === "infer") {
      var parts = meta.box_parts;
      return (parts && typeof parts[box] === "string" && parts[box]) ? parts[box] : t;
    }
    var cut = meta.box_cut;
    if (!cut || typeof cut !== "object") { return t; }
    var at = box === "description" ? cut.description
      : box === "figures" ? cut.figures : null;
    if (typeof at !== "number" || !(at > 0) || at >= t.length) { return t; }
    return t.slice(0, at).replace(/(\s|<br>|<br soft>)+$/, "");
  }

  // Build 3: the rows a step draws around `body`, by the keys a shared
  // link gives them (gallery/scene_address.js): the body itself, each
  // shell as "<body>.<shell key>", each guide by its own key, and the
  // moons, by `children` or, with none, the Moon where `moon` is true.
  // The one store a planet's line opens on and Center on ticks (Tony's
  // ruling 5 of Dec 18 on Build 3's Part 1).
  function worldKeys(step, body) {
    if (!step || !body) { return []; }
    var out = [body];
    function add(k) { if (out.indexOf(k) < 0) { out.push(k); } }
    step.drawn.forEach(function (k) { add(body + "." + k); });
    step.guides.forEach(add);
    if (Array.isArray(step.children)) { step.children.forEach(add); }
    else if (step.moon) { add("moon"); }
    return out;
  }

  // L-597: is this a short box's numbers, {depth: [1, 3, ...]}? Each depth
  // one of BOXES; each list sentence numbers counted from 1, rising, none
  // twice, at least one.
  function isShort(s) {
    if (!s || typeof s !== "object" || Array.isArray(s)) { return false; }
    var keys = Object.keys(s);
    if (!keys.length) { return false; }
    return keys.every(function (k) {
      var v = s[k];
      if (BOXES.indexOf(k) < 0 || !Array.isArray(v) || !v.length) { return false; }
      for (var i = 0; i < v.length; i++) {
        if (typeof v[i] !== "number" || v[i] !== Math.floor(v[i]) || v[i] < 1 ||
            (i > 0 && v[i] <= v[i - 1])) { return false; }
      }
      return true;
    });
  }

  // L-597: the short box a shown box takes, or null for the box as it is.
  // meta: the trace's (box_short; box_numbering where some of the box's
  // bullets are not the counted sentences; box_cut). box: the depth of
  // the step pressed, or null with no view pressed. text: the trace's own
  // text (the whole box); shown: the text the box shows (boxText).
  // The numbers for the box's depth are used; where the row serves none
  // for that depth and the box shows its whole text (a ticked row a view
  // does not cut: Earth's axis in World, a moon at a planet's depth), the
  // numbers of the row's own box: "see" for a surface, "whole" for any
  // other row. A surface's World box ("see") counts its description's
  // sentences as the cut at box_cut.description gives them; the radius
  // lines after them are always shown.
  function shortOf(meta, box, text, shown) {
    if (!meta || typeof meta !== "object" || !isShort(meta.box_short)) { return null; }
    // L-596: a body's own box in three parts serves its short box under
    // "whole", as every body's; only a surface's is its World box.
    var own = (meta.box_parts && typeof meta.box_parts === "object" && !hasOwnParts(meta))
      ? "see" : "whole";
    var d = depthOf(meta, box) || own;
    if (!meta.box_short[d] && (shown === undefined || shown === text)) { d = own; }
    var keep = meta.box_short[d];
    if (!keep) { return null; }
    var num = (meta.box_numbering && Array.isArray(meta.box_numbering[d]))
      ? meta.box_numbering[d] : null;
    if (!num && d === "see" && typeof text === "string" && meta.box_cut &&
        typeof meta.box_cut.description === "number" && global.GalleryTextBox) {
      var head = text.slice(0, meta.box_cut.description);
      var n = global.GalleryTextBox.bullets(head).split("<br>").length - 1;
      num = [];
      for (var i = 1; i <= n; i++) { num.push(i); }
    }
    return { depth: d, keep: keep.slice(), numbering: num };
  }

  // L-597: the box's bullets (GalleryTextBox.bullets: the title, then one
  // bullet to a line, joined by <br>) with only the short box's kept. A
  // bullet's number is its place after the title, counted from 1, unless
  // a numbering is given: then numbering[i] is the sentence the bullet at
  // place i + 1 is, 0 for a line the page builds that is always shown (a
  // surface's radius line, a held moon's sentence), and a bullet past
  // the numbering's end is always shown.
  function shorten(html, short) {
    if (!short || typeof html !== "string" || !html) { return html; }
    var lines = html.split("<br>");
    var out = [lines[0]];
    for (var i = 1; i < lines.length; i++) {
      var n = short.numbering
        ? (i - 1 < short.numbering.length ? short.numbering[i - 1] : 0) : i;
      if (n === 0 || short.keep.indexOf(n) >= 0) { out.push(lines[i]); }
    }
    return out.join("<br>");
  }

  global.RoomViews = {
    BOXES: BOXES, STEP_FIELDS: STEP_FIELDS, STEP_OPTIONAL: STEP_OPTIONAL, ROOMS: ROOMS,
    bodyOf: bodyOf, shown: shown, read: read, stepOf: stepOf, draws: draws, boxText: boxText,
    hasOwnParts: hasOwnParts,
    worldKeys: worldKeys, isShort: isShort, shortOf: shortOf, shorten: shorten
  };

})(typeof window !== "undefined" ? window : globalThis);
