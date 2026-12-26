// gallery/encounter_story.js -- an encounter that is a story: a craft's
// arrival, played over weeks (L-529, guided encounters; BepiColombo's
// arrival at Mercury).
//
// WHAT IT IS. An encounter whose card says "story": true opens here and not
// in gallery/encounter.js, whose passes (ESCAPADE's) are as they were. Its
// package, schema encounter-story/1, is written by tools/encounter_fetch.py
// from JPL. In a pass only the bodies move. Here, at each moment, the Hill
// sphere has another size, the sodium tail points another way, and the
// path is gold where the craft was outside the sphere.
//
// WHERE EACH THING COMES FROM. Tony's design, documentation/
// DESIGN_L529_player_phone_20261225.html and the two card drawings, in the
// orrery. The card's words, and the Hill sphere's and the tail's, are the
// orrery's, read from data/objects_export.json (encounter_words); they are
// typed nowhere here. The distances, the sphere's sizes, inside or outside
// and the crossings are the package's. The dashed circles' sizes, the
// tail's measured widths, Mercury's size and its axis are exported rows the
// package copied (tools/check_encounters.py holds them to the export).
// WORDS below holds only the names on the controls and the lines about the
// drawing itself.
//
// HOW IT PLAYS. Tony's rulings of 2026-12-26: the whole story in 60
// seconds, or 40 or 90 as the visitor chooses; it zooms in by itself, with
// a button to turn that off; + and - as well. The player keeps a clock: the
// picture shown is the one for the time passed, so a slow phone skips
// pictures and still ends on time.
//
// HOW A PICTURE IS APPLIED. Straight to the traces plotly.js has drawn
// (scene._scene.traces[uid].update, then glplot.redraw), not through
// Plotly.update: measured 2026-12-26 with the processor slowed four times,
// 53 ms against about 200 ms, and the visitor's turn and zoom are kept.
// These are plotly.js 2.35.2's inner parts: A NEW VERSION OF THE LIBRARY
// NEEDS THIS CHECKED AGAIN (tools/headless/walk_encounter_story.js fails if
// the pieces stop moving). The new places are written into gd.data too, or
// the next relayout would put the pieces back. The zoom moves the camera
// and leaves the axes alone, so nothing is redrawn from scratch.
//
// Role: rendering. Domain: gallery.
//
// Written December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529).

