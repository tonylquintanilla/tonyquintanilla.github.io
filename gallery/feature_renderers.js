/*
 * feature_renderers.js -- client-side feature drawing for the gallery assembler.
 *
 * The second half of L-154. The assembler resolves WHICH features apply and
 * with what parameters and reports them as data; this file turns that report
 * into Plotly traces. Feature rendering is JavaScript, always (master plan
 * Section 3a, reaffirmed after a synthesis draft once merged it into Python).
 *
 * Knowledge transfers, not code. The geometry below reproduces what the
 * orrery draws -- ring annulus, belt band, dot sphere -- reimplemented for
 * this runtime rather than ported line by line, per protocol Part 4 ("The
 * Orrery and the Assembler").
 *
 * WHAT COMES FROM THE SERVED CACHE: every measured number -- ring radii,
 * belt distances, shell radius fractions, the planet radius each of those is
 * expressed in multiples of, and the IAU pole that orients the rings.
 *
 * WHAT IS DECLARED HERE: colors, opacities, marker sizes, and display names
 * for the gas giants, whose served params carry none. These are developer
 * style choices under master plan Section 7 decision 18 (DECLARED zone, no
 * source expected). They match the orrery's own palette and naming so the
 * legend reads the same -- scene equivalence, not new design. Earth's served
 * params DO carry colors and names, and those are used in preference.
 *
 * Module created: August 2026 with Anthropic's Claude Opus 5 (L-154).
 * Module updated: September 3, 2026 with Anthropic's Claude Fable 5.1
 *   (L-267 Stage C: renderShellSet stamps each shell's info link onto
 *   its traces in `meta`, so the page's i panel can read it off the
 *   trace instead of rebuilding the label to look it up).
 * Module updated: September 10, 2026 with Anthropic's Claude Opus 5
 *   (L-317: the info marker's outline is SERVED per shell -- the orrery's
 *   two-standards rule, white on saturated warm fills and red elsewhere --
 *   instead of always red).
 * Module updated: September 10, 2026 with Anthropic's Claude Opus 5
 *   (L-320: every info marker placed from the pole starts 5 degrees off
 *   it, so none sits on the axis a room draws; exported as
 *   infoMarkerOffsetDeg for earth_geometry.js).
 * Module updated: September 15, 2026 with Anthropic's Claude Opus 5
 *   (L-318 round 4: a line break inside a sentence is SOFT_BR, "<br soft>",
 *   so the phone's label can rejoin it before wrapping at its own width;
 *   exported for earth_geometry.js and the page).
 * Module updated: September 16, 2026 with Anthropic's Claude Opus 5
 *   (L-331: the Sun's four custom shapes -- streamer belt, Hills torus,
 *   Oort clumps, galactic tide -- send their citations to the i panel
 *   through withGatheredSource() and end their hovers with the pointer
 *   line like every other hover; each carries its caveat in plain words.
 *   Their served notes reach the panel for the first time).
 * Module updated: September 16, 2026 with Anthropic's Claude Opus 5
 *   (L-331, Tony's Mode 5: every Sun and Earth hover opens with the
 *   served `description` -- what the visitor is looking at, in plain
 *   words -- under its name, through descLine(); the served `about`
 *   paragraph rides to the i panel in meta. The belt hovers lose their
 *   project vocabulary. Rings untouched: no room, no served names).
 * Module updated: September 22, 2026 with Anthropic's Claude Opus 5.5
 *   (L-322 Stage C2-b: the two standoff hovers print the kilometre and AU
 *   figures and the crossing scatter the store computed, through
 *   standoffLines(), and the bow shock stops counting figures itself;
 *   the belts print their edges and the outer belt's band at the counts
 *   served, and the tilt with its epoch and served rate; four unit
 *   asserts move to the tokens the store now gives the coefficients).
 * Module updated: September 25, 2026 with Anthropic's Claude Opus 5.5
 *   (L-322 Stage D, patch D7: KM_PER_AU and the frame's angle are no
 *   longer typed here; setFrameConstants() takes them from the served
 *   cache, nothing is drawn without KM_PER_AU, and no pole is placed
 *   without the angle -- each missing row is a warning).
 * Module updated: September 26, 2026 with Anthropic's Claude Opus 5.5
 *   (L-322 Stage D, gallery patch 3: Earth's magnetotail is drawn as its
 *   own shell from the served rows, continuing Shue's surface from where
 *   it stops -- a straight widening to the flare end, then the drawn
 *   radius to the drawn end, round -- with its own hover and i panel;
 *   a belt with served edges is drawn as evenly spaced rings from edge
 *   to edge on the step that lands on its peak, the peak ring brighter
 *   and larger, and the typed 0.5 belt thickness fallback is gone).
 * Module updated: September 27, 2026 with Anthropic's Claude Opus 5.5
 *   (L-322 Stage D, gallery patch 4, build manifest section 6: an exact
 *   row prints by the print count its row states in constants_new.py,
 *   which the export serves and the mirror copies as "prints", never by a
 *   width chosen on the line -- provenance-discipline 2.20, Rule 7. An
 *   exact row served with no count is printed in full and reported as a
 *   warning. The magnetopause and bow shock hovers now read "Bz 0 nT" and
 *   "2 nPa", and the crust's "Radius: 1 Earth radius" (Tony,
 *   2026-09-27); every other hover prints as before).
 * Module updated: September 28, 2026 with Anthropic's Claude Opus 5.5
 *   (L-345, carrying gallery patch 4's work: a hover prints km and AU
 *   from the served "in" -- the orrery's own conversion, from full
 *   digits, rounded once -- and never converts a served number to print
 *   it (interactive-exhibit 1.5). The AU stays at three figures, except
 *   where cutting a served value would round a tie, which prints the
 *   served digits (the inner core, Tony 2026-09-28). The Sun's radius
 *   line prints by a served count and is singular at 1; a shell may
 *   serve a radius_note, which the crust uses at the mean radius.)
 * Module updated: October 2, 2026 with Anthropic's Claude Opus 5.5
 *   (L-406: the galactic tide is drawn tilted into the galaxy's plane,
 *   by the galactic pole its entry serves and poleBasis(), between its
 *   served inner and outer edges, with points per piece of sky going as
 *   |sin b cos b| -- sparse at the plane and the poles, thickest between.
 *   It had been drawn about the ecliptic at a typed 50,000 AU, densest
 *   at the poles, while its words said the galaxy's plane. Its hover is
 *   in Tony's approved words of 2026-10-02.)
 * Module updated: October 4, 2026 with Anthropic's Claude Opus 5.5
 *   (L-371, the Sun's distance cards: a far shell measured in AU says
 *   its radius in AU at the served count, and its kilometres from the
 *   served "in"; the Oort shapes' "From ... to ..." lines and the
 *   streamer band's cusp and fade print by their served counts; a
 *   served note may name served numbers in braces -- {low} and {high}
 *   of a served range, {drawn}, {pc} -- so its words carry no typed
 *   number; and a shell may serve drawn_radius, where it is drawn when
 *   that differs from the radius it reports: the Roche limit, known to
 *   one figure and drawn at its formula's full answer, Tony's option B
 *   of 2026-10-04.)
 * Module updated: October 6, 2026 with Anthropic's Claude Opus 5.5
 *   (L-349: a belt drawn at a single distance says that distance is
 *   measured only when its row is served with a source, and says
 *   which particles the measured flux is of only when the belt's
 *   served flux_peak_of names them. Earth's inner belt reads in
 *   Tony's approved words of 2026-10-05; Jupiter's three belts, whose
 *   distances have no source, make no claim. L-379: the belts' tilt
 *   sentence is one line shorter, in Tony's approved words of
 *   2026-10-06.)
 * Module updated: October 6, 2026 with Anthropic's Claude Opus 5.5
 *   (L-421: the facts the geostationary ring, magnetopause, bow shock,
 *   magnetotail and Earth's belts state in their hovers are served with
 *   their words -- a shell's `hover`, a belt's hovers_band, hovers_rings
 *   and hovers_plane -- and printed by servedHover(). No word changed.
 *   Second patch, same day: the Sun's clumpy outer cloud and galactic
 *   tide print their served `hover`; servedHover() is exported for
 *   earth_geometry.js.)
 * Module updated: October 11, 2026 with Anthropic's Claude Opus 5.5
 *   (L-421, the website half of the inner Oort cloud, Tony's option A:
 *   the Hills cloud draws the orrery's own dots, a stored drawing the
 *   page fetches from the served cache and hands over with
 *   setDrawings(); this file places none, and the torus and its typed
 *   caveat are gone. Its distance line prints three served rows, its
 *   hover, about and note are served words with {tilt}, {near} and
 *   {far} filled from served rows. The clumps and the tide begin thin
 *   at the band's near end and are full by its far end, the orrery's
 *   rule. L-408: the galactic plane -- a ring, the pole line, both
 *   poles and the direction of the galaxy's centre, from served rows,
 *   with served words on each marker.)
 * Module updated: October 16, 2026 with Anthropic's Claude Opus 5.5
 *   (L-421 part 3, Tony's option A: the citation beside a served number
 *   is the orrery's, written by the mirror; the website's own words
 *   about it are the served `source_note`. Every place that carries a
 *   source to the i panel now carries the note too -- stampLink as
 *   meta.source_note, the magnetopause, magnetotail and bow shock, the
 *   belts, and the Sun's gathered measured fields, which join each
 *   citation and its note with " -- " as their one Source line always
 *   read. No hover changed: a hover carries no citation.)
 * Module updated: October 16, 2026 with Anthropic's Claude Opus 5.5
 *   (Tony's phone look: a shell whose radius is served in km -- the
 *   inner core, outer core, lower mantle and upper mantle -- printed
 *   its radius as a bare "= 5,710 km (...)" with no line above it. It
 *   now reads "Radius: 5,710 km (0.0000382 AU)". Numbers unchanged.)
 * Module updated: October 17, 2026 with Anthropic's Claude Opus 5.5
 *   (L-330, Tony's rulings of 2026-10-17: Earth's two radiation belts
 *   are the orrery's stored drawing, data/drawings/van_allen_belts.json,
 *   dots scattered at random along dipole field lines and thickest at
 *   each belt's measured peak, drawn as given: this file places none.
 *   The dots are in Earth radii, scaled here by the served planet radius
 *   and turned to the served pole; each dot's weight shades it, as in
 *   the orrery. Jupiter's belts are drawn as before. The belts' words
 *   are hovers_shape (was hovers_rings), "Thickest at" for "Drawn at",
 *   and their `details` carry the field lines' citation to the i panel.
 *   L-451: a served number's own sentence is its `hover_line`, printed
 *   by servedSentence(), for the bow shock's and magnetopause's scatter
 *   and the magnetotail's two sizes; earth_geometry.js prints the
 *   rotation period's and the tilt's the same way.)
 * Module updated: October 20, 2026 with Anthropic's Claude Opus 5.5
 *   (L-410 with L-131, the Sun's two fades: the stored_fade shape now
 *   draws dots served in Earth radii, solar radii or AU, by the unit
 *   the outer edge is served in, and a drawing served frame "ecliptic"
 *   is drawn as given, not turned to the body's pole. Its hover may be
 *   the entry's own served `hover`, its numbers filled from served rows
 *   ({radius}, {radius_km}, {radius_au}); its info marker sits where
 *   drawing.info_polar_deg says; its i panel prints each citation after
 *   a label (FADE_SOURCE_LABELS). A member served `drawn_with` joins
 *   the named member's legend group and shell key, so the streamer band
 *   is switched with the corona: joinedGroup().)
 * Module updated: October 20, 2026 with Anthropic's Claude Opus 5.5
 *   (L-456, Tony's notes from his phone: where citations are gathered
 *   -- withGatheredSource(), withShellWords(), the exosphere's fade --
 *   they also ride as a list, `source_items`, which stampLink() carries
 *   to the trace's meta, so the i panel prints them one to a line with
 *   each web address a link (gallery/source_list.js). The joined
 *   `source` line is unchanged. And Earth's four inner shells served in
 *   km give their radius in Earth radii first, from the row's served
 *   "in", then the km below it: Tony's approved lines of 2026-10-18.)
 * Module updated: October 21, 2026 with Anthropic's Claude Opus 5.5
 *   (L-460: the streamer band starts at its served base_radius, the
 *   corona's base linked to the orrery's CORONA_BASE_KM, not at a number
 *   in its drawing block, and is not drawn without it; the corona's i
 *   panel lists the base's citation as "Where the corona begins".)
 * Module updated: October 22, 2026 with Anthropic's Claude Opus 5.5
 *   (L-434, Tony's rulings of 2026-10-20, talks 2 and 5: the outer Oort
 *   cloud and the galactic tide draw the orrery's stored dots, named by
 *   drawing.dots, as the Hills cloud does; this file's own seeded
 *   generators for them (clumpFieldPoints, tideFieldPoints, and
 *   bandKeep, betaSample and the unused gaussian they needed) are gone.
 *   The tide also draws the orrery's faint double cone, worked out here
 *   from served rows: about the served galactic pole, at the latitude
 *   where |sin b cos b| peaks, from full_from to outer_radius. And
 *   L-468: a member drawn with another (joinedGroup) is marked
 *   meta.joined_to, and labelTraceIndex() gives a drawer row the cross of
 *   its own feature, not the first cross in its legend group.)
 * Module updated: October 22, 2026 with Anthropic's Claude Opus 5.5
 *   (L-454, the Sun's share: a "range_pair" shape, renderRangePair, two
 *   dashed circles in the body's equator at the ends of an edge's served
 *   range, on a row of their own; the Alfven surface's usual range is
 *   the first.)
 * Module updated: October 22, 2026 with Anthropic's Claude Opus 5.5
 *   (L-434, Tony's ruling of this day: the Oort cloud's three spheres are
 *   gone from the served config; an uncertain edge is drawn as a cloud
 *   across its range. The Hills cloud's distance line says where it
 *   fills in, full_from, and its served hover names its inner edge's
 *   range, {edge_low} and {edge_high}; the outer cloud's names its outer
 *   edge's, outer_edge_low and outer_edge_high, with their citations.)
 * Module updated: October 22, 2026 with Anthropic's Claude Opus 5.5
 *   (L-465, Tony from his phone: the Sun's pole and rotation axis, like
 *   the orrery. renderRotationAxis draws a body's axis where its
 *   orientation block serves words.axis: the gold line along the served
 *   pole, a spin arrow at each end turning by the served period's sign,
 *   and an info marker whose hover prints the served period and tilt by
 *   their own sentences, with Tony's approved words. A frame element,
 *   drawn first and always. Also: a comment on the range_pair branch
 *   still said two faint spheres; it says two dashed circles.)
 * Module updated: October 26, 2026 with Anthropic's Claude Opus 5.5
 *   (L-494, Tony's choice of option C: no hover ends with the pointer
 *   sentence any more; HOVER_TAIL is empty and withTail() adds nothing.
 *   A note on a visitor's first visit points at the i button instead.)
 * Module updated: October 27, 2026 with Anthropic's Claude Opus 5.5
 *   (L-465, the gallery's half: the Sun's axis hover prints the same five
 *   bullets as the orrery's, each sentence its row's served hover_line,
 *   every number from its linked row -- the period with the latitude it
 *   is adopted at, the differential pair, the Carrington count, the tilt
 *   -- and the spin as a served word; the i panel lists the four new
 *   rows' citations. L-497, 6b: the streamer belt serves no drawn_with
 *   and has its own row again; the joining mechanism stays.)
 * Module updated: October 29, 2026 with Anthropic's Claude Opus 5.5
 *   (L-503: buildRoomCloud, a stored drawing that is a room's own row
 *   rather than a body's shell -- the main belt's cloud in the Solar
 *   System room. Its words are the orrery's, each number named in braces
 *   and printed from its served row by the orrery's own print rule; the
 *   distances in AU only, since the tables are served rounded and with no
 *   kilometres. L-502: the three outer clouds' crosses turn off the x axis
 *   by their drawings' served info_polar_deg.)
 * Module updated: October 31, 2026 with Anthropic's Claude Opus 5.5
 *   (L-503 closing, L-485's gallery half: the belt's nearest and farthest
 *   distances and its two heights print their kilometres as the orrery
 *   prints them, "1.67 AU (about 250 million km)", from the export's
 *   served "in" km entries, never converted here.)
 * Module updated: December 9, 2026 with Anthropic's Claude Opus 5.5
 *   (L-578, the pilot of a room's three views: each of Earth's shell
 *   boxes carries meta.box_cut (markBox), where it may be cut after its
 *   description and after its figures, for gallery/room_views.js behind
 *   ?views=pilot. No word or number a box prints changed.)
 * Module updated: December 11, 2026 with Anthropic's Claude Opus 5.5
 *   (L-578, the lobby build's first push: comments only. The box cuts
 *   are read on every ?exhibit=earth now, the pilot having become the
 *   Earth room.)
 * Module updated: December 11, 2026 with Anthropic's Claude Opus 5.5
 *   (L-578, the lobby build's second push, the Sun's three views: the
 *   Sun's shapes that carried no cut carry one. The Hills cloud, the outer
 *   Oort cloud and the galactic tide are cut after their description and
 *   after their distance line; the streamer belt after its description,
 *   its figures and notes interleaved, so its second cut is the box
 *   whole. The corona, the zodiacal dust, the Alfven surface's usual
 *   range and the galactic plane show their box whole at every depth:
 *   the first three print their numbers inside their description's own
 *   sentences, and the plane prints none (Tony's decision E, Dec 11). No
 *   word or number a box prints changed.)
 * Module updated: December 16, 2026 with Anthropic's Claude Opus 5.5
 *   (L-558, the website's half of seven planets' surfaces: "interior" is
 *   a shell group, a planet's surface and its planet_radius. A shell's
 *   words may say a served number three ways: {key} as every number
 *   prints, {key_plain} without the thousands comma, where the orrery's
 *   sentence has none, and {key_unc} the row's stated uncertainty, its
 *   "give or take" (servedForms). `measure`, a surface's "What we
 *   measure", is filled like `about` and rides to the i panel with the
 *   filled description; SURFACE_PARTS holds the panel's three headings,
 *   the page's one copy.)
 * Module updated: December 18, 2026 with Anthropic's Claude Opus 5.5
 *   (L-558 and L-593, Build 3: a surface's marker carries box_parts, its
 *   Measured box, the name and what we measure, and its Everything box,
 *   the name and what we infer, for a planet's three views.)
 * Module updated: December 19, 2026 with Anthropic's Claude Opus 5.5
 *   (L-597, after Tony's phone look: a row's served box_short rides in its
 *   meta (stampLink; a belt's from box_shorts; the Sun's axis from its
 *   orientation group), so the page shows the short box; and an Earth
 *   shell's "=" line, its radius in km, sits under the Radius line it
 *   restates, the Altitude after it, in both places that build it.)
 * Module updated: December 23, 2026 with Anthropic's Claude Opus 5.6
 *   (L-588: a surface's served list of sources, source_items, is the i
 *   panel's list, and a measured color's source, color_source, joins the
 *   shell's: citedItem, withShellWords.)
 * Module updated: December 24, 2026 with Anthropic's Claude Opus 5.6 (L-600:
 *   US spelling, "center", in the belts' line and the galactic plane's
 *   source label.)
 * Module updated: December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529:
 *   Mercury's sodium tail, a dashed circle at a shell's largest size, and a
 *   box and a panel the orrery writes whole.)
 */

