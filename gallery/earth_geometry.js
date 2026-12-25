/*
 * earth_geometry.js -- Earth exhibit geometry that is DERIVED, not served.
 *
 * feature_renderers.js draws what the served entry carries (shells, belts,
 * rings). This module draws the four things the Earth room needs that no
 * served row describes on its own, each computed from served inputs the
 * page already holds:
 *
 *   1. Rotation axis and equator ring   from the served IAU pole (orientation)
 *   2. Direction to the Sun             from Earth's heliocentric osculating
 *                                       elements in the served cache (JPL
 *                                       Horizons), propagated to the epoch
 *   3. Terminator (day-night line)      a great circle on the crust
 *                                       perpendicular to the Sun direction;
 *                                       its hover marker sits on the circle.
 *                                       The subsolar point is a dot on the
 *                                       Sun line where it leaves the crust.
 *                                       Geometry only; no lighting model.
 *   4. The Moon's trusted arc           the piece of the Moon's orbit inside
 *                                       the served trust window, propagated
 *                                       by the assembler's own Kepler code
 *                                       (the page's Python driver hands the
 *                                       points over; nothing is re-derived
 *                                       here)
 *
 * The scene is ONE epoch. Every hover below says so where it matters: the
 * terminator is frozen, the axis implies a rotation the scene does not
 * show, the Sun direction is for the date in the title.
 *
 * Provenance. No number is typed here. The pole and the planet radius are
 * read from the served rows (value / unit / source / orrery_constant); the
 * Sun direction and the arc come from Horizons elements through the
 * assembler; the frame's angle is the served frame row the renderers hold
 * (setFrameConstants in feature_renderers.js, since patch D7), reached
 * through GalleryFeatures._poleBasis so it is not re-declared; and the
 * axis hover's rotation period is the served rotation_period row. Colours, widths
 * and point counts are the DECLARED zone (style, no source expected); the
 * axis gold and the Sun-direction yellow match the orrery
 * (planet_visualization_utilities.py _AXIS_COLOR,
 * shared_utilities.py create_sun_direction_indicator).
 *
 * Interface: EarthGeometry.build(opts) -> { traces: [...], warnings: [...] }
 * Every trace follows the single-info-marker pattern: geometry carries
 * hoverinfo "skip"; one cross marker per group carries the hover text and
 * the legendgroup, so the drawer gets one row per thing.
 *
 * Added September 2026 with Anthropic's Claude Opus 5 (L-291 step 3).
 * Updated September 10, 2026 with Anthropic's Claude Opus 5 (L-320: the
 * terminator's info marker steps along its circle, off the z axis, by
 * GalleryFeatures.infoMarkerOffsetDeg).
 * Updated September 15, 2026 with Anthropic's Claude Opus 5 (L-318 round
 * 4: the four hovers written here break inside a sentence only with
 * GalleryFeatures.SOFT_BR, so the phone's label can rejoin the sentence).
 * Updated September 25, 2026 with Anthropic's Claude Opus 5.5 (L-322
 * Stage D, patch D7: the room draws Earth's pole of date as the cache
 * builder served it, for the axis, the equator, the geostationary ring
 * and the belts alike, with the frame's axis as a stated fallback; the
 * axis hover prints the served tilt at its served count with its date,
 * and no longer derives one from the frame's angle).
 * Updated September 26, 2026 with Anthropic's Claude Opus 5.5 (L-322
 * Stage D, gallery patch 3: the axis hover states Earth's sidereal
 * rotation period from the served row at its served count, and says the
 * turning is not animated because nothing on the crust marks a longitude
 * to watch it by; the sense of rotation is credited to the IAU working
 * group's definition and its statement that Earth's rotation is direct,
 * with the pole's source beside it, since the report gives no Earth
 * rotation angle of its own).
 * Updated October 6, 2026 with Anthropic's Claude Opus 5.5 (L-379: the
 * axis hover measured on the live scene was 21 lines against a limit of
 * 17. Three were empty, from a doubled break before the tail; the tilt
 * sentence is broken into three lines rather than four; and the empty
 * line before the curved arrows is gone. No word changed. Tony's
 * approval, 2026-10-06.)
 * Updated October 6, 2026 with Anthropic's Claude Opus 5.5 (L-421: what
 * the axis, Sun line, terminator and Moon arc hovers say about nature is
 * served on Earth's orientation block as `words`, each with its source,
 * and printed as given; the pole of date's provenance prints from the
 * cache builder's served record. The sense of rotation now cites the
 * 2019 correction and the Almanac glossary. No word a visitor reads
 * changed. Later the same day, from Tony's phone: each guide's info
 * marker carries its served link, which the panel now shows.)
 * Updated October 14, 2026 with Anthropic's Claude Opus 5.5 (L-431, build
 * 3: the Sun Direction's hover states Earth's orbital period, the
 * orrery's, served on Earth's entry as "period" and printed by
 * SolarSystemFigures.periodLine at its served figure count, after the
 * Earth-Sun distance. With no period served the line is left out and the
 * room says so.)
 * Updated October 17, 2026 with Anthropic's Claude Opus 5.5 (L-451, Tony's
 * ruling: the axis hover's two sentences about nature that were typed
 * here are served, words unchanged -- the tilt's as orientation.words
 * entry tilt_of_date, the rotation period's as that row's hover_line --
 * and only their numbers and date are filled here.)
 * Updated October 20, 2026 with Anthropic's Claude Opus 5.5 (L-456: the
 * axis's, the Sun direction's, the terminator's and the Moon arc's
 * citations also ride as a list, meta.source_items, so the i panel
 * prints them one to a line with their addresses as links. The joined
 * meta.source is unchanged.)
 * Updated October 24, 2026 with Anthropic's Claude Opus 5.5 (L-481: every
 * source line naming JPL Horizons carries its address, HORIZONS_URL, which
 * the i panel makes a link; Tony, 2026-10-24.)
 * Updated October 26, 2026 with Anthropic's Claude Opus 5.5 (L-494: the
 * four hovers end with no pointer sentence, as every hover now does.)
 * Updated November 6, 2026 with Anthropic's Claude Opus 5.5 (L-513, the
 * Moon's standards: the Moon's marker carries its text box -- the
 * orrery's words, its distance from Earth to the digits the larger of its
 * drift and JPL's published accuracy earns, a sentence saying which, and
 * its period around Earth -- and its panel the link and the two sources,
 * from payload.moon (moonBox). The orbit's cross names the orbit and its
 * centre. Before this the Moon's two boxes printed only the assembler's
 * position line.)
 * Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597:
 * the axis box's short box, its sentence numbers beside the words built
 * here, meta.box_short.)
 * Updated December 20, 2026 with Anthropic's Claude Opus 5.5 (L-597, the
 * buffer of two lines: the Sun line's and the terminator's short boxes,
 * the Sun line's numbered by kind, meta.box_numbering.)
 * Updated December 24, 2026 with Anthropic's Claude Opus 5.6 (L-600: US
 * spelling, "center", in the Sun line's hover.)
 * Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515 step
 * 2a, one drawer: the assembler's centre marker is kept, first, as Earth's
 * fixed row, its box and panel the orrery's name, description and link
 * from payload.earth (earthBox); until then it was dropped.)
 * Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515, Tony's
 * phone look at part 2: the Sun line and its cross carry meta.sun_line --
 * the direction, the centre and the crust -- so the page can draw the
 * line about 10 percent past the farthest shell or orbit drawn, growing
 * and shrinking with the ticks. Its hover says so.)
 * Updated November 10, 2026 with Anthropic's Claude Opus 5.5 (L-515 step
 * 2b, part 1, by L-514 ruling 4: the Moon's marker is marked label_target,
 * so Go To on the Moon's row opens the Moon's own box, not its orbit's
 * short label.)
 * Updated November 21, 2026 with Anthropic's Claude Opus 5.5 (L-541, the
 * rooms' clock, the least change: the Moon's box reads the payload's
 * moment_tdb_jd, the minute on JPL's clock; the Sun line's elements date
 * and the Moon's arc say they are on JPL's clock, TDB. The rest waits for
 * L-509's talk.)
 */