(function (global) {
  "use strict";

  var SCHEMA = "encounter-story/1";
  var MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  var PARTS = [["see", "What we see"], ["measure", "What we measure"],
               ["infer", "What we infer"]];
  var WORDS = {
    inside: "inside", outside: "outside",
    fromCentre: function (km, centre) { return km + " from " + centre + "'s center"; },
    edge: function (km) { return "Hill sphere's edge: " + km; },
    sizes: function (big, small) {
      return "Hill sphere: largest " + big + ", smallest " + small;
    },
    play: "Play", pause: "Pause", home: "Home",
    zoomIn: "Zoom in", zoomOut: "Zoom out",
    selfZoom: function (on) { return "Zooms in by itself: " + (on ? "on" : "off"); },
    speed: "How long the story plays", seconds: function (s) { return s + " s"; },
    slider: "Date", close: "Close", story: "The story",
    hill: "Hill sphere", tail: "Sodium tail",
    burn: function (day) { return day + ": the burn"; },
    mio: function (day) { return day + ": Mio separates"; },
    loading: "Loading the encounter\u2026",
    panelWindow: function (a, b) { return "The view runs from " + a + " to " + b + "."; },
    panelPath: "The bright line is where BepiColombo has been. The faint line is where it goes next.",
    panelMio: "JPL has no path for Mio yet, so only the place where it separated is marked.",
    panelSource: function (c, centre, when) {
      return "BepiColombo's path: JPL Horizons, id " + c.horizons_id + ", around " +
        centre + "'s center, https://ssd.jpl.nasa.gov/horizons/, retrieved " + when + ".";
    },
    panelRecord: function (t) { return "JPL's record: \"" + t + "\""; },
    panelMark: "When Mio separated: ",
    sources: "Sources"
  };
  var SPEEDS = [40, 60, 90], SPEED0 = 60;
  var GOLD = "#e0b94f", PATH = "#6d8cff", CRAFT = "#8ea6ff", LINE = "#a3b8de", BALL = "#c9b8a6";

  // ---- words for figures ---------------------------------------------------

  function commas(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  // The approved design's digits: to 1,000 km, and to 100 km under 10,000.
  // The Hill sphere's row has three digits, so its size has no more.
  function kmWords(km) {
    var step = km < 10000 ? 100 : 1000;
    return commas(Math.round(km / step) * step) + " km";
  }
  function dateOf(iso) { return new Date(Math.round(Date.parse(iso) / 60000) * 60000); }
  function dayWords(iso) { var d = dateOf(iso); return MONTHS[d.getUTCMonth()] + " " + d.getUTCDate(); }
  function shortDay(iso) { var d = dateOf(iso); return MONTHS[d.getUTCMonth()].slice(0, 3) + " " + d.getUTCDate(); }
  function momentWords(iso) {
    var d = dateOf(iso);
    return dayWords(iso) + ", " + d.getUTCFullYear() + ", " + d.toISOString().slice(11, 16) + " UTC";
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function linkHtml(words, url) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(words) + "</a>";
  }

  // ---- the package ---------------------------------------------------------

  function row(pkg, name) { return ((pkg.rows || {})[name] || {}).value; }
  var NEEDS = ["MERCURY_HILL_SPHERE_SMALLEST_KM", "MERCURY_HILL_SPHERE_LARGEST_KM",
    "MERCURY_RADIUS_KM", "MERCURY_POLE_RA_J2000_DEG", "MERCURY_POLE_DEC_J2000_DEG",
    "MERCURY_SODIUM_TAIL_LONGEST_KM", "MERCURY_SODIUM_TAIL_WIDTH_KM",
    "MERCURY_SODIUM_TAIL_WIDTH_AT_KM", "MERCURY_SODIUM_TAIL_SIDE_KM"];

  function validate(pkg, words) {
    var out = [];
    if (!pkg || pkg.schema !== SCHEMA) { return ["its schema is not " + SCHEMA]; }
    var m = pkg.moments || {}, n = (m.jd_tdb || []).length, c = pkg.craft || {};
    if (n < 2) { out.push("it holds fewer than two moments"); }
    [["utc", m.utc], ["frame", m.frame], ["the craft's places", c.pos_km],
     ["the craft's distances", c.dist_km], ["inside or outside", c.outside],
     ["the Sun's places", (pkg.sun || {}).pos_km], ["the Hill sphere's sizes", pkg.hill_km]
    ].forEach(function (p) {
      if (!Array.isArray(p[1]) || p[1].length !== n) { out.push(p[0] + ": not one to a moment"); }
    });
    if (frames(pkg).length < 2) { out.push("it holds fewer than two pictures"); }
    if (!(pkg.events || []).length || !(pkg.marks || []).length) { out.push("it holds no events or no marks"); }
    NEEDS.forEach(function (k) { if (typeof row(pkg, k) !== "number") { out.push("it has no row " + k); } });
    if (!words || !words.card || !words.features || !words.features.hill_sphere ||
        !words.features.sodium_tail || !words.craft_box) {
      out.push("the orrery's words for it are not in the export");
    }
    return out;
  }
  function frames(pkg) {
    var f = (pkg.moments || {}).frame || [], out = [];
    for (var i = 0; i < f.length; i++) { if (f[i]) { out.push(i); } }
    return out;
  }
  // Hours into the story, by JPL's clock, at every moment.
  function hoursOf(pkg) {
    var j = pkg.moments.jd_tdb;
    return j.map(function (v) { return (v - j[0]) * 24; });
  }
  function eventOf(pkg, kind) {
    return pkg.events.filter(function (e) { return e.event.kind === kind; })[0];
  }
  function markOf(pkg, key) { return pkg.marks.filter(function (m) { return m.key === key; })[0]; }
  // The farthest the craft went while outside the sphere.
  function farthestOutside(pkg) {
    var best = -1, c = pkg.craft;
    c.outside.forEach(function (o, i) {
      if (o && i > eventOf(pkg, "flyby").index && (best < 0 || c.dist_km[i] > c.dist_km[best])) { best = i; }
    });
    return best;
  }

  // ---- the shapes ----------------------------------------------------------

  function norm(v) { var n = Math.hypot(v[0], v[1], v[2]); return [v[0] / n, v[1] / n, v[2] / n]; }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  // The full width at half brightness, km, at a distance behind Mercury: the
  // orrery's rule (sodium_tail_width_km), Tony's "Choice 2" of 2026-12-25:
  // the width measured at one distance, widening as the square root of it,
  // and no wider than the faint sides reach.
  function tailWidthKm(pkg, s) {
    return Math.min(row(pkg, "MERCURY_SODIUM_TAIL_WIDTH_KM") *
      Math.sqrt(s / row(pkg, "MERCURY_SODIUM_TAIL_WIDTH_AT_KM")),
      row(pkg, "MERCURY_SODIUM_TAIL_SIDE_KM"));
  }
  // The dots of the stretch near the picture: [along, across, across], km.
  // The same dots every time, so the tail swings and does not flicker. wide:
  // how many times wider than tall the picture is (1 on an upright phone),
  // so that the tail runs past the edge of a wide screen too.
  var TAIL_DOTS_UPRIGHT = 400, TAIL_DRAWN_KM = 800000;
  function tailDots(pkg, wide) {
    var TAIL_DOTS = Math.round(TAIL_DOTS_UPRIGHT * Math.pow(wide || 1, 0.7));
    var seed = 529, out = [], side = row(pkg, "MERCURY_SODIUM_TAIL_SIDE_KM");
    var reach = Math.min(TAIL_DRAWN_KM * (wide || 1), row(pkg, "MERCURY_SODIUM_TAIL_LONGEST_KM"));
    function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < TAIL_DOTS; i++) {
      var s = Math.pow((i + 1) / TAIL_DOTS, 1.4) * reach;
      var o = tailWidthKm(pkg, s) / 2.35482 * Math.sqrt(-2 * Math.log(1 - rnd()));
      if (o > side) { o = side * Math.sqrt(rnd()); }
      var a = rnd() * 2 * Math.PI;
      out.push([s, o * Math.cos(a), o * Math.sin(a)]);
    }
    return out;
  }

  // The scene's fixed parts, and at(i), what moves at moment i. ctx: kmPerAu
  // and poleBasis (the feature renderers', from the served rows), wide (tailDots).
  function build(pkg, ctx) {
    var K = ctx.kmPerAu, N = 48, NV = N / 2 + 1, unit = [], I = [], J = [], L = [], u, v;
    for (v = 0; v < NV; v++) {
      for (u = 0; u < N; u++) {
        var t = -Math.PI / 2 + Math.PI * v / (NV - 1), p = 2 * Math.PI * u / N;
        unit.push([Math.cos(t) * Math.cos(p), Math.cos(t) * Math.sin(p), Math.sin(t)]);
      }
    }
    for (v = 0; v < NV - 1; v++) {
      for (u = 0; u < N; u++) {
        var a = v * N + u, b = v * N + (u + 1) % N;
        I.push(a, b); J.push(b, b + N); L.push(a + N, a + N);
      }
    }
    function ball(km) {
      var r = km / K;
      return { x: unit.map(function (q) { return q[0] * r; }),
               y: unit.map(function (q) { return q[1] * r; }),
               z: unit.map(function (q) { return q[2] * r; }) };
    }
    // A circle in the plane of Mercury's equator, as the orrery's is.
    var basis = ctx.poleBasis(row(pkg, "MERCURY_POLE_RA_J2000_DEG"), row(pkg, "MERCURY_POLE_DEC_J2000_DEG"));
    function ring(km) {
      var o = { x: [], y: [], z: [] }, r = km / K;
      for (var i = 0; i <= 96; i++) {
        var c = Math.cos(i / 48 * Math.PI) * r, s = Math.sin(i / 48 * Math.PI) * r;
        o.x.push(basis.xb[0] * c + basis.yb[0] * s);
        o.y.push(basis.xb[1] * c + basis.yb[1] * s);
        o.z.push(basis.xb[2] * c + basis.yb[2] * s);
      }
      return o;
    }
    var wide = ctx.wide || 1, dots = tailDots(pkg, wide);
    function tail(sun) {
      var w = norm([-sun[0], -sun[1], -sun[2]]), a = norm(cross([0, 0, 1], w)), b = cross(w, a);
      var o = { x: [], y: [], z: [] };
      dots.forEach(function (q) {
        o.x.push((w[0] * q[0] + a[0] * q[1] + b[0] * q[2]) / K);
        o.y.push((w[1] * q[0] + a[1] * q[1] + b[1] * q[2]) / K);
        o.z.push((w[2] * q[0] + a[2] * q[1] + b[2] * q[2]) / K);
      });
      return o;
    }
    var c = pkg.craft, X = [], Y = [], Z = [];
    c.pos_km.forEach(function (q) { X.push(q[0] / K); Y.push(q[1] / K); Z.push(q[2] / K); });
    function gold(i) {
      var o = { x: [], y: [], z: [] };
      for (var k = 0; k <= i; k++) {
        if (c.outside[k]) { o.x.push(X[k]); o.y.push(Y[k]); o.z.push(Z[k]); }
        else if (o.x.length && o.x[o.x.length - 1] !== null) { o.x.push(null); o.y.push(null); o.z.push(null); }
      }
      if (!o.x.length) { o.x.push(null); o.y.push(null); o.z.push(null); }
      return o;
    }
    var fly = eventOf(pkg, "flyby"), burn = eventOf(pkg, "arrival"), mio = markOf(pkg, "mio");
    // Each mark appears when its moment has come. The last two sit a pixel
    // from Mercury in the wide view, so their words wait for the zoom.
    // One trace to a mark: plotly.js shrinks the words of a trace of three.
    var marks = [[fly.index, dayWords(fly.utc), false, "middle right"],
                 [burn.index, WORDS.burn(dayWords(burn.utc)), true, "middle right"],
                 [mio.index, WORDS.mio(dayWords(mio.utc.replace(" ", "T") + ":00Z")), true, "bottom center"]];
    function marksAt(i, zoom) {
      return marks.map(function (m) {
        var on = i >= m[0], k = m[0];
        return { x: [on ? X[k] : null], y: [on ? Y[k] : null], z: [on ? Z[k] : null],
                 text: [on && (!m[2] || zoom >= CLOSE_ZOOM) ? m[1] : ""] };
      });
    }
    // The moving pieces, in the traces' order (MOVING).
    function at(i, zoom) {
      var here = { x: [X[i]], y: [Y[i]], z: [Z[i]] };
      return [ball(pkg.hill_km[i]), ring(pkg.hill_km[i]),
              { x: X.slice(0, i + 1), y: Y.slice(0, i + 1), z: Z.slice(0, i + 1) },
              gold(i), tail(pkg.sun.pos_km[i]),
              { x: here.x, y: here.y, z: here.z, color: c.outside[i] ? GOLD : CRAFT },
              here].concat(marksAt(i, zoom || 1));
    }
    function line(o, color, width, more) {
      return Object.assign({ type: "scatter3d", mode: "lines", hoverinfo: "skip",
        line: Object.assign({ color: color, width: width }, more || {}) }, o);
    }
    var a0 = at(0, 1);
    var mesh = function (o, color, more) {
      return Object.assign({ type: "mesh3d", hoverinfo: "skip", i: I, j: J, k: L, color: color }, o, more || {});
    };
    var traces = [
      mesh(ball(row(pkg, "MERCURY_RADIUS_KM")), BALL, { name: "mercury" }),
      line(ring(row(pkg, "MERCURY_HILL_SPHERE_LARGEST_KM")), LINE, 2, { dash: "dash" }),
      line(ring(row(pkg, "MERCURY_HILL_SPHERE_SMALLEST_KM")), LINE, 2, { dash: "dash" }),
      line({ x: X, y: Y, z: Z }, "rgba(109,140,255,0.35)", 1),
      { type: "scatter3d", mode: "markers", hoverinfo: "skip", x: [0], y: [0], z: [0],
        marker: { size: 3, color: BALL } },
      // Its name a little under it, so the ball does not hide it close by.
      { type: "scatter3d", mode: "text", hoverinfo: "skip", x: [0], y: [0],
        z: [-1.6 * row(pkg, "MERCURY_RADIUS_KM") / K], text: [pkg.centre.name],
        textposition: "bottom center", textfont: { color: "white", size: 12 } },
      mesh(a0[0], LINE, { opacity: 0.1, name: "hill" }),
      line(a0[1], LINE, 2),
      line(a0[2], PATH, 3),
      line(a0[3], GOLD, 5),
      { type: "scatter3d", mode: "markers", hoverinfo: "skip", x: a0[4].x, y: a0[4].y, z: a0[4].z,
        marker: { size: 2.2, color: dots.map(function (q) {
          return "rgba(255,170,90," + (0.8 - q[0] / (1100000 * wide)).toFixed(3) + ")"; }) } },
      { type: "scatter3d", mode: "markers", hoverinfo: "skip", x: a0[5].x, y: a0[5].y, z: a0[5].z,
        marker: { size: 6, color: a0[5].color, line: { color: "#060a12", width: 1 } } },
      { type: "scatter3d", mode: "text", hoverinfo: "skip", x: a0[6].x, y: a0[6].y, z: a0[6].z,
        text: [c.name], textposition: "top center", textfont: { color: "white", size: 12 } }
    ].concat(marks.map(function (m) {
      return { type: "scatter3d", mode: "markers+text", hoverinfo: "skip", x: [X[m[0]]], y: [Y[m[0]]],
        z: [Z[m[0]]], text: [m[1]], textposition: m[3], textfont: { color: LINE, size: 12 },
        marker: { symbol: "circle-open", size: 4, color: LINE } };
    }));
    // The moving traces, by place, and by name for a tap and a check.
    var moving = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    return { traces: traces, moving: moving, at: at,
             named: { hill: 6, ring: 7, flown: 8, gold: 9, tail: 10, craft: 11 },
             halfAu: 2 * wide * OPEN_MARGIN * row(pkg, "MERCURY_HILL_SPHERE_LARGEST_KM") / K };
  }

  // ---- the zoom ------------------------------------------------------------

  // The opening view reaches this much past the largest Hill sphere.
  var OPEN_MARGIN = 1.1, CLOSE_ZOOM = 3, MOST_ZOOM = 30;
  // By itself, from the arrival on, the picture closes in on the far point
  // of the loop being flown, so each loop fills it; 1 is the opening view.
  function selfZoomer(pkg) {
    var h = hoursOf(pkg), d = pkg.craft.dist_km, steps = [];
    var wide = OPEN_MARGIN * row(pkg, "MERCURY_HILL_SPHERE_LARGEST_KM");
    pkg.loops.forEach(function (l) {
      var far = d[l.far], last = steps[steps.length - 1];
      if (!last || (l.whole && far < 0.95 * last.far)) { steps.push({ h: h[l.low], far: far }); }
    });
    return function (hours) {
      var v = 0, was = 0;
      steps.forEach(function (s, n) {
        var to = Math.max(0, Math.log(wide / (1.25 * s.far)));
        var x = Math.max(0, Math.min(1, n ? (hours - s.h + 7) / 14 : (hours - s.h) / 30));
        v += (to - was) * x * x * (3 - 2 * x);
        was = to;
      });
      return Math.exp(v);
    };
  }

  // ---- the boxes, the panel and the card, as HTML --------------------------

  function craftBoxHtml(pkg, words, i) {
    var c = pkg.craft, was = false;
    for (var k = 1; k <= i; k++) { if (c.outside[k]) { was = true; break; } }
    return "<h4>" + esc(c.name + ", " + (c.outside[i] ? WORDS.outside : WORDS.inside)) + "</h4>" +
      "<p>" + esc(WORDS.fromCentre(kmWords(c.dist_km[i]), pkg.centre.name)) + "</p>" +
      "<p>" + esc(WORDS.edge(kmWords(pkg.hill_km[i]))) + "</p>" +
      (was ? '<p class="enc-gold">' + esc(words.craft_box.gold) + "</p>" : "");
  }
  function featureBoxHtml(words, which) {
    var f = words.features[which];
    return "<h4>" + esc(f.title) + "</h4>" + PARTS.map(function (p) {
      return (f.box[p[0]] || []).length ? "<h5>" + p[1] + "</h5>" + f.box[p[0]].map(function (s) {
        return "<p>" + esc(s) + "</p>"; }).join("") : "";
    }).join("");
  }
  // Every approved sentence with a number for each source it rests on; the
  // numbered sources follow, each a link.
  function featurePanelHtml(f) {
    var html = "<h3>" + esc(f.title) + "</h3>";
    PARTS.forEach(function (p) {
      var list = f.panel[p[0]] || [];
      if (!list.length) { return; }
      html += "<h4>" + p[1] + "</h4><ul>" + list.map(function (s, k) {
        var refs = f.sources.map(function (q, n) {
          return (q[p[0]] || []).indexOf(k + 1) >= 0 ? linkHtml("[" + (n + 1) + "]", q.url) : "";
        }).join(" ").trim().replace(/\s+/g, " ");
        return "<li>" + esc(s) + (refs ? " " + refs : "") + "</li>";
      }).join("") + "</ul>";
    });
    return html + "<h4>" + WORDS.sources + "</h4><ol>" + f.sources.map(function (q) {
      return "<li>" + linkHtml(q.text, q.url) + "</li>"; }).join("") + "</ol>";
  }
  function panelHtml(pkg, words, title) {
    var u = pkg.moments.utc, mio = markOf(pkg, "mio"), card = words.card;
    var body = [WORDS.panelWindow(momentWords(u[0]), momentWords(u[u.length - 1])),
                WORDS.panelPath, WORDS.panelMio].map(function (s) { return "<p>" + esc(s) + "</p>"; }).join("");
    var src = esc(WORDS.panelSource(pkg.craft, pkg.centre.name, momentWords(pkg.retrieved)))
      .replace(/https:\/\/[^\s,]+/, function (a) { return linkHtml(a, a); });
    body += "<p>" + src + "</p><p>" + esc(WORDS.panelRecord(pkg.craft.trajectory)) + "</p>" +
      "<p>" + esc(WORDS.panelMark) + linkHtml(mio.source.text, mio.source.url) + "</p>";
    var lines = [card.opening].concat(card.items);
    body += "<h3>" + esc(card.title) + "</h3><ul>" + lines.map(function (s, k) {
      return "<li>" + esc(s) + " " + card.sources.map(function (q, n) {
        return q.items.indexOf(k) >= 0 ? linkHtml("[" + (n + 1) + "]", q.url) : "";
      }).join(" ").trim().replace(/\s+/g, " ") + "</li>"; }).join("") + "</ul><h4>" + WORDS.sources + "</h4><ol>" +
      card.sources.map(function (q) { return "<li>" + linkHtml(q.text, q.url) + "</li>"; }).join("") + "</ol>";
    return "<h3>" + esc(title) + "</h3>" + body +
      featurePanelHtml(words.features.hill_sphere) + featurePanelHtml(words.features.sodium_tail);
  }

  // The distance chart, from the package's own points, in the approved
  // drawing's two sizes. s: the size's places and type.
  var CHART = {
    phone: { w: 350, h: 248, top: 10, base: 234, k200: 80.2, font: 12, num: 13, r: 3.5, R: 10, tick: 5, date: 253,
             n1: [0, 22.4], l1: 47, n2: -23, l2: 14.7, n3: [-23.1, -18.6], l3: -37, n4: [-12, -41], l4: -26,
             edge: 28, y200: 95, y100: 172, dip: [121, 135, 149], arrow: [-16, 194, -9, 221], lw: [1.5, 2, 3] },
    wide: { w: 548, h: 400, top: 0, base: 372, k200: 119.7, font: 14, num: 14, r: 4.5, R: 12, tick: 6, date: 395,
            n1: [0, 28], l1: 58, n2: -27.6, l2: 18.7, n3: [-30, -24.1], l3: -49, n4: [-16, -57.8], l4: -35,
            edge: 40, y200: 138, y100: 264, dip: [202, 220, 238], arrow: [-20, 312, -9, 353], lw: [1.5, 2.25, 3.5] }
  };
  var CHART_TICKS = [[10, 15], [11, 1], [11, 15], [12, 1]];
  function chartSvg(pkg, card, size) {
    var s = CHART[size], h = hoursOf(pkg), end = h[h.length - 1], c = pkg.craft;
    var x = function (hr) { return 8 + (s.w - 16) * hr / end; };
    var y = function (km) { return s.base - (s.base - s.k200) * km / 200000; };
    var pts = function (arr, keep) {
      var d = "", pen = false;
      for (var i = 0; i < arr.length; i++) {
        if (keep && !keep(i)) { pen = false; continue; }
        d += (pen ? " " : "M") + x(h[i]).toFixed(1) + "," + y(arr[i]).toFixed(1); pen = true;
      }
      return d;
    };
    var path = function (d, color, w, more) {
      return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w +
        '" stroke-linejoin="round"' + (more || "") + "></path>";
    };
    var text = function (px, py, words, anchor, color, more) {
      return '<text x="' + px.toFixed(1) + '" y="' + py.toFixed(1) + '" fill="' + color + '" font-size="' + s.font +
        '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + (more || "") + ">" + esc(words) + "</text>";
    };
    var u = pkg.moments.utc, start = Date.parse(u[0]), year = dateOf(u[0]).getUTCFullYear();
    var light = "#e8e6e3", grid = "", out = "";
    grid += path("M8," + s.k200 + " H" + (s.w - 8) + " M8," + y(100000).toFixed(1) + " H" + (s.w - 8), "#2f3a52", 1);
    var axis = "M8," + s.base + " H" + (s.w - 8), ticks = "";
    CHART_TICKS.forEach(function (t) {
      var iso = new Date(Date.UTC(year, t[0] - 1, t[1])).toISOString();
      var px = x((Date.parse(iso) - start) / 3600000);
      axis += " M" + px.toFixed(1) + "," + s.base + " v" + s.tick;
      ticks += text(px, s.date, shortDay(iso), "middle", LINE);
    });
    out += grid + path(axis, "#5a6a8c", 1);
    out += path(pts(pkg.hill_km, function (i) { return pkg.moments.frame[i]; }), LINE, s.lw[0], ' stroke-dasharray="5 4"');
    out += path(pts(c.dist_km), PATH, s.lw[1]) + path(pts(c.dist_km, function (i) { return i && c.outside[i]; }), GOLD, s.lw[2]);
    out += path("M" + (s.w + s.arrow[0]) + "," + s.arrow[1] + " L" + (s.w + s.arrow[2]) + "," + s.arrow[3], LINE, 1);
    var four = [eventOf(pkg, "flyby").index, farthestOutside(pkg), eventOf(pkg, "arrival").index, markOf(pkg, "mio").index];
    var off = [s.n1, [0, s.n2], s.n3, s.n4];
    four.forEach(function (i, n) {
      var px = x(h[i]), py = y(c.dist_km[i]), qx = px + off[n][0], qy = py + off[n][1], col = n === 1 ? GOLD : light;
      out += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + s.r + '" fill="' + col + '"></circle>' +
        '<circle cx="' + qx.toFixed(1) + '" cy="' + qy.toFixed(1) + '" r="' + s.R + '" fill="' + col + '"></circle>' +
        text(qx, qy + 4.4, String(n + 1), "middle", "#060a12", ' font-weight="600"');
      var day = shortDay(u[i]), bold = ' font-weight="500"';
      out += n === 0 ? text(px, py + s.l1, day, "middle", light, bold)
        : n === 1 ? text(px + s.l2, qy + 4.4, day, "", light, bold)
        : n === 2 ? text(px + s.l3, qy + 4.4, day, "end", light, bold)
        : text(px + s.l4, qy + 4.4, day, "end", light, bold);
    });
    var dip = splitThree(card.chart[2]);
    dip.forEach(function (w, n) { out += text(s.w - 8, s.dip[n], w, "end", light, ' font-weight="500"'); });
    out += text(s.w - 8, s.edge, card.chart[1], "end", LINE) + text(s.w - 8, s.y200, commas(200000) + " km", "end", LINE) +
      text(8, s.y100, commas(100000) + " km", "", LINE) + ticks;
    return '<svg class="enc-chart-' + size + '" viewBox="0 ' + s.top + " " + s.w + " " + s.h + '" role="img" aria-label="' +
      esc(card.chart[0] + ". " + card.items.join(" ")) + '">' + out + "</svg>";
  }
  // A sentence on three lines, as near the same length as its words allow.
  function splitThree(s) {
    var w = s.split(" "), best = null, score = Infinity;
    for (var a = 1; a < w.length - 1; a++) {
      for (var b = a + 1; b < w.length; b++) {
        var l = [w.slice(0, a).join(" "), w.slice(a, b).join(" "), w.slice(b).join(" ")];
        var m = Math.max(l[0].length, l[1].length, l[2].length);
        if (m < score) { score = m; best = l; }
      }
    }
    return best || [s, "", ""];
  }
  function cardHtml(pkg, words) {
    var c = words.card, opening = esc(c.opening);
    c.links.forEach(function (l) { opening = opening.replace(esc(l.word), linkHtml(l.word, l.url)); });
    return '<div class="enc-card-in"><h1 id="enc-card-title">' + esc(c.title) + "</h1>" +
      '<p class="enc-card-open">' + opening + '</p><div class="enc-card-two"><div class="enc-card-chart"><div class="enc-card-small">' +
      esc(c.chart[0]) + "</div>" + chartSvg(pkg, c, "phone") + chartSvg(pkg, c, "wide") + '</div><div class="enc-card-side"><ol>' +
      c.items.map(function (s, n) {
        return "<li><b" + (n === 1 ? ' class="gold"' : "") + ">" + (n + 1) + "</b><span>" + esc(s) + "</span></li>";
      }).join("") + '</ol><div><p class="enc-card-small">' + esc(c.sources_line) + "</p>" +
      "</div></div></div>" + '<div class="enc-card-go-row"><button type="button" id="enc-card-go">' +
      esc(c.button) + "</button></div></div>";
  }

  // ---- the page ------------------------------------------------------------

  // Opens the story in host (.viz-area) with its picture in gd. ctx: Plotly,
  // kmPerAu, poleBasis, storage (localStorage or null). Resolves when the
  // picture is drawn; hands back what a walk needs.
  function open(pkg, words, ctx) {
    var doc = ctx.host.ownerDocument, gd = ctx.gd, FR = frames(pkg), H = hoursOf(pkg);
    var FH = FR.map(function (i) { return H[i]; }), END = FH[FH.length - 1], LAST = FR.length - 1;
    // How wide the picture is for its height; the scene's box and the tail
    // reach that much farther, and the camera stands that much nearer, so
    // the opening view is the same.
    var pic = gd.getBoundingClientRect(), WIDE = Math.min(4, Math.max(1, pic.width / Math.max(1, pic.height)));
    var scene = build(pkg, Object.assign({}, ctx, { wide: WIDE })), zoomFor = selfZoomer(pkg);
    var S = { f: 0, on: false, auto: true, secs: SPEED0, box: "craft", run: 0, drawn: 0 };
    var el = function (tag, id, html, cls) {
      var e = doc.createElement(tag);
      if (id) { e.id = id; } if (cls) { e.className = cls; } if (html) { e.innerHTML = html; }
      ctx.host.appendChild(e); return e;
    };
    var button = function (id, words2, label) {
      return '<button type="button" id="' + id + '"' + (label ? ' aria-label="' + esc(label) + '"' : "") + ">" +
        esc(words2) + "</button>";
    };
    var date = el("div", "enc-date");
    el("div", "enc-zoom", button("enc-zin", "+", WORDS.zoomIn) + button("enc-zout", "\u2212", WORDS.zoomOut) +
      button("enc-home", WORDS.home));
    var sizes = el("div", "enc-sizes", esc(WORDS.sizes(kmWords(row(pkg, "MERCURY_HILL_SPHERE_LARGEST_KM")),
      kmWords(row(pkg, "MERCURY_HILL_SPHERE_SMALLEST_KM")))));
    var box = el("div", "enc-box"); box.setAttribute("role", "region");
    var foot = el("div", "enc-foot",
      '<div class="enc-row enc-names">' + button("enc-n-story", WORDS.story) + button("enc-n-craft", pkg.craft.name) +
      button("enc-n-hill", WORDS.hill) + button("enc-n-tail", WORDS.tail) + "</div>" +
      '<div class="enc-row">' + button("enc-auto", "") + '<select id="enc-speed" aria-label="' + esc(WORDS.speed) + '">' +
      SPEEDS.map(function (s) { return '<option value="' + s + '"' + (s === SPEED0 ? " selected" : "") + ">" +
        WORDS.seconds(s) + "</option>"; }).join("") + "</select></div>" +
      '<div class="enc-row">' + button("enc-story-play", WORDS.play) +
      '<input type="range" id="enc-story-slider" min="0" max="' + LAST + '" step="1" value="0" aria-label="' +
      esc(WORDS.slider) + '"></div>');
    var card = el("div", "enc-card", cardHtml(pkg, words));
    card.setAttribute("role", "dialog"); card.setAttribute("aria-labelledby", "enc-card-title");
    var $ = function (id) { return doc.getElementById(id); };

    function sceneOf() { return gd._fullLayout.scene._scene; }
    // Where the camera stands now, as a zoom; the wheel moves it too.
    function zoomNow() { var e = sceneOf().getCamera().eye; return 1 / WIDE / Math.hypot(e.x, e.y, e.z); }
    function look(z) {
      var sc = sceneOf(), c = sc.getCamera(), n = Math.hypot(c.eye.x, c.eye.y, c.eye.z);
      var k = 1 / WIDE / Math.max(0.6, Math.min(MOST_ZOOM, z)) / n;
      c.eye = { x: c.eye.x * k, y: c.eye.y * k, z: c.eye.z * k };
      setCamera(c);
    }
    function setCamera(c) {
      c.center = { x: 0, y: 0, z: 0 };
      gd._fullLayout.scene.camera = c; gd.layout.scene.camera = c;
      sceneOf().setViewport(gd._fullLayout.scene); sceneOf().glplot.redraw();
      sizes.style.visibility = zoomNow() > 1.3 ? "hidden" : "visible";
    }
    var EL = 38 * Math.PI / 180;
    function homeCamera() {
      return { eye: { x: Math.cos(EL) / WIDE, y: 0, z: Math.sin(EL) / WIDE }, center: { x: 0, y: 0, z: 0 },
               up: { x: 0, y: 0, z: 1 }, projection: { type: "perspective" } };
    }
    function draw(f) {
      S.f = f; S.drawn++;
      var i = FR[f], sc = sceneOf();
      if (S.auto) { look(zoomFor(FH[f])); }
      var parts = scene.at(i, zoomNow());
      scene.moving.forEach(function (m, j) {
        var t = gd._fullData[m], d = gd.data[m], p = parts[j];
        t.x = d.x = p.x; t.y = d.y = p.y; t.z = d.z = p.z; t._length = p.x.length;
        if (p.text) { t.text = d.text = p.text; }
        if (p.color) { t.marker.color = p.color; d.marker.color = p.color; }
        sc.traces[t.uid].update(t);
      });
      sc.glplot.redraw();
      date.textContent = momentWords(pkg.moments.utc[i]);
      $("enc-story-slider").value = f;
      $("enc-story-slider").setAttribute("aria-valuetext", date.textContent);
      if (S.box === "craft") { boxFill(); }
    }
    function frameAt(h) {
      var a = 0, b = LAST;
      while (a < b) { var m = (a + b + 1) >> 1; if (FH[m] <= h + 1e-6) { a = m; } else { b = m - 1; } }
      return a;
    }
    function playLabel() { $("enc-story-play").textContent = (S.on ? "\u275A\u275A " + WORDS.pause : "\u25B6 " + WORDS.play); }
    function pause() { S.on = false; S.run++; playLabel(); }
    function play() {
      if (S.f >= LAST) { draw(0); }
      if (S.box && S.box !== "craft") { boxShow(null); }
      var me = ++S.run, t0 = global.performance.now(), h0 = FH[S.f];
      S.on = true; playLabel();
      (function tick() {
        if (me !== S.run) { return; }
        var f = frameAt(h0 + (global.performance.now() - t0) / 1000 * END / S.secs);
        if (f !== S.f) { draw(f); }
        if (f >= LAST) { pause(); return; }
        global.requestAnimationFrame(tick);
      })();
    }
    function autoSet(v) {
      S.auto = v;
      $("enc-auto").textContent = WORDS.selfZoom(v);
      $("enc-auto").setAttribute("aria-pressed", v ? "true" : "false");
    }
    function boxFill() {
      box.innerHTML = (S.box === "craft" ? craftBoxHtml(pkg, words, FR[S.f])
        : featureBoxHtml(words, S.box === "hill" ? "hill_sphere" : "sodium_tail")) +
        '<button type="button" id="enc-box-x" aria-label="' + WORDS.close + '">\u00D7</button>';
      box.className = S.box === "craft" ? (pkg.craft.outside[FR[S.f]] ? "enc-out" : "") : "enc-words";
    }
    function boxShow(which) {
      S.box = S.box === which ? null : which;
      box.style.display = S.box ? "block" : "none";
      if (S.box) { boxFill(); if (S.box !== "craft") { pause(); } }
      ["craft", "hill", "tail"].forEach(function (k) {
        $("enc-n-" + k).setAttribute("aria-pressed", S.box === k ? "true" : "false"); });
    }
    function cardShow(v) {
      card.style.display = v ? "block" : "none";
      if (v) { pause(); card.scrollTop = 0; $("enc-card-go").focus({ preventScroll: true }); }
    }
    // What a tap on the picture is on: the craft, the tail, or the sphere's
    // circle, nearest first within a finger's reach.
    function screenOf(x, y, z) {
      var sc = sceneOf(), p = sc.glplot.cameraParams, s = sc.dataScale, v = [x * s[0], y * s[1], z * s[2], 1];
      [p.model, p.view, p.projection].forEach(function (m) {
        v = [0, 1, 2, 3].map(function (r) { return m[r] * v[0] + m[4 + r] * v[1] + m[8 + r] * v[2] + m[12 + r] * v[3]; });
      });
      var b = gd.getBoundingClientRect();
      return v[3] > 0 ? [b.left + (v[0] / v[3] + 1) / 2 * b.width, b.top + (1 - v[1] / v[3]) / 2 * b.height] : null;
    }
    function near(trace, x, y) {
      var t = gd._fullData[trace], best = Infinity;
      for (var k = 0; k < t.x.length; k++) {
        if (t.x[k] === null) { continue; }
        var q = screenOf(t.x[k], t.y[k], t.z[k]);
        if (q) { best = Math.min(best, Math.hypot(q[0] - x, q[1] - y)); }
      }
      return best;
    }
    function tapped(x, y) {
      var n = scene.named;
      if (near(n.craft, x, y) < 26) { return "craft"; }
      if (near(n.tail, x, y) < 12) { return "tail"; }
      if (near(n.ring, x, y) < 16) { return "hill"; }
      return null;
    }
    var down = null;
    gd.addEventListener("pointerdown", function (e) { down = [e.clientX, e.clientY, Date.now()]; }, true);
    global.addEventListener("pointerup", function (e) {
      if (!down || !gd.contains(e.target)) { down = null; return; }
      var still = Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && Date.now() - down[2] < 600;
      down = null;
      var hit = still ? tapped(e.clientX, e.clientY) : null;
      if (hit && hit !== S.box) { boxShow(hit); }
    }, true);
    gd.addEventListener("wheel", function () { if (S.auto) { autoSet(false); } }, { passive: true, capture: true });

    // The button answers the press, as ESCAPADE's does; the click that
    // follows a press is that press, and a click alone is the keyboard's.
    var pressed = 0;
    $("enc-story-play").addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) { return; }
      pressed = Date.now(); if (S.on) { pause(); } else { play(); }
    });
    $("enc-story-play").onclick = function () {
      if (Date.now() - pressed < 3000) { pressed = 0; return; }
      if (S.on) { pause(); } else { play(); }
    };
    $("enc-story-slider").oninput = function (e) { pause(); draw(+e.target.value); };
    $("enc-speed").onchange = function (e) { S.secs = +e.target.value; if (S.on) { pause(); play(); } };
    $("enc-auto").onclick = function () { autoSet(!S.auto); look(S.auto ? zoomFor(FH[S.f]) : 1); draw(S.f); };
    $("enc-zin").onclick = function () { autoSet(false); look(zoomNow() * 1.6); draw(S.f); };
    $("enc-zout").onclick = function () { autoSet(false); look(zoomNow() / 1.6); draw(S.f); };
    $("enc-home").onclick = function () { autoSet(false); setCamera(homeCamera()); draw(S.f); };
    $("enc-n-story").onclick = function () { cardShow(true); };
    ["craft", "hill", "tail"].forEach(function (k) { $("enc-n-" + k).onclick = function () { boxShow(k); }; });
    box.addEventListener("click", function (e) { if (e.target.id === "enc-box-x") { boxShow(S.box); } });
    var seenKey = "enc-card-seen:" + pkg.id, seen = null;
    try { seen = ctx.storage && ctx.storage.getItem(seenKey); } catch (err) { seen = null; }
    $("enc-card-go").onclick = function () {
      try { if (ctx.storage) { ctx.storage.setItem(seenKey, "1"); } } catch (err) { /* private browsing */ }
      cardShow(false);
      if (ctx.onView) { ctx.onView(); }
    };
    autoSet(true); playLabel(); cardShow(!seen);

    var R = scene.halfAu, ax = { visible: false, range: [-R, R], autorange: false };
    var axis = function () { return Object.assign({}, ax, { range: [-R, R] }); };
    return ctx.Plotly.newPlot(gd, scene.traces, {
      showlegend: false, margin: { l: 0, r: 0, t: 0, b: 0 }, paper_bgcolor: "#060a12",
      scene: { xaxis: axis(), yaxis: axis(), zaxis: axis(), aspectmode: "manual",
               aspectratio: { x: 1, y: 1, z: 1 }, hovermode: false, camera: homeCamera() }
    }, { responsive: true, displayModeBar: false }).then(function () {
      S.box = null; boxShow("craft"); draw(0);
      if (seen && ctx.onView) { ctx.onView(); }
      return { state: S, draw: draw, play: play, pause: pause, zoomNow: zoomNow, last: LAST,
               frameIndex: function (f) { return FR[f]; }, screenOf: screenOf, scene: scene, wide: WIDE };
    });
  }

  global.EncounterStory = {
    SCHEMA: SCHEMA, WORDS: WORDS, SPEEDS: SPEEDS, SPEED0: SPEED0,
    validate: validate, frames: frames, build: build, tailWidthKm: tailWidthKm, tailDots: tailDots,
    selfZoomer: selfZoomer, craftBoxHtml: craftBoxHtml, featureBoxHtml: featureBoxHtml,
    panelHtml: panelHtml, cardHtml: cardHtml, chartSvg: chartSvg, farthestOutside: farthestOutside,
    kmWords: kmWords, momentWords: momentWords, open: open
  };
})(typeof window !== "undefined" ? window : globalThis);