(function (global) {
  "use strict";

  // --- The frame rows, SERVED --------------------------------------------

  // L-322 Stage D, patch D7: kilometres per AU and the frame's angle are
  // no longer typed here. The cache builder serves them as frame_constants
  // in data/solar-system/coverage_index.json, read from the orrery's
  // constants export (KM_PER_AU; EARTH_OBLIQUITY_J2000_DEG, the angle that
  // turns sky coordinates into the drawing's frame). The page, and every
  // smoke check, calls setFrameConstants() once before drawing anything.
  // Until then both are null and nothing is drawn: a missing row is a
  // warning, never a remembered number.
  var KM_PER_AU = null;
  // L-322 Stage D, gallery patch 4: exact rows this build printed with no
  // print count, by name. buildFeatureTraces empties it on the way in and
  // turns each into a warning on the way out, so the page REPORTS such a
  // row rather than choosing a width for it (provenance-discipline 2.20,
  // Rule 7). The smoke checks fail on any warning.
  var exactUncounted = [];

  /* L-421 (2026-10-11, Tony's option A): stored drawings, by name -- dots
     the orrery placed and the website draws as given. The page fetches
     each one a served feature names (drawingNames) from the served cache
     and hands them over with setDrawings() before drawing. */
  var DRAWINGS = {};

  function setDrawings(map) {
    DRAWINGS = (map && typeof map === "object") ? map : {};
  }

  /* Every drawing name the served features name under drawing.dots,
     sorted, so the page knows what to fetch. Only lower-case letters,
     digits and underscores: the name becomes part of a URL. */
  function drawingNames(featureRequests) {
    var found = {};
    function walk(node) {
      if (Array.isArray(node)) {
        for (var i = 0; i < node.length; i++) walk(node[i]);
      } else if (node && typeof node === "object") {
        var d = node.drawing;
        if (d && typeof d === "object" && typeof d.dots === "string" &&
            /^[a-z0-9_]+$/.test(d.dots)) {
          found[d.dots] = true;
        }
        for (var k in node) {
          if (Object.prototype.hasOwnProperty.call(node, k)) walk(node[k]);
        }
      }
    }
    for (var i = 0; i < (featureRequests || []).length; i++) {
      walk(featureRequests[i].params);
    }
    return Object.keys(found).sort();
  }
  var OBLIQUITY_RAD = null;

  function setFrameConstants(frame) {
    var warnings = [];
    var rows = (frame && typeof frame === "object" && frame.rows) || {};
    var km = rows.KM_PER_AU, ob = rows.EARTH_OBLIQUITY_J2000_DEG;
    KM_PER_AU = (km && km.unit === "km" && typeof km.value === "number" &&
                 isFinite(km.value) && km.value > 0) ? km.value : null;
    OBLIQUITY_RAD = (ob && ob.unit === "deg" && typeof ob.value === "number" &&
                     isFinite(ob.value)) ? ob.value * Math.PI / 180.0 : null;
    if (KM_PER_AU === null) {
      warnings.push("frame_constants: KM_PER_AU is not served in km -- no " +
                    "feature is drawn, because every served distance needs it");
    }
    if (OBLIQUITY_RAD === null) {
      warnings.push("frame_constants: EARTH_OBLIQUITY_J2000_DEG is not served " +
                    "in degrees -- no pole can be placed, so no axis is drawn " +
                    "and rings and belts are drawn with no tilt");
    }
    return warnings;
  }

  // Reserved child keys inside a slug-keyed feature node. Anything else that
  // is a dict is treated as a drawable member; anything unrecognized is
  // REPORTED, never silently skipped.
  var RESERVED_KEYS = ["planet_radius", "orientation", "sun_radius"];

  // Feature keys whose params are a set of concentric spheres (L-234).
  // A list rather than a switch case each, so a new group added to
  // objects_config.json draws without a code change here -- while an
  // unrecognized key still falls through to the dispatcher's warning.
  var SHELL_SET_KEYS = ["sun_structures", "solar_atmosphere",
                        "solar_wind", "oort_cloud", "hill_sphere",
                        // L-291: Earth's groups are the same shape.
                        "earth_interior", "earth_atmosphere",
                        "earth_exosphere", "earth_orbital_zones",
                        // L-291 step 3: one member, shape "equatorial_ring",
                        // drawn by renderEquatorialRing in the shape branch.
                        "earth_geostationary",
                        // L-558 (Dec 16, 2026): a planet's surface, its
                        // crust or its 1 bar level, beside planet_radius.
                        "interior",
                        // L-529 (Dec 26, 2026): Mercury's sodium tail, one
                        // member, shape "sodium_tail" (renderSodiumTail).
                        "sodium_tail"];

  // L-558 (Dec 16, 2026): a surface's three parts in its i panel, each
  // the served field it prints, under its heading. The orrery's
  // SURFACE_BOX_HEADINGS (planet_visualization_utilities.py) word for
  // word; the page reads them here and nowhere else, and the Surface
  // walk (tools/headless/walk_surface_sentences.js) holds them to the
  // orrery's, through the recorded words.
  var SURFACE_PARTS = [["description", "What we see"],
                       ["measure", "What we measure"],
                       ["about", "What we infer"]];

  // --- DECLARED style (see header) ---------------------------------------

  var RING_STYLE = {
    saturn: {
      d_ring: { name: "D Ring", color: "rgb(50, 50, 50)", opacity: 0.4 },
      c_ring: { name: "C Ring", color: "rgb(100, 100, 100)", opacity: 0.5 },
      b_ring: { name: "B Ring", color: "rgb(180, 180, 170)", opacity: 0.8 },
      a_ring: { name: "A Ring", color: "rgb(160, 160, 150)", opacity: 0.7 },
      f_ring: { name: "F Ring", color: "rgb(200, 200, 200)", opacity: 0.3 },
      g_ring: { name: "G Ring", color: "rgb(220, 220, 200)", opacity: 0.2 },
      e_ring: { name: "E Ring", color: "rgb(230, 230, 250)", opacity: 0.1 }
    },
    jupiter: {
      main_ring: { name: "Main Ring", color: "rgb(180, 120, 100)", opacity: 0.7 },
      halo_ring: { name: "Halo Ring", color: "rgb(150, 150, 150)", opacity: 0.4 },
      amalthea_gossamer: {
        name: "Amalthea Gossamer Ring",
        color: "rgb(170, 170, 190)", opacity: 0.2
      },
      thebe_gossamer: {
        name: "Thebe Gossamer Ring",
        color: "rgb(170, 170, 190)", opacity: 0.15
      }
    }
  };

  var BELT_STYLE = {
    jupiter: {
      names: ["Inner Radiation Belt", "Middle Radiation Belt",
              "Outer Radiation Belt"],
      colors: ["rgb(255, 255, 100)", "rgb(100, 255, 150)",
               "rgb(100, 200, 255)"],
      opacity: 0.3
    },
    // MODE-5 KNOB (2026-09-14): 0.2 read as very faint against the dark
    // scene once the belts were the thing being looked at.
    earth: { opacity: 0.45 }
  };

  var SHELL_MARKER_SIZE = { atmosphere: 2.5, upper_atmosphere: 2.0 };
  var RING_MARKER_SIZE = 1.5;
  // MODE-5 KNOBS (2026-09-14). BELT_MARKER_SIZE is the dot size of the belt
  // rings themselves; BELT_MARKER_DEG is how far round the first ring the
  // info marker sits, in degrees, keeping it clear of the +x axis line.
  var BELT_MARKER_SIZE = 2.2;
  var BELT_MARKER_DEG = 10;
  // L-322 Stage D, gallery patch 3 (Tony, 2026-09-25, the orrery's D9):
  // a belt with served edges is drawn as evenly spaced rings, and the ring
  // at the served peak is drawn brighter and larger, as its own trace so
  // each can keep one colour and one size. Rendering settings, not
  // measurements. BELT_MAX_RINGS refuses a step so small that it would
  // draw hundreds of rings, the orrery's cap of 25.
  var BELT_PEAK_OPACITY = 1.0;
  var BELT_PEAK_SIZE_FACTOR = 2.0;
  var BELT_MAX_RINGS = 25;
  // MODE-5 KNOBS (L-330, 2026-10-17): a stored belt drawing's dots, shaded
  // by each dot's weight w (0 to 1, the declared fade the orrery placed
  // them by): opacity and size rise from the first number at w = 0 to the
  // second at w = 1. The orrery's values (earth_visualization_shells.py),
  // as in the render Tony approved. Rendering settings, not measurements.
  var BELT_DOT_ALPHA = [0.35, 1.0];
  var BELT_DOT_SIZE = [1.5, 3.0];

  // --- Small helpers ------------------------------------------------------

  function isDict(v) {
    return v !== null && typeof v === "object" && !Array.isArray(v);
  }

  // A MEASURED entry is {value, unit, source} (Section 7 decision 18). Read
  // the value and check the unit rather than trusting the key name.
  /* The figure count the orrery's export declares for a served number,
     or null. L-322: the mirror writes "figures" beside "value" and
     "unit"; a number this page computes has none. */
  function servedFigures(node) {
    if (!isDict(node)) { return null; }
    if (typeof node.figures === "number") { return node.figures; }
    /* L-322 Stage D, gallery patch 4 (provenance-discipline 2.20, Rule 7):
       an exact value prints by the print count served beside it as
       "prints" -- an exact row's count, copied by the mirror from its row
       in constants_new.py, or 1 for the crust's one Earth radius by
       definition, which the mirror writes too. An EXACT ROW -- a node
       pointing at a row of constants_new.py -- served with no count is
       named for the warnings and answered "exact", which the formatters
       print in full instead of to a width. */
    if (node.figures === "exact") {
      if (typeof node.prints === "number") { return node.prints; }
      if (typeof node.orrery_constant === "string") {
        if (exactUncounted.indexOf(node.orrery_constant) < 0) {
          exactUncounted.push(node.orrery_constant);
        }
        return "exact";
      }
    }
    return null;
  }

  /* The whole figure FIELD: a number, the string "exact", or null for a
     row that has not declared a count yet.

     servedFigures() above answers "may this be formatted to a count".
     This answers "what does the row declare", which is what the figure
     arithmetic below needs and cannot get from the other: an EXACT
     input is skipped when finding the fewest figures, while a MISSING
     one stops a count travelling at all, and both arrive as null
     there. (L-342.) */
  function servedFigureField(node) {
    if (!isDict(node)) { return null; }
    if (typeof node.figures === "number") { return node.figures; }
    if (node.figures === "exact") { return "exact"; }
    return null;
  }

  /* Rule 7 of provenance-discipline: a display may show FEWER figures
     than the row declares, never more. With a declared count, format to
     it; without one, keep the format this hover has always used. */
  function fmtServed(value, figures, digits) {
    // L-322 Stage D, gallery patch 4: an exact row with no print count is
    // printed in full, its own digits, and servedFigures() has reported it.
    if (figures === "exact") { return String(value); }
    return (typeof figures === "number")
      ? sigFigures(value, figures) : value.toFixed(digits);
  }

  /* Round to `figures` significant figures and print PLAIN DIGITS.

     This was value.toPrecision(figures) until 2026-09-19, and that is
     where Earth's geocorona came to read "Radius: 1e+2 Earth radii".
     JavaScript switches toPrecision to exponent notation whenever the
     integer part has more digits than the figure count, so 100 declared
     to ONE figure prints as an exponent. L-322's Earth walk declared the
     first figure counts this store has ever carried, which is why the
     fault appeared then and not before; any value of 10 or more at one
     figure, or 100 or more at two, meets the same condition.

     The rounding is unchanged -- toPrecision still does it -- and then
     the decimal places are chosen to show exactly that many significant
     digits. So a significant trailing zero survives (1 at two figures is
     "1.0"), and a number wider than its own count stays plain (100 at one
     figure is "100", 5710 at three is "5710").

     Deliberate exponent notation elsewhere in these hovers -- the Oort
     cloud's 2.00e+3 AU, the Moon's distance -- is written by other code
     at magnitudes where it is the right way to show a number, and is not
     touched by this. (L-342, Fable's review of C1, Finding 1.) */
  function sigFigures(value, figures) {
    if (typeof value !== "number" || !isFinite(value)) {
      return String(value);
    }
    var n = Math.max(1, Math.min(21, Math.round(figures)));
    var rounded = Number(value.toPrecision(n));
    if (rounded === 0) { return rounded.toFixed(n - 1); }
    var decimals = n - 1 - Math.floor(Math.log10(Math.abs(rounded)));
    if (decimals < 0) { decimals = 0; }
    if (decimals > 20) { decimals = 20; }
    return rounded.toFixed(decimals);
  }

  function measured(node, expectedUnit, where, warn) {
    if (!isDict(node)) {
      warn(where + ": expected a measured entry {value, unit, source}, got " +
           (node === undefined ? "nothing" : typeof node));
      return null;
    }
    if (node.unit !== expectedUnit) {
      warn(where + ": unit is " + JSON.stringify(node.unit) +
           ", expected " + JSON.stringify(expectedUnit) +
           " -- refusing to guess a conversion");
      return null;
    }
    if (typeof node.value !== "number") {
      warn(where + ": value is not a number");
      return null;
    }
    return node.value;
  }


  /*
   * Break a long hover run into lines. The convention (L-227,
   * orrery-coding-conventions 1.5) is that a hover string carries its own
   * breaks: a source citation is one sentence in the config and would
   * otherwise render as a single run off the side of the viewport. Breaks
   * on word boundaries at HOVER_WIDTH, so a long DOI or URL overruns rather
   * than being cut in half.
   *
   * L-318 round 4 (2026-09-15): those breaks are SOFT. They exist only to
   * keep a desktop line under HOVER_WIDTH, so they are written as SOFT_BR,
   * which Plotly draws exactly as it draws <br> (its text splitter reads a
   * tag's name up to the first space -- plotly.js 2.35.2,
   * svg_text_utils.js). The phone's label turns each one back into a space
   * and wraps the statement once, at its own width; before this, it
   * wrapped every desktop line a second time and left an orphan word on
   * the phone for each one. A plain <br> is a HARD break and ends a
   * statement. A break written by hand inside a sentence must be SOFT_BR
   * too; smoke_hover_budget.js fails on one that is not.
   */
  var HOVER_WIDTH = 70;
  var SOFT_BR = "<br soft>";

  /*
   * L-331 (2026-09-16), Tony's Mode 5: "it has data but no description of
   * what we are looking at." Every hover opens with the served
   * `description`, one or two plain sentences saying what the thing IS,
   * wrapped like any other hover prose. A feature with none served gets
   * nothing here rather than a placeholder; the store is where the words
   * live, so a missing sentence is a store gap and not a rendering one.
   */
  function descLine(cfg) {
    if (isDict(cfg) && typeof cfg.description === "string" && cfg.description) {
      return wrapHover(cfg.description) + "<br><br>";
    }
    return "";
  }

  function wrapHover(text) {
    var words = String(text).split(" ");
    var lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      if (cur && (cur + " " + words[i]).length > HOVER_WIDTH) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = cur ? cur + " " + words[i] : words[i];
      }
    }
    if (cur) lines.push(cur);
    return lines.join(SOFT_BR);
  }

  /*
   * A shell radius is {value, unit} in either solar radii or AU (L-234).
   * Both are served because both are what the constant states: the corona
   * is 3 R_sun in the literature and the termination shock is 94 AU, and
   * converting either one before it is served would put arithmetic between
   * the number and the paper it came from.
   *
   * An unrecognized unit is REPORTED and the shell is not drawn. Guessing a
   * conversion is how a shell ends up in the wrong place looking plausible.
   */
  function measuredRadiusAu(node, where, starRadiusKm, warn) {
    if (!isDict(node) || typeof node.value !== "number") {
      warn(where + ": expected a measured radius {value, unit}");
      return null;
    }
    if (node.unit === "au") {
      return node.value;
    }
    if (node.unit === "km") {
      return node.value / KM_PER_AU;  // L-291: Earth's interior is served in km
    }
    // L-291: "R_sun" and "R_earth" both mean "radii of the group's body";
    // the body radius is served in the group as sun_radius or planet_radius.
    if (node.unit === "r_sun" || node.unit === "r_earth") {
      if (typeof starRadiusKm !== "number") {
        warn(where + ": radius is in " + node.unit + " but no body radius " +
             "(sun_radius / planet_radius) was served for this group -- nothing drawn");
        return null;
      }
      return node.value * starRadiusKm / KM_PER_AU;
    }
    warn(where + ": unit is " + JSON.stringify(node.unit) +
         ", expected \"r_sun\", \"r_earth\", \"km\" or \"au\" -- refusing to guess a conversion");
    return null;
  }

  /* A radius that must be in solar radii, for shapes that have no AU form. */
  function measuredRadiusRsun(node, where, warn) {
    if (!isDict(node) || typeof node.value !== "number") {
      warn(where + ": expected a measured radius {value, unit}");
      return null;
    }
    if (node.unit !== "r_sun") {
      warn(where + ": unit is " + JSON.stringify(node.unit) +
           ", expected \"r_sun\"");
      return null;
    }
    return node.value;
  }

  /* A kilometre figure, to a declared count where there is one.

     WITHOUT a count it prints exactly what it always has, byte for
     byte: whole kilometres with a thousands separator. That is what
     holds the Sun's, Jupiter's and Saturn's hovers still while their
     slices are unvisited.

     WITH one it prints that many significant figures and no more,
     keeping a significant trailing zero -- "3,480.0 km" for a boundary
     PREM reports to 0.1 km. The decimals are chosen the way
     sigFigures() chooses them; the separator comes from the locale
     formatter rather than from string surgery, and by the time it runs
     the rounding has already happened, so it has nothing left to round.

     L-342's first fault: the count was declared at C1 and this line
     ignored it, so the outer core read "3,480 km" beside a radius
     declared to five figures. */
  function fmtKm(km, figures) {
    // L-322 Stage D, gallery patch 4: in full, as fmtServed() does.
    if (figures === "exact") {
      return km.toLocaleString("en-US", { maximumFractionDigits: 20 }) + " km";
    }
    if (typeof figures !== "number") {
      return km.toLocaleString("en-US", { maximumFractionDigits: 0 }) + " km";
    }
    var n = Math.max(1, Math.min(21, Math.round(figures)));
    var rounded = Number(km.toPrecision(n));
    var decimals = (rounded === 0) ? (n - 1)
      : n - 1 - Math.floor(Math.log10(Math.abs(rounded)));
    if (decimals < 0) { decimals = 0; }
    if (decimals > 20) { decimals = 20; }
    return rounded.toLocaleString("en-US",
      { minimumFractionDigits: decimals,
        maximumFractionDigits: decimals }) + " km";
  }

  // Hover text carries AU alongside km -- the standing convention, so numbers
  // can be compared across plots at different scales.
  //
  // The AU figure is a comparison aid and stays short: three figures, or
  // the declared count where that is fewer. Rule 7 of
  // provenance-discipline lets a display show FEWER figures than the row
  // declares and never more, so a one-figure row shortens this too.
  function kmAndAu(km, figures) {
    var n = (typeof figures === "number") ? Math.min(3, figures) : 3;
    if (n < 1) { n = 1; }
    return fmtKm(km, figures) + " (" + (km / KM_PER_AU).toPrecision(n) + " AU)";
  }

  /* ---- A unit the export SERVES (L-345, interactive-exhibit 1.5) ------

     The orrery's export serves each length row's value in km, AU, Earth
     radii and solar radii as "in", each worked out from the row's full
     digits and rounded once (provenance-discipline 2.22, Rule 3), and
     the mirror copies it onto the node. A hover prints a unit from there
     and never multiplies or divides a served number to print another:
     a served number is already rounded, and converting it is the rounded
     intermediate Rule 4 forbids. A node with no "in" -- an unvisited
     slice -- prints exactly as it did before. The page still converts
     freely to DRAW. */
  function inEntry(node, unit) {
    if (!isDict(node) || !isDict(node["in"])) { return null; }
    var e = node["in"][unit];
    return (isDict(e) && typeof e.value === "number") ? e : null;
  }

  /* The count an "in" entry prints by: its figure count, or an exact
     entry's print count. null for neither. */
  function inCount(e) {
    if (!e) { return null; }
    if (typeof e.figures === "number") { return e.figures; }
    if (e.figures === "exact" && typeof e.prints === "number") {
      return e.prints;
    }
    return null;
  }

  /* Would cutting a served value of `count` figures to three round a
     tie? Its dropped digits are then exactly 5, 50, 500..., and which
     way the full value leaned cannot be read from the served number. */
  function auTie(value, count) {
    if (count <= 3) { return false; }
    var digits = Math.abs(value).toExponential(count - 1)
      .split("e")[0].replace(".", "");
    return digits.charAt(3) === "5" && /^0*$/.test(digits.slice(4));
  }

  /* The AU in brackets, from a served entry. Three figures or the served
     count, whichever is fewer: provenance-discipline Rule 7's one named
     format exception, a comparison aid kept short. EXCEPT where cutting
     the served, already-rounded value to three figures would round a
     tie: there the served digits print in full, because the page cannot
     know which way to round (Tony, 2026-09-28; the inner core's
     0.000008165 AU). An exact entry is unrounded and has no tie. */
  function auServed(e) {
    var c = inCount(e);
    if (c === null) { return null; }
    var n = Math.min(3, c);
    if (typeof e.figures === "number" && auTie(e.value, c)) { n = c; }
    return e.value.toPrecision(Math.max(1, n));
  }

  /* "<km> (<au> AU)" from a node's served "in", or null where the node
     serves no km and AU. */
  function kmAndAuServed(node) {
    var k = inEntry(node, "km"), a = inEntry(node, "au");
    if (!k || !a) { return null; }
    var kc = inCount(k), au = auServed(a);
    if (kc === null || au === null) { return null; }
    return fmtKm(k.value, kc) + " (" + au + " AU)";
  }

  /* L-371 (2026-10-04). A served number as text at its own count, with
     a thousands separator: 2,000 at one figure, 94.01 at four, 0.65 at
     two. null where the node serves no count, so a caller says nothing
     rather than choosing a width. */
  function servedText(node) {
    if (!isDict(node) || typeof node.value !== "number") { return null; }
    var c = servedFigures(node);
    if (typeof c !== "number") { return null; }
    var parts = sigFigures(node.value, c).split(".");
    parts[0] = Number(parts[0]).toLocaleString("en-US");
    return parts.join(".");
  }

  /* A node's value in another unit, from its served "in", as text at
     that entry's count. null where the node serves no such entry. */
  function inText(node, unit) {
    var e = inEntry(node, unit), c = inCount(e);
    if (c === null) { return null; }
    return servedText({ value: e.value, figures: c });
  }

  /* "<au> AU (<km> km)" for the far shapes, AU first, both at their
     served counts. null where either is not served, and the caller
     keeps its old line. */
  function fmtAuServed(node) {
    var a = servedText(node), k = inText(node, "km");
    if (a === null || k === null) { return null; }
    return a + " AU (" + k + " km)";
  }

  /* A served note may name served numbers in braces -- {low} and
     {high}, the ends of the entry's served range; {drawn}, the value
     drawn; {pc}, the radius in parsecs from its served "in" -- each
     printed at its own count, so the words carry no typed number. A
     brace the entry cannot fill is warned about and the note is not
     printed, rather than printed with a hole in it. */
  function fillNote(text, cfg, drawnNode, where, warn) {
    var range = isDict(cfg.range) ? cfg.range : {};
    var vals = { low: servedText(range.low), high: servedText(range.high),
                 drawn: servedText(drawnNode),
                 pc: isDict(cfg.radius) ? inText(cfg.radius, "pc") : null };
    var missing = [];
    var out = text.replace(/\{(\w+)\}/g, function (m, k) {
      if (typeof vals[k] === "string") { return vals[k]; }
      missing.push(k);
      return m;
    });
    if (missing.length) {
      warn(where + ": its note names {" + missing.join("}, {") +
           "}, which is not served -- the note is not printed");
      return null;
    }
    return out;
  }

  /* L-421 (2026-10-06): what a hover says about nature, about a paper, or
     naming a source is SERVED with its feature's words and printed here as
     given, never typed in this file (interactive-exhibit 1.13). `text` is
     the served words: plain text, where a new line starts a new line of
     the hover and {name} is filled from `vals`, each value already printed
     from a served row by the caller. Each line wraps like any hover prose.
     Words that name a value not given, or no words at all, are warned
     about and NOTHING is printed: no hole, and nothing typed in its place. */
  function servedHover(text, vals, where, warn) {
    var out = servedSentence(text, vals, where, warn);
    if (out === null) { return ""; }
    return out.split("\n").map(function (line) {
      return wrapHover(line);
    }).join("<br>");
  }

  /* L-451 (2026-10-17): the served words with their {name}s filled and
     NOTHING else done to them -- not wrapped -- so a served sentence can
     take the place of a typed one inside a line the caller still wraps,
     and the hover keeps the lines it had. null, with a warning, where
     servedHover() would print nothing. A number's own sentence is served
     as that number's `hover_line`, beside its source. */
  function servedSentence(text, vals, where, warn) {
    if (typeof text !== "string" || !text) {
      warn(where + ": no served hover words -- that part of the hover is" +
           " not printed");
      return null;
    }
    var missing = [];
    var out = text.replace(/\{(\w+)\}/g, function (m, k) {
      if (typeof vals[k] === "string") { return vals[k]; }
      missing.push(k);
      return m;
    });
    if (missing.length) {
      warn(where + ": its hover words name {" + missing.join("}, {") +
           "}, which is not given -- that part of the hover is not printed");
      return null;
    }
    return out;
  }

  /* A belt's served sentence from one of its parallel lists. A body whose
     belts serve no such list (Jupiter's) prints nothing there and is not
     warned about: those words are Earth's. */
  function beltWords(params, listName, i) {
    var held = params[listName];
    return Array.isArray(held) ? held[i] : null;
  }

  /* ---- A figure count through arithmetic (provenance-discipline 2.15,
     Rule 3) -------------------------------------------------------------

     JavaScript can round to N figures but cannot count them through a
     calculation, so a count travels only if something carries it. These
     three carry it for the two shapes these hovers need. Each takes
     [value, figureField] pairs.

     An EXACT input is skipped: a definition or a declared drawing
     condition limits nothing. An input with NO count stops the count
     travelling, which is what leaves an unvisited slice's hovers
     printing as they do today. */

  function figProduct(parts) {
    var least = null, i, f;
    for (i = 0; i < parts.length; i++) {
      f = parts[i][1];
      if (f === "exact") { continue; }
      if (typeof f !== "number") { return null; }
      if (least === null || f < least) { least = f; }
    }
    return (least === null) ? "exact" : least;
  }

  /* The decimal place of a value's last significant digit: 0 is units,
     -2 hundredths, 3 thousands. */
  function figPlace(value, figures) {
    return Math.floor(Math.log10(Math.abs(value))) - (figures - 1);
  }

  /* A sum or difference is good to the COARSEST decimal place among its
     inputs rather than to the fewest figures: 6371.0 - 660 is good to
     tens. The count is then read back from the result's own size and
     that place, and never falls below one. */
  function figSum(result, parts) {
    var coarsest = null, i, f, p;
    for (i = 0; i < parts.length; i++) {
      f = parts[i][1];
      if (f === "exact") { continue; }
      if (typeof f !== "number") { return null; }
      p = figPlace(parts[i][0], f);
      if (coarsest === null || p > coarsest) { coarsest = p; }
    }
    if (coarsest === null) { return "exact"; }
    if (result === 0) { return 1; }
    return Math.max(1,
      Math.floor(Math.log10(Math.abs(result))) - coarsest + 1);
  }

  /* The kilometre radius and the altitude a shell's hover shows.

     RULE S, SERVE IT. A quantity the store holds has its own served
     entry -- `radius_km`, `altitude` -- and is printed as served. The
     browser does not recompute it, because recomputing it from the
     radius in body radii chains through a number the export has
     already rounded, which is the rounded intermediate Rule 4 exists
     to prevent.

     RULE P, PROPAGATE IT. A quantity the store does not hold is
     computed here from the most primary served values there are, at
     full precision, and rounded once by the formatter above.

     This is the whole of L-342's second fault. Before it, the upper
     atmosphere's altitude was (1.09 - 1) x 6378.1366 = 574 km, worked
     from a radius the export had rounded to three figures, while its
     source says 600. No formatter could have repaired that: no
     rounding of 574 gives 600.

     Returns null where there is nothing to say. */
  function shellKmLines(cfg, radiusAu, bodyRadiusKm, bodyRadiusFigures) {
    var radius = isDict(cfg) ? cfg.radius : null;
    if (!isDict(radius) || typeof radius.value !== "number") { return null; }
    if (typeof radiusAu !== "number") { return null; }
    var rf = servedFigureField(radius);
    // L-345: radiusText and altitudeText are the whole "<km> (<au> AU)"
    // printed from a served "in" where the node carries one; the callers
    // print them in place of the numbers below.
    var out = { radiusKm: null, radiusFigures: null,
                altitudeKm: null, altitudeFigures: null,
                radiusText: null, altitudeText: null };

    if (radius.unit === "km") {
      out.radiusKm = radius.value;              // Rule S: served in km
      out.radiusFigures = rf;
      out.radiusText = kmAndAuServed(radius);
      return out;
    }

    // A unit that is not a body radius -- AU, which the Sun's far shells
    // use -- converts by an EXACT factor, so the count passes straight
    // through and there is no surface to take an altitude from. Handled
    // before the body-radius branch because multiplying 94 AU by a solar
    // radius is how the termination shock briefly came to read 65 million
    // km instead of 14 billion. The fixture caught it.
    if (radius.unit !== "r_earth" && radius.unit !== "r_sun") {
      out.radiusKm = radiusAu * KM_PER_AU;
      out.radiusFigures = figProduct([[radius.value, rf],
                                      [KM_PER_AU, "exact"]]);
      out.radiusText = kmAndAuServed(radius);
      return out;
    }
    if (typeof bodyRadiusKm !== "number") { return null; }

    var alt = (isDict(cfg.altitude) && typeof cfg.altitude.value === "number")
      ? cfg.altitude : null;
    var rad = (isDict(cfg.radius_km) && typeof cfg.radius_km.value === "number")
      ? cfg.radius_km : null;

    // L-345: the served "in", on the kilometre row's own node where there
    // is one, else on the radius, which since the pointer moves names the
    // row it comes from.
    out.radiusText = kmAndAuServed(rad) || kmAndAuServed(radius);
    if (rad) {
      out.radiusKm = rad.value;                 // Rule S
      out.radiusFigures = servedFigureField(rad);
    } else if (alt) {                           // Rule P: planet + altitude
      out.radiusKm = bodyRadiusKm + alt.value;
      out.radiusFigures = figSum(out.radiusKm,
        [[bodyRadiusKm, bodyRadiusFigures],
         [alt.value, servedFigureField(alt)]]);
    } else {                                    // Rule P: a product
      // radiusAu * KM_PER_AU rather than value * bodyRadiusKm: the same
      // number, by the arithmetic this line has always done, so a shell
      // with no declared count prints the same bytes as before.
      out.radiusKm = radiusAu * KM_PER_AU;
      out.radiusFigures = figProduct([[radius.value, rf],
                                      [bodyRadiusKm, bodyRadiusFigures]]);
    }

    if (radius.value > 1) {
      if (alt) {
        out.altitudeText = kmAndAuServed(alt);  // L-345
        out.altitudeKm = alt.value;             // Rule S
        // L-322 Stage D, gallery patch 4: an exact altitude (the two LEO
        // edges) prints by its row's print count; the figure field is for
        // arithmetic, where an exact input is skipped.
        out.altitudeFigures = (servedFigureField(alt) === "exact")
          ? servedFigures(alt) : servedFigureField(alt);
      } else if (rad) {                         // Rule P: radius - planet
        out.altitudeKm = rad.value - bodyRadiusKm;
        out.altitudeFigures = figSum(out.altitudeKm,
          [[rad.value, servedFigureField(rad)],
           [bodyRadiusKm, bodyRadiusFigures]]);
      } else {                                  // Rule P: (radius - 1) x planet
        var d = radius.value - 1.0;
        var df = figSum(d, [[radius.value, rf], [1.0, "exact"]]);
        out.altitudeKm = d * bodyRadiusKm;
        out.altitudeFigures = figProduct([[d, df],
                                          [bodyRadiusKm, bodyRadiusFigures]]);
      }
    }
    return out;
  }

  // --- Orientation --------------------------------------------------------

  /*
   * Build the body-equatorial -> J2000-ecliptic rotation from an IAU pole.
   *
   * Same construction as the orrery's create_planet_transformation_matrix:
   * the pole is given in ICRF/J2000 EQUATORIAL coordinates, so it is rotated
   * into the ecliptic by the mean obliquity BEFORE the basis is built.
   * Omitting that step leaves rings about 23.4 degrees off the ecliptic-native
   * orbits -- a real bug the orrery hit in June 2026 and caught by render.
   */
  function poleBasis(raDeg, decDeg) {
    // L-322 Stage D: no served frame angle, no pole (see setFrameConstants).
    if (OBLIQUITY_RAD === null) return null;
    var ra = raDeg * Math.PI / 180.0;
    var dec = decDeg * Math.PI / 180.0;

    var px = Math.cos(dec) * Math.cos(ra);
    var py = Math.cos(dec) * Math.sin(ra);
    var pz = Math.sin(dec);

    var ce = Math.cos(OBLIQUITY_RAD), se = Math.sin(OBLIQUITY_RAD);
    var pyE = py * ce + pz * se;
    var pzE = -py * se + pz * ce;
    py = pyE; pz = pzE;

    // Ascending node of the body's equator on the ecliptic: perpendicular to
    // the pole and lying in the ecliptic plane.
    var h = Math.sqrt(px * px + py * py);
    var xb = [-py / h, px / h, 0.0];
    var zb = [px, py, pz];
    var yb = [
      zb[1] * xb[2] - zb[2] * xb[1],
      zb[2] * xb[0] - zb[0] * xb[2],
      zb[0] * xb[1] - zb[1] * xb[0]
    ];
    return { xb: xb, yb: yb, zb: zb };
  }

  function applyBasis(basis, x, y, z) {
    if (!basis) return [x, y, z];
    return [
      basis.xb[0] * x + basis.yb[0] * y + basis.zb[0] * z,
      basis.xb[1] * x + basis.yb[1] * y + basis.zb[1] * z,
      basis.xb[2] * x + basis.yb[2] * y + basis.zb[2] * z
    ];
  }

  // Read the orientation feature for an object, if one was served.
  function basisFor(orientationParams, slug, warn) {
    if (!orientationParams) return null;
    var pole = orientationParams.pole;
    if (!isDict(pole)) {
      warn(slug + "/orientation: no `pole` node -- rings will not be tilted");
      return null;
    }
    var ra = measured(pole.ra, "deg", slug + "/orientation/pole/ra", warn);
    var dec = measured(pole.dec, "deg", slug + "/orientation/pole/dec", warn);
    if (ra === null || dec === null) return null;
    var basis = poleBasis(ra, dec);
    if (!basis) {
      warn(slug + "/orientation: the frame angle is not served -- drawn " +
           "with no tilt");
    }
    return basis;
  }

  // --- Geometry -----------------------------------------------------------

  /*
   * Annulus point cloud between two radii, in the body's equatorial plane.
   *
   * zLayers > 1 spreads the points over `thickness` in z as evenly spaced
   * sheets. The orrery uses evenly spaced sheets for Jupiter and a random
   * z-jitter for Saturn; the deterministic form is used for both here,
   * because a reference artifact that redraws differently on each load
   * cannot be compared to itself. Saturn's served rings carry no thickness
   * at all, so the two agree on today's data.
   */
  function ringPoints(innerAu, outerAu, nTheta, nRadial, thicknessAu, zLayers) {
    var xs = [], ys = [], zs = [];
    var layers = (thicknessAu > 0 && zLayers > 1) ? zLayers : 1;
    for (var L = 0; L < layers; L++) {
      var zVal = (layers === 1)
        ? 0.0
        : (L / (layers - 1) - 0.5) * thicknessAu;
      for (var ri = 0; ri < nRadial; ri++) {
        var r = (nRadial === 1)
          ? innerAu
          : innerAu + (outerAu - innerAu) * (ri / (nRadial - 1));
        for (var t = 0; t < nTheta; t++) {
          var ang = (t / (nTheta - 1)) * 2 * Math.PI;
          xs.push(r * Math.cos(ang));
          ys.push(r * Math.sin(ang));
          zs.push(zVal);
        }
      }
    }
    return { x: xs, y: ys, z: zs };
  }

  /*
   * One radiation belt: nRings concentric loops spread over belt_thickness,
   * each loop given a sin(2*theta) vertical wobble so the band reads as a
   * belt rather than a perfect torus. Reproduces the orrery's belt shape.
   */
  function beltPoints(distanceAu, thicknessAu, nRings, nPoints) {
    var xs = [], ys = [], zs = [];
    for (var i = 0; i < nRings; i++) {
      var offset = (nRings === 1)
        ? 0.0
        : (i / (nRings - 1) - 0.5) * thicknessAu;
      var r = distanceAu + offset;
      for (var j = 0; j < nPoints; j++) {
        var ang = (j / nPoints) * 2 * Math.PI;
        xs.push(r * Math.cos(ang));
        ys.push(r * Math.sin(ang));
        // L-231 (Tony's ruling, 2026-09-15): the saddle is gone. This line
        // used to be 0.2 * r * sin(2 * ang), lifting the ring a fifth of
        // its radius TWICE per circuit -- more vertical swing than the
        // real 9.6-degree magnetic tilt would give, at twice the
        // frequency, meaning nothing. The orrery comment beside its copy
        // said the wobble made the belt "thinner near poles"; it moved
        // the whole ring instead. The ring is now flat in its own plane
        // and that plane is tilted by the caller. Any real thickness is
        // L-330's question, not a leftover wobble's.
        zs.push(0);
      }
    }
    return { x: xs, y: ys, z: zs };
  }

  function spherePoints(radiusAu, nPoints) {
    var xs = [], ys = [], zs = [];
    for (var i = 0; i < nPoints; i++) {
      var theta = -Math.PI / 2 + Math.PI * (i / (nPoints - 1));
      for (var j = 0; j < nPoints; j++) {
        var phi = 2 * Math.PI * (j / (nPoints - 1));
        xs.push(radiusAu * Math.cos(theta) * Math.cos(phi));
        ys.push(radiusAu * Math.cos(theta) * Math.sin(phi));
        zs.push(radiusAu * Math.sin(theta));
      }
    }
    return { x: xs, y: ys, z: zs };
  }

  // --- Traces -------------------------------------------------------------

  function geometryTrace(pts, center, basis, name, color, opacity, size) {
    var x = [], y = [], z = [];
    for (var i = 0; i < pts.x.length; i++) {
      var p = applyBasis(basis, pts.x[i], pts.y[i], pts.z[i]);
      x.push(p[0] + center[0]);
      y.push(p[1] + center[1]);
      z.push(p[2] + center[2]);
    }
    return {
      trace: {
        type: "scatter3d", mode: "markers",
        x: x, y: y, z: z,
        marker: { size: size, color: color, opacity: opacity },
        name: name, legendgroup: name,
        hoverinfo: "skip", showlegend: true
      },
      x: x, y: y, z: z
    };
  }

  /*
   * The single info marker. Geometry carries hoverinfo:'skip' and exactly one
   * cross marker carries the whole hover string, so a shell of several
   * thousand points routes one tooltip rather than several thousand.
   * Canonical style: size 8, cross, red border, opacity 1.
   *
   * The border follows the orrery's two-standards rule (Tony's Mode 5,
   * 2026-05-28/29; HANDOFF_shell_consolidation_stage_3_v15.md in the
   * orrery): red by default, WHITE on saturated warm fills -- the oranges,
   * the pink-reds, the dense reds -- where a red outline is lost against
   * the dots. The pale peach and golden ends of that ramp stay red. It is
   * judged per shell by eye, not by a colour threshold, so it is SERVED:
   * a row's info_border (info_borders[i] for a belt pair), mirroring the
   * orrery's shell_configs.py. The fill stays the shell's colour. (L-317)
   */
  /*
   * How far an info marker placed from a body's pole starts off it
   * (L-320, Tony's ruling of 2026-09-10: "Keep gallery's steps, shift all
   * 5 degrees"). A marker ON the pole sits on the z axis, where the room's
   * axis line runs through it and it reads poorly; the shell-set steps of
   * 20 degrees now start here instead of at zero. MODE-5 KNOB. Exported so
   * earth_geometry.js steps the terminator's marker by the same amount.
   */
  var INFO_MARKER_OFFSET_DEG = 5;

  function servedBorder(b) {
    return (typeof b === "string" && b) ? b : "red";
  }

  function infoMarker(x, y, z, color, text, legendgroup, border) {
    return {
      type: "scatter3d", mode: "markers",
      x: [x], y: [y], z: [z],
      marker: {
        size: 8, color: color, opacity: 1.0, symbol: "cross",
        line: { color: servedBorder(border), width: 2 }
      },
      name: "", legendgroup: legendgroup,
      text: [text], customdata: [legendgroup],
      hovertemplate: "%{text}<extra></extra>",
      hoverlabel: { font: { size: 11 } },
      showlegend: false
    };
  }

  // --- Per-feature renderers ---------------------------------------------

  function renderRingSystem(slug, bodyName, params, center, basis, warn) {
    var traces = [];
    var style = RING_STYLE[slug] || {};
    var keys = Object.keys(params);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (RESERVED_KEYS.indexOf(key) !== -1) continue;
      var ring = params[key];
      if (!isDict(ring) || typeof ring.inner_radius_km !== "number" ||
          typeof ring.outer_radius_km !== "number") {
        warn(slug + "/ring_system/" + key +
             ": not a ring (needs inner_radius_km and outer_radius_km) -- " +
             "not drawn");
        continue;
      }
      var st = style[key] || {
        name: key, color: "rgb(200, 200, 200)", opacity: 0.4
      };
      if (!style[key]) {
        warn(slug + "/ring_system/" + key +
             ": no declared style for this ring; drawn in the fallback grey");
      }

      var innerAu = ring.inner_radius_km / KM_PER_AU;
      var outerAu = ring.outer_radius_km / KM_PER_AU;
      var thickKm = (typeof ring.thickness_km === "number")
        ? ring.thickness_km : 0;
      var nTheta = (key.indexOf("gossamer") !== -1) ? 80 : 100;
      var nRadial = Math.max(2, Math.floor(nTheta / 10));

      var pts = ringPoints(innerAu, outerAu, nTheta, nRadial,
                           thickKm / KM_PER_AU, 3);
      var label = bodyName + ": " + st.name;
      var built = geometryTrace(pts, center, basis, label, st.color,
                                st.opacity, RING_MARKER_SIZE);
      stampShell([built.trace], key);
      traces.push(built.trace);

      // L-342: a ring edge is served as a BARE NUMBER of kilometres,
      // with nowhere for a figure count to sit, so these three lines
      // cannot carry one until the edges become measured entries. Said
      // here rather than left as a silent omission.
      var hover = label + "<br><br>" +
        "Inner edge: " + kmAndAu(ring.inner_radius_km) + "<br>" +
        "Outer edge: " + kmAndAu(ring.outer_radius_km) + "<br>" +
        (thickKm ? ("Thickness: " + kmAndAu(thickKm) + "<br>") : "") +
        "Drawn from the served cache; radii as measured.";
      hover = withTail(hover);
      var ringMarker = infoMarker(built.x[0], built.y[0], built.z[0],
                                  st.color, hover, label);
      stampShell([ringMarker], key);
      traces.push(ringMarker);
    }
    return traces;
  }

  /*
   * The served edges of one belt, as [inner, outer] in planet radii, or
   * null if they are not served. L-231: these rows landed 2026-09-14 and
   * NEITHER instrument read them -- the hover printed the typed drawn
   * width instead, as if it were the belt's width. The geometry still
   * does not use them; drawing the region between them is L-330. This
   * reads them for the hover only.
   */
  function beltSpan(params, i) {
    var prefix = (i === 0) ? "inner_belt_" : "outer_belt_";
    var lo = params[prefix + "inner_edge"];
    var hi = params[prefix + "outer_edge"];
    if (!isDict(lo) || !isDict(hi)) return null;
    if (typeof lo.value !== "number" || typeof hi.value !== "number") return null;
    // L-322 C2-b: each edge's served count rides with it, so the span line
    // prints the figures the source printed ("2", not "2.0"). An edge with
    // no count prints as it always has.
    return [lo.value, hi.value, servedFigures(lo), servedFigures(hi)];
  }

  /*
   * The band a belt's drawn distance is the midpoint of, or null.
   * L-322 C2-b: Earth's outer belt is drawn at a declared midpoint of two
   * measured band ends, EARTH_VAN_ALLEN_OUTER_BAND_LOW_L and _HIGH_L, each
   * served under its own key. A drawn midpoint is a rule, not a
   * measurement, so where a band is served the hover says so and prints
   * no kilometre line for it. A belt with no band served -- the inner
   * belt, Jupiter's -- prints exactly as before.
   */
  function beltBand(params, i) {
    var prefix = (i === 0) ? "inner_belt_" : "outer_belt_";
    var lo = params[prefix + "band_low"];
    var hi = params[prefix + "band_high"];
    if (!isDict(lo) || !isDict(hi)) return null;
    if (typeof lo.value !== "number" || typeof hi.value !== "number") return null;
    return [lo.value, hi.value, servedFigures(lo), servedFigures(hi)];
  }

  /*
   * Ring radii for one belt, evenly spaced from its inner edge to its outer
   * edge on the largest step that also lands exactly on its peak, and which
   * ring is the peak. L-322 Stage D, gallery patch 3, the page's copy of the
   * orrery's _even_belt_rings() in earth_visualization_shells.py (patch D9):
   * the step is the greatest common divisor of the two distances, edge to
   * peak and peak to edge, taken on the served decimal values. The two
   * repositories cannot share code, so the rule is written twice and both
   * are held to the same answers: ten rings every 0.1 with the peak fifth
   * for the inner belt, nine every 0.5 with the peak fourth for the outer.
   *
   * The decimals are read to a thousandth, as the orrery's
   * limit_denominator(1000) reads them. Returns {radii, peak} or {error}.
   */
  function evenBeltRings(inner, peak, outer) {
    function thousandths(v) { return Math.round(v * 1000); }
    function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
    var a = thousandths(inner), p = thousandths(peak), b = thousandths(outer);
    if (!(a < p && p < b)) {
      return { error: "belt values out of order: inner " + inner + ", peak " +
                      peak + ", outer " + outer };
    }
    var step = gcd(p - a, b - p);
    var count = (b - a) / step + 1;
    if (count > BELT_MAX_RINGS) {
      return { error: "a belt from " + inner + " to " + outer + " with its " +
                      "peak at " + peak + " needs " + count + " evenly spaced " +
                      "rings to put one on the peak; the cap is " +
                      BELT_MAX_RINGS };
    }
    var radii = [];
    for (var k = 0; k < count; k++) { radii.push((a + step * k) / 1000); }
    return { radii: radii, peak: (p - a) / step };
  }

  // One flat loop per radius, in the body's own plane (the caller tilts it).
  function ringLoops(radiiAu, nPoints) {
    var xs = [], ys = [], zs = [];
    for (var i = 0; i < radiiAu.length; i++) {
      for (var j = 0; j < nPoints; j++) {
        var ang = (j / nPoints) * 2 * Math.PI;
        xs.push(radiiAu[i] * Math.cos(ang));
        ys.push(radiiAu[i] * Math.sin(ang));
        zs.push(0);
      }
    }
    return { x: xs, y: ys, z: zs };
  }

  /* L-330 (2026-10-17): one belt's stored dots as a trace -- the dots
     whose `belt` is i, in Earth radii, scaled to AU by radiusAu and turned
     by the pole basis. Each dot is shaded by its weight w, opacity and
     size rising across BELT_DOT_ALPHA and BELT_DOT_SIZE, as the orrery
     shades them. null, with a warning, if the belt has no dots or its
     colour is not rgb(). */
  function storedBeltTrace(stored, i, radiusAu, center, basis, label, color,
                           where, warn) {
    var m = /^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/.exec(color);
    if (!m) {
      warn(where + ": belt " + i + "'s colour " + JSON.stringify(color) +
           " is not rgb(r, g, b), so its dots cannot be shaded -- not drawn");
      return null;
    }
    var pts = { x: [], y: [], z: [] }, colors = [], sizes = [];
    for (var k = 0; k < stored.x.length; k++) {
      if (stored.belt[k] !== i) continue;
      var w = Math.max(0, Math.min(1, stored.w[k]));
      pts.x.push(stored.x[k] * radiusAu);
      pts.y.push(stored.y[k] * radiusAu);
      pts.z.push(stored.z[k] * radiusAu);
      colors.push("rgba(" + m[1] + ", " + m[2] + ", " + m[3] + ", " +
                  (BELT_DOT_ALPHA[0] + (BELT_DOT_ALPHA[1] - BELT_DOT_ALPHA[0]) *
                   w).toFixed(3) + ")");
      sizes.push(BELT_DOT_SIZE[0] + (BELT_DOT_SIZE[1] - BELT_DOT_SIZE[0]) * w);
    }
    if (!pts.x.length) {
      warn(where + ": the stored drawing has no dots for belt " + i +
           " -- not drawn");
      return null;
    }
    return geometryTrace(pts, center, basis, label, colors, 1, sizes);
  }

  /* The served peak on the equator, BELT_MARKER_DEG round from +x, turned
     by the pole basis and offset to the body: where a belt's info marker
     sits when its dots are drawn (L-330). */
  function peakPoint(peakAu, center, basis) {
    var a = BELT_MARKER_DEG * Math.PI / 180;
    var p = applyBasis(basis, peakAu * Math.cos(a), peakAu * Math.sin(a), 0);
    return { x: [p[0] + center[0]], y: [p[1] + center[1]],
             z: [p[2] + center[2]] };
  }

  function renderBelts(slug, bodyName, featureKey, params, center, basis,
                       warn, halfRangeAu) {
    // L-231, Tony's ruling of 2026-09-15: belts ARE pole-oriented, drawn in
    // the body's EQUATORIAL plane. The previous comment here gave scene
    // equivalence as the reason for the ecliptic, which was a reason for
    // the two instruments to match rather than a reason for any plane; the
    // real reason was build order, since nothing ever wired the pole basis
    // in. The deciding argument: the geostationary ring is drawn in this
    // plane and sits at 6.6 R_earth, inside an outer belt served as 3 to 7,
    // and the ecliptic put those two 23.4 degrees apart in one picture.
    // The magnetic equator would be better still, but it needs a DIRECTION
    // as well as an angle and that direction turns once a day; this scene
    // is frozen and has no hour to give. The spin equator is the daily
    // average of it. Falls back to the ecliptic, with a warning, if no
    // orientation is served.
    var traces = [];
    var radiusKm = measured(params.planet_radius, "km",
                            slug + "/" + featureKey + "/planet_radius", warn);
    // L-342: the count beside it, for the kilometre line below.
    var radiusFigures = servedFigureField(params.planet_radius);
    if (radiusKm === null) {
      warn(slug + "/" + featureKey +
           ": belt distances are in planet radii and no planet_radius was " +
           "served -- nothing drawn");
      return traces;
    }
    var radiusAu = radiusKm / KM_PER_AU;

    var distances, names, colors;
    var sources = [];
    var sourceNotes = [];
    var notes = [];
    var units = [];
    var figures = [];
    // L-322 Stage D, gallery patch 4: what each belt's distance PRINTS by.
    // figures[] stays the figure field, for arithmetic; counts[] is what a
    // hover formats to, which for an exact row is its print count.
    var counts = [];
    // L-345: each belt's served node, so its km and AU print from "in".
    var beltNodes = [];
    // L-291: a belt distance may be a measured entry {value, unit
    // "R_earth", source, orrery_constant} (Earth) or a bare number in
    // planet radii (Jupiter, unchanged). Read either; carry the source.
    // L-305 item 7 (2026-09-14): "l_shell" is accepted too. L is the
    // McIlwain parameter: it labels a whole magnetic shell, and it equals
    // geocentric distance in planet radii exactly where that shell crosses
    // the magnetic equator. CORRECTED 2026-09-15 (L-231): this comment used
    // to say "These rings are drawn in that plane", and they were not --
    // they were drawn in the ecliptic, and the hover repeated the claim to
    // the visitor. What is true is that the RADIUS is the one where the
    // shell and the distance agree; the RING is drawn in the equatorial
    // plane, the daily average of the magnetic one. The hover now says
    // exactly that and no more.
    // Refusing it silently dropped BOTH Earth belts on 2026-09-14, because
    // the pair test below needs two numbers.
    function beltDistance(node, label) {
      if (typeof node === "number") return node;
      if (isDict(node) && typeof node.value === "number") {
        if (node.unit !== "r_earth" && node.unit !== "l_shell" &&
            node.unit !== undefined) {
          warn(slug + "/" + featureKey + "/" + label + ": unit is " +
               JSON.stringify(node.unit) +
               ", expected \"r_earth\" or \"l_shell\" -- not drawn");
          return null;
        }
        sources.push(node.source || null);
        // L-421 part 3: the website's note on that citation.
        sourceNotes.push(node.source_note || null);
        notes.push(node.note || null);
        units.push(node.unit || "r_earth");
        figures.push(servedFigureField(node));
        counts.push(servedFigures(node));
        beltNodes.push(node);
        return node.value;
      }
      return null;
    }
    var innerD = beltDistance(params.inner_belt_distance, "inner_belt_distance");
    var outerD = beltDistance(params.outer_belt_distance, "outer_belt_distance");
    if (Array.isArray(params.belt_distances)) {
      distances = params.belt_distances;
    } else if (typeof innerD === "number" && typeof outerD === "number") {
      distances = [innerD, outerD];
    } else {
      warn(slug + "/" + featureKey +
           ": no belt_distances and no inner/outer pair -- nothing drawn");
      return traces;
    }

    var declared = BELT_STYLE[slug] || {};
    names = params.names || declared.names || [];
    colors = params.colors || declared.colors || [];
    // L-331: the belts keep their prose as parallel lists like their names.
    var descs = Array.isArray(params.descriptions) ? params.descriptions : [];
    var abouts = Array.isArray(params.abouts) ? params.abouts : [];
    // L-349 (2026-10-06): what a measured flux peak is a peak OF, as a
    // parallel list beside the belt's other words. A fact about one
    // belt is served with that belt's words, never typed here.
    var peaksOf = Array.isArray(params.flux_peak_of) ? params.flux_peak_of
                                                    : [];
    var opacity = (typeof declared.opacity === "number") ? declared.opacity : 0.3;

    // L-322 Stage D, gallery patch 3: the typed 0.5 fallback is gone. A
    // belt whose edges are served is drawn across them (evenBeltRings); a
    // body that serves a belt_thickness instead -- Jupiter, which has no
    // edge rows yet -- keeps its band; one with neither is drawn as a
    // single ring at its distance, and a warning says so.
    var thickness = (typeof params.belt_thickness === "number" &&
                     params.belt_thickness > 0) ? params.belt_thickness : null;
    var nRings = params.n_rings || 5;
    var nPoints = params.n_points || 80;

    // L-330 (Tony's rulings, 2026-10-17): where the belts name a stored
    // drawing, they are the orrery's dots, scattered at random along
    // dipole field lines and thickest at each belt's measured peak, drawn
    // as given. They are in Earth radii in Earth's body frame, so they are
    // scaled by the served planet radius -- Earth's, the unit they are
    // in -- and turned by the pole basis like the rings were. A drawing
    // named and not served draws nothing, with a warning: falling back to
    // rings would show a shape the orrery no longer draws.
    var stored = null;
    if (isDict(params.drawing)) {
      stored = servedDots(params.drawing, slug + "/" + featureKey +
                          "/drawing", warn, "r_earth");
      if (stored === null) { return traces; }
      if (!Array.isArray(stored.w) || !Array.isArray(stored.belt) ||
          !Array.isArray(stored.belts) ||
          stored.belts.length !== distances.length) {
        warn(slug + "/" + featureKey + ": the stored drawing does not say, " +
             "for each of its dots, its weight and which of " +
             distances.length + " belts it is in -- nothing drawn");
        return traces;
      }
    }

    for (var i = 0; i < distances.length; i++) {
      var name = names[i] || ("Radiation Belt " + (i + 1));
      var color = colors[i] || "rgb(200, 200, 200)";
      if (!names[i] || !colors[i]) {
        warn(slug + "/" + featureKey + ": belt " + i +
             " has no served or declared name/colour; using a fallback");
      }
      var label = bodyName + ": " + name;
      var span = beltSpan(params, i);
      // L-322 Stage D, gallery patch 3: which rings, and which is the peak.
      var ringRadii = null, peakRing = -1, pts;
      var built = null;
      if (stored) {
        // L-330: this belt's dots, each shaded by its weight.
        built = storedBeltTrace(stored, i, radiusAu, center, basis, label,
                                color, slug + "/" + featureKey, warn);
        if (built === null) { continue; }
      } else if (span) {
        var even = evenBeltRings(span[0], distances[i], span[1]);
        if (even.error) {
          warn(slug + "/" + featureKey + ": belt " + i + ": " + even.error +
               " -- not drawn");
          continue;
        }
        ringRadii = even.radii;
        peakRing = even.peak;
      } else if (thickness === null) {
        warn(slug + "/" + featureKey + ": belt " + i + " has no served " +
             "edges and no belt_thickness -- drawn as one ring at its distance");
        ringRadii = [distances[i]];
      }
      if (stored) {
        // drawn above
      } else if (ringRadii) {
        var edgeAu = [];
        for (var ri = 0; ri < ringRadii.length; ri++) {
          if (ri !== peakRing) edgeAu.push(ringRadii[ri] * radiusAu);
        }
        pts = ringLoops(edgeAu, nPoints);
      } else {
        pts = beltPoints(distances[i] * radiusAu, thickness * radiusAu,
                         nRings, nPoints);
      }
      if (!built) {
        built = geometryTrace(pts, center, basis, label, color, opacity,
                              BELT_MARKER_SIZE);
      }
      // The peak ring, brighter and larger, as its own trace in the same
      // legend group, so the drawer still shows one row per belt.
      var peakBuilt = null;
      if (peakRing >= 0) {
        peakBuilt = geometryTrace(ringLoops([ringRadii[peakRing] * radiusAu],
                                            nPoints),
                                  center, basis, label, color,
                                  BELT_PEAK_OPACITY,
                                  BELT_MARKER_SIZE * BELT_PEAK_SIZE_FACTOR);
        peakBuilt.trace.showlegend = false;
      }
      // L-291 step 3: a belt larger than the arrival frame goes to the
      // drawer, as a shell does. Earth's inner belt at 1.5 R_earth sits
      // just outside the exhibit's 6.155e-5 AU floor and was drawn lit,
      // setting the frame the design had ruled it should not.
      // L-330: the stored dots reach no further than the served outer
      // edge, along the equator, which is where their field lines reach.
      var beltOuter = (stored && span) ? span[1]
                    : ringRadii ? ringRadii[ringRadii.length - 1]
                                : distances[i] + thickness / 2;
      var beltBeyond = (typeof halfRangeAu === "number" && halfRangeAu > 0 &&
                        beltOuter * radiusAu > halfRangeAu);
      if (beltBeyond) {
        built.trace.visible = "legendonly";
        if (peakBuilt) peakBuilt.trace.visible = "legendonly";
      }
      traces.push(built.trace);
      if (peakBuilt) traces.push(peakBuilt.trace);

      // L-305 item 7 (2026-09-14): a belt served in L is a shell label, not
      // a distance, and the ring is drawn where that shell crosses the
      // magnetic equator -- the one plane where the two numbers agree. Say
      // that rather than printing it as a centre distance.
      // L-231 (2026-09-15). Three corrections in this string.
      // (a) The old text told the visitor the ring was drawn where the L
      //     shell crosses the magnetic equator. It was not. Only the
      //     RADIUS comes from there; the ring is in the equatorial plane.
      // (b) "Band thickness: 0.5 radii" printed a TYPED drawing choice as
      //     if it were the belt's width, a few lines above a served note
      //     giving the real span. The served edges are now read and shown
      //     beside it, and the drawn width is named as a choice.
      // (c) The plane is now stated, with what it approximates.
      // L-231 (2026-09-15): the magnetic tilt is now served, as a row
      // pointing at EARTH_DIPOLE_TILT_DEG, so the sentence can carry the
      // figure. It names its model and epoch because the tilt drifts.
      // If no tilt row is served -- Jupiter's belts have none -- the
      // sentence still runs, just without the number.
      // Soft read: absent is normal (Jupiter), a wrong unit is not.
      var tilt = null;
      if (isDict(params.magnetic_tilt)) {
        tilt = measured(params.magnetic_tilt, "deg",
                        slug + "/" + featureKey + "/magnetic_tilt", warn);
      }
      // L-322 C2-b: the tilt's rate of change, computed in the store from
      // IGRF-13's coefficients and served beside it. Absent is normal.
      var tiltRate = null;
      if (isDict(params.magnetic_tilt_rate)) {
        tiltRate = measured(params.magnetic_tilt_rate, "deg_per_year",
                            slug + "/" + featureKey + "/magnetic_tilt_rate",
                            warn);
      }
      var band = beltBand(params, i);
      // L-331 (2026-09-16): opens with the served description; "sourced",
      // "drawing choice" and "illustrative" are gone (Tony: no compressed
      // language in the hover), and the closing line with them, since the
      // description says what the belt is. The tilt and the plane stay,
      // in plain words: the tilt is quoted because it is served (L-231),
      // and smoke_earth_geometry.js pins both. The L-shell aside is one
      // line now; that and the width line pay for the description.
      // L-322 C2-b (Tony's approval of the words, 2026-09-22): where a band
      // is served, the drawn distance is described as the rule it is -- the
      // halfway point of the band -- and there is no kilometre line, since
      // a rule is not printed as if it were measured. The band's two ends
      // print at their served counts. "L" is said in words (distance out at
      // the magnetic equator) rather than named.
      // L-349 (2026-10-06). The line said "where the measured particle
      // flux peaks" for every belt with no band, Jupiter's included,
      // whose distances are typed with no source (L-181). Now it says
      // "measured" only for a row served with a source, and names the
      // particles only when flux_peak_of does. Earth's inner belt reads
      // in Tony's approved words, "Confirmed as recommended",
      // 2026-10-05; Baker et al. (2018), the row's source, is for
      // inner-zone proton fluxes.
      var unbandedLead = function (i) {
        // L-330: the dots are thickest at the peak, not drawn on it.
        var at = (stored ? "Thickest at " : "Drawn at ") +
                 fmtServed(distances[i], counts[i], 1) +
                 " " + bodyName + " radii";
        if (!sources[i]) return at;
        var what = (typeof peaksOf[i] === "string" && peaksOf[i])
          ? "the measured flux of " + peaksOf[i]
          : "the measured particle flux";
        return wrapHover(at + " from " + bodyName + "'s center, at the" +
                         " magnetic equator: near where " + what +
                         " is greatest.");
      };
      // L-421: the band sentence is the belt's served hovers_band.
      var bandWords = band ? beltWords(params, "hovers_band", i) : null;
      var drawnLines = band
        ? (bandWords === null ? "" :
           servedHover(bandWords, {
             drawn: fmtServed(distances[i], counts[i], 1),
             low: fmtServed(band[0], band[2], 1),
             high: fmtServed(band[1], band[3], 1)
           }, slug + "/" + featureKey + "/hovers_band/" + i, warn) + "<br>")
        : unbandedLead(i) +
          (units[i] === "l_shell"
            ? SOFT_BR + "(given as L = " + fmtServed(distances[i], counts[i], 1) +
              ": where that field line crosses the magnetic equator)<br>"
            : "<br>") +
          "= " + (kmAndAuServed(beltNodes[i]) ||
                  kmAndAu(distances[i] * radiusKm,
                          figProduct([[distances[i], figures[i]],
                                      [radiusKm, radiusFigures]]))) + "<br>";
      // L-322 C2-b: the tilt prints at its served count, with the epoch
      // and model it belongs to and, where served, its rate. The epoch and
      // the model name are typed here: the store computes the tilt from
      // IGRF-13's epoch-2020.0 coefficients and has no row that says so
      // (recorded on L-322 as a class). A body with no tilt served keeps
      // the sentence it had.
      var ringLines = (tilt === null)
        ? "The ring lies in " + bodyName + "'s equatorial plane, the daily" +
          " average of the" + SOFT_BR + "magnetic equator, " +
          "which is tilted from it and turns with " + bodyName +
          SOFT_BR + "once a day."
        // L-379 (2026-10-06): Tony's approved words. L-421: they are the
        // belt's served hovers_plane, with the year and the model, whose
        // source is the tilt row's; only the two numbers are filled here.
        // L-330: printed in the i panel (planeSentence), not the hover.
        : "";
      var planeSentence = (tilt === null ||
                           beltWords(params, "hovers_plane", i) === null) ? "" :
        (servedSentence(beltWords(params, "hovers_plane", i), {
           tilt: fmtServed(tilt, servedFigures(params.magnetic_tilt), 1),
           rate: (tiltRate === null
             ? ""
             : ", " + (tiltRate < 0 ? "shrinking" : "growing") + " " +
               fmtServed(Math.abs(tiltRate),
                         servedFigures(params.magnetic_tilt_rate), 4) +
               " degrees a year")
         }, slug + "/" + featureKey + "/hovers_plane/" + i, warn) || "");
      // L-322 Stage D, gallery patch 3: where the rings run across the
      // belt, the hover says what they are, as the orrery's does since D9.
      // The drawn-width line is only for a band served as a thickness.
      // L-421: the belt's served hovers_rings. L-330 (2026-10-17): the
      // belt's served hovers_shape, which says what the dots are, printed
      // where the stored dots are drawn; the rings' words are gone.
      var shapeWords = beltWords(params, "hovers_shape", i);
      var ringsLine = (stored && shapeWords !== null)
        ? servedHover(shapeWords, {},
                      slug + "/" + featureKey + "/hovers_shape/" + i,
                      warn) + "<br>"
        : "";
      var widthLine = (thickness !== null && !ringRadii)
        ? "Drawn " + thickness.toFixed(1) + " radii wide, a width chosen for" +
          " the picture.<br>"
        : "";
      // L-330 (Tony's ruling of 2026-10-17, the 17-line ceiling): the
      // served plane sentence, with its tilt, is printed in the i panel,
      // before the field lines' citation, not in the hover. A belt with no
      // tilt served (Jupiter's) keeps its plane sentence in the hover.
      var planeInPanel = (tilt !== null);
      var planeText = planeInPanel ? planeSentence : "";
      // L-578: the box's first cut; the lines below mix the measured
      // extent with how it is drawn, so the second cut is the box whole.
      var beltCut = (label + "<br><br>" + descLine({description: descs[i]})).length;
      var hover = label + "<br><br>" + descLine({description: descs[i]}) +
        ringsLine +
        drawnLines +
        (span
          ? "Measured extent: " + fmtServed(span[0], span[2], 1) + " to " +
            fmtServed(span[1], span[3], 1) + " " + bodyName + " radii" +
            (planeInPanel ? "" : "<br>")
          : "") +
        widthLine +
        (planeInPanel ? "" : ringLines);
      // L-231 follow-up (2026-09-15): the citation and the served note
      // both moved to the i panel. Earth's belts are flux PEAKS rather than
      // edges, which is what that note says, and the panel is where it is
      // said now -- with the pointer below telling the reader so.
      hover = withTail(hover);
      // L-305 item 7 (2026-09-14), Mode 5: the marker sat at point zero of
      // the first ring, which is exactly on the +x axis, where it collided
      // with the axis line. Move it round by a declared angle instead. The
      // index is computed from n_points so the angle holds if the ring
      // sampling changes. MODE-5 KNOB: raise or lower BELT_MARKER_DEG.
      var markerIdx = Math.round(nPoints * (BELT_MARKER_DEG / 360)) % nPoints;
      // L-322 Stage D, gallery patch 3: on the peak ring where there is one,
      // as the orrery's marker sits on its peak ring since D9.
      // L-330: with the stored dots, at the served peak on the equator,
      // BELT_MARKER_DEG round from the +x axis, as on the ring before.
      var onRing = stored
        ? peakPoint(distances[i] * radiusAu, center, basis)
        : (peakBuilt || built);
      if (stored) { markerIdx = 0; }
      var beltMarker = infoMarker(onRing.x[markerIdx], onRing.y[markerIdx],
                                  onRing.z[markerIdx],
                                  color, hover, label,
                                  Array.isArray(params.info_borders)
                                    ? params.info_borders[i] : undefined);
      if (beltBeyond) beltMarker.visible = "legendonly";
      markBox([beltMarker], beltCut, hover.length);
      // L-291 step 3: the belt's link and source ride in meta for the
      // i-panel, as every shell's do. Before this the panel read "No link
      // on file" for both Earth belts while the served row carried one.
      var linkCfg = {};
      if (Array.isArray(params.info_urls) && typeof params.info_urls[i] === "string") {
        linkCfg.info_url = params.info_urls[i];
      }
      if (sources[i]) linkCfg.source = sources[i];
      if (sourceNotes[i]) linkCfg.source_note = sourceNotes[i];
      // L-231 follow-up (2026-09-15): the belt's served note left the hover
      // with its citation. It says these are flux PEAKS rather than edges,
      // which is the whole point of the row, so it travels to the panel.
      if (notes[i]) linkCfg.note = notes[i];
      if (typeof abouts[i] === "string" && abouts[i]) linkCfg.about = abouts[i];
      // L-330: what the panel prints after the citation for this belt --
      // for Earth's, the field lines' source, which has no row in the
      // orrery's store.
      var detailParts = [];
      if (planeText) detailParts.push(planeText);
      if (Array.isArray(params.details) && typeof params.details[i] === "string" &&
          params.details[i]) {
        detailParts.push(params.details[i]);
      }
      if (detailParts.length) linkCfg.detail = detailParts.join(" ");
      // L-597: this belt's short box, null where its box fits.
      if (Array.isArray(params.box_shorts) && isDict(params.box_shorts[i])) {
        linkCfg.box_short = params.box_shorts[i];
      }
      traces.push(beltMarker);
      var beltTraces = peakBuilt ? [built.trace, peakBuilt.trace, beltMarker]
                                 : [built.trace, beltMarker];
      stampLink(beltTraces, linkCfg);
      // L-334 stage B: a belt is served as a member of parallel lists
      // (names, colors) rather than under a key of its own, so there is
      // no per-belt key to stamp and both belts carry the feature key.
      // An arrival block naming "van_allen_belts" therefore draws both,
      // which is what the served shape supports.
      stampShell(beltTraces, featureKey);
    }
    return traces;
  }

  function renderAtmosphereShell(slug, bodyName, params, center, warn) {
    var traces = [];
    var radiusKm = measured(params.planet_radius, "km",
                            slug + "/atmosphere_shell/planet_radius", warn);
    if (radiusKm === null) {
      warn(slug + "/atmosphere_shell: shell radii are fractions of the " +
           "planet radius and none was served -- nothing drawn");
      return traces;
    }
    var radiusAu = radiusKm / KM_PER_AU;

    var keys = Object.keys(params);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (RESERVED_KEYS.indexOf(key) !== -1) continue;
      var cfg = params[key];
      if (!isDict(cfg) || typeof cfg.radius_fraction !== "number") {
        warn(slug + "/atmosphere_shell/" + key +
             ": not a shell (needs radius_fraction) -- not drawn");
        continue;
      }
      var shellAu = cfg.radius_fraction * radiusAu;
      var nPoints = cfg.n_points || 20;
      var label = bodyName + ": " + (cfg.name || key);
      var color = cfg.color || "rgb(200, 200, 200)";
      var opacity = (typeof cfg.opacity === "number") ? cfg.opacity : 0.4;
      var size = SHELL_MARKER_SIZE[key] || 2.5;

      var pts = spherePoints(shellAu, nPoints);
      var built = geometryTrace(pts, center, null, label, color, opacity, size);
      stampShell([built.trace], key);
      traces.push(built.trace);

      // Single info marker 5% above the shell radius, INFO_MARKER_OFFSET_DEG
      // off the north pole (L-320).
      // L-342: radius_fraction is a typed number with no figure count,
      // so these two kilometre lines cannot carry one. No object in the
      // served data uses this shape at gallery cdfa74c3 -- nothing
      // reaches this hover -- which is why it is noted and not changed.
      var hover = label + "<br><br>" + descLine(cfg) +
        "Radius: " + cfg.radius_fraction.toFixed(2) + " " + bodyName +
        " radii<br>" +
        "= " + kmAndAu(cfg.radius_fraction * radiusKm) + "<br>" +
        "Altitude above surface: " +
        kmAndAu((cfg.radius_fraction - 1.0) * radiusKm);
      hover = withTail(hover);
      var offPole = (Math.PI / 180) * INFO_MARKER_OFFSET_DEG;
      var atmMarker = infoMarker(
        center[0] + shellAu * 1.05 * Math.sin(offPole),
        center[1],
        center[2] + shellAu * 1.05 * Math.cos(offPole),
        color, hover, label, cfg.info_border);
      stampShell([atmMarker], key);
      traces.push(atmMarker);
    }
    return traces;
  }


  /*
   * mulberry32: a small seeded generator, so the band is the same cloud on
   * every render rather than re-rolling. The orrery seeds a numpy
   * RandomState with the same number; the sequences differ and cannot be
   * made to agree, so the two instruments draw the same SHAPE from the same
   * parameters with different individual points. Nothing downstream depends
   * on the points: the golden fingerprint records feature keys, and these
   * are drawn in the browser.
   */
  function seededRandom(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /*
   * Point cloud for a helmet-and-stalk streamer band, in SOLAR RADII in the
   * body frame. Port of create_streamer_band_shape (L-224); the caller
   * rotates into the ecliptic with the solar pole basis.
   *
   * Below the cusp the band is a closed arcade -- wide, dense, bounded.
   * Above it, an open stalk that thins into the slow wind and has no outer
   * edge. One object whose character changes with radius, which is what it
   * is.
   *
   * NO VISIBLE EDGE, BY CONSTRUCTION: alpha is evaluated at each point's OWN
   * jittered radius, never at the radius of the shell it was sampled from. A
   * point jittered past the fade radius would otherwise carry a non-zero
   * alpha from inside it and draw a stray rim.
   */
  function streamerBandPoints(cuspR, fadeR, d, baseR) {
    // L-460 (2026-10-21): the band starts at the corona's base, a served
    // row, not at a number in the drawing block.
    var outR = d.outer_radius;
    var baseW = d.base_half_width_deg * Math.PI / 180;
    var cuspW = d.cusp_half_width_deg * Math.PI / 180;
    var warp = d.warp_amp_deg * Math.PI / 180;
    var rand = seededRandom(d.seed);
    var span = Math.max(1e-9, fadeR - cuspR);
    var nH = d.n_radial_helmet, nS = d.n_radial_stalk;

    function fadeFraction(r) {
      return Math.min(1, Math.max(0, (r - cuspR) / span));
    }
    function alphaAt(r) {
      if (r <= cuspR) return d.max_alpha;
      return d.max_alpha * Math.pow(1 - fadeFraction(r), d.fade_exponent);
    }
    function sizeAt(r) {
      if (r <= cuspR) return d.base_marker_size;
      return d.base_marker_size +
        (d.tip_marker_size - d.base_marker_size) * fadeFraction(r);
    }

    var dH = (cuspR - baseR) / Math.max(1, nH - 1);
    var dS = (outR - cuspR) / Math.max(1, nS - 1);
    var shells = [], i;
    for (i = 0; i < nH; i++) shells.push([baseR + dH * i, true]);
    for (i = 1; i < nS; i++) shells.push([cuspR + dS * i, false]);

    var out = {x: [], y: [], z: [], alpha: [], size: []};
    for (var s = 0; s < shells.length; s++) {
      var rShell = shells[s][0], inHelmet = shells[s][1];
      var halfW, nLon, nLat, step;
      if (inHelmet) {
        var t = (cuspR === baseR) ? 0 : (rShell - baseR) / (cuspR - baseR);
        t = Math.min(1, Math.max(0, t));
        halfW = cuspW + (baseW - cuspW) * Math.pow(1 - t, d.helmet_exponent);
        nLon = d.n_lon; nLat = d.n_lat; step = dH;
      } else {
        var u = Math.min(1, Math.max(0,
          (rShell - cuspR) / Math.max(1e-9, outR - cuspR)));
        halfW = cuspW * (1 - d.stalk_taper * u);
        // Density thins outward as well as alpha. Opacity alone reads as a
        // uniform sheet turned down; thinning reads as a sheet coming apart,
        // which is what happens.
        nLon = Math.max(10, Math.round(d.n_lon * (1 - 0.70 * u)));
        nLat = Math.max(3, Math.round(d.n_lat * (1 - 0.45 * u)));
        step = dS;
      }
      var latJit = halfW * d.jitter / Math.max(1, nLat - 1);
      for (var j = 0; j < nLon; j++) {
        var lon = 2 * Math.PI * j / nLon;
        var lam0 = warp * Math.sin(d.warp_lobes * lon);
        for (var k = 0; k < nLat; k++) {
          var off = (nLat === 1) ? 0
            : -halfW + (2 * halfW) * k / (nLat - 1);
          var rPt = Math.min(outR, Math.max(baseR,
            rShell + d.jitter * step * (rand() * 2 - 1)));
          var lam = lam0 + off + latJit * (rand() * 2 - 1);
          var cosLam = Math.cos(lam);
          out.x.push(rPt * cosLam * Math.cos(lon));
          out.y.push(rPt * cosLam * Math.sin(lon));
          out.z.push(rPt * Math.sin(lam));
          out.alpha.push(alphaAt(rPt));
          out.size.push(sizeAt(rPt));
        }
      }
    }
    return out;
  }

  /*
   * VISITOR_WORDING -- L-331 (Tony, 2026-09-16: "In general we should
   * avoid compressed language in the hovertext"). The hover is the glance
   * a visitor reads; project words like "declared", "served" and "drawing
   * choice" mean nothing to them. These four sentences replace citations
   * that moved to the i panel and say, in plain words, what is drawn and
   * what is not measured. Each is one hover's caveat, kept beside its
   * number. Reworded hovers go to Tony before they ship; edit here.
   */
  var STREAMER_CAVEAT =
    "Its warp and width are drawn to show the shape, not measured.";
  // L-421 (2026-10-11): HILLS_CAVEAT, the Hills cloud's typed caveat,
  // is gone. The cloud is drawn from the orrery's own dots, and what the
  // drawing shows and what the paper says are the cloud's served words.
  // L-421 (2026-10-06): the clumpy outer cloud's caveat and the galactic
  // tide's (L-406, Tony's approved words of 2026-10-02) say what is not
  // known about nature, so they are served as each shape's `hover` and
  // printed by servedHover(), beside the served note that says the same.

  /*
   * L-331 (2026-09-16). A shell set's `source` sits at the top of its
   * config and stampLink() reads it there. The Sun's custom shapes keep
   * their citations on their MEASURED FIELDS instead -- cusp_radius,
   * fade_radius, inner_radius, outer_radius, and the galactic tide's
   * galactic_pole and density (L-406; typical_radius until then) -- which is
   * why those four hovers were carrying them and the i panel was not.
   * Gather them into one string, labelled the way the hover used to
   * label them, on a shallow copy of the config that stampLink() can read
   * like any other feature's. The panel's Source line is plain text, so
   * the parts are joined with "; " rather than a break.
   */
  function withGatheredSource(cfg, fields) {
    var parts = [];
    var items = [];
    for (var i = 0; i < fields.length; i++) {
      var f = cfg[fields[i][0]];
      if (isDict(f) && typeof f.source === "string" && f.source) {
        // L-421 part 3: the orrery's citation, then the website's note on
        // it, in the one plain-text Source line these always shared.
        parts.push(fields[i][1] + ": " + f.source +
                   (typeof f.source_note === "string" && f.source_note
                     ? " -- " + f.source_note : ""));
        // L-456 (2026-10-20): the same citations as a list, one to a line
        // in the i panel (gallery/source_list.js). The joined line above
        // is unchanged, so every check that reads it reads the same.
        items.push({ label: fields[i][1], text: f.source,
                     note: (typeof f.source_note === "string" && f.source_note)
                       ? f.source_note : null });
      }
    }
    if (!parts.length) return cfg;
    var copy = {};
    for (var k in cfg) {
      if (Object.prototype.hasOwnProperty.call(cfg, k)) copy[k] = cfg[k];
    }
    copy.source = parts.join("; ");
    copy.source_items = items;
    return copy;
  }

  function renderStreamerBand(slug, bodyName, cfg, where, center, basis,
                              starRadiusKm, warn, starRadiusFigures) {
    if (typeof starRadiusKm !== "number") {
      warn(where + ": a streamer band is measured in R_sun but no star " +
           "radius was served for this group -- nothing drawn");
      return [];
    }
    var cuspR = measuredRadiusRsun(cfg.cusp_radius, where + "/cusp_radius", warn);
    var fadeR = measuredRadiusRsun(cfg.fade_radius, where + "/fade_radius", warn);
    // L-460: where the band starts, the corona's base, served and linked.
    var baseR = measuredRadiusRsun(cfg.base_radius, where + "/base_radius", warn);
    var d = cfg.drawing;
    if (cuspR === null || fadeR === null || baseR === null || !isDict(d)) {
      warn(where + ": needs base_radius, cusp_radius, fade_radius and a " +
           "drawing block -- nothing drawn");
      return [];
    }
    if (basis === null) {
      // Reported rather than drawn flat. A band in the ecliptic instead of
      // the solar equator is the L-229 defect, and it looks plausible, which
      // is why it went unnoticed in the orrery for weeks.
      warn(where + ": no solar pole served, so the band would lie in the " +
           "ecliptic rather than the solar equator (L-229) -- not drawn");
      return [];
    }

    var pts = streamerBandPoints(cuspR, fadeR, d, baseR);
    var scale = starRadiusKm / KM_PER_AU;
    var xs = [], ys = [], zs = [], colors = [];
    var base = (cfg.color || "rgb(255, 200, 80)")
      .replace("rgb(", "").replace(")", "");
    for (var i = 0; i < pts.x.length; i++) {
      var p = applyBasis(basis, pts.x[i] * scale, pts.y[i] * scale,
                         pts.z[i] * scale);
      xs.push(center[0] + p[0]);
      ys.push(center[1] + p[1]);
      zs.push(center[2] + p[2]);
      colors.push("rgba(" + base + ", " + pts.alpha[i].toFixed(4) + ")");
    }

    var label = bodyName + ": " + (cfg.name || "Streamer Belt");
    var traces = [{
      type: "scatter3d", mode: "markers", x: xs, y: ys, z: zs,
      marker: {size: pts.size, color: colors},
      name: label, legendgroup: label, showlegend: true, hoverinfo: "skip"
    }];

    // The info marker sits just outside the band's edge AT THE CUSP -- the
    // pinch is where the eye goes and where the physics is. Deliberately not
    // at a pole: this is a band, and the poles are empty by design.
    var m = applyBasis(basis, cuspR * scale * 1.12, 0, 0);
    // L-371: the cusp and the fade print by their served counts, and
    // their km and AU from the served "in", where those are served;
    // otherwise as before. The cusp note, Tony's approved words, takes
    // its numbers from the served range.
    var cuspNote = (typeof cfg.cusp_note === "string" && cfg.cusp_note)
      ? fillNote(cfg.cusp_note, cfg, cfg.cusp_radius, where, warn) : null;
    // L-578 (Dec 11): the box's first cut, after the description; its
    // figures and notes interleave, so the second is the box whole.
    var streamerCut = (label + "<br><br>" + descLine(cfg)).length;
    var hover = label + "<br><br>" + descLine(cfg) +
      "Cusp: " + (servedText(cfg.cusp_radius) || cuspR) + " solar radii<br>= " +
      (kmAndAuServed(cfg.cusp_radius) ||
       kmAndAu(cuspR * starRadiusKm,
               figProduct([[cuspR, servedFigureField(cfg.cusp_radius)],
                           [starRadiusKm, starRadiusFigures]]))) + "<br>" +
      (cuspNote !== null ? wrapHover(cuspNote) + "<br>" : "") +
      "Fades to nothing by: " + (servedText(cfg.fade_radius) || fadeR) +
      " solar radii<br>= " +
      (kmAndAuServed(cfg.fade_radius) ||
       kmAndAu(fadeR * starRadiusKm,
               figProduct([[fadeR, servedFigureField(cfg.fade_radius)],
                           [starRadiusKm, starRadiusFigures]]))) + "<br>" +
      STREAMER_CAVEAT;
    // L-331 (2026-09-16): the two citations that sat here reach the i
    // panel through withGatheredSource() at the dispatcher; the hover
    // ends with the pointer line like every other hover has since L-231.
    hover = withTail(hover);
    traces.push(markBox([infoMarker(center[0] + m[0], center[1] + m[1],
                           center[2] + m[2],
                           cfg.color || "rgb(255, 200, 80)", hover, label,
                           cfg.info_border)], streamerCut, hover.length)[0]);
    return traces;
  }

  /*
   * AU alongside km, in that order for the far shells: at 100,000 AU the km
   * figure is 15 digits and unreadable, so AU leads here while kmAndAu()
   * keeps leading with km for everything inside the corona.
   */
  function fmtAu(au) {
    return au.toLocaleString("en-US", {maximumFractionDigits: 0}) + " AU (" +
      (au * KM_PER_AU).toPrecision(3) + " km)";
  }

  function measuredAu(node, where, warn) {
    if (!isDict(node) || typeof node.value !== "number") {
      warn(where + ": expected a measured radius {value, unit}");
      return null;
    }
    if (node.unit !== "au") {
      warn(where + ": unit is " + JSON.stringify(node.unit) +
           ", expected \"au\"");
      return null;
    }
    return node.value;
  }

  function cloudTrace(xs, ys, zs, center, label, color, opacity, size) {
    var X = [], Y = [], Z = [];
    for (var i = 0; i < xs.length; i++) {
      X.push(center[0] + xs[i]);
      Y.push(center[1] + ys[i]);
      Z.push(center[2] + zs[i]);
    }
    return {
      type: "scatter3d", mode: "markers", x: X, y: Y, z: Z,
      marker: {size: size, color: color, opacity: opacity},
      name: label, legendgroup: label, showlegend: true, hoverinfo: "skip"
    };
  }

  /*
   * L-434 (2026-10-22): the galactic tide's faint double cone, the
   * orrery's of L-420 (Tony's choice of 2026-10-06; on the phone, his
   * ruling of 2026-10-20, talk 2). Not stored: it is served rows and a
   * formula, worked out here as the orrery works it out. The density the
   * tide is drawn by goes as |sin b cos b|, largest where sin b equals
   * cos b, so at b = arctan(1), north and south of the galaxy's plane.
   * Each half is a band of triangles about the served pole (`basis`),
   * from where the cloud is full (fullAu) to its outer edge (outerAu).
   * It is not a surface any comet is on. steps is a rendering setting.
   */
  function tideConeTraces(basis, fullAu, outerAu, steps, center, label,
                          color, opacity) {
    var bPeak = Math.atan(1.0), out = [];
    for (var s = 0; s < 2; s++) {
      var b = (s === 0 ? 1 : -1) * bPeak;
      var X = [], Y = [], Z = [], I = [], J = [], K = [];
      var edges = [fullAu, outerAu];
      for (var e = 0; e < 2; e++) {
        for (var k = 0; k < steps; k++) {
          var phi = 2 * Math.PI * k / steps;
          var p = applyBasis(basis,
                             edges[e] * Math.cos(b) * Math.cos(phi),
                             edges[e] * Math.cos(b) * Math.sin(phi),
                             edges[e] * Math.sin(b));
          X.push(center[0] + p[0]); Y.push(center[1] + p[1]);
          Z.push(center[2] + p[2]);
        }
      }
      for (var q = 0; q < steps; q++) {
        var nx = (q + 1) % steps;
        I.push(q, nx); J.push(nx, steps + nx); K.push(steps + q, steps + q);
      }
      out.push({
        type: "mesh3d", x: X, y: Y, z: Z, i: I, j: J, k: K,
        color: color, opacity: opacity, flatshading: true,
        hoverinfo: "skip", name: label, legendgroup: label,
        showlegend: false
      });
    }
    return out;
  }

  /*
   * L-421 (2026-10-11, Tony's option A): a stored drawing's dots, as the
   * orrery placed them, in the drawing's own frame, centred on the body.
   * Nothing here places a dot. null, with a warning, when the drawing was
   * not served or is not dots in the unit the caller draws in: "au" (the
   * Hills cloud, the ecliptic of J2000) unless `unit` says otherwise --
   * L-330 (2026-10-17): Earth's belts are in "r_earth", Earth's body
   * frame. Lists the file carries beside x, y and z -- the belts' w, each
   * dot's weight, and belt, which belt it is in -- come back too, and
   * must have one entry per dot.
   */
  function servedDots(d, where, warn, unit) {
    var want = unit || "au";
    var name = d.dots, got = DRAWINGS[name];
    if (typeof name !== "string" || !isDict(got)) {
      warn(where + ": the stored drawing " + JSON.stringify(name) +
           " was not served -- its dots are not drawn");
      return null;
    }
    var n = got.dots, k, extra = ["w", "belt"];
    var bad = (got.unit !== want || typeof n !== "number" ||
               !Array.isArray(got.x) || !Array.isArray(got.y) ||
               !Array.isArray(got.z) || got.x.length !== n ||
               got.y.length !== n || got.z.length !== n);
    for (k = 0; !bad && k < extra.length; k++) {
      if (got[extra[k]] !== undefined &&
          !(Array.isArray(got[extra[k]]) && got[extra[k]].length === n)) {
        bad = true;
      }
    }
    if (bad) {
      warn(where + ": the stored drawing " + JSON.stringify(name) +
           " is not " + n + " dots in " + want + " -- not drawn");
      return null;
    }
    return { x: got.x, y: got.y, z: got.z, w: got.w, belt: got.belt,
             belts: got.belts };
  }

  // L-588: a source served as its text and its address, as the i panel's
  // list takes it (gallery/source_list.js): the address after the text.
  function citedItem(s) {
    return { label: (typeof s.label === "string" && s.label) ? s.label : null,
             text: s.text + ". " + s.url, note: null };
  }

  /*
   * L-411 (2026-10-17): a plain shell's words -- its description, about and
   * note -- may name served numbers in braces: {radius}, the shell's own,
   * and any other number linked on the entry (a member carrying an
   * orrery_constant) by its key. Each prints at its served count, so the
   * words retype no number a row holds. Each number the words name brings
   * its citation to the Source line after the shell's own, so a claim the
   * words make keeps a citation the visitor can see; a linked number the
   * words do not name leaves the Source line as it was. A brace that cannot be filled is
   * warned about and that field is not shown, rather than shown with a hole.
   * L-588: a surface that serves its box's list of sources prints that list
   * instead, and a shell's color_source is listed after its figures'.
   */
  function withShellWords(cfg, where, warn) {
    // Only a number the words actually name is printed, and brings its
    // citation along. L-455 (2026-10-18): the others are not even read,
    // so a linked number read only to draw (the magnetotail's drawn end,
    // an exact row with no print count) raises no warning here.
    var named = {};
    ["description", "measure", "about", "note"].forEach(function (field) {
      if (typeof cfg[field] !== "string") return;
      cfg[field].replace(/\{(\w+)\}/g, function (m, k) {
        named[k] = true;
        // L-558: {key_plain} and {key_unc} name the number {key} names.
        named[k.replace(/_(plain|unc)$/, "")] = true;
        return m;
      });
    });
    var vals = { radius: servedText(cfg.radius) };
    servedForms(vals, "radius", cfg.radius);
    var linked = [];
    for (var k in cfg) {
      if (!Object.prototype.hasOwnProperty.call(cfg, k)) continue;
      if (k === "radius" || k === "drawn_radius" || !named[k]) continue;
      var n = cfg[k];
      if (isDict(n) && typeof n.orrery_constant === "string" &&
          typeof n.value === "number") {
        vals[k] = servedText(n);
        servedForms(vals, k, n);
        linked.push({ __key: k, source: n.source });
      }
    }
    var copy = withFilledWords(cfg, vals, where, warn);
    if (typeof copy.description === "string" &&
        /\{\w+\}/.test(copy.description)) {
      var d = servedSentence(copy.description, vals,
                             where + "/description", warn);
      if (d === null) { delete copy.description; } else { copy.description = d; }
    }
    var parts = [];
    for (var i = 0; i < linked.length; i++) {
      var s = linked[i].source;
      // A citation already on the Source line is not printed twice: the
      // two ends of one range, or a row the shell's own citation inherits.
      if (typeof s === "string" && s && parts.indexOf(s) < 0 &&
          !(typeof copy.source === "string" && copy.source.indexOf(s) >= 0)) {
        parts.push(s);
      }
    }
    // L-588: a surface that serves its box's whole list of sources, the
    // orrery's (a source for every sentence, a figure's own among them),
    // prints that list and no figure's citation again.
    if (Array.isArray(cfg.source_items) && cfg.source_items.length) {
      copy.source_items = cfg.source_items.map(citedItem);
      copy.source = copy.source_items.map(function (it) {
        return it.text; }).join("; ");
      delete copy.source_note;
      return copy;
    }
    // L-588: a color that is measured brings its own source, last.
    var colorItem = isDict(cfg.color_source)
      ? citedItem({ label: "Color", text: cfg.color_source.text,
                    url: cfg.color_source.url }) : null;
    if (!parts.length && !colorItem) return copy;
    var own = (typeof copy.source === "string" && copy.source)
      ? copy.source + (typeof copy.source_note === "string" &&
                       copy.source_note ? " -- " + copy.source_note : "")
      : null;
    // L-456 (2026-10-20): the same citations as a list for the i panel,
    // the shell's own first with its note, then each number's.
    var items = [];
    if (own) {
      items.push({ label: null, text: copy.source,
                   note: (typeof copy.source_note === "string" &&
                          copy.source_note) ? copy.source_note : null });
    }
    for (var p = 0; p < parts.length; p++) {
      items.push({ label: null, text: parts[p], note: null });
    }
    if (colorItem) { items.push(colorItem); parts.push(colorItem.text); }
    copy.source = (own ? [own] : []).concat(parts).join("; ");
    copy.source_items = items;
    delete copy.source_note;
    return copy;
  }

  /*
   * L-558 (Dec 16, 2026): the two other ways a shell's words say a served
   * number. {key_plain} is the number at its served count with no
   * thousands comma, as the orrery prints a row it does not group (under
   * 1,000, or with exactly three decimals, L-600);
   * {key_unc} is the row's stated uncertainty as served, the
   * string the orrery's "give or take" prints ("0.1"). A node that serves
   * neither leaves both out, and a word naming one is warned about, as
   * any brace is.
   */
  function servedForms(vals, key, node) {
    if (!isDict(node) || typeof node.value !== "number") return;
    var c = servedFigures(node);
    if (typeof c === "number") { vals[key + "_plain"] = sigFigures(node.value, c); }
    if (typeof node.uncertainty === "string" && node.uncertainty) {
      vals[key + "_unc"] = node.uncertainty;
    }
  }

  /*
   * L-421 (2026-10-11): a served `about` or `note` may name served
   * numbers in braces, filled here from `vals` (each already printed from
   * a served row) on a shallow copy of the config, which stampLink()
   * then carries to the i panel. A brace that cannot be filled is warned
   * about and that paragraph is not shown, rather than shown with a hole.
   */
  function withFilledWords(cfg, vals, where, warn) {
    var copy = {};
    for (var k in cfg) {
      if (Object.prototype.hasOwnProperty.call(cfg, k)) copy[k] = cfg[k];
    }
    // L-558: and a surface's `measure`, its "What we measure".
    ["measure", "about", "note"].forEach(function (field) {
      if (typeof copy[field] !== "string") return;
      var missing = [];
      var out = copy[field].replace(/\{(\w+)\}/g, function (m, key) {
        if (typeof vals[key] === "string") { return vals[key]; }
        missing.push(key);
        return m;
      });
      if (missing.length) {
        warn(where + ": its " + field + " names {" + missing.join("}, {") +
             "}, which is not served -- that paragraph is not shown");
        delete copy[field];
      } else {
        copy[field] = out;
      }
    });
    return copy;
  }

  function renderOortShape(shape, bodyName, cfg, where, center, warn) {
    var d = cfg.drawing;
    if (!isDict(d)) {
      warn(where + ": no drawing block -- not drawn");
      return [];
    }
    var pts, marker, cone = [], label = bodyName + ": " + (cfg.name || shape);
    var hover = label + "<br><br>" + descLine(cfg);
    // L-578 (Dec 11): the box's cuts, after the description and after the
    // distance line (oortFig, set in each branch).
    var oortDesc = hover.length, oortFig = null;
    if (shape === "served_dots") {
      // L-421 (2026-10-11): the Hills cloud, as the orrery draws it --
      // dots along orbits following Nesvorny et al. (2025), Fig. 3, full
      // to the band's near end and thinning out across it. The distance
      // line is built from three served rows; the words after it are the
      // cloud's served hover, its {tilt} printed from the served row.
      var dots = servedDots(d, where, warn);
      var lo = measuredAu(cfg.inner_radius, where + "/inner_radius", warn);
      var mid = measuredAu(cfg.thins_from, where + "/thins_from", warn);
      var hi = measuredAu(cfg.outer_radius, where + "/outer_radius", warn);
      if (dots === null || lo === null || mid === null || hi === null) {
        return [];
      }
      pts = dots;
      marker = [hi * 1.02, 0, 0];
      // L-434 (2026-10-22): the disk fills in across its inner edge's
      // range, from inner_radius to full_from, where one is served.
      var hfull = (cfg.full_from === undefined) ? null :
        measuredAu(cfg.full_from, where + "/full_from", warn);
      hover += "From " + (fmtAuServed(cfg.inner_radius) || fmtAu(lo)) + "," +
        (typeof hfull === "number"
          ? SOFT_BR + "filling in by " +
            (fmtAuServed(cfg.full_from) || fmtAu(hfull)) + ","
          : "") +
        SOFT_BR + "to " + (fmtAuServed(cfg.thins_from) || fmtAu(mid)) + "," +
        SOFT_BR + "thinning out by " +
        (fmtAuServed(cfg.outer_radius) || fmtAu(hi)) + ".<br>";
      oortFig = hover.length;
      hover += servedHover(cfg.hover, {tilt: servedText(cfg.tilt),
                                edge_low: servedText(cfg.inner_radius),
                                edge_high: servedText(cfg.full_from)},
                    where, warn);
    } else if (shape === "clump_field") {
      // L-434 (2026-10-22): the outer Oort cloud as the orrery placed it,
      // loose dots with clumps among them, from the stored drawing the
      // row names; the edges are read for the distance line and the
      // marker, never to place a dot.
      var cdots = servedDots(d, where, warn);
      var clo = measuredAu(cfg.inner_radius, where + "/inner_radius", warn);
      var chi = measuredAu(cfg.outer_radius, where + "/outer_radius", warn);
      if (cdots === null || clo === null || chi === null) return [];
      var cfull = (cfg.full_from === undefined) ? null :
        measuredAu(cfg.full_from, where + "/full_from", warn);
      pts = cdots;
      marker = [chi * 1.02, 0, 0];
      // L-434 (2026-10-22): the outer edge's range, served beside it.
      hover += bandLine(cfg, clo, cfull, chi);
      oortFig = hover.length;
      hover += servedHover(cfg.hover, {edge_low: servedText(cfg.outer_edge_low),
                                edge_high: servedText(cfg.outer_edge_high)},
                    where, warn);
    } else {
      // L-406: the tide is drawn between its served edges, about the
      // galactic pole it serves. With no pole, or no frame angle to turn
      // it, it is not drawn: drawn about the ecliptic it would say the
      // wrong plane, which is the error this replaced.
      // L-434 (2026-10-22): the tide's dots are the orrery's, from the
      // stored drawing the row names, already turned to the galaxy's
      // pole. The pole is still read here, for the cone.
      var tdots = servedDots(d, where, warn);
      var tlo = measuredAu(cfg.inner_radius, where + "/inner_radius", warn);
      var thi = measuredAu(cfg.outer_radius, where + "/outer_radius", warn);
      if (tdots === null || tlo === null || thi === null) return [];
      var tfull = (cfg.full_from === undefined) ? null :
        measuredAu(cfg.full_from, where + "/full_from", warn);
      var gp = cfg.galactic_pole;
      if (!isDict(gp)) {
        warn(where + ": no galactic_pole served -- the tide is not drawn, " +
             "because drawn about the ecliptic it would show the wrong plane");
        return [];
      }
      var gra = measured(gp.ra, "deg", where + "/galactic_pole/ra", warn);
      var gdec = measured(gp.dec, "deg", where + "/galactic_pole/dec", warn);
      if (gra === null || gdec === null) return [];
      var gbasis = poleBasis(gra, gdec);
      if (!gbasis) {
        warn(where + ": the frame angle is not served, so the galactic pole " +
             "cannot be placed -- the tide is not drawn");
        return [];
      }
      pts = tdots;
      if (typeof tfull === "number" && typeof d.cone_steps === "number" &&
          typeof d.cone_opacity === "number") {
        cone = tideConeTraces(gbasis, tfull, thi, d.cone_steps, center,
                              label, cfg.color || "rgb(200, 200, 255)",
                              d.cone_opacity);
      } else {
        warn(where + ": no full_from, cone_steps or cone_opacity served -- " +
             "the cone is not drawn");
      }
      marker = [thi * 1.02, 0, 0];
      hover += bandLine(cfg, tlo, tfull, thi);
      oortFig = hover.length;
      hover += servedHover(cfg.hover, {}, where, warn);
    }
    // L-331 (2026-09-16): the citations that sat in these hovers reach the
    // i panel through withGatheredSource() at the dispatcher, and the
    // served notes (flattening, clumping, the plane thinning) with them --
    // those notes had been read by nothing. The hover ends with the
    // pointer line like every other hover has since L-231.
    hover = withTail(hover);
    // L-502 (Tony's phone look of 2026-10-27, 23:59: "can we move the
    // hover crosses away from the most dense areas where they get lost in
    // the glare?"): the marker stays at the outer edge, 1.02 times it, and
    // the drawing's served info_polar_deg turns it off the x axis line,
    // the angle from the ecliptic's north pole in the plane through the x
    // axis, as the dust cloud's does. Absent, it is 90: the x axis, where
    // all three sat until 2026-10-29.
    if (typeof d.info_polar_deg === "number") {
      var ipol = d.info_polar_deg * Math.PI / 180;
      var redge = marker[0];
      marker = [redge * Math.sin(ipol), 0, redge * Math.cos(ipol)];
    }
    var color = cfg.color || "rgb(200, 200, 255)";
    return [
      cloudTrace(pts.x, pts.y, pts.z, center, label, color,
                 d.opacity, d.marker_size)
    ].concat(cone, markBox([
      infoMarker(center[0] + marker[0], center[1] + marker[1],
                 center[2] + marker[2], color, hover, label,
                 cfg.info_border)
    ], oortDesc, oortFig === null ? hover.length : oortFig));
  }

  /* The clumps' and the tide's distance line. L-421: where a far end of
     the band is served, "From <near>, filling in by <far>, to <outer>",
     the orrery's words; otherwise "From <inner> to <outer>" as before. */
  function bandLine(cfg, lo, full, hi) {
    var a = fmtAuServed(cfg.inner_radius) || fmtAu(lo);
    var z = fmtAuServed(cfg.outer_radius) || fmtAu(hi);
    if (typeof full !== "number") {
      return "From " + a + " to " + z + "<br>";
    }
    return "From " + a + "," + SOFT_BR + "filling in by " +
      (fmtAuServed(cfg.full_from) || fmtAu(full)) + "," + SOFT_BR +
      "to " + z + "<br>";
  }

  /*
   * L-408 (2026-10-11): the galactic plane in the Sun room. A faint ring
   * in the galaxy's plane at the served radius (the tide's outer edge), a
   * line along the galactic pole through the body, the two poles marked,
   * and the direction of the galaxy's centre as a marker on the same
   * ring. Every direction is read from served rows: the pole the tide is
   * drawn about, and Sgr A*'s position. The words on the three markers
   * are served. The angle between the galaxy's plane and the ecliptic,
   * which the i panel prints as {angle}, is worked out here from the
   * served pole and printed to the nearest degree (Tony's approved
   * words, L-408, 2026-10-03).
   */
  function renderGalacticPlane(bodyName, cfg, where, center, warn) {
    var d = cfg.drawing;
    var R = measuredAu(cfg.ring_radius, where + "/ring_radius", warn);
    var gp = cfg.galactic_pole, gc = cfg.galactic_centre;
    if (R === null || !isDict(d) || !isDict(gp) || !isDict(gc)) {
      warn(where + ": needs a ring_radius, a drawing block, a galactic_pole and " +
           "a galactic_centre -- not drawn");
      return null;
    }
    var gra = measured(gp.ra, "deg", where + "/galactic_pole/ra", warn);
    var gdec = measured(gp.dec, "deg", where + "/galactic_pole/dec", warn);
    var cra = measured(gc.ra, "deg", where + "/galactic_centre/ra", warn);
    var cdec = measured(gc.dec, "deg", where + "/galactic_centre/dec", warn);
    if (gra === null || gdec === null || cra === null || cdec === null) {
      return null;
    }
    var basis = poleBasis(gra, gdec), toward = poleBasis(cra, cdec);
    if (!basis || !toward) {
      warn(where + ": the frame angle is not served, so the galactic plane " +
           "cannot be placed -- not drawn");
      return null;
    }
    var label = bodyName + ": " + (cfg.name || "Galactic Plane");
    var color = cfg.color || "rgb(175, 135, 235)";
    var n = d.n_points, xs = [], ys = [], zs = [];
    for (var i = 0; i <= n; i++) {
      var t = 2 * Math.PI * i / n;
      var p = applyBasis(basis, R * Math.cos(t), R * Math.sin(t), 0);
      xs.push(center[0] + p[0]); ys.push(center[1] + p[1]);
      zs.push(center[2] + p[2]);
    }
    var lineColor = color.replace("rgb(", "rgba(").replace(")", ", " +
                                                           d.opacity + ")");
    var zb = basis.zb, u = toward.zb;
    function at(v, s) {
      return [center[0] + s * v[0], center[1] + s * v[1],
              center[2] + s * v[2]];
    }
    function directionMarker(pos, words, symbol, what) {
      var text = servedHover(words, {}, where + "/" + what, warn);
      if (!text) return null;
      return {
        type: "scatter3d", mode: "markers",
        x: [pos[0]], y: [pos[1]], z: [pos[2]],
        marker: { size: d.marker_size, color: color, symbol: symbol },
        name: "", legendgroup: label, showlegend: false,
        text: [withTail(text)], hovertemplate: "%{text}<extra></extra>",
        hoverlabel: { font: { size: 11 } }
      };
    }
    var m = applyBasis(basis, R * 1.02, 0, 0);
    var planeText = withTail(label + "<br><br>" +
                             descLine(cfg).replace(/(<br>)+$/, ""));
    var traces = [
      {
        type: "scatter3d", mode: "lines", x: xs, y: ys, z: zs,
        line: { color: lineColor, width: d.line_width },
        name: label, legendgroup: label, showlegend: true, hoverinfo: "skip"
      },
      // L-578 (Dec 11): its box prints no figures, so it is whole at
      // every depth.
      markBox([infoMarker(center[0] + m[0], center[1] + m[1], center[2] + m[2],
                 color, planeText, label, cfg.info_border)],
              planeText.length, planeText.length)[0],
      {
        type: "scatter3d", mode: "lines",
        x: [at(zb, -R)[0], at(zb, R)[0]], y: [at(zb, -R)[1], at(zb, R)[1]],
        z: [at(zb, -R)[2], at(zb, R)[2]],
        line: { color: lineColor, width: d.line_width },
        name: "", legendgroup: label, showlegend: false, hoverinfo: "skip"
      }
    ];
    var marks = [
      directionMarker(at(zb, R), cfg.north_pole_hover, "diamond", "north_pole_hover"),
      directionMarker(at(zb, -R), cfg.south_pole_hover, "diamond-open", "south_pole_hover"),
      directionMarker(at(u, R), cfg.centre_hover, "square", "centre_hover")
    ];
    for (var j = 0; j < marks.length; j++) {
      if (marks[j]) traces.push(marks[j]);
    }
    var angle = Math.acos(Math.max(-1, Math.min(1, Math.abs(zb[2])))) *
      180 / Math.PI;
    return { traces: traces, angle: String(Math.round(angle)) };
  }

  /*
   * A SHELL SET: concentric spheres around one body, each with its own
   * radius, name, colour and opacity. The Sun's five groups are all this
   * shape; so, structurally, is Earth's atmosphere_shell, which keeps its
   * own renderer only because its radii are expressed as fractions of the
   * planet radius rather than as measured entries.
   *
   * Two behaviours worth knowing about are described at length in the patch
   * that introduced this function: shells larger than the scene are created
   * visible:"legendonly", and info markers step 20 degrees apart in polar
   * angle within a group rather than stacking at the north pole.
   */
  /*
   * L-267 Stage C. Carry a shell's curated link (L-265) on its traces in
   * Plotly's `meta`, which Plotly ignores and passes through. The page
   * groups traces by legendgroup to build its drawer; reading the link
   * from the trace keeps ONE source for "which link belongs to this
   * group" instead of a second copy of the label formula in the page.
   * Two forms, matching the config: `info_url` (one page) and
   * `info_urls` (a list, used by Earth's belts). Neither present: no
   * meta, and the page says so in words.
   */
  /*
   * Every hover ends with the same line. Tony's ruling, 2026-09-15, after
   * seeing the boxes on a phone: the hover is the glance and the i panel is
   * the record. The citation, the model's own equations and the served
   * caveats all live in the panel now, which follows the focus and also
   * carries the link out. Uniform on EVERY hover, including the short ones
   * that have little waiting for them, because the point is that people
   * learn where the "i" button is.
   *
   * Exported as GalleryFeatures.HOVER_TAIL so earth_geometry.js ends its own
   * four hovers -- axis, Sun line, terminator, Moon -- with the same words
   * rather than a second copy that can drift.
   */
  /*
   * L-494, Tony's choice of 2026-10-26 (option C of the design canvas
   * "More information and search"): the sentence is gone from every
   * hover, and a note pointing at the i button greets a visitor's first
   * visit instead (interactive.html, infoHint). A hover is the glance;
   * the i panel is still the record. HOVER_TAIL is empty and withTail()
   * adds nothing; the calls keep their places so a later pointer has one
   * place to go.
   */
  var HOVER_TAIL = "";

  function withTail(hover) {
    return HOVER_TAIL ? hover + "<br><br>" + HOVER_TAIL : hover;
  }

  /*
   * L-503 (Tony's ruling of 2026-10-29): a stored drawing that is a room's
   * own row, not a body's shell -- the main asteroid belt's cloud, first
   * inside the Solar System room's Main asteroid belt group, ticked and
   * reset like a body. The orrery places the dots
   * (main_belt_sampler.drawn_main_belt) and the page draws them as given.
   * cfg is the row's served "feature"; key is the row's trace group.
   *
   * THE WORDS are the orrery's main_belt_sampler.hover_text(), served as
   * cfg.hover with each number named in braces, and each number is
   * printed from its served row (written by tools/mirror_constants.py) by
   * the orrery's own rule: a count with separators, the class bounds and
   * a table entry at their declared figures (Python's %g, trailing zeros
   * dropped). The orrery also prints the nearest and farthest distances
   * and the two heights in kilometres, worked out from its store's full
   * digits. Working kilometres out of a served, rounded number would
   * print 637 million where the orrery prints 638 (interactive-exhibit: a
   * hover never converts a served number to print it), so the website
   * waited until the export served them. Since 2026-10-29 it does (L-503:
   * each table entry's "in", worked out from the full digits and rounded
   * once), and since 2026-10-31 the page prints them in the orrery's form,
   * "1.67 AU (about 250 million km)", at the served km entry's own figure
   * count (cloudKm). An entry served with no km prints its AU alone and
   * the room's notes say so.
   *
   * THE CROSS sits just past the farthest drawn point, the distance
   * table's 100th entry times 1.02, turned info_azimuth_deg round from
   * the x axis in the ecliptic, off every axis line (L-502). It carries
   * the words, and it is the row's text-box marker (meta.label_target),
   * so naming the row or tapping the cross opens one box, and the room
   * frames the row by it as it frames a body by its marker.
   */
  function pyG(v, figures) {
    var n = Math.max(1, Math.min(21, Math.round(Number(figures))));
    var t = Number(v).toPrecision(n);
    if (t.indexOf("e") < 0 && t.indexOf(".") >= 0) {
      t = t.replace(/0+$/, "").replace(/\.$/, "");
    }
    return t;
  }
  function fixedFigures(v, figures) {
    return Number(v).toPrecision(Math.max(1, Math.min(21, Math.round(Number(figures)))));
  }
  function cloudCommas(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function cloudCount(node) {
    return (isDict(node) && typeof node.value === "number" && isFinite(node.value))
      ? cloudCommas(node.value) : null;
  }
  function cloudFigures(node, fmt) {
    if (!isDict(node) || typeof node.value !== "number" || !isFinite(node.value)) {
      return null;
    }
    return fmt(node.value, node.figures);
  }
  function cloudEntry(node, pct) {
    if (!isDict(node) || !isDict(node.value)) return null;
    var v = node.value[pct];
    if (typeof v !== "number" || !isFinite(v)) return null;
    var f = (typeof node.figures === "number" || typeof node.figures === "string")
      ? node.figures : null;
    return f === null ? null : { value: v, text: pyG(v, f) + " AU" };
  }
  // L-503: an entry's served kilometres, "about N million km", at the km
  // entry's own figure count; null when the export serves none for it.
  function cloudKm(node, pct) {
    var e = isDict(node) && isDict(node["in"]) && isDict(node["in"][pct]) &&
      isDict(node["in"][pct].km) ? node["in"][pct].km : null;
    if (!e || typeof e.value !== "number" || !isFinite(e.value) || e.value <= 0) {
      return null;
    }
    var n = Math.max(1, Math.min(21, Math.round(Number(e.figures))));
    if (!isFinite(n)) return null;
    var lead = Math.floor(Math.log10(e.value));
    if (e.value < 1e6) {
      return "about " + cloudCommas(e.value) + " km";
    }
    var decimals = Math.max(0, n - 1 - (lead - 6));
    var m = (e.value / 1e6).toFixed(decimals);
    var parts = m.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return "about " + parts.join(".") + " million km";
  }
  function withKm(entry, node, pct, where, warn) {
    if (entry === null) return null;
    var km = cloudKm(node, pct);
    if (km === null) {
      warn(where + ": its " + pct + "th entry is served with no kilometres, " +
           "so it prints in AU alone");
      return entry.text;
    }
    return entry.text + " (" + km + ")";
  }
  function buildRoomCloud(cfg, label, key, warn) {
    var where = "the room's row " + key;
    if (!isDict(cfg) || !isDict(cfg.drawing)) {
      warn(where + ": no feature with a drawing block is served -- not drawn");
      return [];
    }
    var d = cfg.drawing;
    var dots = servedDots(d, where, warn);
    if (dots === null) return [];
    var near = cloudEntry(cfg.distance, "0"), far = cloudEntry(cfg.distance, "100");
    var d5 = cloudEntry(cfg.distance, "5"), d95 = cloudEntry(cfg.distance, "95");
    var h90 = cloudEntry(cfg.height, "90"), h50 = cloudEntry(cfg.height, "50");
    var vals = {
      sample_orbits: cloudCount(cfg.sample_orbits),
      jpl_count: cloudCount(cfg.jpl_count),
      h_max: cloudFigures(cfg.h_max, function (v) { return pyG(v, 6); }),
      // The class bounds keep their declared figures, trailing zero and
      // all, as the orrery prints them ("2.0 and 3.2 AU").
      a_inner: cloudFigures(cfg.a_inner, fixedFigures),
      a_outer: cloudFigures(cfg.a_outer, fixedFigures),
      q_min: cloudFigures(cfg.q_min, pyG),
      // L-503: the four the orrery prints with kilometres, from the
      // served "in"; the 5th and 95th it prints in AU alone.
      near: withKm(near, cfg.distance, "0", where, warn),
      far: withKm(far, cfg.distance, "100", where, warn),
      d5: d5 && d5.text, d95: d95 && d95.text,
      h90: withKm(h90, cfg.height, "90", where, warn),
      h50: withKm(h50, cfg.height, "50", where, warn)
    };
    Object.keys(vals).forEach(function (k) { if (vals[k] === null) delete vals[k]; });
    var words = servedSentence(cfg.hover, vals, where, warn);
    if (words === null || far === null || near === null) {
      warn(where + ": its words or its distance table are not served whole -- not drawn");
      return [];
    }
    var hover = label + "<br><br>" + words.split("\n").map(wrapHover).join("<br>");
    // Rendering settings: the orrery's colour ramp, reddish-brown near
    // the Sun to grey-brown far out, across the table's two ends.
    var colors = [];
    for (var i = 0; i < dots.x.length; i++) {
      var r = Math.sqrt(dots.x[i] * dots.x[i] + dots.y[i] * dots.y[i] +
                        dots.z[i] * dots.z[i]);
      var c = Math.max(0, Math.min(1, (r - near.value) / (far.value - near.value)));
      colors.push("rgb(" + Math.floor(180 + 30 * (1 - c)) + ", " +
                  Math.floor(140 + 20 * (1 - c)) + ", " +
                  Math.floor(100 + 30 * c) + ")");
    }
    var cloud = cloudTrace(dots.x, dots.y, dots.z, [0, 0, 0], label, colors,
                           d.opacity, d.marker_size);
    var az = (typeof d.info_azimuth_deg === "number" ? d.info_azimuth_deg : 0) *
      Math.PI / 180;
    var R = far.value * 1.02;
    var color = cfg.color || "rgb(195, 150, 115)";
    var marker = infoMarker(R * Math.cos(az), R * Math.sin(az), 0, color,
                            withTail(hover), key, cfg.info_border);
    // The i panel: the words, one sentence to a bullet where the room
    // shows them, the link, and the rows' citations, each once.
    var items = [], seen = {};
    ["sample_orbits", "jpl_count", "a_inner", "a_outer", "q_min", "distance",
     "latitude", "height", "h_max"].forEach(function (k) {
      var n = cfg[k];
      if (isDict(n) && typeof n.source === "string" && n.source && !seen[n.source]) {
        seen[n.source] = true;
        items.push({ label: null, text: n.source, note: null });
      }
    });
    var meta = { label_target: true, about: words.replace(/\n/g, " ") };
    if (typeof cfg.info_url === "string" && cfg.info_url) { meta.info_url = cfg.info_url; }
    // L-597 (Tony's plan of Dec 20, item 5): the cloud's short box, its
    // sentences by their place in the box (1, 2, 4 and 7), the numbers
    // beside the words in its row; the i panel keeps every sentence.
    if (isDict(cfg.box_short)) { meta.box_short = cfg.box_short; }
    if (items.length) {
      meta.source = items.map(function (it) { return it.text; }).join("; ");
      meta.source_items = items;
    }
    marker.meta = meta;
    cloud.legendgroup = key;
    cloud.name = label;
    // Its dots carry a colour each, so the drawer's swatch is the served one.
    cloud.meta = { room_drawing: key, swatch: color };
    return [cloud, marker];
  }

  function stampLink(traceList, cfg) {
    var meta = null;
    if (typeof cfg.info_url === "string" && cfg.info_url) {
      meta = { info_url: cfg.info_url };
    } else if (Array.isArray(cfg.info_urls) && cfg.info_urls.length) {
      meta = { info_urls: cfg.info_urls.slice() };
    }
    // L-291 step 3: the served source string rides along too, so the
    // page's i-panel can show it under the link without restating it.
    if (typeof cfg.source === "string" && cfg.source) {
      meta = meta || {};
      meta.source = cfg.source;
    }
    // L-421 part 3 (2026-10-16): the website's own words about that
    // citation. The citation is the orrery's, written by the mirror; the
    // note is the website's, and the panel prints it after the citation.
    if (typeof cfg.source_note === "string" && cfg.source_note) {
      meta = meta || {};
      meta.source_note = cfg.source_note;
    }
    // L-456 (2026-10-20): where the citations were gathered, the list,
    // so the panel prints one to a line (gallery/source_list.js).
    if (Array.isArray(cfg.source_items) && cfg.source_items.length) {
      meta = meta || {};
      meta.source_items = cfg.source_items.slice();
    }
    // L-231 follow-up (2026-09-15): longer reference prose -- the model's
    // own equations, say -- rides here for the i-panel and stays OUT of the
    // hover, which has a phone-sized budget the panel does not.
    if (typeof cfg.detail === "string" && cfg.detail) {
      meta = meta || {};
      meta.detail = cfg.detail;
    }
    // L-231 follow-up (2026-09-15): the served note rides here too, because
    // it left the hover with the citation. Losing it in the move would have
    // taken the caveats with it -- the magnetopause's "under storm
    // compression it can fall inside geostationary orbit", for one.
    // L-331 (2026-09-16): the served `about` paragraph -- what the thing
    // is, condensed from the orrery's own info text -- rides to the panel
    // and is shown first there, above the link.
    if (typeof cfg.about === "string" && cfg.about) {
      meta = meta || {};
      meta.about = cfg.about;
    }
    // L-558 (Dec 16, 2026): a surface's "What we measure", and with it
    // its description, filled, so the panel prints the three parts
    // (SURFACE_PARTS). A shell with no `measure` carries neither here.
    if (typeof cfg.measure === "string" && cfg.measure) {
      meta = meta || {};
      meta.measure = cfg.measure;
      if (typeof cfg.description === "string" && cfg.description) {
        meta.description = cfg.description;
      }
    }
    if (typeof cfg.note === "string" && cfg.note) {
      meta = meta || {};
      meta.note = cfg.note;
    }
    // L-597 (Tony's rulings of Dec 19: every box fits the small phone; a
    // short box is chosen sentences, stored as numbers beside the words):
    // the row's served short box rides to the page, which shows those
    // sentences of the box (RoomViews.shortOf); the i panel keeps them all.
    if (isDict(cfg.box_short)) {
      meta = meta || {};
      meta.box_short = cfg.box_short;
    }
    // L-529 (Dec 26, 2026): a shell whose words the orrery writes whole
    // carries its panel's bullets in their three parts, printed as they are;
    // and one served sets_frame false says so, for the page's framing.
    if (isDict(cfg.words) && isDict(cfg.words.panel)) {
      meta = meta || {};
      meta.panel_parts = cfg.words.panel;
    }
    if (cfg.sets_frame === false) {
      meta = meta || {};
      meta.sets_frame = false;
    }
    if (meta) {
      for (var i = 0; i < traceList.length; i++) {
        // L-334 stage B: each trace gets its OWN meta object, and a shell
        // key already stamped on it is carried across. Before this one
        // object was shared across the list and assigned wholesale, which
        // would have dropped the key whenever stampLink ran second.
        var keep = (traceList[i].meta &&
                    typeof traceList[i].meta === "object" &&
                    typeof traceList[i].meta.shell_key === "string")
          ? traceList[i].meta.shell_key : null;
        // L-578: the box's cuts (markBox) are carried across the same way.
        var keepCut = (traceList[i].meta &&
                       typeof traceList[i].meta === "object" &&
                       isDict(traceList[i].meta.box_cut))
          ? traceList[i].meta.box_cut : null;
        var own = {};
        for (var mk in meta) {
          if (Object.prototype.hasOwnProperty.call(meta, mk)) {
            own[mk] = meta[mk];
          }
        }
        if (keep !== null) { own.shell_key = keep; }
        if (keepCut !== null) { own.box_cut = keepCut; }
        traceList[i].meta = own;
      }
    }
    return traceList;
  }

  /*
   * L-334 stage B: the shell KEY, stamped onto every trace that belongs
   * to a served shell -- the key it sits under in the object's served
   * features, not its display name.
   *
   * gallery/arrival.js reads it to decide what a room opens on. Before
   * this it matched the END of the legend group name against the served
   * names, which was a second reading of the label formula built a few
   * lines below, and two readings of one formula are how they come to
   * disagree.
   *
   * A trace with NO key reads as a frame element and is DRAWN, so a
   * missed site here is a silent change to the opening view.
   * documentation/smoke_arrival.js checks every trace these renderers
   * build and names any that carries none.
   *
   * Order-free by construction: stampLink may run before or after this,
   * because it carries an existing shell_key across.
   */
  /*
   * L-468 (2026-10-22): which trace's words a drawer row opens, by index
   * into `traces`, or -1. Among the indices of one legend group: a trace
   * the room names (meta.label_target) first; then an info cross of the
   * group's OWN feature; a cross drawn with another feature (marked
   * meta.joined_to by joinedGroup) only when the group has no other. The
   * corona's row holds the streamer belt's cross as well as its own, and
   * the belt's came first, so naming the row opened the belt's words.
   * interactive.html's sunLabelMarker asks this, and
   * documentation/smoke_label_words.js checks every row in both rooms.
   */
  function labelTraceIndex(traces, indices) {
    function usable(t) {
      return t && Array.isArray(t.text) && typeof t.text[0] === "string" &&
        Array.isArray(t.x) && Array.isArray(t.y) && Array.isArray(t.z);
    }
    function cross(t) {
      return usable(t) && t.showlegend === false && t.marker &&
        t.marker.symbol === "cross";
    }
    function joined(t) {
      return !!(t.meta && typeof t.meta.joined_to === "string");
    }
    var j, t, fallback = -1;
    for (j = 0; j < indices.length; j++) {
      t = traces[indices[j]];
      if (usable(t) && t.meta && t.meta.label_target === true) return indices[j];
    }
    for (j = 0; j < indices.length; j++) {
      t = traces[indices[j]];
      if (!cross(t)) continue;
      if (!joined(t)) return indices[j];
      if (fallback < 0) fallback = indices[j];
    }
    return fallback;
  }

  /*
   * L-578 (the pilot of a room's three views; Tony's rulings of Dec 9,
   * 2026, option A for the Measured box): where a shell's box may be cut,
   * as offsets into its hover text. description: after the name and the
   * description; figures: after the lines that print the shell's numbers,
   * before its served sentences on how it is drawn. The text is built
   * once and only ever appended to afterwards (withTail), so the offsets
   * hold. gallery/room_views.js cuts the box by them, in the Earth room
   * (?exhibit=earth) only; elsewhere nothing reads them. Carried across stampLink as
   * the shell key is, and copied by stampShell like every member.
   */
  function markBox(traceList, description, figures) {
    if (typeof description !== "number" || typeof figures !== "number") {
      return traceList;
    }
    for (var i = 0; i < traceList.length; i++) {
      var t = traceList[i];
      if (!t || typeof t !== "object") { continue; }
      var meta = {};
      if (t.meta && typeof t.meta === "object") {
        for (var k in t.meta) {
          if (Object.prototype.hasOwnProperty.call(t.meta, k)) {
            meta[k] = t.meta[k];
          }
        }
      }
      meta.box_cut = { description: description, figures: figures };
      t.meta = meta;
    }
    return traceList;
  }

  function stampShell(traceList, shellKey) {
    if (typeof shellKey !== "string" || !shellKey) { return traceList; }
    for (var i = 0; i < traceList.length; i++) {
      var t = traceList[i];
      if (!t || typeof t !== "object") { continue; }
      var meta = {};
      if (t.meta && typeof t.meta === "object") {
        for (var k in t.meta) {
          if (Object.prototype.hasOwnProperty.call(t.meta, k)) {
            meta[k] = t.meta[k];
          }
        }
      }
      meta.shell_key = shellKey;
      t.meta = meta;
    }
    return traceList;
  }

  /*
   * A ring of satellites in the body's EQUATORIAL plane at one radius --
   * the geostationary belt (L-291 step 3). Oriented by the body's served
   * pole the way renderRingSystem is; drawn in the ecliptic with a warning
   * if no orientation was served. Row shape:
   *   {shape: "equatorial_ring", radius: {value, unit}, name, color, ...}
   * The radius unit follows measuredRadiusAu (R_earth needs planet_radius).
   */
  function renderEquatorialRing(slug, bodyName, cfg, where, center, basis,
                                starRadiusKm, halfRangeAu, warn,
                                starRadiusFigures) {
    var radiusAu = measuredRadiusAu(cfg.radius, where, starRadiusKm, warn);
    if (radiusAu === null || !(radiusAu > 0)) return [];
    if (!basis) {
      warn(where + ": no orientation served, so the ring is drawn in the " +
           "ecliptic plane rather than the body's equator");
    }
    var label = bodyName + ": " + (cfg.name || "Equatorial ring");
    var color = cfg.color || "rgb(200, 200, 200)";
    var opacity = (typeof cfg.opacity === "number") ? cfg.opacity : 0.6;
    var size = (typeof cfg.marker_size === "number") ? cfg.marker_size : 2.0;
    var nTheta = cfg.n_points || 120;
    var pts = ringPoints(radiusAu, radiusAu, nTheta, 1, 0, 1);
    var built = geometryTrace(pts, center, basis, label, color, opacity, size);
    var beyondFrame = (typeof halfRangeAu === "number" &&
                       halfRangeAu > 0 && radiusAu > halfRangeAu);
    if (beyondFrame) built.trace.visible = "legendonly";

    // L-342: served primary where there is one, Rule P where there is
    // not. The geostationary belt's altitude is the worked example --
    // 42,164.17 km minus Earth's radius, not 5.610735 radii times it.
    var km = shellKmLines(cfg, radiusAu, starRadiusKm, starRadiusFigures);
    var hover = label + "<br><br>" + descLine(cfg);
    var cutDescription = hover.length;     // L-578: the box's first cut
    if (cfg.radius.unit === "r_earth") {
      // L-322 Stage D, gallery patch 4: the crust's exact 1 prints as "1",
      // and one of anything is singular (Tony, 2026-09-27).
      var radiusText = fmtServed(cfg.radius.value, servedFigures(cfg.radius),
                                 4);
      hover += "Radius: " + radiusText +
        (radiusText === "1" ? " Earth radius<br>" : " Earth radii<br>");
    }
    // L-597 (Tony's "Go ahead as you proposed", Dec 19): the "=" line,
    // the radius in km, sits under the Radius line it restates, and the
    // Altitude after both, as on the Hill Sphere's box; no figure moved.
    hover += "= " + (km ? (km.radiusText ||
                           kmAndAu(km.radiusKm, km.radiusFigures))
                        : kmAndAu(radiusAu * KM_PER_AU)) + "<br>";
    if (cfg.radius.unit === "r_earth" && km && km.altitudeKm !== null) {
      hover += "Altitude: " + (km.altitudeText ||
        kmAndAu(km.altitudeKm, km.altitudeFigures)) + "<br>";
    }
    var cutFigures = hover.length;         // L-578: after the numbers
    // L-421: the ring's served hover words.
    hover += servedHover(cfg.hover, {}, where, warn);
    hover = withTail(hover);
    // Info marker on the ring itself, at the ascending node (index 0):
    // the equatorial plane is clear of the shells' polar markers.
    var marker = infoMarker(built.x[0], built.y[0], built.z[0], color, hover, label,
                            cfg.info_border);
    if (beyondFrame) marker.visible = "legendonly";
    markBox([marker], cutDescription, cutFigures);
    return stampLink([built.trace, marker], cfg);
  }

  /* L-410 (2026-10-17, Tony's rulings): Earth's hydrogen exosphere, the
     geocorona, as the orrery's stored dots, data/drawings/earth_exosphere
     .json -- from the served inner_radius to the served radius, thinning
     as the hydrogen does, drawn round. The dots are in Earth radii in
     Earth's body frame, so they are scaled by the served body radius and
     turned by the pole basis like the belts; each is shaded by its
     weight. Nothing is placed here. The words are served: each edge's
     hover_line, and the about and the note with their numbers filled
     from served rows. A drawing named and not served draws nothing,
     with a warning, as for the belts. Returns {traces, words}: the
     traces, and the words for the i panel. */
  var FADE_DOT_ALPHA = [0.25, 0.9];   // MODE-5 KNOBS: opacity at weight 0, 1
  var FADE_DOT_SIZE = [1.5, 3.0];     // MODE-5 KNOBS: size at weight 0, 1

  /* L-410 (2026-10-19): the shell key and legend group of the member a
     member is served drawn_with, or the member's own key where it serves
     none. Retags the traces in place. */
  function joinedGroup(traceList, params, bodyName, cfg, where, ownKey,
                       warn) {
    var withKey = cfg.drawn_with;
    if (withKey === undefined) { return ownKey; }
    var host = isDict(params) ? params[withKey] : null;
    if (typeof withKey !== "string" || !isDict(host) ||
        typeof host.name !== "string" || !host.name) {
      warn(where + ": drawn_with names " + JSON.stringify(withKey) +
           ", which is not a named member of this group -- drawn on its own");
      return ownKey;
    }
    var group = bodyName + ": " + host.name;
    for (var i = 0; i < traceList.length; i++) {
      traceList[i].legendgroup = group;
      // L-468 (2026-10-22): say it was drawn with another, so the drawer
      // row names the host's cross, not this member's (labelTraceIndex).
      var meta = {};
      var old = traceList[i].meta;
      if (old && typeof old === "object") {
        for (var mk in old) {
          if (Object.prototype.hasOwnProperty.call(old, mk)) meta[mk] = old[mk];
        }
      }
      meta.joined_to = withKey;
      traceList[i].meta = meta;
      if (traceList[i].showlegend === true) {
        traceList[i].showlegend = false;
        traceList[i].name = group;
      }
      if (Array.isArray(traceList[i].customdata) &&
          traceList[i].customdata.length === 1 &&
          typeof traceList[i].customdata[0] === "string") {
        traceList[i].customdata = [group];
      }
    }
    return withKey;
  }

  /* L-410 (2026-10-19): the numbers a stored fade's served words name, by
     key: every linked number on the entry, as served text, and its AU and
     km as served -- {radius}, {radius_au}, {radius_km}. */
  function fadeVals(cfg) {
    var vals = {};
    for (var k in cfg) {
      if (!Object.prototype.hasOwnProperty.call(cfg, k)) continue;
      var n = cfg[k];
      if (!isDict(n) || typeof n.value !== "number") continue;
      var s = servedText(n);
      if (typeof s === "string") vals[k] = s;
      var a = auServed(inEntry(n, "au"));
      if (typeof a === "string") vals[k + "_au"] = a;
      var km = inText(n, "km");
      if (typeof km === "string") vals[k + "_km"] = km;
    }
    return vals;
  }

  // L-410 (2026-10-19): the Sun's two fades' Source line, each citation
  // after its label, in this order; a key the entry does not serve is
  // skipped. One citation per label, so a work two rows share is not
  // printed twice.
  var FADE_SOURCE_LABELS = [
    ["light", "What the light is"],
    ["base", "Where the corona begins"],
    ["density_model", "How dense the gas is"],
    ["exponent", "How fast the dust thins"],
    ["tilt", "The middle plane"],
    ["free_zone", "Near the Sun"],
    ["jfc_low", "Where the dust comes from"],
    ["temperature", "The temperature"],
    ["radius", "Where the dots stop"]
  ];

  function renderStoredFade(bodyName, cfg, where, center, basis,
                            bodyRadiusKm, halfRangeAu, warn) {
    var none = { traces: [], words: cfg };
    var label = bodyName + ": " + (cfg.name || "Exosphere");
    if (!isDict(cfg.drawing)) {
      warn(where + ": names no stored drawing -- not drawn");
      return none;
    }
    // L-410 (2026-10-19): the dots are in the unit the outer edge is
    // served in: Earth radii (the exosphere), solar radii (the corona) or
    // AU (the dust cloud). A drawing served frame "ecliptic" is already
    // in the orrery's drawing frame and is not turned to the body's pole.
    var unit = (isDict(cfg.radius) && typeof cfg.radius.unit === "string")
      ? cfg.radius.unit : "r_earth";
    var dotBasis = (cfg.drawing.frame === "ecliptic") ? null : basis;
    var stored = servedDots(cfg.drawing, where + "/drawing", warn, unit);
    if (stored === null) { return none; }
    if (!Array.isArray(stored.w)) {
      warn(where + ": the stored drawing gives no weight for its dots -- " +
           "not drawn");
      return none;
    }
    if (unit !== "au" && (!(bodyRadiusKm > 0) || !(KM_PER_AU > 0))) {
      warn(where + ": no served body radius to scale the dots by -- not drawn");
      return none;
    }
    var outerR = measured(cfg.radius, unit, where + "/radius", warn);
    if (outerR === null) { return none; }
    var color = cfg.color || "rgb(200, 200, 255)";
    var m = /^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/.exec(color);
    if (!m) {
      warn(where + ": its colour " + JSON.stringify(color) +
           " is not rgb(r, g, b), so its dots cannot be shaded -- not drawn");
      return none;
    }
    var unitAu = (unit === "au") ? 1 : bodyRadiusKm / KM_PER_AU;
    var pts = { x: [], y: [], z: [] }, colors = [], sizes = [];
    for (var k = 0; k < stored.x.length; k++) {
      var w = Math.max(0, Math.min(1, stored.w[k]));
      pts.x.push(stored.x[k] * unitAu);
      pts.y.push(stored.y[k] * unitAu);
      pts.z.push(stored.z[k] * unitAu);
      colors.push("rgba(" + m[1] + ", " + m[2] + ", " + m[3] + ", " +
                  (FADE_DOT_ALPHA[0] + (FADE_DOT_ALPHA[1] - FADE_DOT_ALPHA[0]) *
                   w).toFixed(3) + ")");
      sizes.push(FADE_DOT_SIZE[0] + (FADE_DOT_SIZE[1] - FADE_DOT_SIZE[0]) * w);
    }
    var built = geometryTrace(pts, center, dotBasis, label, colors, 1, sizes);

    // L-578: where the box's first cut falls; the edges' sentences carry
    // the numbers, so the second cut is the box whole.
    var hover, vals = null, fadeCut = null;
    if (typeof cfg.hover === "string") {
      // L-410 (2026-10-19): the Sun's fades serve their hover whole, in
      // the approved words, its numbers in braces from the entry's own
      // linked rows.
      vals = fadeVals(cfg);
      fadeCut = (label + "<br><br>").length;
      hover = label + "<br><br>" +
        servedHover(cfg.hover, vals, where + "/hover", warn);
    } else {
      // The hover: the description, then each edge's own served sentence,
      // its numbers printed from that edge's served row.
      var edge = function (node) {
        return { value: servedText(node), km: inText(node, "km"),
                 au: auServed(inEntry(node, "au")) };
      };
      fadeCut = (label + "<br><br>" + descLine(cfg)).length;
      hover = label + "<br><br>" + descLine(cfg) +
        servedHover(isDict(cfg.inner_radius) ? cfg.inner_radius.hover_line : null,
                    edge(cfg.inner_radius), where + "/inner_radius/hover_line",
                    warn) + "<br>" +
        servedHover(cfg.radius.hover_line, edge(cfg.radius),
                    where + "/radius/hover_line", warn);
    }
    hover = withTail(hover);
    // L-578 (Dec 11, decision E): a fade that serves its hover whole (the
    // corona, the zodiacal dust) prints its numbers inside its
    // description's own sentences, so its box is whole at every depth; the
    // first cut had fallen after the name alone.
    if (typeof cfg.hover === "string") { fadeCut = hover.length; }
    // One info marker at the outer edge: over the pole, where the
    // exosphere's sphere shell's sat until 2026-10-17, or stepped off it
    // by the drawing's served info_polar_deg (L-410: the corona's, so it
    // does not sit on the Alfven surface's marker; the dust cloud's 25
    // degrees above its middle plane since 2026-10-27, L-468: in the plane
    // it sat on the x axis line, hard to see).
    var outerAu = outerR * unitAu;
    var polar = (typeof cfg.drawing.info_polar_deg === "number")
      ? cfg.drawing.info_polar_deg * Math.PI / 180 : 0;
    var p = applyBasis(dotBasis, outerAu * 1.05 * Math.sin(polar), 0,
                       outerAu * 1.05 * Math.cos(polar));
    var marker = infoMarker(center[0] + p[0], center[1] + p[1],
                            center[2] + p[2], color, hover, label,
                            cfg.info_border);
    markBox([marker], fadeCut, hover.length);
    var traces = [built.trace, marker];
    if (typeof halfRangeAu === "number" && halfRangeAu > 0 &&
        outerAu > halfRangeAu) {
      for (var t = 0; t < traces.length; t++) traces[t].visible = "legendonly";
    }
    if (vals !== null) {
      // L-410: the about and the note, their braces filled from the same
      // rows; each citation the words rest on, after its label.
      return { traces: traces,
               words: withGatheredSource(withFilledWords(cfg, vals, where, warn),
                                         FADE_SOURCE_LABELS) };
    }
    // The i panel: the about and the note, their braces filled from
    // served rows, and each edge's and number's citation.
    // The measured profile's end (profile_to) cites the same work as
    // where the dots start, so it is not gathered twice; the outer edge's
    // citation is the shell's own, served beside its radius.
    var words = withGatheredSource(withFilledWords(cfg, {
      inner: servedText(cfg.inner_radius),
      profile_to: servedText(cfg.profile_to),
      density: servedText(cfg.density_at),
      density_r: servedText(cfg.density_at_radius),
      outer: servedText(cfg.radius)
    }, where, warn), [["inner_radius", "Where the dots start"],
                      ["density_at", "The density"]]);
    if (typeof cfg.source === "string" && cfg.source) {
      var gathered = (words.source && words.source !== cfg.source &&
                      Array.isArray(words.source_items))
        ? words.source_items : [];
      words.source = (words.source && words.source !== cfg.source
                      ? words.source + "; " : "") +
                     "Where the dots stop: " + cfg.source;
      // L-456: as a list too, a new array so the gathered one is not
      // changed under the copy that served it.
      words.source_items = gathered.concat([
        { label: "Where the dots stop", text: cfg.source,
          note: (typeof cfg.source_note === "string" && cfg.source_note)
            ? cfg.source_note : null }]);
    }
    return { traces: traces, words: words };
  }

  /*
   * L-454 (2026-10-22, the Sun's share; Tony's ruling of 2026-10-21, talk
   * B): an edge that moves keeps its surface on its own row, and this row
   * draws the two ends of its range, `range.low` and `range.high`, each a
   * linked served row. Drawn as Tony chose on 2026-10-22 ("first shape
   * then color"): one set of two dashed circles in the plane of the body's
   * equator, turned by the body's served pole (`basis`), in the surface's
   * own colour. Two faint spheres were tried first; the outer one, beside
   * the drawn surface, could not be told from it. With no pole served the
   * circles are not drawn, as the streamer band is not (L-229). The
   * drawing block's steps, line_width, opacity and dash are rendering
   * settings. The words are served: the description, its numbers filled
   * from the two rows as served ({low}, {high}, and each in km and AU
   * from its served "in"), and the hover. The info marker sits just
   * outside the inner circle, in the equator. Returns {traces, words}.
   */
  function renderRangePair(bodyName, cfg, where, center, basis, starRadiusKm,
                           warn) {
    var d = cfg.drawing, out = { traces: [], words: cfg };
    if (!isDict(d) || typeof d.steps !== "number" ||
        typeof d.line_width !== "number" || typeof d.opacity !== "number" ||
        typeof d.dash !== "string") {
      warn(where + ": needs a drawing block with steps, line_width, opacity " +
           "and dash -- not drawn");
      return out;
    }
    if (!basis) {
      warn(where + ": no pole served, so the circles would not lie in the " +
           "body's equator -- not drawn");
      return out;
    }
    var rg = isDict(cfg.range) ? cfg.range : {};
    var lo = measuredRadiusAu(rg.low, where + "/range/low", starRadiusKm, warn);
    var hi = measuredRadiusAu(rg.high, where + "/range/high", starRadiusKm, warn);
    if (lo === null || hi === null) return out;
    var vals = { low: servedText(rg.low), high: servedText(rg.high),
                 low_km: inText(rg.low, "km"), high_km: inText(rg.high, "km"),
                 low_au: inText(rg.low, "au"), high_au: inText(rg.high, "au") };
    var label = bodyName + ": " + (cfg.name || "range");
    var color = cfg.color || "rgb(0, 200, 200)";
    var radii = [lo, hi];
    for (var s = 0; s < 2; s++) {
      var X = [], Y = [], Z = [];
      for (var k = 0; k <= d.steps; k++) {
        var a = 2 * Math.PI * k / d.steps;
        var p = applyBasis(basis, radii[s] * Math.cos(a),
                           radii[s] * Math.sin(a), 0);
        X.push(center[0] + p[0]); Y.push(center[1] + p[1]);
        Z.push(center[2] + p[2]);
      }
      out.traces.push({
        type: "scatter3d", mode: "lines", x: X, y: Y, z: Z,
        line: { color: color, width: d.line_width, dash: d.dash },
        opacity: d.opacity,
        name: label, legendgroup: label, showlegend: s === 0,
        hoverinfo: "skip"
      });
    }
    var desc = servedSentence(cfg.description, vals, where + "/description",
                              warn);
    var hover = label + "<br><br>" +
      (desc === null ? "" : wrapHover(desc) + "<br>") +
      servedHover(cfg.hover, vals, where, warn);
    hover = withTail(hover);
    var m = applyBasis(basis, lo * 1.05, 0, 0);
    // L-578 (Dec 11): its numbers sit inside its description's sentences,
    // so its box is whole at every depth.
    out.traces.push(markBox([infoMarker(center[0] + m[0], center[1] + m[1],
                               center[2] + m[2], color, hover, label,
                               cfg.info_border)], hover.length, hover.length)[0]);
    var words = {};
    for (var w in cfg) {
      if (Object.prototype.hasOwnProperty.call(cfg, w)) words[w] = cfg[w];
    }
    if (desc !== null) words.description = desc;
    // The two ends' citations, gathered as the caller gathers a member's.
    words.low = rg.low;
    words.high = rg.high;
    out.words = words;
    return out;
  }

  /*
   * L-465 (2026-10-22, Tony from his phone: "The sun's pole and rotational
   * axis like the orrery?"): a body's rotation axis, drawn where its
   * orientation block serves `words.axis`. Today that is the Sun alone;
   * Earth's axis is drawn by gallery/earth_geometry.js, which this follows
   * (and the orrery's build_rotation_axis_traces, which both follow): a
   * gold line through the poles along the served pole (`basis`), a curved
   * arrow at each end (one circulation in 3-space, v = omega x r, so the
   * two read as mirror images from opposite ends, which is how one rigid
   * rotation looks; a 270-degree sweep, radius 0.28 of the half-length,
   * a cone at its end) and one info marker at the north tip.
   *
   * WHAT IS SERVED, and printed as served: the period (`rotation_period`,
   * in days) and the equator's tilt (`tilt`, in degrees), each a linked row
   * of the orrery's store with its own sentence (`hover_line`) and its
   * citation; the two sentences about the picture (`words.axis` and
   * `words.not_animated`); the link (`words.axis.info_url`). The SENSE of
   * the arrows is the period's sign: the IAU's rate for the Sun is
   * positive, so its period is, and a positive period turns counter-
   * clockwise seen from above the north pole (the period's citation
   * carries the IAU's rule, Fig. 1 of Archinal et al. 2019).
   *
   * WHAT IS DECLARED HERE, as Earth's is: the gold, the line widths, and
   * the axis's length, AXIS_HALF_BODY_RADII body radii from the centre,
   * the body's radius read from its served sun_radius. The hover says the
   * length is a drawing length, in the words Earth's axis uses.
   *
   * A FRAME ELEMENT, not a shell: it carries no shell key, so the arrival
   * rule always draws it and the drawer keeps its place, first after the
   * body (interactive-exhibit, What a room opens on). Each trace says so
   * in meta.frame_element, which documentation/smoke_arrival.js reads so a
   * shell that lost its key still fails there. Returns [] with a warning
   * when the pole, the radius or a served row is missing.
   */
  var AXIS_COLOR = "rgb(255, 209, 102)";   // the orrery's _AXIS_COLOR, gold
  var AXIS_HALF_BODY_RADII = 1.5;          // drawing length, body radii

  function renderRotationAxis(slug, bodyName, params, center, basis,
                              bodyRadiusKm, warn) {
    var where = slug + "/orientation";
    var words = isDict(params.words) ? params.words : {};
    if (!basis) {
      warn(where + ": no pole served -- the rotation axis is not drawn");
      return [];
    }
    if (typeof bodyRadiusKm !== "number" || !(bodyRadiusKm > 0) ||
        KM_PER_AU === null) {
      warn(where + ": no body radius served -- the rotation axis is not " +
           "drawn");
      return [];
    }
    var rp = params.rotation_period, tl = params.tilt;
    var period = measured(rp, "days", where + "/rotation_period", warn);
    var tilt = measured(tl, "deg", where + "/tilt", warn);
    if (period === null || tilt === null || period === 0) { return []; }
    var label = bodyName + ": Rotation Axis";
    var c = center, zb = basis.zb, xb = basis.xb, yb = basis.yb;
    var half = AXIS_HALF_BODY_RADII * bodyRadiusKm / KM_PER_AU;
    var traces = [];
    traces.push({
      type: "scatter3d", mode: "lines",
      x: [c[0] - zb[0] * half, c[0] + zb[0] * half],
      y: [c[1] - zb[1] * half, c[1] + zb[1] * half],
      z: [c[2] - zb[2] * half, c[2] + zb[2] * half],
      line: { color: AXIS_COLOR, width: 4 },
      name: label, legendgroup: label, showlegend: true, hoverinfo: "skip"
    });
    var s = period < 0 ? -1 : 1;
    var arcR = 0.28 * half, sweep = 1.5 * Math.PI, nArc = 60;
    var tangent = [
      s * (-Math.sin(s * sweep) * xb[0] + Math.cos(s * sweep) * yb[0]),
      s * (-Math.sin(s * sweep) * xb[1] + Math.cos(s * sweep) * yb[1]),
      s * (-Math.sin(s * sweep) * xb[2] + Math.cos(s * sweep) * yb[2])
    ];
    for (var tipSign = 1; tipSign >= -1; tipSign -= 2) {
      var at = [c[0] + tipSign * zb[0] * half, c[1] + tipSign * zb[1] * half,
                c[2] + tipSign * zb[2] * half];
      var ax = [], ay = [], az = [];
      for (var k = 0; k < nArc; k++) {
        var th = s * sweep * k / (nArc - 1);
        var cs = Math.cos(th) * arcR, sn = Math.sin(th) * arcR;
        ax.push(at[0] + xb[0] * cs + yb[0] * sn);
        ay.push(at[1] + xb[1] * cs + yb[1] * sn);
        az.push(at[2] + xb[2] * cs + yb[2] * sn);
      }
      traces.push({
        type: "scatter3d", mode: "lines", x: ax, y: ay, z: az,
        line: { color: AXIS_COLOR, width: 4 },
        name: label, legendgroup: label, showlegend: false, hoverinfo: "skip"
      });
      traces.push({
        type: "cone",
        x: [ax[nArc - 1]], y: [ay[nArc - 1]], z: [az[nArc - 1]],
        u: [tangent[0]], v: [tangent[1]], w: [tangent[2]],
        sizemode: "absolute", sizeref: arcR * 0.5, anchor: "tail",
        showscale: false, colorscale: [[0, AXIS_COLOR], [1, AXIS_COLOR]],
        name: label, legendgroup: label, showlegend: false, hoverinfo: "skip"
      });
    }
    var first = isDict(words.axis) ? words.axis.hover : null;
    var still = isDict(words.not_animated) ? words.not_animated.hover : null;
    // L-465, the gallery's half (2026-10-27): the same five bullets as the
    // orrery's axis hover (Tony: "Confirmed" at the talk of that day; the
    // Carrington bullet his rewording), every number from its served row
    // and each sentence served as its row's hover_line: the period with
    // the latitude it is adopted at, the differential pair, the Carrington
    // count, the tilt, and the spin (a served word). A row not served yet
    // -- a served cache built before these rows -- leaves its bullet out,
    // with a warning, and the rest print.
    var al = params.adopted_latitude, de = params.differential_equator,
        dp = params.differential_pole, cp = params.carrington_period;
    function rowText(node, unit, name) {
      if (!isDict(node)) return null;
      var v = measured(node, unit, where + "/" + name, warn);
      return v === null ? null : fmtServed(v, servedFigures(node), 2);
    }
    var periodText = fmtServed(period, servedFigures(rp), 2);
    var latText = rowText(al, "deg", "adopted_latitude");
    var eqText = rowText(de, "days", "differential_equator");
    var poleText = rowText(dp, "days", "differential_pole");
    var carText = rowText(cp, "days", "carrington_period");
    var said = function (node, vals, name) {
      if (!isDict(node)) {
        warn(where + "/" + name + ": not served -- its bullet is not printed");
        return "";
      }
      var s = servedSentence(node.hover_line, vals,
                             where + "/" + name + "/hover_line", warn);
      return s === null ? "" : wrapHover(s);
    };
    var periodSaid = said(rp, latText === null ? { value: periodText }
                            : { value: periodText, adopted_latitude: latText },
                          "rotation_period");
    var diffSaid = said(de, { value: eqText, pole: poleText },
                        "differential_equator");
    var carSaid = said(cp, { value: carText, period: periodText },
                       "carrington_period");
    var tiltSaid = said(tl, { value: fmtServed(tilt, servedFigures(tl), 2) },
                        "tilt");
    var spin = isDict(words.spin) ? words.spin.hover : null;
    var km = half * KM_PER_AU;
    var lines = [servedHover(first, {}, where + "/words/axis", warn),
                 periodSaid, diffSaid, carSaid, tiltSaid,
                 servedHover(spin, {}, where + "/words/spin", warn),
                 servedHover(still, {}, where + "/words/not_animated", warn),
                 "Axis drawn to " +
                   km.toLocaleString("en-US", { maximumFractionDigits: 0 }) +
                   " km (" + half.toPrecision(3) + " AU) -- a drawing length."];
    // No blank line under the title (L-465, 2026-10-27): with the five
    // bullets the hover is 17 lines, the Hover budget's ceiling, and the
    // one text box drops blank lines anyway (gallery/text_box.js).
    var hover = "<b>" + label + "</b><br>" +
      lines.filter(function (l) { return l; }).join("<br>");
    var tip = [c[0] + zb[0] * half, c[1] + zb[1] * half, c[2] + zb[2] * half];
    traces.push(infoMarker(tip[0], tip[1], tip[2], AXIS_COLOR,
                           withTail(hover), label));
    // The i panel: the link, and the rows' citations, one to a line.
    // The tilt's citation is the pole's with the frame's angle, so the
    // pole is not listed twice. L-465 (2026-10-27): and the four rows of
    // the five bullets, each by what it gives; the Carrington row's names
    // the date its count starts from.
    var items = [];
    [[rp, "Period"], [al, "Latitude of the adopted period"],
     [de, "Differential rotation, at the equator"],
     [dp, "Differential rotation, near the poles"],
     [cp, "Carrington rotation"], [tl, "Tilt"]].forEach(function (pair) {
      var node = pair[0];
      if (isDict(node) && typeof node.source === "string" && node.source) {
        items.push({ label: pair[1], text: node.source });
      }
    });
    var out = stampLink(traces, {
      info_url: isDict(words.axis) ? words.axis.info_url : null,
      source: items.map(function (it) {
        return it.label + ": " + it.text;
      }).join(" "),
      source_items: items,
      // L-597: the axis box's short box, the orientation group's.
      box_short: params.box_short
    });
    for (var i = 0; i < out.length; i++) {
      out[i].meta = out[i].meta || {};
      out[i].meta.frame_element = true;
    }
    return out;
  }

  /*
   * L-529 (guided encounters; Dec 26, 2026): a shell whose box the orrery
   * writes whole, in three parts, one string to a bullet (Mercury's sodium
   * tail and Hill sphere; the orrery's room_words, carried by
   * tools/mirror_objects.py). Returns {text, parts}: the box with no view
   * pressed, each part under its heading (SURFACE_PARTS), and each view's
   * own box, that part alone (meta.box_parts, RoomViews.hasOwnParts). The
   * words are printed as served: nothing is added, a number's line included.
   */
  var WORD_KEYS = ["see", "measure", "infer"];
  function wordsBox(label, words, where, warn) {
    var box = isDict(words) && isDict(words.box) ? words.box : null;
    var whole = label + "<br>", parts = {};
    for (var i = 0; i < WORD_KEYS.length; i++) {
      var list = box && Array.isArray(box[WORD_KEYS[i]]) ? box[WORD_KEYS[i]] : [];
      if (!list.length) {
        warn(where + ": its box has no words for \"" + SURFACE_PARTS[i][1] +
             "\" -- not drawn");
        return null;
      }
      var lines = list.map(function (s) {
        return "<br>" + wrapHover("&#8226; " + s);
      }).join("");
      whole += "<br><b>" + SURFACE_PARTS[i][1] + "</b>" + lines;
      parts[WORD_KEYS[i]] = withTail(label + "<br>" + lines);
    }
    return { text: withTail(whole), parts: parts };
  }

  /*
   * L-529 (Dec 26, 2026): Mercury's sodium tail, dots pointing away from
   * the Sun, as the orrery draws it (create_mercury_sodium_tail). From the
   * linked rows: its length; how wide it is at one distance (width at
   * width_at), widening as the square root of the distance and no wider
   * than side (sodium_tail_width_km, Tony's "Choice 2" of 2026-12-25). Each
   * dot stands off the middle line by a bell curve of that full width at
   * half brightness, and none past side. The tail opens from the body's
   * middle, and a dot that falls inside the globe is left out, so it
   * begins around the night side with no edge; the last dot is at the
   * served length. The dots thin out steadily: about evenly spaced for the
   * first even_radii body radii, then ever farther apart (Tony, Dec 27,
   * 2026, of a first shape with a flat sheet of dots at the surface: "I
   * thought it would be more gradual"). Their number, even_radii, the seed
   * and the dimming are the entry's drawing block: choices, not
   * measurements.
   * Without the Sun's direction it is not drawn, never guessed.
   */
  function renderSodiumTail(bodyName, cfg, where, center, sunDir, bodyKm, warn) {
    var d = isDict(cfg.drawing) ? cfg.drawing : {};
    var need = ["n_points", "even_radii", "seed", "bright_near",
                "bright_far", "marker_radii"];
    for (var q = 0; q < need.length; q++) {
      if (typeof d[need[q]] !== "number") {
        warn(where + ": its drawing block has no " + need[q] + " -- not drawn");
        return [];
      }
    }
    var frame = sunDir ? sunFrame(sunDir) : null;
    if (!frame) {
      warn(where + ": the Sun's direction is not known here, so the tail " +
           "has nowhere to point -- not drawn");
      return [];
    }
    var L = measured(cfg.length, "km", where + "/length", warn);
    var wide = measured(cfg.width, "km", where + "/width", warn);
    var at = measured(cfg.width_at, "km", where + "/width_at", warn);
    var side = measured(cfg.side, "km", where + "/side", warn);
    if (!(L > bodyKm) || !(wide > 0) || !(at > 0) || !(side > 0) || !(bodyKm > 0)) {
      warn(where + ": needs a length past the body's radius, width, width_at, " +
           "side and planet_radius -- not drawn");
      return [];
    }
    var label = bodyName + ": " + (cfg.name || "tail");
    var box = wordsBox(label, cfg.words, where, warn);
    if (!box) return [];
    var color = cfg.color || "rgb(255, 200, 100)";
    // Dimmed, not see-through: overlapping see-through dots wash out to white.
    var rgb = (color.match(/\d+/g) || []).map(Number);
    if (rgb.length !== 3) {
      warn(where + ": its color is not rgb(r, g, b) -- not drawn");
      return [];
    }
    var even = d.even_radii * bodyKm;
    if (!(even > 0)) {
      warn(where + ": its drawing block's even_radii is not above 0 -- not drawn");
      return [];
    }
    var seed = d.seed;
    function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
    var X = [], Y = [], Z = [], C = [];
    for (var i = 1; i <= d.n_points; i++) {
      var u = i / d.n_points;
      var s = even * (Math.pow(1 + L / even, u) - 1);
      var sigma = Math.min(wide * Math.sqrt(s / at), side) /
        (2 * Math.sqrt(2 * Math.log(2)));
      var off = sigma * Math.sqrt(-2 * Math.log(1 - rnd()));
      if (off > side) { off = side * Math.sqrt(rnd()); }
      var turn = 2 * Math.PI * rnd();
      if (s * s + off * off < bodyKm * bodyKm) { continue; }
      var p = sunPlace(frame, center, -s / KM_PER_AU, off / KM_PER_AU,
                       turn);
      X.push(p[0]); Y.push(p[1]); Z.push(p[2]);
      var bright = d.bright_near + (d.bright_far - d.bright_near) * u;
      C.push("rgb(" + rgb.map(function (v) {
        return Math.round(v * bright);
      }).join(", ") + ")");
    }
    var trace = {
      type: "scatter3d", mode: "markers", x: X, y: Y, z: Z,
      marker: { size: (typeof cfg.marker_size === "number") ? cfg.marker_size : 2.5,
                color: C },
      name: label, legendgroup: label, showlegend: true, hoverinfo: "skip"
    };
    var m = sunPlace(frame, center, -d.marker_radii * bodyKm / KM_PER_AU, 0, 0);
    var marker = infoMarker(m[0], m[1], m[2], color, box.text, label,
                            cfg.info_border);
    stampLink([trace, marker], cfg);
    marker.meta = marker.meta || {};
    marker.meta.box_parts = box.parts;
    // Its dots each carry a fading color, so the row's is named (L-503).
    trace.meta = Object.assign({}, trace.meta, { swatch: color });
    return [trace, marker];
  }

  // L-529 (Dec 26, 2026): the dashed circle at a shell's `largest`, in the
  // plane of the body's equator (create_mercury_hill_sphere_largest in the
  // orrery): the sphere is drawn at its smallest size, and this marks the
  // other end. One trace, or null with a warning.
  function largestCircle(cfg, where, center, basis, bodyKm, label, color, warn) {
    var d = isDict(cfg.drawing) ? cfg.drawing : {};
    var r = measuredRadiusAu(cfg.largest, where + "/largest", bodyKm, warn);
    if (r === null || !(r > 0)) return null;
    if (!basis || typeof d.steps !== "number" || typeof d.dash !== "string" ||
        typeof d.line_width !== "number" || typeof d.opacity !== "number") {
      warn(where + ": the circle at its largest size needs the body's pole " +
           "and a drawing block (steps, line_width, opacity, dash) -- not drawn");
      return null;
    }
    var X = [], Y = [], Z = [];
    for (var k = 0; k <= d.steps; k++) {
      var a = 2 * Math.PI * k / d.steps;
      var p = applyBasis(basis, r * Math.cos(a), r * Math.sin(a), 0);
      X.push(center[0] + p[0]); Y.push(center[1] + p[1]); Z.push(center[2] + p[2]);
    }
    return { type: "scatter3d", mode: "lines", x: X, y: Y, z: Z,
             line: { color: color, width: d.line_width, dash: d.dash },
             opacity: d.opacity, name: label, legendgroup: label,
             showlegend: false, hoverinfo: "skip" };
  }

  function renderShellSet(slug, bodyName, featureKey, params, center,
                          basis, halfRangeAu, warn, sunDir) {
    var traces = [];
    var where = slug + "/" + featureKey;
    // The group's body radius, in km: the Sun serves sun_radius, a planet
    // serves planet_radius (L-291). Radii in R_sun / R_earth scale by it.
    var starRadiusKm = null;
    // L-342: the body radius is a primary input to every kilometre line
    // this group builds, so its declared count travels with its value.
    var starRadiusFigures = null;
    if (params.sun_radius !== undefined) {
      starRadiusKm = measured(params.sun_radius, "km",
                              where + "/sun_radius", warn);
      starRadiusFigures = servedFigureField(params.sun_radius);
    } else if (params.planet_radius !== undefined) {
      starRadiusKm = measured(params.planet_radius, "km",
                              where + "/planet_radius", warn);
      starRadiusFigures = servedFigureField(params.planet_radius);
    }

    var keys = Object.keys(params);
    var drawn = 0;
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (RESERVED_KEYS.indexOf(key) !== -1) continue;
      var cfg = params[key];
      if (!isDict(cfg)) {
        warn(where + "/" + key + ": not a shell -- not drawn");
        continue;
      }
      // A group member may be custom geometry rather than a sphere.
      // The Sun's streamer belt belongs to Solar Atmosphere Structures
      // in the orrery's own panel, so it lives in that group here
      // rather than in a key of its own, and declares its shape.
      if (cfg.shape !== undefined) {
        if (cfg.shape === "streamer_band") {
          var bandTraces = stampLink(renderStreamerBand(
            slug, bodyName, cfg, where + "/" + key, center, basis,
            starRadiusKm, warn, starRadiusFigures),
            withGatheredSource(cfg, [["cusp_radius", "Cusp"],
                                     ["fade_radius", "Fade"]]));
          // L-410 (Tony, 2026-10-19): the corona is ONE feature, its fade
          // and this band, one name, one tick, one legend row. A member
          // served drawn_with names the member it is drawn with: its
          // traces join that member's legend group, show no row of their
          // own, and carry its shell key, so the drawer and the arrival
          // treat the two as one.
          // L-497 (6b, Tony, 2026-10-27: "Yes"): the belt serves no
          // drawn_with any more and has its own row again, under the
          // corona's, so every row has one cross, one hover and one box.
          // The mechanism stays for a member that serves one.
          var bandKey = joinedGroup(bandTraces, params, bodyName, cfg,
                                    where + "/" + key, key, warn);
          traces = traces.concat(stampShell(bandTraces, bandKey));
          drawn += 1;
        } else if (cfg.shape === "equatorial_ring") {
          // L-455 (2026-10-18): a ring's words may name its linked numbers
          // in braces too, each citation beside them, as a plain shell's do.
          var ringTraces = renderEquatorialRing(
            slug, bodyName, withShellWords(cfg, where + "/" + key, warn),
            where + "/" + key, center, basis,
            starRadiusKm, halfRangeAu, warn, starRadiusFigures);
          traces = traces.concat(stampShell(ringTraces, key));
          if (ringTraces.length) drawn += 1;
        } else if (cfg.shape === "range_pair") {
          // L-454 (2026-10-22): an edge's usual range, two dashed
          // circles on a row of their own.
          var pair = renderRangePair(bodyName, cfg, where + "/" + key, center,
            basis, starRadiusKm, warn);
          if (pair.traces.length) {
            traces = traces.concat(stampShell(stampLink(pair.traces,
              withGatheredSource(pair.words, [["low", "Low end"],
                                              ["high", "High end"]])), key));
            drawn += 1;
          }
        } else if (cfg.shape === "sodium_tail") {
          // L-529 (Dec 26, 2026)
          var tail = renderSodiumTail(bodyName,
            withShellWords(cfg, where + "/" + key, warn), where + "/" + key,
            center, sunDir || null, starRadiusKm, warn);
          if (tail.length) {
            traces = traces.concat(stampShell(tail, key));
            drawn += 1;
          }
        } else if (cfg.shape === "galactic_plane") {
          // L-408 (2026-10-11): off by default, like every Oort shape here
          // larger than the scene.
          var gpDrawn = renderGalacticPlane(bodyName, cfg, where + "/" + key,
                                            center, warn);
          if (gpDrawn) {
            if (typeof halfRangeAu === "number" && halfRangeAu > 0) {
              for (var gi = 0; gi < gpDrawn.traces.length; gi++) {
                gpDrawn.traces[gi].visible = "legendonly";
              }
            }
            traces = traces.concat(stampShell(stampLink(gpDrawn.traces,
              withGatheredSource(withFilledWords(cfg, {angle: gpDrawn.angle},
                                                 where + "/" + key, warn),
                [["ring_radius", "Ring"], ["galactic_pole", "Galactic pole"],
                 ["galactic_centre", "Galactic center"],
                 ["about_source", "The Hills cloud and the tide"]])), key));
            drawn += 1;
          }
        } else if (cfg.shape === "served_dots" ||
                   cfg.shape === "clump_field" ||
                   cfg.shape === "tide_field") {
          // These three are measured in AU. The torus and the clumps
          // carry no tilt: the Oort cloud is not organized about the
          // solar equator. The galactic tide is tilted by the galactic
          // pole it serves (L-406). Until 2026-10-02 this comment said
          // the tide was drawn in the ecliptic frame and that the
          // hovers said so; it was, and they did not.
          var oortTraces = renderOortShape(
            cfg.shape, bodyName, cfg, where + "/" + key, center, warn);
          if (typeof halfRangeAu === "number" && halfRangeAu > 0 &&
              oortTraces.length) {
            // Every trace in the group, not just oortTraces[0]. The
            // info marker is a separate trace and would otherwise be
            // drawn alone, out at the shell radius, with nothing
            // around it.
            for (var oi = 0; oi < oortTraces.length; oi++) {
              oortTraces[oi].visible = "legendonly";
            }
          }
          // L-421 (2026-10-11): the Hills cloud's about and note name the
          // paper's tilt and the band's two ends, filled from served rows.
          var oortWords = (cfg.shape === "served_dots")
            ? withFilledWords(cfg, {tilt: servedText(cfg.tilt),
                                    near: servedText(cfg.thins_from),
                                    far: servedText(cfg.outer_radius)},
                              where + "/" + key, warn)
            : cfg;
          traces = traces.concat(stampShell(stampLink(oortTraces,
            withGatheredSource(oortWords, [["inner_radius", "Inner edge"],
                                     ["thins_from", "The disk thins out from"],
                                     ["full_from", "Full by"],
                                     ["outer_radius", "Outer edge"],
                                     ["outer_edge_low", "Outer edge, low end"],
                                     ["outer_edge_high", "Outer edge, high end"],
                                     ["tilt", "Tilt"],
                                     ["galactic_pole", "Galactic pole"],
                                     ["density", "Shape"]])), key));
          drawn += 1;
        } else if (cfg.shape === "stored_fade") {
          // L-410: the hydrogen exosphere, the orrery's stored dots.
          var fade = renderStoredFade(bodyName, cfg, where + "/" + key,
                                      center, basis, starRadiusKm,
                                      halfRangeAu, warn);
          if (fade.traces.length) {
            traces = traces.concat(stampShell(stampLink(fade.traces,
                                                        fade.words), key));
            drawn += 1;
          }
        } else {
          warn(where + "/" + key + ": unknown shape " +
               JSON.stringify(cfg.shape) + " -- not drawn");
        }
        continue;
      }
      if (cfg.radius === undefined) {
        warn(where + "/" + key +
             ": not a shell (needs a measured radius) -- not drawn");
        continue;
      }
      var radiusAu = measuredRadiusAu(cfg.radius, where + "/" + key,
                                      starRadiusKm, warn);
      if (radiusAu === null || !(radiusAu > 0)) continue;
      cfg = withShellWords(cfg, where + "/" + key, warn);

      var label = bodyName + ": " + (cfg.name || key);
      var color = cfg.color || "rgb(200, 200, 200)";
      var opacity = (typeof cfg.opacity === "number") ? cfg.opacity : 0.4;
      var size = (typeof cfg.marker_size === "number") ? cfg.marker_size : 2.5;
      var nPoints = cfg.n_points || 20;

      // L-371: drawn_radius, where served, is where the shell is drawn
      // when that differs from the radius it reports -- the Roche limit,
      // known to one figure, drawn at its formula's full answer (Tony's
      // option B, 2026-10-04). The hover reports `radius`.
      var drawAu = radiusAu;
      if (cfg.drawn_radius !== undefined) {
        drawAu = measuredRadiusAu(cfg.drawn_radius,
                                  where + "/" + key + "/drawn_radius",
                                  starRadiusKm, warn);
        if (drawAu === null || !(drawAu > 0)) continue;
      }
      var pts = spherePoints(drawAu, nPoints);
      var built = geometryTrace(pts, center, null, label, color, opacity, size);
      var beyondFrame = (typeof halfRangeAu === "number" &&
                         halfRangeAu > 0 && drawAu > halfRangeAu);
      if (beyondFrame) {
        built.trace.visible = "legendonly";
      }
      stampLink([built.trace], cfg);
      stampShell([built.trace], key);
      traces.push(built.trace);
      // L-529 (Dec 26, 2026): a size that changes, drawn at its smallest,
      // its largest a dashed circle on the same row.
      if (cfg.largest !== undefined) {
        var most = largestCircle(cfg, where + "/" + key, center, basis,
                                 starRadiusKm, label, color, warn);
        if (most) {
          if (beyondFrame) { most.visible = "legendonly"; }
          stampLink([most], cfg);
          stampShell([most], key);
          traces.push(most);
        }
      }

      // Info marker: 20 degrees of polar angle per shell within the group,
      // at that shell's own radius. Separating angularly rather than
      // radially is the only thing that works when two shells are a
      // fraction of a percent apart, as the photosphere and chromosphere
      // are (orrery-coding-conventions 1.5). The steps start
      // INFO_MARKER_OFFSET_DEG off the pole rather than on it (L-320).
      var polar = (Math.PI / 180) * (INFO_MARKER_OFFSET_DEG + 20 * drawn);
      var mx = center[0] + drawAu * 1.05 * Math.sin(polar);
      var my = center[1];
      var mz = center[2] + drawAu * 1.05 * Math.cos(polar);

      // L-342: the kilometre lines come from shellKmLines(), which
      // prints a served primary where the store holds one and computes
      // by Rule P where it does not. The shell is still DRAWN from
      // `radius` above; only what the hover SAYS changes here.
      var km = shellKmLines(cfg, radiusAu, starRadiusKm, starRadiusFigures);
      var hover = label + "<br><br>" + descLine(cfg);
      var cutDescription = hover.length;   // L-578: the box's first cut
      var altitudeLine = "";               // L-597: after the "=" line
      if (cfg.radius.unit === "r_sun") {
        // L-345: a served count prints by it (the chromosphere's 1.003);
        // with none the value prints exactly as it always has, never to a
        // width chosen here. One of anything is singular.
        var sunF = servedFigures(cfg.radius);
        var sunText = (typeof sunF === "number")
          ? fmtServed(cfg.radius.value, sunF, 0) : String(cfg.radius.value);
        hover += "Radius: " + sunText +
          (sunText === "1" ? " solar radius<br>" : " solar radii<br>");
      } else if (cfg.radius.unit === "au" && servedText(cfg.radius) !== null) {
        // L-371: a far shell measured in AU says its radius in AU at the
        // served count; the line below then gives only the km.
        hover += "Radius: " + servedText(cfg.radius) + " AU<br>";
      } else if (cfg.radius.unit === "r_earth") {
        // L-291: Earth radii, with the altitude the hover convention asks for.
        // L-322 Stage D, gallery patch 4: as the shell set path above.
        var rText = fmtServed(cfg.radius.value, servedFigures(cfg.radius), 4);
        hover += "Radius: " + rText +
          (rText === "1" ? " Earth radius<br>" : " Earth radii<br>");
        // L-597: the Altitude follows the "=" line below, which restates
        // this Radius line in km (the Hill Sphere's box; no figure moved).
        if (km && km.altitudeKm !== null) {
          altitudeLine = "Altitude: " + (km.altitudeText ||
            kmAndAu(km.altitudeKm, km.altitudeFigures));
        }
      }
      // L-456 (1), Tony's approved lines of 2026-10-18: a shell inside
      // Earth served in km gives its radius in Earth radii first, from
      // the row's own served "in", then the km on the line below, as the
      // crust does. "Yes, Re gives an intuitive sense of proportion."
      var earthRadiiFirst = null;
      if (cfg.radius.unit === "km" && slug === "earth") {
        earthRadiiFirst = inText(cfg.radius, "r_earth");
        if (earthRadiiFirst !== null) {
          hover += "Radius: " + earthRadiiFirst +
            (earthRadiiFirst === "1" ? " Earth radius<br>" : " Earth radii<br>");
        }
      }
      var kmOnly = (cfg.radius.unit === "au" && servedText(cfg.radius) !== null)
        ? inText(cfg.radius, "km") : null;
      // A radius served in km has no line above to name it, so its own
      // line does: "Radius: 5,710 km (0.0000382 AU)" rather than a bare
      // "= 5,710 km", on Earth's four inner shells (Tony, 2026-10-16:
      // "yes, good catch").
      hover += (cfg.radius.unit === "km" && earthRadiiFirst === null
                ? "Radius: " : "= ") + (kmOnly !== null ? kmOnly + " km"
                       : km ? (km.radiusText ||
                               kmAndAu(km.radiusKm, km.radiusFigures))
                            : kmAndAu(radiusAu * KM_PER_AU));
      if (altitudeLine) { hover += "<br>" + altitudeLine; }
      var cutFigures = hover.length;       // L-578: after the numbers
      // L-345: a served sentence under the radius, where the number needs
      // one to be read rightly -- the crust at the mean radius, a little
      // less than one Earth radius (Tony's approved words, 2026-09-28).
      if (typeof cfg.radius_note === "string" && cfg.radius_note) {
        // L-371: braces in the note are filled from served numbers.
        var noteText = fillNote(cfg.radius_note, cfg,
                                cfg.drawn_radius || cfg.radius,
                                where + "/" + key, warn);
        if (noteText !== null) { hover += "<br>" + wrapHover(noteText); }
      }
      hover = withTail(hover);
      // L-529: a box the orrery wrote whole is printed as served.
      var told = isDict(cfg.words)
        ? wordsBox(label, cfg.words, where + "/" + key, warn) : null;
      if (told) {
        hover = told.text;
        cutDescription = cutFigures = hover.length;
      }
      var marker = infoMarker(mx, my, mz, color, hover, label, cfg.info_border);
      if (beyondFrame) {
        // Without this the marker is drawn while its shell is not:
        // one stray hoverable point at the shell radius, with
        // nothing around it to say what it belongs to.
        marker.visible = "legendonly";
      }
      stampLink([marker], cfg);
      stampShell([marker], key);
      markBox([marker], cutDescription, cutFigures);
      // L-558 and L-593, Build 3 (Tony's "A" of Dec 17, 11:10): a surface's
      // Measured box is its name and what we measure, its Everything box
      // its name and what we infer, each built here from the words the
      // panel prints (filled, every number from its row) and wrapped as
      // the box is; the page picks one by the view (RoomViews.boxText).
      if (typeof cfg.measure === "string" && cfg.measure) {
        marker.meta.box_parts = {
          measure: withTail(label + "<br><br>" + wrapHover(cfg.measure)),
          infer: (typeof cfg.about === "string" && cfg.about)
            ? withTail(label + "<br><br>" + wrapHover(cfg.about)) : null
        };
      }
      if (told) { marker.meta.box_parts = told.parts; }
      traces.push(marker);
      drawn += 1;
    }
    if (drawn === 0) {
      warn(where + ": no shell in this group could be drawn");
    }
    return traces;
  }

  // --- Entry point --------------------------------------------------------

  /*
   * featureRequests: the assembler report's `features` list, each
   *   {object: slug, feature: key, params: {...}}.
   * bodies: {slug: {name: str, position: [x, y, z] in AU}}.
   *
   * Returns {traces: [...], warnings: [...]}. Anything this layer could not
   * read is REPORTED rather than dropped -- silence about something
   * unexamined is the failure mode.
   */
  /*
   * --- Earth's magnetosphere: two surfaces, two papers, one Sun line ------
   *
   * Both boundaries are figures of revolution about the direction to the
   * Sun, so this renderer needs that direction. It arrives in opts.sunDir,
   * because the scene composer is the only place that has it. Without it
   * NOTHING IS DRAWN and the absence is reported -- a magnetosphere aimed
   * at a fixed axis would be wrong on every day of the year but one, and
   * would look entirely plausible while being wrong.
   *
   * Magnetopause -- Shue et al. (1998) eq. 10 with eq. 11:
   *     r = r0 [2 / (1 + cos theta)]^alpha
   *     alpha = (a6 + a7 Bz) (1 + a8 ln Dp)
   * theta is measured from the Sun line. alpha is evaluated here rather
   * than served: nothing on the page prints it, and the standing rule is
   * that the store carries the value and the geometry derives. At the
   * served conditions alpha is 0.59 -- two figures, because a6 is
   * 0.58 +/- 0.01 and that uncertainty passes straight through.
   *
   * Bow shock -- Jelinek et al. (2012) eqs. 15-16, a paraboloid in tau:
   *     S = r0 p^(-1/eps),  x = S - tau^2 / 2,
   *     rho = sqrt(2 S) tau / lambda
   * A different functional form because it is a different paper's fit, not
   * a variation on Shue's.
   *
   * NEITHER SURFACE HAS AN END. Each stops at its own served cut angle for
   * its own reason: the magnetopause where Shue's own figure stops
   * plotting, the bow shock where its crossings stopped. Those are drawing
   * limits, not edges, and each hover says so in words.
   *
   * NO TILT, deliberately. Both fits are symmetric about the Sun line and
   * were made from crossings taken at every dipole tilt, so the tilt is
   * already averaged into the published coefficients; one study notes it
   * does not move the equatorial magnetopause at all. (L-305 ruling; the
   * desktop's magnetic_tilt_deg=11 is ruled for removal.) Earth's dipole
   * cone is where that tilt IS shown, in a different frame -- L-009 built,
   * L-231 and L-061 open.
   */

  // Surface sampling. MODE-5 KNOBS: raise for a smoother edge at the cost
  // of points. 24 x 48 puts ~1,150 points on each surface, the same order
  // as a belt pair.
  var MAG_N_THETA = 24;
  var MAG_N_PHI = 48;
  var MAG_MARKER_SIZE = 2.0;
  // L-322 Stage D, gallery patch 3: rings along the magnetotail, from the
  // end of Shue's surface to the end of the drawing, as the orrery's
  // n_tail_rings. The ring where the widening stops is added to them, so
  // the bend is drawn where the served row puts it. MODE-5 KNOB.
  var TAIL_N_RINGS = 20;
  // Where the single info marker sits, in the surface's own coordinates.
  // Off the nose, because the nose lies on the Sun line where the Sun
  // Direction trace runs through it; and on opposite sides for the two
  // surfaces so the two crosses do not stack in a side-on view.
  // MODE-5 KNOBS.
  var MAG_MARKER_THETA_DEG = 60;
  var MAG_MARKER_PHI_DEG = { magnetopause: 90, bow_shock: 270 };

  function sunFrame(sunDir) {
    var m = Math.sqrt(sunDir[0] * sunDir[0] + sunDir[1] * sunDir[1] +
                      sunDir[2] * sunDir[2]);
    if (!(m > 0)) return null;
    var u = [sunDir[0] / m, sunDir[1] / m, sunDir[2] / m];
    var a = (Math.abs(u[2]) < 0.9) ? [0, 0, 1] : [1, 0, 0];
    var v = [u[1] * a[2] - u[2] * a[1],
             u[2] * a[0] - u[0] * a[2],
             u[0] * a[1] - u[1] * a[0]];
    var vm = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    v = [v[0] / vm, v[1] / vm, v[2] / vm];
    var w = [u[1] * v[2] - u[2] * v[1],
             u[2] * v[0] - u[0] * v[2],
             u[0] * v[1] - u[1] * v[0]];
    return { u: u, v: v, w: w };
  }

  // Place a point given along-Sun and across-Sun distances plus a roll.
  function sunPlace(frame, center, along, across, phi) {
    var c = Math.cos(phi), s = Math.sin(phi);
    return [
      center[0] + frame.u[0] * along + frame.v[0] * across * c + frame.w[0] * across * s,
      center[1] + frame.u[1] * along + frame.v[1] * across * c + frame.w[1] * across * s,
      center[2] + frame.u[2] * along + frame.v[2] * across * c + frame.w[2] * across * s
    ];
  }

  function shueRadius(r0, alpha, theta) {
    return r0 * Math.pow(2 / (1 + Math.cos(theta)), alpha);
  }

  // The tau at which the paraboloid reaches a given angle from the nose.
  // The angle rises monotonically with tau, so a bisection is exact enough
  // and cannot pick the wrong branch.
  function bowTauAtAngle(S, lambda, cutRad) {
    function ang(t) {
      return Math.atan2(Math.sqrt(2 * S) * t / lambda, S - t * t / 2);
    }
    var hi = 1;
    while (ang(hi) < cutRad && hi < 1e6) hi *= 2;
    var lo = 0;
    for (var i = 0; i < 80; i++) {
      var mid = (lo + hi) / 2;
      if (ang(mid) < cutRad) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function magSurfaceTrace(rows, frame, center, label, color, opacity) {
    var x = [], y = [], z = [];
    for (var i = 0; i <= MAG_N_THETA; i++) {
      var row = rows(i / MAG_N_THETA);
      for (var j = 0; j < MAG_N_PHI; j++) {
        var p = sunPlace(frame, center, row[0], row[1],
                         2 * Math.PI * j / MAG_N_PHI);
        x.push(p[0]); y.push(p[1]); z.push(p[2]);
        if (row[1] === 0) break;   // the nose is one point, not N_PHI of them
      }
    }
    return {
      trace: {
        type: "scatter3d", mode: "markers",
        x: x, y: y, z: z,
        marker: { size: MAG_MARKER_SIZE, color: color, opacity: opacity },
        name: label, legendgroup: label,
        hoverinfo: "skip", showlegend: true
      },
      x: x, y: y, z: z
    };
  }

  function renderMagnetosphere(slug, bodyName, params, center, sunDir,
                               halfRangeAu, warn) {
    var traces = [];
    var where = slug + "/earth_magnetosphere";

    if (!Array.isArray(sunDir)) {
      warn(where + ": no Sun direction reached the renderer -- the " +
           "magnetopause and bow shock are surfaces of revolution about " +
           "the Sun line and nothing is drawn without it");
      return traces;
    }
    var frame = sunFrame(sunDir);
    if (!frame) {
      warn(where + ": the Sun direction is a zero-length vector -- " +
           "nothing drawn");
      return traces;
    }

    var radiusKm = measured(params.planet_radius, "km",
                            where + "/planet_radius", warn);
    // L-342: the count beside it, for the two kilometre lines below.
    var radiusFigures = servedFigureField(params.planet_radius);
    if (radiusKm === null) {
      warn(where + ": the shape is in Earth radii and no planet_radius " +
           "was served -- nothing drawn");
      return traces;
    }
    var radiusAu = radiusKm / KM_PER_AU;

    var mp = params.magnetopause || {};
    var bs = params.bow_shock || {};
    var mpS = mp.surface || null;
    var bsS = bs.surface || null;
    if (!mpS || !bsS) {
      warn(where + ": no surface rows served -- only the standoff is " +
           "known, which is one point rather than a shape, so nothing " +
           "is drawn");
      return traces;
    }

    // --- Magnetopause, Shue et al. (1998) ---------------------------------
    var r0 = measured(mp.standoff, "r_earth", where + "/magnetopause/standoff",
                      warn);
    // L-322 C2-b: the four coefficients' units moved off the retired
    // "dimensionless" to tokens that name what each number is. These
    // asserts move in the same commit as the mirror's relabel; a mismatch
    // refuses the value and the shape disappears (the 2026-09-17 failure).
    var a6 = measured(mpS.a6, "flaring_exponent", where + "/magnetopause/a6",
                      warn);
    var a7 = measured(mpS.a7, "per_nt", where + "/magnetopause/a7", warn);
    var a8 = measured(mpS.a8, "log_pressure_coefficient",
                      where + "/magnetopause/a8", warn);
    var bz = measured(mpS.bz, "nt", where + "/magnetopause/bz", warn);
    var dp = measured(mpS.pressure, "npa", where + "/magnetopause/pressure",
                      warn);
    var mpCut = measured(mpS.cut_angle, "deg",
                         where + "/magnetopause/cut_angle", warn);

    var mpDrawn = false;
    if (r0 !== null && a6 !== null && a7 !== null && a8 !== null &&
        bz !== null && dp !== null && mpCut !== null && dp > 0) {
      mpDrawn = true;
      var alpha = (a6 + a7 * bz) * (1 + a8 * Math.log(dp));
      var mpLabel = bodyName + ": " + (mp.name || "Magnetopause");
      var mpCutRad = mpCut * Math.PI / 180;
      var mpBuilt = magSurfaceTrace(function (t) {
        var th = t * mpCutRad;
        var r = shueRadius(r0, alpha, th) * radiusAu;
        return [r * Math.cos(th), r * Math.sin(th)];
      }, frame, center, mpLabel, mp.color || "rgb(180, 180, 255)",
        (typeof mp.opacity === "number") ? mp.opacity : 0.25);

      var mpEdge = shueRadius(r0, alpha, mpCutRad) * radiusAu;
      var mpBeyond = (typeof halfRangeAu === "number" && halfRangeAu > 0 &&
                      mpEdge > halfRangeAu);
      if (mpBeyond) mpBuilt.trace.visible = "legendonly";
      traces.push(mpBuilt.trace);

      // L-331 (2026-09-16): opens with the served description. The flaring
      // exponent left the hover -- it is model arithmetic, and the panel's
      // `detail` carries the equations -- and "A DRAWING LIMIT" became a
      // sentence (Tony: no compressed language in the hover). With the
      // description on top this hover had reached 18 lines; it is 16.
      var mpVals = {
        bz: fmtServed(bz, servedFigures(mpS.bz), 1),
        pressure: fmtServed(dp, servedFigures(mpS.pressure), 1),
        cut_angle: fmtServed(mpCut, servedFigures(mpS.cut_angle), 0)
      };
      var mpHover = mpLabel + "<br><br>" + descLine(mp);
      var mpCuts = [mpHover.length];       // L-578: the box's cuts
      mpHover +=
        "Sunward standoff: " + fmtServed(r0, servedFigures(mp.standoff), 2) +
        " Earth radii<br>" +
        standoffLines(mp, r0 * radiusKm,
                      figProduct([[r0, servedFigureField(mp.standoff)],
                                  [radiusKm, radiusFigures]]),
                      where + "/magnetopause", "boundary", warn);
      mpCuts.push(mpHover.length);
      // L-421: the paper, its conditions and its limits are the
      // magnetopause's served hover words; the numbers are its rows.
      mpHover += servedHover(mp.hover, mpVals, where + "/magnetopause", warn);
      mpHover = withTail(mpHover);

      var mpMk = magMarkerPoint(function (th) {
        var r = shueRadius(r0, alpha, th) * radiusAu;
        return [r * Math.cos(th), r * Math.sin(th)];
      }, frame, center, mpCutRad, MAG_MARKER_PHI_DEG.magnetopause);
      var mpMarker = infoMarker(mpMk[0], mpMk[1], mpMk[2],
                                mp.color || "rgb(180, 180, 255)", mpHover,
                                mpLabel, mp.info_border);
      if (mpBeyond) mpMarker.visible = "legendonly";
      stampShell([mpBuilt.trace, mpMarker], "magnetopause");
      markBox([mpMarker], mpCuts[0], mpCuts[1]);
      traces.push(mpMarker);
      // L-455 (2026-10-18): the about and the note may name the entry's
      // linked numbers in braces, each citation beside them.
      var mpW = withShellWords(mp, where + "/magnetopause", warn);
      stampLink([mpBuilt.trace, mpMarker],
                { info_url: mp.info_url, source: mpW.source,
                  source_note: mpW.source_note, about: mpW.about,
                  source_items: mpW.source_items,
                  detail: panelDetail(mp, mpVals, mpS._model,
                                      where + "/magnetopause", warn),
                  note: mpW.note, box_short: mp.box_short });
    }

    // --- Magnetotail, Slavin et al. (1985) ---------------------------------
    // L-322 Stage D, gallery patch 3 (Tony, 2026-09-26: its own entry in
    // the list). The same tail the orrery draws since patch D8. It starts
    // where Shue's surface stops, at the served cut angle: its starting
    // distance behind Earth and its starting radius are worked out here
    // from the served Shue rows, not served. From there its radius grows in
    // a straight line to the served drawn radius at the served flare end,
    // then stays at that radius to the served drawn end. It is round.
    // The flare end and the width are measurements (Slavin et al. 1985);
    // the drawn radius and the drawn end are rules over them, declared on
    // their rows in constants_new.py, and used here only for the shape.
    // The hover prints the measured rows with their served uncertainties.
    var tl = params.magnetotail;
    if (mpDrawn && isDict(tl) && typeof tl.name === "string") {
      var tlWhere = where + "/magnetotail";
      var flareEnd = measured(tl.flare_end, "r_earth", tlWhere + "/flare_end",
                              warn);
      var tailWidth = measured(tl.diameter, "r_earth", tlWhere + "/diameter",
                               warn);
      var tailRadius = measured(tl.drawn_radius, "r_earth",
                                tlWhere + "/drawn_radius", warn);
      var tailEnd = measured(tl.drawn_end, "r_earth", tlWhere + "/drawn_end",
                             warn);
      var tailReach = measured(tl.observed_extent, "r_earth",
                               tlWhere + "/observed_extent", warn);
      var rCut = shueRadius(r0, alpha, mpCutRad);
      var startBehind = -rCut * Math.cos(mpCutRad);
      var startRadius = rCut * Math.sin(mpCutRad);
      if (flareEnd !== null && tailWidth !== null && tailRadius !== null &&
          tailEnd !== null && tailReach !== null) {
        if (!(startBehind < flareEnd && flareEnd < tailEnd)) {
          warn(tlWhere + ": the served rows are out of order -- the surface " +
               "stops " + startBehind.toFixed(1) + " Earth radii behind " +
               "Earth, the widening ends at " + flareEnd + " and the drawing " +
               "at " + tailEnd + " -- not drawn");
        } else {
          var tailAt = function (behind) {
            var r = (behind < flareEnd)
              ? startRadius + (tailRadius - startRadius) *
                (behind - startBehind) / (flareEnd - startBehind)
              : tailRadius;
            return [-behind * radiusAu, r * radiusAu];
          };
          // The rings: evenly spaced from the cut (whose ring is the
          // surface's last, so it is not drawn twice) to the end, with the
          // flare end added so the bend sits where the row puts it.
          var stations = [];
          for (var ti = 1; ti <= TAIL_N_RINGS; ti++) {
            stations.push(startBehind +
                          (tailEnd - startBehind) * ti / TAIL_N_RINGS);
          }
          stations.push(flareEnd);
          stations.sort(function (p, q) { return p - q; });
          var tx = [], ty = [], tz = [];
          for (var si = 0; si < stations.length; si++) {
            if (si > 0 && stations[si] === stations[si - 1]) continue;
            var row = tailAt(stations[si]);
            for (var tj = 0; tj < MAG_N_PHI; tj++) {
              var tp = sunPlace(frame, center, row[0], row[1],
                                2 * Math.PI * tj / MAG_N_PHI);
              tx.push(tp[0]); ty.push(tp[1]); tz.push(tp[2]);
            }
          }
          var tlLabel = bodyName + ": " + tl.name;
          var tlColor = tl.color || mp.color || "rgb(180, 180, 255)";
          var tlOpacity = (typeof tl.opacity === "number") ? tl.opacity
                        : (typeof mp.opacity === "number") ? mp.opacity : 0.25;
          var tlTrace = {
            type: "scatter3d", mode: "markers",
            x: tx, y: ty, z: tz,
            marker: { size: MAG_MARKER_SIZE, color: tlColor,
                      opacity: tlOpacity },
            name: tlLabel, legendgroup: tlLabel,
            hoverinfo: "skip", showlegend: true
          };
          var tlEdge = Math.sqrt(tailEnd * tailEnd + tailRadius * tailRadius) *
                       radiusAu;
          var tlBeyond = (typeof halfRangeAu === "number" && halfRangeAu > 0 &&
                          tlEdge > halfRangeAu);
          if (tlBeyond) tlTrace.visible = "legendonly";
          traces.push(tlTrace);

          // The hover. Its two measured sizes print at their served counts
          // with their served uncertainties; the kilometres are those rows
          // times Earth's radius, at the fewer of the two counts, as the
          // belts' kilometre line is. The words were approved by Tony
          // before this patch ran.
          var flareFig = servedFigureField(tl.flare_end);
          var widthFig = servedFigureField(tl.diameter);
          var flareUnc = (isDict(tl.flare_end) &&
                          typeof tl.flare_end.uncertainty === "string")
            ? tl.flare_end.uncertainty : null;
          var widthUnc = (isDict(tl.diameter) &&
                          typeof tl.diameter.uncertainty === "string")
            ? tl.diameter.uncertainty : null;
          // L-451 (Tony's ruling, 2026-10-17): the sentence is the
          // flare_end row's served hover_line; the two sizes and their
          // uncertainties are filled here, and with any of them not
          // served the sentence is not printed, with a warning.
          var tlVals = {
            flare: fmtServed(flareEnd, servedFigures(tl.flare_end), 0),
            width: fmtServed(tailWidth, servedFigures(tl.diameter), 0)
          };
          if (flareUnc) { tlVals.flare_unc = flareUnc; }
          if (widthUnc) { tlVals.width_unc = widthUnc; }
          var tlSaid = servedSentence(
            isDict(tl.flare_end) ? tl.flare_end.hover_line : null, tlVals,
            where + "/magnetotail/flare_end/hover_line", warn);
          var tlCuts = [(tlLabel + "<br><br>" + descLine(tl)).length];
          var tlHover = tlLabel + "<br><br>" + descLine(tl) +
            (tlSaid === null ? "" : wrapHover(tlSaid) + "<br>") +
            // L-345: the kilometres and AU are the two rows' served "in",
            // each counted from its own row and its stated uncertainty.
            wrapHover("That is about " +
              (kmAndAuServed(tl.flare_end) ||
               kmAndAu(flareEnd * radiusKm,
                       figProduct([[flareEnd, flareFig],
                                   [radiusKm, radiusFigures]]))) +
              " and " +
              (kmAndAuServed(tl.diameter) ||
               kmAndAu(tailWidth * radiusKm,
                       figProduct([[tailWidth, widthFig],
                                   [radiusKm, radiusFigures]]))) +
              ".") + "<br>";
          tlCuts.push(tlHover.length);     // L-578: after the numbers
          // L-421: the tail's served hover words.
          tlHover += servedHover(tl.hover, {
              observed_extent: fmtServed(tailReach,
                                         servedFigures(tl.observed_extent), 0)
            }, where + "/magnetotail", warn);
          tlHover = withTail(tlHover);
          var tlMk = sunPlace(frame, center, tailAt(flareEnd)[0],
                              tailAt(flareEnd)[1],
                              MAG_MARKER_PHI_DEG.magnetopause * Math.PI / 180);
          var tlMarker = infoMarker(tlMk[0], tlMk[1], tlMk[2], tlColor,
                                    tlHover, tlLabel, tl.info_border);
          if (tlBeyond) tlMarker.visible = "legendonly";
          stampShell([tlTrace, tlMarker], "magnetotail");
          markBox([tlMarker], tlCuts[0], tlCuts[1]);
          traces.push(tlMarker);
          // L-455 (2026-10-18): the about and the note may name the
          // tail's linked numbers in braces, as a plain shell's words do.
          var tlW = withShellWords(tl, where + "/magnetotail", warn);
          stampLink([tlTrace, tlMarker],
                    { info_url: tl.info_url, source: tlW.source,
                      source_note: tlW.source_note,
                      source_items: tlW.source_items,
                      about: tlW.about, note: tlW.note,
                      box_short: tl.box_short });
        }
      }
    }

    // --- Bow shock, Jelinek et al. (2012) ---------------------------------
    var bsR0 = measured(bsS.r0, "r_earth", where + "/bow_shock/r0", warn);
    var bsEps = measured(bsS.epsilon, "inverse_exponent",
                         where + "/bow_shock/epsilon", warn);
    var bsLam = measured(bsS["lambda"], "shape_factor",
                         where + "/bow_shock/lambda", warn);
    var bsP = measured(bsS.pressure, "npa", where + "/bow_shock/pressure",
                       warn);
    var bsCut = measured(bsS.cut_angle, "deg", where + "/bow_shock/cut_angle",
                         warn);
    var bsStand = measured(bs.standoff, "r_earth",
                           where + "/bow_shock/standoff", warn);

    if (bsR0 !== null && bsEps !== null && bsLam !== null && bsP !== null &&
        bsCut !== null && bsP > 0 && bsEps !== 0 && bsLam !== 0) {
      var S = bsR0 * Math.pow(bsP, -1 / bsEps);
      var bsCutRad = bsCut * Math.PI / 180;
      var tauMax = bowTauAtAngle(S, bsLam, bsCutRad);
      var bsLabel = bodyName + ": " + (bs.name || "Bow Shock");
      var bsBuilt = magSurfaceTrace(function (t) {
        var tau = t * tauMax;
        return [(S - tau * tau / 2) * radiusAu,
                (Math.sqrt(2 * S) * tau / bsLam) * radiusAu];
      }, frame, center, bsLabel, bs.color || "rgb(255, 200, 150)",
        (typeof bs.opacity === "number") ? bs.opacity : 0.25);

      var bsRho = Math.sqrt(2 * S) * tauMax / bsLam;
      var bsX = S - tauMax * tauMax / 2;
      var bsEdge = Math.sqrt(bsRho * bsRho + bsX * bsX) * radiusAu;
      var bsBeyond = (typeof halfRangeAu === "number" && halfRangeAu > 0 &&
                      bsEdge > halfRangeAu);
      if (bsBeyond) bsBuilt.trace.visible = "legendonly";
      traces.push(bsBuilt.trace);

      // L-322 C2-b: nothing in this hover is counted or computed here. The
      // store computes the standoff, its kilometre and AU figures and the
      // crossing scatter from full digits, declares each one's count, and
      // test_derived_figures.py checks those counts; the page prints them
      // as served. The recount that stood here left epsilon out, and its
      // magnification branch is gone with it. S is still computed, because
      // the SHAPE has to be drawn in the browser from Jelinek's served
      // coefficients, and the warning below still compares it with the
      // served standoff.
      var bsVals = {
        pressure: fmtServed(bsP, servedFigures(bsS.pressure), 1),
        cut_angle: fmtServed(bsCut, servedFigures(bsS.cut_angle), 0)
      };
      var bsHover = bsLabel + "<br><br>" + descLine(bs);
      var bsCuts = [bsHover.length];       // L-578: the box's cuts
      bsHover +=
        "Sunward standoff: " +
        (bsStand !== null ? fmtServed(bsStand, servedFigures(bs.standoff), 2)
                          : S.toFixed(2)) + " Earth radii<br>" +
        standoffLines(bs, S * radiusKm, null, where + "/bow_shock", "shock",
                      warn);
      bsCuts.push(bsHover.length);
      // L-421: the bow shock's served hover words. (The three-line
      // comparison with the magnetopause that once sat here is in the
      // served note, which the i-panel shows in full.)
      bsHover += servedHover(bs.hover, bsVals, where + "/bow_shock", warn);
      bsHover = withTail(bsHover);

      var bsMk = magMarkerPoint(function (th) {
        var tau = bowTauAtAngle(S, bsLam, th);
        return [(S - tau * tau / 2) * radiusAu,
                (Math.sqrt(2 * S) * tau / bsLam) * radiusAu];
      }, frame, center, bsCutRad, MAG_MARKER_PHI_DEG.bow_shock);
      var bsMarker = infoMarker(bsMk[0], bsMk[1], bsMk[2],
                                bs.color || "rgb(255, 200, 150)", bsHover,
                                bsLabel, bs.info_border);
      if (bsBeyond) bsMarker.visible = "legendonly";
      stampShell([bsBuilt.trace, bsMarker], "bow_shock");
      markBox([bsMarker], bsCuts[0], bsCuts[1]);
      traces.push(bsMarker);
      stampLink([bsBuilt.trace, bsMarker],
                { info_url: bs.info_url, source: bs.source,
                  source_note: bs.source_note, about: bs.about,
                  detail: panelDetail(bs, bsVals, bsS._model,
                                      where + "/bow_shock", warn),
                  note: bs.note, box_short: bs.box_short });

      if (bsStand !== null && Math.abs(bsStand - S) > 0.02) {
        warn(where + "/bow_shock: the served standoff is " +
             bsStand.toFixed(2) + " R_earth but the served shape gives " +
             S.toFixed(2) + " at the served pressure -- the two disagree");
      }
    }

    return traces;
  }

  /*
   * The distance and scatter lines under a standoff (L-322 C2-b).
   *
   * Where the store serves the standoff in kilometres and AU, those are
   * printed as served, each at its own count -- nothing is multiplied
   * here, so the page never starts from a rounded number (Rule 4). The
   * line reads "That is about ...": the kilometres are the full value
   * rounded once to what their own uncertainty supports, so they need not
   * equal the rounded Earth-radii figure times Earth's radius, and "about"
   * keeps the pair from reading as an exact equation. Where the scatter
   * of real crossings is served, it follows in the same paragraph, at its
   * count. The words are Tony's, approved 2026-09-22.
   *
   * Where no kilometre figure is served -- any body but Earth -- the line
   * is exactly the "= <km> (<au> AU)" it always was, from the arguments.
   * The word "about" is never printed on that path, so no other hover can
   * move.
   */
  /* L-330 / L-314 (Tony's ruling of 2026-10-17, the 17-line ceiling): a
     shell's served panel_words -- sentences that left its hover for the i
     panel -- filled from the same served numbers as its hover, then its
     model's formula. Neither served, nothing. */
  function panelDetail(cfg, vals, model, where, warn) {
    var parts = [];
    if (typeof cfg.panel_words === "string" && cfg.panel_words) {
      var said = servedSentence(cfg.panel_words, vals,
                                where + "/panel_words", warn);
      if (said) parts.push(said);
    }
    if (typeof model === "string" && model) parts.push(model);
    return parts.join(" ");
  }

  function standoffLines(entry, kmFallback, figFallback, where, noun, warn) {
    var kmNode = entry.standoff_km, auNode = entry.standoff_au;
    var scNode = entry.scatter;
    // L-345: the standoff's own served "in" first. The two conversion
    // rows it replaces are retired from the store at D20.
    var servedPair = kmAndAuServed(entry.standoff);
    var km = isDict(kmNode) ? measured(kmNode, "km", where + "/standoff_km",
                                       warn) : null;
    var au = isDict(auNode) ? measured(auNode, "au", where + "/standoff_au",
                                       warn) : null;
    var sc = isDict(scNode) ? measured(scNode, "r_earth", where + "/scatter",
                                       warn) : null;
    // L-451 (Tony's ruling, 2026-10-17): the sentence is the scatter row's
    // served hover_line, beside its source; only the number is filled
    // here. `noun` no longer reaches a visitor; it names the caller.
    var scatter = "";
    if (sc !== null) {
      var said = servedSentence(scNode.hover_line,
                                {value: fmtServed(sc, servedFigures(scNode), 2)},
                                where + "/scatter/hover_line", warn);
      scatter = (said === null) ? "" : said;
    }
    if (servedPair) {
      return wrapHover("That is about " + servedPair + "." +
                       (scatter ? " " + scatter : "")) + "<br>";
    }
    if (km === null || au === null) {
      return "= " + kmAndAu(kmFallback, figFallback) + "<br>" +
        (scatter ? wrapHover(scatter) + "<br>" : "");
    }
    var auFig = servedFigures(auNode);
    var n = (typeof auFig === "number") ? Math.min(3, auFig) : 3;
    if (n < 1) { n = 1; }
    return wrapHover("That is about " + fmtKm(km, servedFigures(kmNode)) +
                     " (" + au.toPrecision(n) + " AU)." +
                     (scatter ? " " + scatter : "")) + "<br>";
  }

  // The info marker rides ON the surface, at a declared angle off the nose.
  function magMarkerPoint(rowAtTheta, frame, center, cutRad, phiDeg) {
    var th = Math.min(MAG_MARKER_THETA_DEG * Math.PI / 180, cutRad * 0.8);
    var row = rowAtTheta(th);
    return sunPlace(frame, center, row[0], row[1], phiDeg * Math.PI / 180);
  }

  function buildFeatureTraces(featureRequests, bodies, opts) {
    var warnings = [];
    var halfRangeAu = (opts && typeof opts.sceneHalfRangeAu === "number")
      ? opts.sceneHalfRangeAu : null;
    var sunDir = (opts && Array.isArray(opts.sunDir)) ? opts.sunDir : null;
    function warn(msg) { warnings.push(msg); }
    exactUncounted.length = 0;

    // L-322 Stage D: every served distance is converted with the served
    // KM_PER_AU. Without it nothing can be placed, so nothing is drawn,
    // and the reason is the one warning returned.
    if (KM_PER_AU === null) {
      warn("features: KM_PER_AU is not served (frame_constants in " +
           "coverage_index.json) -- no feature drawn");
      return { traces: [], warnings: warnings };
    }

    var traces = [];
    var orientations = {};
    var i;

    // First pass: orientation is a modifier, not a drawable feature.
    // L-465: and each body's served radius, for an axis drawn to it.
    var bodyRadii = {};
    for (i = 0; i < featureRequests.length; i++) {
      if (featureRequests[i].feature === "orientation") {
        orientations[featureRequests[i].object] =
          basisFor(featureRequests[i].params, featureRequests[i].object, warn);
      }
      var rp0 = featureRequests[i].params || {};
      if (bodyRadii[featureRequests[i].object] === undefined &&
          isDict(rp0.sun_radius) && rp0.sun_radius.unit === "km" &&
          typeof rp0.sun_radius.value === "number") {
        bodyRadii[featureRequests[i].object] = rp0.sun_radius.value;
      }
    }
    // L-465: a rotation axis is drawn first, after the body, so the drawer
    // lists it there; it is a frame element and keeps its place.
    var axisTraces = [];

    for (i = 0; i < featureRequests.length; i++) {
      var fr = featureRequests[i];
      var slug = fr.object;
      var body = bodies[slug];
      if (!body || !Array.isArray(body.position)) {
        warn(slug + ": no propagated position available -- features for this " +
             "object were not drawn");
        continue;
      }
      var center = body.position;
      var bodyName = body.name || slug;
      var params = fr.params || {};

      switch (fr.feature) {
        case "orientation":
          // The basis was read above. A served axis is drawn (L-465).
          if (isDict(params.words) && isDict(params.words.axis)) {
            axisTraces = axisTraces.concat(renderRotationAxis(
              slug, bodyName, params, center, orientations[slug] || null,
              bodyRadii[slug], warn));
          }
          break;
        case "ring_system":
          if (!orientations[slug]) {
            warn(slug + "/ring_system: no orientation served, so the rings " +
                 "are drawn in the ecliptic plane rather than the body's " +
                 "equator -- this is visibly wrong for a tilted body");
          }
          traces = traces.concat(renderRingSystem(
            slug, bodyName, params, center, orientations[slug], warn));
          break;
        case "radiation_belts":
        case "van_allen_belts":
          if (!orientations[slug]) {
            warn(slug + "/" + fr.feature + ": no orientation served, so the " +
                 "belts fall back to the ecliptic plane rather than the " +
                 "body's equator -- visibly wrong for a tilted body (L-231)");
          }
          traces = traces.concat(renderBelts(
            slug, bodyName, fr.feature, params, center,
            orientations[slug] || null, warn, halfRangeAu));
          break;
        case "earth_magnetosphere":
          traces = traces.concat(renderMagnetosphere(
            slug, bodyName, params, center, sunDir, halfRangeAu, warn));
          break;
        case "atmosphere_shell":
          traces = traces.concat(renderAtmosphereShell(
            slug, bodyName, params, center, warn));
          break;
        default:
          if (SHELL_SET_KEYS.indexOf(fr.feature) !== -1) {
            traces = traces.concat(renderShellSet(
              slug, bodyName, fr.feature, params, center,
              orientations[slug] || null, halfRangeAu, warn, sunDir));
            break;
          }
          warn(slug + "/" + fr.feature +
               ": no renderer for this feature key -- nothing drawn");
      }
    }

    traces = axisTraces.concat(traces);

    // L-322 Stage D, gallery patch 4: report, never a width.
    for (i = 0; i < exactUncounted.length; i++) {
      warn(exactUncounted[i] + ": an exact row printed with no print " +
           "count, so it was printed in full; its row in constants_new.py " +
           "states none (provenance-discipline Rule 7)");
    }
    exactUncounted.length = 0;
    return { traces: traces, warnings: warnings };
  }

  var api = {
    buildFeatureTraces: buildFeatureTraces,
    // L-322 Stage D: the page calls this once, with coverage_index.json's
    // frame_constants, before drawing; it returns the warnings to show.
    setFrameConstants: setFrameConstants,
    // L-421 (2026-10-11): the stored drawings the served features name;
    // the page fetches them from the served cache and hands them over
    // before drawing.
    drawingNames: drawingNames,
    setDrawings: setDrawings,
    // L-503: a stored drawing that is a room's own row (the belt's cloud).
    buildRoomCloud: buildRoomCloud,
    labelTraceIndex: labelTraceIndex,
    // L-320: the marker offset off the pole, shared with earth_geometry.js.
    infoMarkerOffsetDeg: INFO_MARKER_OFFSET_DEG,
    // Exported for the smoke test; not part of the drawing interface.
    _poleBasis: poleBasis,
    // L-342: the served-figures formatter, so the hover suite can run
    // every declared count through the code the page actually uses
    // rather than a second copy of the same arithmetic.
    _fmtServed: fmtServed,
    // L-421: so earth_geometry.js prints the guides' served words by the
    // same rule as every other hover.
    _servedHover: servedHover,
    // L-451: and a served number's own sentence, filled but not wrapped.
    _servedSentence: servedSentence,
    // and the wrap every hover's prose goes through, for earth_geometry.js.
    _wrapHover: wrapHover,
    // L-322 Stage D, gallery patch 4: so the hover suite can check that an
    // exact row prints by its served count.
    _servedFigures: servedFigures,
    // L-345: so the hover suite can name a served AU printed in full
    // because three figures would round a tie.
    _auTie: auTie,
    // L-322 Stage D, gallery patch 3: the belt ring rule, so the smoke
    // checks hold it to the orrery's answers.
    _evenBeltRings: evenBeltRings,
    // L-231 follow-up (2026-09-15): earth_geometry.js ends its own hovers
    // with these exact words rather than a second copy.
    HOVER_TAIL: HOVER_TAIL,
    // L-318 round 4 (2026-09-15): the soft line break, for earth_geometry.js,
    // the page's label wrapper and the hover budget suite.
    SOFT_BR: SOFT_BR,
    // L-558: a surface's three parts and their headings, for the i panel.
    SURFACE_PARTS: SURFACE_PARTS
  };
  // L-322 Stage D: read at the moment of use, because the served value
  // arrives after this file has loaded. null until setFrameConstants.
  Object.defineProperty(api, "_KM_PER_AU", {
    enumerable: true, get: function () { return KM_PER_AU; }
  });
  global.GalleryFeatures = api;

})(typeof window !== "undefined" ? window : globalThis);