(function (global) {
  "use strict";

  // L-481: JPL Horizons' address, read live on 2026-10-24 (the page titled
  // "Horizons System"); a source line naming Horizons carries it.
  var HORIZONS_URL = "https://ssd.jpl.nasa.gov/horizons/";
  // The Moon's elements, as a source line. One home since L-513: the
  // trusted arc's panel and the Moon's own panel print the same words.
  var MOON_ELEMENTS_SOURCE = "JPL Horizons (" + HORIZONS_URL + ") osculating " +
    "elements for the Moon about Earth, served in coverage_index.json with " +
    "its measured trust window (two-body rate check against Horizons, " +
    "gallery-cache-builder).";

  var AXIS_COLOR = "rgb(255, 209, 102)";     // orrery _AXIS_COLOR, warm gold
  var SUN_COLOR = "yellow";                  // orrery sun direction indicator
  var TERMINATOR_COLOR = "rgb(255, 255, 255)";
  var SUBSOLAR_COLOR = "rgb(255, 230, 120)";
  var CIRCLE_POINTS = 181;

  function warnInto(list) { return function (m) { list.push(m); }; }

  function isNum(v) { return typeof v === "number" && isFinite(v); }

  // Julian date -> calendar date, to the hour, on the clock the Julian date
  // is on (L-541: the Moon's arc is dated on JPL's clock, and says so). JD
  // 2440587.5 is the Unix epoch (1970-01-01T00:00Z).
  function jdToDate(jd) {
    var d = new Date((jd - 2440587.5) * 86400000);
    return d.toISOString().slice(0, 13).replace("T", " ") + ":00";
  }
  function isDict(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  function norm(v) {
    var n = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    return n > 0 ? [v[0] / n, v[1] / n, v[2] / n] : null;
  }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

  function kmAndAu(kmPerAu, au) {
    var km = au * kmPerAu;
    return km.toLocaleString("en-US", { maximumFractionDigits: 0 }) + " km (" +
           au.toPrecision(3) + " AU)";
  }

  // Wrap on word boundaries at 70 columns (the hover convention). The
  // breaks are soft (L-318 round 4). Nothing in this file calls wrap() at
  // the time of writing; it is kept in step with wrapHover all the same.
  function wrap(text) {
    var words = String(text).split(" "), lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      if (cur && (cur.length + 1 + words[i].length) > 70) { lines.push(cur); cur = words[i]; }
      else { cur = cur ? cur + " " + words[i] : words[i]; }
    }
    if (cur) lines.push(cur);
    return lines.join(SB);
  }

  // A circle of radius r about `center`, in the plane spanned by unit
  // vectors u and v (both perpendicular to the plane normal).
  function circle(center, u, v, r, n) {
    var xs = [], ys = [], zs = [];
    for (var k = 0; k < n; k++) {
      var a = 2 * Math.PI * k / (n - 1);
      var c = Math.cos(a) * r, s = Math.sin(a) * r;
      xs.push(center[0] + u[0] * c + v[0] * s);
      ys.push(center[1] + u[1] * c + v[1] * s);
      zs.push(center[2] + u[2] * c + v[2] * s);
    }
    return { x: xs, y: ys, z: zs };
  }

  function lineTrace(pts, name, color, width, group, extra) {
    var t = {
      type: "scatter3d", mode: "lines",
      x: pts.x, y: pts.y, z: pts.z,
      line: { color: color, width: width },
      name: name, legendgroup: group,
      hoverinfo: "skip", showlegend: true
    };
    if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k)) t[k] = extra[k]; } }
    return t;
  }

  /*
   * The same closing line every hover in the scene ends with, read from
   * GalleryFeatures so the words exist once (L-231 follow-up, 2026-09-15).
   * If the renderers are not loaded this is empty rather than wrong, and
   * the hover budget suite's "every hover points at the i panel" leg fails,
   * which is the right way round.
   */
  // The soft break (L-318 round 4), read from the renderers so the token
  // exists once. Without them it falls back to a hard break: the desktop
  // box is unchanged either way, and the phone's label merely wraps as it
  // did before.
  var SB = (global.GalleryFeatures && global.GalleryFeatures.SOFT_BR) || "<br>";

  // A sentence wrapped with soft breaks at the renderers' hover width, so
  // the phone's label can rejoin it (L-318 round 4).
  function wrapSB(text, width) {
    var words = String(text).split(" ");
    var lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      if (cur && (cur + " " + words[i]).length > width) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = cur ? cur + " " + words[i] : words[i];
      }
    }
    if (cur) lines.push(cur);
    return lines.join(SB);
  }

  function tail() {
    var GFx = global.GalleryFeatures;
    // L-494 (2026-10-26): HOVER_TAIL is empty since the first-visit note
    // took its place, and an empty tail adds no breaks.
    return (GFx && typeof GFx.HOVER_TAIL === "string" && GFx.HOVER_TAIL)
      ? "<br><br>" + GFx.HOVER_TAIL : "";
  }

  function infoMarker(p, color, text, group, extra) {
    var t = {
      type: "scatter3d", mode: "markers",
      x: [p[0]], y: [p[1]], z: [p[2]],
      marker: { size: 8, color: color, opacity: 1.0, symbol: "cross",
                line: { color: "red", width: 2 } },
      name: "", legendgroup: group,
      text: [text], customdata: [group],
      hovertemplate: "%{text}<extra></extra>",
      hoverlabel: { font: { size: 11 } },
      showlegend: false
    };
    if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k)) t[k] = extra[k]; } }
    return t;
  }

  /*
   * opts:
   *   bodyName        "Earth"
   *   center          [x, y, z] AU (the scene origin for a centered scene)
   *   kmPerAu         from GalleryFeatures._KM_PER_AU
   *   poleBasis       GalleryFeatures._poleBasis
   *   pole            { ra: {value, unit:"deg"}, dec: {...}, source, orrery_constant }
 *   rotationPeriod  the served rotation_period row {value, unit:"hours",
 *                     figures, source}, or null
   *   planetRadius    { value, unit:"km", source, orrery_constant }
   *   crustRadiusAu   the drawn crust radius (1 R_earth) in AU
   *   halfRangeAu     arrival half-range; the axis and Sun line are sized from it
   *   epochIso        the scene's epoch, for the hovers
   *   sun             { dir: [x,y,z] unit vector Earth->Sun, distAu, elementsEpochJd,
   *                     source } or null
   *   moonArc         { x:[], y:[], z:[], windowDays (HALF-width, the served
   *                     trust.window_days), color, legendgroup, tolerance_deg }
   *                     or null
   *   words           the served orientation block's `words` (L-421): each
   *                     guide's hover sentences and their source
   */
  function build(opts) {
    var warnings = [];
    var warn = warnInto(warnings);
    var traces = [];
    var name = opts.bodyName || "Earth";
    // L-421 (2026-10-06): what a guide's hover says about nature is served
    // on Earth's orientation block as `words`, with its source, and
    // printed here as given (interactive-exhibit 1.13). A missing entry is
    // warned about and prints nothing; nothing typed stands in for it.
    var words = isDict(opts.words) ? opts.words : {};
    function guideWords(key, vals) {
      var w = words[key];
      return global.GalleryFeatures._servedHover(
        isDict(w) ? w.hover : null, vals || {},
        name + "/orientation/words/" + key, warn);
    }
    // A guide's link, its entry's served info_url (L-421): the panel shows
    // it as the shells' links are shown. None served prints no link, and
    // the panel says so.
    // L-451: text carried on from the last line of already-wrapped words,
    // wrapped as hover prose, so a sentence that was typed after them
    // keeps the lines it had.
    function onLastLine(wrapped, text) {
      var cut = Math.max(wrapped.lastIndexOf(SB) >= 0
                           ? wrapped.lastIndexOf(SB) + SB.length : 0,
                         wrapped.lastIndexOf("<br>") >= 0
                           ? wrapped.lastIndexOf("<br>") + 4 : 0);
      var last = wrapped.slice(cut);
      return wrapped.slice(0, cut) +
        global.GalleryFeatures._wrapHover(last ? last + " " + text : text);
    }
    function guideLink(key) {
      var w = words[key];
      return (isDict(w) && typeof w.info_url === "string" && w.info_url)
        ? w.info_url : null;
    }
    function guideSource(key) {
      var w = words[key];
      return (isDict(w) && typeof w.source === "string" && w.source)
        ? w.source : "not served";
    }
    var c = opts.center || [0, 0, 0];
    var K = opts.kmPerAu;
    var rCrust = opts.crustRadiusAu;
    var half = opts.halfRangeAu;

    if (!isNum(K) || !isNum(rCrust) || !(rCrust > 0)) {
      warn(name + "/geometry: no crust radius or km-per-AU -- nothing derived");
      return { traces: traces, warnings: warnings };
    }
    if (!isNum(half) || !(half > 0)) { half = rCrust * 1.5; }

    // --- 1. Rotation axis and equator ------------------------------------
    var basis = null;
    var pole = opts.pole || {};
    if (typeof opts.poleBasis === "function" && pole.ra && pole.dec &&
        pole.ra.unit === "deg" && pole.dec.unit === "deg" &&
        isNum(pole.ra.value) && isNum(pole.dec.value)) {
      basis = opts.poleBasis(pole.ra.value, pole.dec.value);
      if (!basis) {
        warn(name + "/orientation: the frame angle is not served -- axis, " +
             "equator and geostationary tilt not drawn");
      }
    } else {
      warn(name + "/orientation: pole not served as {ra, dec} in degrees -- " +
           "axis, equator and geostationary tilt not drawn");
    }
    if (basis) {
      var zb = basis.zb, xb = basis.xb, yb = basis.yb;
      var axisHalf = Math.min(half * 0.85, rCrust * 3.0);   // orrery: 3 R_earth for Earth
      var axis = {
        x: [c[0] - zb[0] * axisHalf, c[0] + zb[0] * axisHalf],
        y: [c[1] - zb[1] * axisHalf, c[1] + zb[1] * axisHalf],
        z: [c[2] - zb[2] * axisHalf, c[2] + zb[2] * axisHalf]
      };
      var gAxis = name + ": Rotation Axis and Equator";
      traces.push(lineTrace(axis, gAxis, AXIS_COLOR, 4, gAxis));
      var eq = circle(c, xb, yb, rCrust * 1.002, CIRCLE_POINTS);
      traces.push(lineTrace(eq, gAxis, AXIS_COLOR, 2, gAxis, { showlegend: false }));
      // Spin-direction arcs at BOTH poles, the orrery's construction
      // (planet_visualization_utilities.py build_rotation_axis_traces):
      // one circulation in 3-space, v = omega x r, so both arcs follow the
      // one angular-velocity vector and read as mirror images from
      // opposite ends -- which is how one rigid rotation looks. Earth's
      // sense is prograde (counter-clockwise seen from above the north
      // pole): the right-hand rule about the served pole, with the sign
      // from IAU WGCCRE (Archinal et al. 2018), whose prime-meridian angle
      // W for Earth increases with time. 270-degree sweep, radius 0.28 of
      // the axis half-length, cone head at the end, as the orrery draws.
      var arcR = 0.28 * axisHalf, sweep = 1.5 * Math.PI, nArc = 60;
      var tangent = [
        -Math.sin(sweep) * xb[0] + Math.cos(sweep) * yb[0],
        -Math.sin(sweep) * xb[1] + Math.cos(sweep) * yb[1],
        -Math.sin(sweep) * xb[2] + Math.cos(sweep) * yb[2]
      ];
      for (var tipSign = 1; tipSign >= -1; tipSign -= 2) {
        var at = [c[0] + tipSign * zb[0] * axisHalf, c[1] + tipSign * zb[1] * axisHalf, c[2] + tipSign * zb[2] * axisHalf];
        var ax = [], ay = [], az = [];
        for (var k = 0; k < nArc; k++) {
          var th = sweep * k / (nArc - 1);
          var cs = Math.cos(th) * arcR, sn = Math.sin(th) * arcR;
          ax.push(at[0] + xb[0] * cs + yb[0] * sn);
          ay.push(at[1] + xb[1] * cs + yb[1] * sn);
          az.push(at[2] + xb[2] * cs + yb[2] * sn);
        }
        traces.push(lineTrace({ x: ax, y: ay, z: az }, gAxis, AXIS_COLOR, 4, gAxis, { showlegend: false }));
        traces.push({
          type: "cone",
          x: [ax[nArc - 1]], y: [ay[nArc - 1]], z: [az[nArc - 1]],
          u: [tangent[0]], v: [tangent[1]], w: [tangent[2]],
          sizemode: "absolute", sizeref: arcR * 0.5, anchor: "tail",
          showscale: false, colorscale: [[0, AXIS_COLOR], [1, AXIS_COLOR]],
          name: gAxis, legendgroup: gAxis, showlegend: false, hoverinfo: "skip"
        });
      }
      // L-322 Stage D, patch D7: the tilt is the cache builder's, served
      // with the pole of date it rests on. The page prints it at its
      // served figure count and does not compute it. With no pole of date
      // served, the axis drawn is the frame's own and no tilt is printed.
      var tip = [c[0] + zb[0] * axisHalf, c[1] + zb[1] * axisHalf, c[2] + zb[2] * axisHalf];
      var tiltLines;
      var tl = pole.tilt;
      if (pole.ofDate && tl && tl.unit === "deg" && isNum(tl.value) &&
          typeof tl.figures === "number") {
        // L-451 (2026-10-17): the sentence is served, as the words entry
        // tilt_of_date; the tilt and its date are filled here.
        var tw = words.tilt_of_date;
        var tiltSaid = global.GalleryFeatures._servedSentence(
          isDict(tw) ? tw.hover : null,
          { tilt: global.GalleryFeatures._fmtServed(tl.value, tl.figures),
            date: pole.ofDate },
          name + "/orientation/words/tilt_of_date", warn);
        tiltLines = (tiltSaid === null ? "" :
                     global.GalleryFeatures._wrapHover(tiltSaid) + "<br>") +
          guideWords("tilt") + "<br>";
      } else if (pole.ofDate) {
        tiltLines = "Tilt: not served for " + pole.ofDate + ".<br>";
      } else {
        tiltLines = "Tilt: not shown. No pole of date was served, so the" + SB +
          "axis drawn is the frame's, Earth's average pole of the year 2000.<br>";
      }
      // L-322 Stage D, gallery patch 3: the sidereal period, from the served
      // row at its served count. Without it the sentence says none is
      // served rather than printing a remembered number.
      var period = null;
      var rp = opts.rotationPeriod;
      if (rp && rp.unit === "hours" && isNum(rp.value) &&
          typeof rp.figures === "number") {
        period = rp;
      } else if (rp) {
        warn(name + "/orientation/rotation_period: not served in hours with " +
             "a figure count -- no period stated");
      }
      // L-451 (2026-10-17): the period's sentence is the row's served
      // hover_line; the period is filled here. The sentence about the
      // picture after it is the page's own.
      var periodSaid = period ? global.GalleryFeatures._servedSentence(
        period.hover_line,
        { value: global.GalleryFeatures._fmtServed(period.value, period.figures) },
        name + "/orientation/rotation_period/hover_line", warn) : null;
      var periodLines = (period
        ? (periodSaid === null ? "" : periodSaid + " ") +
          "The turning is not animated, because nothing on the crust marks" +
          " a longitude to watch it by."
        : "The turning is not animated, and no rotation period is served.");
      var hAxis = "<b>" + gAxis + "</b><br><br>" +
        "North pole up the gold line; the ring is the equator on the crust.<br>" +
        tiltLines +
        "Axis drawn to " + kmAndAu(K, axisHalf) + " -- a drawing length.<br>" +
        // The period sentence follows on the served sentence's last line,
        // as it did when both were typed, so the hover keeps its 17 lines.
        onLastLine(guideWords("sense"), periodLines) +
        tail();
      traces.push(infoMarker(tip, AXIS_COLOR, hAxis, gAxis, { meta: {
        info_url: guideLink("sense"),
        source: guideSource("sense") +
          " Precession and nutation: " + guideSource("tilt") +
          " Pole: " + (pole.source || "pole source not served") +
          (period ? " Period: " + (period.source || "source not served") : ""),
        // L-456 (2026-10-20): the same citations, one to a line in the
        // i panel (gallery/source_list.js).
        source_items: [
          { label: null, text: guideSource("sense") },
          { label: "Precession and nutation", text: guideSource("tilt") },
          { label: "Pole", text: pole.source || "pole source not served" }
        ].concat(period ? [{ label: "Period",
                             text: period.source || "source not served" }] : []),
        detail: pole.orrery_constant ? "Store: " + pole.orrery_constant : null,
        // L-597 (Tony's rulings of Dec 19: every box fits the small phone;
        // a short box is chosen sentences, stored as numbers beside the
        // words; this box's words are built here, so its numbers are too):
        // the short box keeps sentences 1 (the pole), 2 (the tilt), 3 (the
        // pole of date), 4 (the drawing length, kept by his "Yes" of 22:57)
        // and 6 (the period); 5 (the arrows' sense) and 7 (not animated)
        // stay in the i panel, 7 moved there so the box keeps to 21 lines.
        box_short: { whole: [1, 2, 3, 4, 6] }
      } }));
    }

    // --- 2. Direction to the Sun -----------------------------------------
    var sunDir = null;
    if (opts.sun && Array.isArray(opts.sun.dir)) {
      sunDir = norm(opts.sun.dir);
      if (!sunDir) { warn(name + "/sun: zero-length Sun vector -- not drawn"); }
    } else {
      warn(name + "/sun: no Sun direction supplied by the driver -- Sun line and terminator not drawn");
    }
    if (sunDir) {
      var len = half * 0.92;
      var gSun = name + ": Sun Direction";
      // From Earth's CENTRE out through the crust (Tony, Mode 5
      // 2026-09-09): the line then passes through the middle of the
      // terminator circle, which is what ties the two together on screen.
      var sunLine = {
        x: [c[0], c[0] + sunDir[0] * len],
        y: [c[1], c[1] + sunDir[1] * len],
        z: [c[2], c[2] + sunDir[2] * len]
      };
      // L-515 (Tony's phone look of 2026-11-07): the page sets the line's
      // length, about 10 percent past the farthest shell or orbit drawn,
      // and again whenever a row is ticked or unticked (sunLineFit in
      // interactive.html). The line and its cross carry what it needs:
      // the unit direction, the centre and the crust, the length to use
      // when nothing else is drawn. The length here is only the first.
      var sunLineMeta = { dir: sunDir.slice(), centre: c.slice(), crust: rCrust };
      traces.push(lineTrace(sunLine, gSun, SUN_COLOR, 3, gSun,
                            { meta: { sun_line: sunLineMeta } }));
      // The subsolar point: where the line pierces the crust. A dot in
      // the Sun group, hover skipped; the Sun hover names it.
      var sub = [c[0] + sunDir[0] * rCrust * 1.003, c[1] + sunDir[1] * rCrust * 1.003, c[2] + sunDir[2] * rCrust * 1.003];
      traces.push({
        type: "scatter3d", mode: "markers",
        x: [sub[0]], y: [sub[1]], z: [sub[2]],
        marker: { size: 6, color: SUBSOLAR_COLOR, opacity: 1.0 },
        name: gSun, legendgroup: gSun, hoverinfo: "skip", showlegend: false
      });
      var tipS = [c[0] + sunDir[0] * len, c[1] + sunDir[1] * len, c[2] + sunDir[2] * len];
      // L-431 build 3: Earth's orbital period, as the orrery serves it.
      var orbitLines = "";
      var periodSentences = 0;
      var SSF = global.SolarSystemFigures;
      if (opts.earthPeriod !== undefined && opts.earthPeriod !== null) {
        var per = SSF ? SSF.periodLine(opts.earthPeriod)
                      : { line: null, warning: "gallery/solar_system_figures.js " +
                                               "is not loaded, so no period is stated" };
        if (per.line) {
          orbitLines = wrapSB(per.line, 70) + "<br>";
          // L-597: how many bullets the period makes in the box.
          periodSentences = global.GalleryTextBox
            ? global.GalleryTextBox.bullets("x<br>" + per.line).split("<br>").length - 1 : 1;
        }
        else if (per.warning) { warn(name + "/period: " + per.warning); }
      } else {
        warn(name + "/period: no orbital period served for Earth -- none stated");
      }
      var hSun = "<b>" + gSun + "</b><br><br>" +
        "Toward the Sun at " + (opts.epochIso || "the scene epoch") + ", from Earth's center.<br>" +
        guideWords("subsolar") + "<br>" +
        (isNum(opts.sun.distAu)
          ? "Earth-Sun distance: " + kmAndAu(K, opts.sun.distAu) + "<br>" : "") +
        orbitLines +
        "Line drawn a little past the farthest shell or orbit shown; the Sun is far beyond it." +
        tail();
      traces.push(infoMarker(tipS, SUN_COLOR, hSun, gSun, { meta: {
        sun_line: sunLineMeta,
        info_url: guideLink("subsolar"),
        source: "Direction from Earth's heliocentric osculating elements in the served cache, JPL Horizons (" + HORIZONS_URL + ")" +
          (isNum(opts.sun.elementsEpochJd) ? " (elements at JD " + opts.sun.elementsEpochJd.toFixed(1) + " on JPL's clock, TDB)" : "") +
          ", propagated to the epoch by the assembler's Kepler solver (render_orbits.py)." +
          " The subsolar point: " + guideSource("subsolar"),
        source_items: [
          { label: null, text: "Direction from Earth's heliocentric osculating elements in the served cache, JPL Horizons (" + HORIZONS_URL + ")" +
            (isNum(opts.sun.elementsEpochJd) ? " (elements at JD " + opts.sun.elementsEpochJd.toFixed(1) + " on JPL's clock, TDB)" : "") +
            ", propagated to the epoch by the assembler's Kepler solver (render_orbits.py)." },
          { label: "The subsolar point", text: guideSource("subsolar") }
        ],
        // L-597 (Tony's approval of Dec 20 of the cuts for the nine lines'
        // rows over 19 lines): the short box keeps the direction (1), the
        // subsolar point (2), the distance (3) and the drawing length (5);
        // the period's sentences (4) are in the i panel, as Earth's own
        // row's. Numbered by kind, so the period's sentence count is free.
        box_short: { whole: [1, 2, 3, 5] },
        box_numbering: { whole: [1, 2].concat(isNum(opts.sun.distAu) ? [3] : [],
          Array.apply(null, Array(periodSentences)).map(function () { return 4; }), [5]) }
      } }));

      // --- 3. Terminator -------------------------------------------------
      // Great circle on the crust whose plane is perpendicular to the Sun
      // direction. Any two unit vectors perpendicular to sunDir span it;
      // pick one from the frame's z, then complete the pair.
      var ref = Math.abs(sunDir[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      var u = norm(cross(sunDir, ref));
      var v = norm(cross(sunDir, u));
      var gTerm = name + ": Terminator (day-night line)";
      var term = circle(c, u, v, rCrust * 1.003, CIRCLE_POINTS);
      traces.push(lineTrace(term, gTerm, TERMINATOR_COLOR, 3, gTerm));
      // The info marker sits ON the circle, at its highest point, so the
      // hover and the line it describes cannot come apart on screen
      // (Tony, Mode 5 2026-09-09: the subsolar marker read as detached).
      var topI = 0;
      for (var ti = 1; ti < term.z.length; ti++) { if (term.z[ti] > term.z[topI]) topI = ti; }
      // L-320 (Tony, 2026-09-10): the highest point sits on the z axis
      // whenever the Sun lies near the ecliptic, where the axis line runs
      // through it. Step along the drawn circle by the renderer's marker
      // offset, to the nearest drawn point, so it leaves the axis and stays
      // ON the line. Missing offset means the load order broke; say so.
      var offDeg = global.GalleryFeatures && global.GalleryFeatures.infoMarkerOffsetDeg;
      if (typeof offDeg !== "number") {
        throw new Error("earth_geometry.js: GalleryFeatures.infoMarkerOffsetDeg is missing");
      }
      var stepPts = Math.round(offDeg / (360 / (CIRCLE_POINTS - 1)));
      var markI = (topI + stepPts) % (CIRCLE_POINTS - 1);
      var onCircle = [term.x[markI], term.y[markI], term.z[markI]];
      var hTerm = "<b>" + gTerm + "</b><br><br>" +
        guideWords("terminator",
                   { epoch: opts.epochIso || "the scene epoch" }) +
        "<br><br>" +
        tail();
      traces.push(infoMarker(onCircle, TERMINATOR_COLOR, hTerm, gTerm, { meta: {
        info_url: guideLink("terminator"),
        source: "The Sun direction above, and the crust radius " +
          (opts.planetRadius && opts.planetRadius.source
            ? "(" + opts.planetRadius.source + ")" : "as served") + "." +
          " " + guideSource("terminator"),
        source_items: [
          { label: null, text: "The Sun direction above, and the crust radius " +
            (opts.planetRadius && opts.planetRadius.source
              ? "(" + opts.planetRadius.source + ")" : "as served") + "." },
          { label: null, text: guideSource("terminator") }
        ],
        // L-597 (Tony's approval of Dec 20): the short box keeps sentences
        // 1, 3, 4 and 5 of the served words; 2, the Sun direction and the
        // subsolar point, is the Sun Direction row's own and stays in the
        // i panel.
        box_short: { whole: [1, 3, 4, 5] }
      } }));
    }

    // --- 4. The Moon's trusted arc -----------------------------------------
    var arc = opts.moonArc;
    if (arc && Array.isArray(arc.x) && arc.x.length > 1) {
      var gMoon = arc.legendgroup || "moon";
      var arcTrace = lineTrace({ x: arc.x, y: arc.y, z: arc.z },
                               "Moon trusted arc", arc.color || "rgb(200, 200, 200)",
                               6, gMoon, { showlegend: false });
      traces.push(arcTrace);
      var mid = Math.floor(arc.x.length / 2);
      var pm = [arc.x[mid], arc.y[mid], arc.z[mid]];
      var hArc = "<b>Moon: trusted arc of the orbit</b><br><br>" +
        "The brighter arc is the part of the Moon's orbit where this page's" + SB +
        "propagation is trusted" +
        (isNum(arc.tolerance_deg) ? " to within " + arc.tolerance_deg + " deg" : "") +
        (isNum(arc.windowDays) ? ": " + arc.windowDays.toFixed(2) + " days either side of the" + SB + "elements' epoch" : "") +
        ".<br>" +
        (isNum(arc.startJd) && isNum(arc.endJd)
          ? "The arc runs from " + jdToDate(arc.startJd) + " to " + jdToDate(arc.endJd) + " (JPL's clock, TDB).<br>" : "") +
        "There is no longer span to choose: this scene is one epoch, and the" + SB +
        "arc is the stretch of orbit the served elements are trusted for.<br>" +
        guideWords("moon_arc") + "<br><br>" +
        tail();
      traces.push(infoMarker(pm, arc.color || "rgb(200, 200, 200)", hArc, gMoon, { meta: {
        info_url: guideLink("moon_arc"),
        source: MOON_ELEMENTS_SOURCE + " The drift outside the arc: " + guideSource("moon_arc"),
        source_items: [
          { label: null, text: MOON_ELEMENTS_SOURCE },
          { label: "The drift outside the arc", text: guideSource("moon_arc") }
        ]
      } }));
    } else if (arc) {
      warn("moon/trusted arc: fewer than two points supplied -- arc not drawn");
    }

    return { traces: traces, warnings: warnings };
  }

  /*
   * composeScene(payload, ctx) -- everything the Earth room draws, in order.
   *
   * payload is what the page's Python driver returns: {figure, features,
   * warnings, sun, moonArc, moment_tdb_jd}. L-541: moment_tdb_jd is the
   * minute drawn on JPL's clock (TDB), the resolver's; the hovers' date is
   * ctx.epochIso, the date line's, on UTC. ctx is {GF: GalleryFeatures,
   * halfRangeAu, epochIso}. Returns {traces, warnings, absent}.
   *
   * ARRIVAL IS NOW DECIDED BY THE PAGE, NOT HERE (Tony's ruling,
   * 2026-09-17, L-334): a room opens on the surface shell plus the frame
   * elements, with the Moon unticked. The served "arrival" block in
   * data/objects_config.json names the shells drawn, and
   * GalleryArrival.applyArrival, in gallery/arrival.js, applies it to
   * the traces this function returns. So the crust alone is lit, and
   * the terminator,
   * which this function still hides, is switched back on by the page as
   * a frame element. What follows is the DEFAULT this function sets,
   * which is what a visitor gets only if no arrival block is served.
   *
   * The default (Tony's design round, L-291, 2026-09-06/08): eight
   * shells lit -- the five interior, the two atmosphere, LEO -- plus the
   * axis with the equator and the Sun direction. Everything else is a
   * drawer row, unselected. The renderers already send anything larger
   * than the frame to the drawer; this function does the same for the
   * Moon group (the orbit at 60 Earth radii would otherwise set the frame
   * and make Earth a dot) and for the terminator, which is a choice, not
   * a size. The assembler's own "scene centre" marker is dropped: the
   * crust IS the centre here and a lone dot inside the core would be a
   * drawer row for nothing.
   *
   * `absent` names the served groups the renderers reported having no
   * renderer for, so the drawer can SAY they are not yet drawn instead
   * of omitting them silently (the magnetosphere until L-305).
   */
  /* L-421: the pole of date's provenance, from the served record. A field
     the record lacks prints as "not served". Since 2026-10-29 every date
     it prints says UTC (Tony's phone look of 2026-10-28, 23:39): the
     pole's date is the cache builder's UTC day, asked of JPL in UT, and
     the moment it was retrieved is printed to the minute in UTC, as the
     served ISO stamp ("+00:00") is. */
  function utcMinute(iso) {
    var m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})[^+Z]*(\+00:00|Z)$/.exec(String(iso));
    return m ? m[1] + " " + m[2] + " UTC" : String(iso);
  }
  function poleOfDateSource(pod) {
    function f(block, key) {
      return (isDict(block) && block[key] !== undefined && block[key] !== null)
        ? String(block[key]) : "not served";
    }
    var got = (isDict(pod.pole_source) && pod.pole_source.retrieved)
      ? utcMinute(pod.pole_source.retrieved) : "not served";
    var ps = pod.pole_source, os = pod.orbit_source;
    return "JPL Horizons (" + HORIZONS_URL + "), served by the gallery cache builder for " +
      (pod.date ? pod.date + " UTC" : "the scene's date") +
      ": the pole is observer quantity " +
      f(ps, "quantity") + " for target " + f(ps, "query_target") +
      ", seen from " + f(ps, "observer") + ", retrieved " +
      got + ". The tilt is " +
      ((pod.tilt && typeof pod.tilt.derived === "string")
        ? pod.tilt.derived : "not described") +
      "; that orbit is target " + f(os, "query_target") + " about " +
      f(os, "center") + ", in the " + f(os, "refplane") + " plane.";
  }

  /* L-515 step 2a (one drawer), 2026-11-07: Earth's fixed row's text box
     and panel words. earth is the driver's payload.earth: the orrery's
     name, description and info_url, copied into the config by the objects
     mirror, as the Moon's are. Its name and description in the box, both
     in the panel with the link. Returns {name, lines, meta, warnings};
     with nothing served the row still reads "Earth" and says why in the
     room's notes. */
  function earthBox(earth) {
    if (!isDict(earth)) {
      return { name: "Earth", lines: ["Earth"], meta: {},
               warnings: ["earth: no text box words served by the driver"] };
    }
    var name = (typeof earth.name === "string" && earth.name) ? earth.name : "Earth";
    var lines = [name], meta = {}, warnings = [];
    if (typeof earth.description === "string" && earth.description) {
      lines.push(wrapSB(earth.description, 60));
      meta.about = earth.description;
    } else {
      warnings.push("earth: no description served");
    }
    if (typeof earth.info_url === "string" && earth.info_url) {
      meta.info_url = earth.info_url;
    } else {
      warnings.push("earth: no info link served");
    }
    return { name: name, lines: lines, meta: meta, warnings: warnings };
  }

  /* L-513 (the Moon's standards), 2026-11-06: the Moon's text box and
     panel words. moon is the driver's payload.moon: the orrery's name,
     description, info_url and period, copied into the config by the
     objects mirror; the config's position_accuracy (the orrery's DE430
     Moon row, by the constants mirror); and the served trust rate. pos is the Moon's marker, in AU from Earth.
     The distance prints by the Solar System room's rule, the larger of
     the drift and JPL's published accuracy, never finer than whole
     kilometres (SolarSystemFigures.distanceLine); the period in that
     room's sentence (periodLine). The sentence on accuracy follows the
     orrery's words for the Moon (position_accuracy._distance_sentence,
     "JPL's published accuracy for the Moon's orbit around Earth"), saying
     which error set the digits. Returns {lines, meta, warnings}; lines is
     null when the Moon is not served. */
  function moonBox(moon, pos, epochJd, kmPerAu, centreName) {
    var SSF = global.SolarSystemFigures;
    var warnings = [];
    if (!isDict(moon)) {
      return { lines: null, meta: null,
               warnings: ["moon: no text box words served by the driver"] };
    }
    var name = (typeof moon.name === "string" && moon.name) ? moon.name : "Moon";
    var lines = [name];
    var meta = {};
    if (typeof moon.description === "string" && moon.description) {
      lines.push(wrapSB(moon.description, 60));
      meta.about = moon.description;
    } else {
      warnings.push("moon: no description served");
    }
    if (typeof moon.info_url === "string" && moon.info_url) {
      meta.info_url = moon.info_url;
    } else {
      warnings.push("moon: no info link served");
    }
    if (!SSF) {
      warnings.push("moon: solar_system_figures.js is not loaded, so no " +
                    "distance or period is shown");
      return { lines: lines, meta: meta, warnings: warnings };
    }
    var dist = SSF.distanceLine({ x: pos[0], y: pos[1], z: pos[2] },
                                moon.trust, epochJd, moon.accuracy, kmPerAu,
                                null, centreName);
    if (dist.line) {
      lines.push(dist.line + ".");
      var orbit = "the " + name + "'s orbit around " + centreName;
      if (dist.note) {
        lines.push(wrapSB(dist.note, 60));
      } else if (dist.governs === "drift") {
        lines.push(wrapSB("This distance is rounded to how far this page's " +
          "working-out from JPL's orbit may have drifted by the minute " +
          "shown. JPL's published accuracy for " + orbit + " is finer.", 60));
      } else if (dist.governs === "whole kilometres") {
        lines.push(wrapSB("This distance is shown to the whole kilometer. " +
          "JPL's published accuracy for " + orbit + " is finer.", 60));
      } else {
        lines.push(wrapSB("This distance is rounded to JPL's published " +
          "accuracy for " + orbit + ".", 60));
      }
      if (dist.accuracyWhy) { warnings.push("moon: " + dist.accuracyWhy); }
    } else {
      warnings.push("moon: no distance shown -- " + dist.why);
    }
    var per = SSF.periodLine(moon.period);
    if (per.line) {
      lines.push(wrapSB(per.line, 60));
    } else if (per.warning) {
      warnings.push("moon: " + per.warning);
    } else {
      warnings.push("moon: no period served");
    }
    // The panel's sources, one to a line (L-456): the elements' source
    // line, the trusted arc's own words, then the accuracy's served
    // citation.
    var items = [{ label: null, text: MOON_ELEMENTS_SOURCE }];
    var acc = moon.accuracy;
    if (isDict(acc) && typeof acc.source === "string" && acc.source) {
      items.push({ label: "JPL's published accuracy", text: acc.source });
    }
    if (items.length) {
      meta.source = items.map(function (it) {
        return (it.label ? it.label + ": " : "") + it.text;
      }).join(" ");
      meta.source_items = items;
    }
    return { lines: lines, meta: meta, warnings: warnings };
  }

  function composeScene(payload, ctx) {
    var GF = ctx.GF;
    var warnings = [];
    var half = ctx.halfRangeAu;
    var K = GF._KM_PER_AU;
    var features = payload.features || [];

    // L-322 Stage D, patch D7: ONE pole for the whole room. When the cache
    // builder served a pole of date, it replaces the served orientation
    // block's pole before anything is drawn, so the axis, the equator, the
    // geostationary ring and the belts all hang off the same pole. Without
    // this the rings kept the frame's axis while the axis moved, 0.15 deg
    // apart -- found by the Earth geometry smoke on 2026-09-25.
    var pod = payload.poleOfDate || null;
    if (pod && pod.ra && pod.dec) {
      features = features.map(function (f) {
        if (f.object !== "earth" || f.feature !== "orientation") return f;
        var params = {};
        for (var pk in (f.params || {})) {
          if (f.params.hasOwnProperty(pk)) params[pk] = f.params[pk];
        }
        params.pole = { ra: pod.ra, dec: pod.dec };
        return { object: f.object, feature: f.feature, params: params };
      });
    }

    var built = GF.buildFeatureTraces(
      features,
      { earth: { name: "Earth", position: [0, 0, 0] } },
      { sceneHalfRangeAu: half,
        // The magnetopause and the bow shock are surfaces of revolution
        // about the Sun line, so the direction has to travel with the
        // feature list. This composer is the only place that has it.
        sunDir: (payload.sun && Array.isArray(payload.sun.dir))
          ? payload.sun.dir : null }
    );
    warnings = warnings.concat(built.warnings || []);

    // Served inputs the derived geometry needs.
    var byKey = {};
    for (var i = 0; i < features.length; i++) {
      if (features[i].object === "earth") byKey[features[i].feature] = features[i].params || {};
    }
    var interior = byKey.earth_interior || {};
    var planetRadius = interior.planet_radius || null;
    var crustAu = null;
    if (interior.crust && interior.crust.radius && planetRadius &&
        interior.crust.radius.unit === "r_earth" && planetRadius.unit === "km") {
      crustAu = interior.crust.radius.value * planetRadius.value / K;
    } else if (planetRadius && planetRadius.unit === "km") {
      crustAu = planetRadius.value / K;
    }
    var orient = byKey.orientation || {};
    // L-322 Stage D, patch D7: the pole drawn is the pole of date the cache
    // builder served from JPL Horizons, handed over by the Python driver
    // as payload.poleOfDate. The served orientation block, the frame's own
    // axis, is the fallback, and the warnings say which one was drawn.
    var pole = null;
    if (pod && pod.ra && pod.dec) {
      pole = {
        ra: pod.ra, dec: pod.dec, ofDate: pod.date || null,
        tilt: pod.tilt || null,
        // L-421 (2026-10-06): the query is printed from the record the
        // cache builder serves with the pole, not typed here. The two said
        // the same (quantity 32, target 399; target 3) when the typed copy
        // was deleted.
        source: poleOfDateSource(pod),
        orrery_constant: null
      };
    } else if (orient.pole) {
      pole = {
        ra: orient.pole.ra, dec: orient.pole.dec, ofDate: null, tilt: null,
        source: orient.source, orrery_constant: orient.orrery_constant
      };
      warnings.push("earth/orientation: no pole of date served -- the axis " +
                    "drawn is the frame's, Earth's average pole of the year 2000");
    }

    // Named absences: groups the dispatcher had no renderer for.
    var absent = [];
    for (var w = 0; w < (built.warnings || []).length; w++) {
      var m = /^earth\/([a-z_]+): no renderer/.exec(built.warnings[w]);
      if (!m) continue;
      var params = byKey[m[1]] || {};
      var members = [];
      for (var k in params) {
        if (params.hasOwnProperty(k) && params[k] && typeof params[k] === "object" &&
            typeof params[k].name === "string") members.push(params[k].name);
      }
      absent.push({ key: m[1], members: members });
    }

    var moonArc = payload.moonArc ? {
      x: payload.moonArc.x, y: payload.moonArc.y, z: payload.moonArc.z,
      windowDays: payload.moonArc.windowDays,
      tolerance_deg: payload.moonArc.tolerance_deg,
      startJd: payload.moonArc.startJd, endJd: payload.moonArc.endJd,
      legendgroup: "moon", color: null
    } : null;

    // The assembler's traces: the Moon group, faint ellipse, all hidden on
    // arrival; the centre marker kept as Earth's fixed row (L-515 step 2a,
    // one drawer: every centre has a fixed row, no tick box, always drawn,
    // its name opening its text box and panel; until then it was dropped,
    // and the Earth room had no row for Earth). It goes first in the
    // scene, so the drawer lists it first.
    var scene = [];
    var moonColor = null;
    var fig = (payload.figure && payload.figure.data) || [];
    for (var c = 0; c < fig.length; c++) {
      if (fig[c].legendgroup !== "center") continue;
      var centreBox = earthBox(payload.earth);
      warnings = warnings.concat(centreBox.warnings);
      var ct = {};
      for (var ck in fig[c]) { if (fig[c].hasOwnProperty(ck)) ct[ck] = fig[c][ck]; }
      ct.name = centreBox.name;
      ct.text = [centreBox.lines.join("<br>")];
      var cm = {};
      for (var cmk in (ct.meta || {})) { if (ct.meta.hasOwnProperty(cmk)) cm[cmk] = ct.meta[cmk]; }
      for (var cbk in centreBox.meta) { if (centreBox.meta.hasOwnProperty(cbk)) cm[cbk] = centreBox.meta[cbk]; }
      cm.label_target = true;
      ct.meta = cm;
      scene.push(ct);
      break;
    }
    for (var t = 0; t < fig.length; t++) {
      var tr = fig[t];
      if (tr.legendgroup === "center") continue;
      if (tr.legendgroup === "moon") {
        if (tr.mode === "lines" && tr.line) {
          moonColor = moonColor || tr.line.color;
          // Faint by COLOUR, not by trace opacity (Tony, Mode 5
          // 2026-09-09: the ellipse drew as a woven band). Plotly sends
          // a 3D line with opacity < 1 down its transparent-line path;
          // an rgba colour on an opaque trace does not go there.
          tr.line = { color: "rgba(191, 191, 191, 0.45)", width: 1.5 };
          delete tr.opacity;
          tr.name = "Moon (orbit and position)";
        }
        if (tr.mode === "markers" && tr.marker && !moonColor) moonColor = tr.marker.color;
        // L-513: the orbit's cross names the orbit and its centre, as the
        // Solar System room's do; the Moon's own marker carries its box.
        if (tr.mode === "markers" && /osculating orbit info$/.test(tr.name || "")) {
          var mp = (isDict(payload.moon) && isDict(payload.moon.period)) ? payload.moon.period : null;
          tr.text = [((isDict(payload.moon) && payload.moon.name) || "Moon") +
                     "'s orbit, drawn around" + SB +
                     ((mp && mp.center_label) || "Earth")];
        } else if (tr.mode === "markers" && Array.isArray(tr.x) && tr.x.length === 1) {
          var box = moonBox(payload.moon, [tr.x[0], tr.y[0], tr.z[0]],
                            payload.moment_tdb_jd, K, "Earth");
          warnings = warnings.concat(box.warnings);
          if (box.lines) {
            tr.text = [box.lines.join("<br>")];
            var mm = {};
            for (var mk in (tr.meta || {})) { if (tr.meta.hasOwnProperty(mk)) mm[mk] = tr.meta[mk]; }
            for (var bk in box.meta) { if (box.meta.hasOwnProperty(bk)) mm[bk] = box.meta[bk]; }
            // L-515 step 2b (L-514 ruling 4, "B"): Go To on the Moon opens
            // the Moon's own box, not its orbit's short label, so its
            // marker is the row's label target (labelTraceIndex takes a
            // trace so marked first).
            mm.label_target = true;
            tr.meta = mm;
          }
        }
        tr.visible = "legendonly";
      }
      scene.push(tr);
    }
    // The arc is BRIGHTER than the ellipse: white, wide, opaque. Before
    // this it took the Moon's own grey and differed only in width.
    if (moonArc) moonArc.color = "rgb(255, 255, 255)";

    var geom = build({
      bodyName: "Earth", center: [0, 0, 0], kmPerAu: K,
      poleBasis: GF._poleBasis, pole: pole, planetRadius: planetRadius,
      // L-322 Stage D, gallery patch 3: the served sidereal period.
      rotationPeriod: orient.rotation_period || null,
      words: orient.words || null,
      crustRadiusAu: crustAu, halfRangeAu: half, epochIso: ctx.epochIso,
      sun: payload.sun || null, moonArc: moonArc,
      earthPeriod: payload.earthPeriod
    });
    warnings = warnings.concat(geom.warnings || []);
    for (var g = 0; g < geom.traces.length; g++) {
      var gt = geom.traces[g];
      if (/Terminator/.test(gt.legendgroup || "") || gt.legendgroup === "moon") {
        gt.visible = "legendonly";
      }
    }

    return {
      traces: scene.concat(built.traces, geom.traces),
      warnings: warnings,
      absent: absent
    };
  }

  global.EarthGeometry = { build: build, composeScene: composeScene };

})(typeof window !== "undefined" ? window : globalThis);
