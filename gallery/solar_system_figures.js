// gallery/solar_system_figures.js -- the figures a body's distance
// prints with in the Solar System room (L-398; moved here from
// interactive.html by the same patch).
//
// WHY IT IS ITS OWN FILE. Tony's ruling, 2026-09-18 (L-338): logic that
// needs no browser lives in its own file, and it moves out when a build
// already touches it. This build touched it. A check can now reach it
// as a file: documentation/smoke_solar_system_figures.js.
//
// WHAT IT DOES. A body's distance from the Sun is worked out in the
// browser from its served elements, for the minute the room was opened.
// It prints to the place the larger of two errors earns
// (provenance-discipline 2.23, A Computed Position Prints What Its
// Errors Earn; Tony's ruling of 2026-10-01, "use whichever is larger"):
//
//   DRIFT    how far the worked-out position may have moved from what
//            JPL Horizons would say: the builder's measured rate, in
//            degrees per day, times the days since the elements' date,
//            taken as a distance at the body's distance. The rate
//            checks direction, not distance; it is the only measure the
//            cache holds, so it serves for both.
//   SOURCE   how well JPL knows where the body is at all, from the
//            planet's group in JPL's 2014 ephemeris report: a row in the
//            orrery's constants_new.py, served on the body's entry in
//            data/objects_config.json as "position_accuracy". The row
//            stores the PLACE JPL's words report to (1 km, 100 km,
//            10,000 km), so the error used is half a unit of it, which
//            by the Report test gives back that place.
//
// The place printed is the Report test's: the one whose half unit is
// nearest the error on a log scale, a tie going coarser. Never finer
// than whole kilometres, and never fewer than one figure. Each unit is
// placed by its own error, so the AU and the km can carry different
// counts. Numbers are written out, never as exponents (Tony,
// 2026-09-30).
//
// A SMALL BODY'S OWN UNCERTAINTY (L-399, October 29, 2026). An asteroid,
// a comet or a dwarf planet asked as a small body has no group in JPL's
// ephemeris report; JPL states its own uncertainty with its position
// instead (Horizons' vector table 2xr). The cache builder asks it the way
// the orrery does and serves it on the body's cached record as
// "position_uncertainty", the 3-sigma of its distance from the Sun in km.
// That figure IS the error, so it is used whole, where a planet's row is
// a place and half a unit of it is used. The larger of it and the drift
// then sets the print, as for a planet. Written October 29, 2026 with
// Anthropic's Claude Opus 5.5.
//
// A body with neither (until the builder has served it, or when JPL's
// answer could not be had) prints by its drift alone, and its text box
// says so in the sentence Tony approved on 2026-10-01. That sentence is
// printed exactly when no source error is served, so the words and the
// data cannot disagree.
//
// WHY NO FIGURE, IN TRUE WORDS (L-484, October 31, 2026). "Not yet
// included" is true only when JPL's figure was not fetched or not asked.
// When JPL answered and its uncertainty column reads "n.a." (Bennu,
// Halley and Ikeya-Seki), JPL states none, and the box prints the
// orrery's sentence, "JPL states no accuracy for this position."; when
// JPL answered and the builder refused the answer, it says so. The
// builder's reason is served in the index's position_uncertainty.missing
// and the room's driver passes it here (provenance-discipline 2.36: a
// sentence saying why a figure is missing says the true reason). The
// digits are unchanged: a body with no source error prints to what its
// drift earns, never finer than whole kilometres -- whole kilometres on
// the elements' own day, then coarser as the days since grow (tens of
// kilometres for those three within a day or two). The orrery prints
// the whole kilometre for them because it asks JPL for the moment drawn
// and has no drift; the website works the position out from elements
// and does. Updated October 31, 2026 with Anthropic's Claude Opus 5.5.
//
// Written October 1, 2026 with Anthropic's Claude Opus 5.5, from the
// functions L-363 step 3a built inside interactive.html on 2026-09-30.
// Updated November 10, 2026, afternoon, with Anthropic's Claude Opus 5.5
// (L-515 step 2b, Tony's phone look: a moon's past-span sentence in his
// words, the orbit's date on JPL's clock, epochText).
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597: a
// moon's box lines are numbered by kind, and a served box_short rides in
// its meta with that numbering, so the page shows the short box).
// Updated December 20, 2026 with Anthropic's Claude Opus 5.5 (L-597,
// Tony's rulings of Dec 20 on Part B: the two warnings shorter, in plain
// words, the orbit's date "on JPL's clock" with no "midnight" (L-541),
// said once when both apply; on a warning day a moon's box keeps its
// name, the warnings and the distance with how it was placed, and the
// i panel keeps the rest; a Lagrange point's description numbered by its
// sentences, a quotation one unit; ?hold=all).
//
// THE ORBITAL PERIOD (L-431, build 3, October 14, 2026). Every body's
// hover prints its orbital period -- Tony, 2026-10-11: "periods are
// basic data, for all bodies and should be part of the hover text" -- in
// the sentence the build's brief gives: "Orbital period: N years (M
// days), around <centre>, from JPL Horizons, fetched <date>." The period
// is the orrery's, by the orrery's fallback order and digits rule,
// served on the body's entry in data/objects_config.json as "period",
// which tools/mirror_objects.py copies from the orrery's export. Years
// and days are each served with their value and figure count; this file
// prints the value AT THAT COUNT and never recounts it
// (interactive-exhibit, A figure count is READ from the served entry),
// with thousands separators from 10,000 up where the period is JPL's, as
// the orrery's hover prints it; a typed value prints as typed. The served "text" is the orrery's own print, and
// documentation/smoke_solar_system_figures.js holds this print to it. A
// typed period says so in the orrery's words, "Typed value, not fetched
// from JPL."; none says it has not been fetched yet; the Sun has none.
//
// WHOSE PERIOD (L-445, October 15, 2026). Earth's period is JPL's for the
// Earth-Moon barycentre, not Earth's centre (Tony's ruling of
// 2026-10-15: "Confirmed as recommended, the barycenter."). The orrery
// serves "target_label" on a period asked of another body than the one
// shown, and null otherwise, and this file prints it before the centre,
// as the orrery's hover does: "..., for the Earth-Moon center of mass,
// around the Sun, from JPL Horizons, fetched <date>." A period served
// with no target_label prints as before.

// THE ORBIT'S NEAR AND FAR DISTANCE (L-479, October 24, 2026). Tony,
// offered "Its orbit runs from 76 to 1,000 AU from the Sun.": "It would
// be informative but may be too long. It would also give an intuitive
// sense of the eccentricity." Offered one short line, "Orbit: 76 to
// 1,000 AU from the Sun.": "Yes". orbitLine works the two distances out
// from the body's served Sun-centred elements, perihelion a(1 - e) and
// aphelion a(1 + e), at full digits, and prints each in AU, never typed.
// HOW MANY FIGURES. Each prints three significant figures, the length of
// the AU in brackets on the room's shell hovers (Tony's ruling of
// 2026-09-28: a comparison aid kept short), and never finer than the
// Report test's place for the same error the body's distance line uses
// (A Computed Position Prints What Its Errors Earn): two points on the
// drawn orbit are not known better than the body on it. Only a closed
// orbit (0 <= e < 1) has an aphelion; an open path prints no line, and
// the room's notes say why.

// A SPACECRAFT'S DISTANCE (L-443 build B, October 25, 2026). A spacecraft
// is drawn from its served positions, and its marker is worked out between
// them (gallery/assembler/render_spacecraft.py), which hands the room how
// far that working-out may be off. pathDistanceLine prints the distance
// to the place that error earns, never finer than whole kilometres, and
// always with Tony's sentence of 2026-10-01: JPL's own uncertainty for a
// spacecraft is not served.

// FROM ANOTHER CENTRE (L-513, November 6, 2026). The Earth room prints the
// Moon's distance from Earth by the same rule. distanceLine takes an
// optional seventh argument, the words for the centre ("Earth"); without
// it the line reads "from the Sun", exactly as before. Written with
// Anthropic's Claude Opus 5.5.

// A PERIOD UNDER A YEAR PRINTS IN DAYS ONLY (L-513, Tony's ruling of
// November 6, 2026: "print them in days only, with no years figure, for
// every moon, in the orrery and on the website"). The orrery decides
// (orbital_period.days_only) and serves the choice as the period's
// "days_only", with "years" null; periodLine prints "M days" for it and
// decides nothing itself. The Moon reads "Orbital period: 27 days, around
// Earth, ...", Mercury "87.969 days". Written with Anthropic's Claude
// Opus 5.5.

// THE PERIOD'S REASON (L-535, Tony's rulings of November 15, 2026). A
// period fetched from JPL ends with the sentence saying what set its
// digits, the orrery's own words: the export serves it as the period's
// "reason" (orbital_period.period_reason), the mirror copies it, and
// periodLine prints it after the period, never typed here. A period
// served without one prints as before. Written with Anthropic's Claude
// Opus 5.5.

// A MOON'S BOX (L-515 step 2b, part 1, November 10, 2026). childBox prints
// a moon's box by the Moon's pattern wherever it is drawn, its distance
// from its parent read from its own elements around the parent, and, past
// the span the builder checked (the trust block's delta_days either side
// of the elements' date), one sentence saying so (ruling 18). Updated
// November 10, 2026 with Anthropic's Claude Opus 5.5.

// A HELD BODY (L-525, hold the bad data, November 11, 2026). heldLine is
// the one sentence a held body's box prints, a Sun-centred body's and a
// moon's alike, from the `hold` block the cache builder serves on its
// entry; holdKnob reads the ?hold= test address. Written with Anthropic's
// Claude Opus 5.5.

// A DIGIT IS EARNED (L-560, November 29, 2026; the rule's build, Part B).
// Every distance this file prints follows provenance-discipline 2.41, A
// Computed Position Prints What Its Errors Earn, with the build brief's
// seven rulings (the orrery's
// documentation/COORD_L560_digit_is_earned_build_brief_20261128.md,
// section 2) and the words of documentation/WORDS_L560_box_words_20261127.md
// there. Every distance is in millions of kilometres with au beside it, au
// first from the Sun and kilometres first near a body, both units carrying
// one count, the more demanding of the two (the display style's (a) to
// (e)); never finer than a whole kilometre. A body whose source states how
// finely its position is known prints what that source and the page's own
// error (the drift, or the working-out between served points) earn, fewer
// than four figures or more, with no sentence; with no source it prints
// FOUR figures, the fallback, and says what they rest on. One sentence,
// the one for what set the rounding: 6 where the drift takes figures, 8 on
// the fallback where a check is on record (the orrery's CHECKED_NAMES),
// else 5; on a path ruling 2's sentence, or 4 where the working-out takes
// figures. Where JPL holds an uncertainty the page could not get, no
// number, with sentence 9 or 10. The 13 comets drawn on open paths print
// four figures with the orrery's sentence for a figure not fetched
// (Tony's ruling of 2026-11-29 to Part B, "first B then A"). A Lagrange
// point keeps its rounding and its sentence (ruling 6); the orbit line
// keeps three figures, au first (ruling 7). The count is the orrery's own
// (position_accuracy.py, _own_count, _source_count, _place_at,
// _pair_text), written again here, since the page runs no orrery code.
// The headers above describe what came before; where they differ, this
// paragraph is what the file does. Written with Anthropic's Claude Opus
// 5.5.

// THE ROOMS' CLOCK (L-541, November 21, 2026). The room hands each function
// here the minute it drew on JPL's clock (TDB), so distanceLine's drift and
// pastSpan's checked span subtract two dates on one clock: the elements'
// date is JPL's. The date line's minute, on UTC, never reaches this file.
// planDay and loiterLine take the served difference between JPL's clock and
// UTC and print a plan's day on UTC; with no difference served they print
// no loiter line, and say why. servedDay prints a day from one of JPL's
// dates on a served point: taken back to UTC, then to the nearest minute
// (the coordinating session's ruling of the same night), since the builder
// asks its daily points 9 seconds before UTC midnight. Updated with
// Anthropic's Claude Opus 5.5.

// THE NIGHT'S MEASURED MISS (L-557, L-558, L-567; the orrery's
// documentation/COORD_L558_jupiter_website_build_brief_20261202.md, Part 2,
// items 1 to 6, and its approved visitor words, Dec 2, 2026). A body's
// distance is no longer rounded to a straight-line drift worked out from
// the trust block: the room hands distanceLine the night's measured miss
// (the driver's "measure": the miss in distance from the body's centre
// and in position, one orbit's worse of one and two days on, or a fast
// moon's worst at its spacing), and the distance is rounded to the miss in
// distance (ruling Q, Dec 1, 11:15). Where the miss in position is larger
// than the place the distance is rounded to, a moon's box adds "The moon
// is drawn within about N km of where JPL puts it." and the i panel the
// line E2 that explains it (11:26), or, for a moon given several orbits a
// day, its variant (Dec 2, 16:17). Past what the night checked -- more
// than two days after its one orbit, or past the end of its list -- the
// box says so and shows no second figure. A body with no miss served
// prints no distance. Sentence 6 (11:36) and sentence 8's plain rewrite
// (Dec 2, 12:32; its last clause only where the body's entry serves a
// check, 13:49) replace their old words; a period prints the served
// sentence P (11:36) where the orrery measured the time once around;
// Callisto leaves CHECKED_NAMES; the panel gets each moon's citations and
// Morgado's check (12:28). Every number is filled from served data, never
// typed. Written with Anthropic's Claude Opus 5.5.

// SATURN'S FOLD (L-558 Part 4, Dec 4, 2026; the orrery's
// documentation/DESIGN_L558_saturn_fold_20261203.md). The three ring
// moons whose place JPL predicts from observations that ended (Pan,
// Prometheus and Pandora) carry the orrery's served prediction block
// (export_objects.py, position_accuracy.prediction_block): its sentence
// is printed after the drawn-within line, or after the distance where
// there is none, and always, even with no distance (Tony, Dec 4: "the
// three boxes always carry the prediction sentence on the website, after
// the drawn-within number, sent by the orrery's export"); its sources
// reach the i panel after the accuracy citation, each with its address.
// The words are the orrery's, never typed here. Titan leaves
// CHECKED_NAMES: its distance now prints by Jacobson (2022)'s row. Written
// with Anthropic's Claude Opus 5.5.
// L-525 (Dec 12, 2026): a body held after the night's checks prints its
// own sentence, HELD_WORDS.check, the words Tony approved that night.
// Written with Anthropic's Claude Opus 5.5.

(function (global) {
  "use strict";

  // Half a kilometre: the room prints whole kilometres at most.
  var FINEST_KM = 0.5;

  // L-560: the words file's sentence 9, Tony's words of 2026-10-01 (L-399)
  // with "No distance is shown:" in front. Printed, with no number, when
  // JPL's figure was not fetched or not asked (a question that failed, a
  // body never asked).
  var NO_SOURCE_ACCURACY =
    "No distance is shown: JPL's own uncertainty for this position is not yet included.";

  // L-484, October 31, 2026: a sentence saying why a figure is missing
  // says the TRUE reason (provenance-discipline 2.36). JPL answered and
  // its uncertainty column reads "n.a." (Bennu, Halley, Ikeya-Seki): the
  // orrery's own sentence since 2026-10-29 (position_accuracy._side).
  // L-560, ruling 6: kept for the Lagrange points, the sentence they print
  // today. A body JPL gives none for (Bennu, Halley, Ikeya-Seki) is on the
  // fallback now, with sentence 8.
  var JPL_STATES_NONE = "JPL states no accuracy for this position.";
  // JPL answered, and the answer could not be matched to this position,
  // so it was refused (the builder's match rule, or an empty column).
  // L-560: the words file's sentence 10, with no number.
  var JPL_ANSWER_REFUSED =
    "No distance is shown: JPL was asked for its own uncertainty for this " +
    "position, but its answer did not match this position.";

  // L-560: the box's other sentences, the ruled words (the words file's
  // 4, 5, 6 and 8, the brief's ruling 2), and the orrery's sentence for a
  // figure JPL holds and the page did not get, printed with four figures
  // for a comet drawn on an open path (Tony, 2026-11-29, Part B). The
  // spelling is the words file's.
  var WORDS_BETWEEN = "This distance is rounded to how far this page's " +
    "working-out between JPL's points may be off at the minute shown.";
  var WORDS_UNREAD = "Worked out from JPL's orbit and shown to four figures. " +
    "We have not yet read a source for how finely this position is known.";
  // L-558: sentence 6's new words (Tony, Dec 1, 11:36), for a distance
  // whose digits the night's measured miss sets.
  var WORDS_DRIFT = "This distance is rounded. This page works it out from " +
    "the latest orbit it got from JPL, and shows only the figures our " +
    "nightly check supports.";
  // L-558: sentence 8's plain rewrite (Dec 2, 12:32). Its last clause
  // (13:49) is printed only where the body's served entry carries a
  // check, which the i panel then lists (WORDS_CHECKED_LISTED).
  var WORDS_CHECKED = "Worked out from JPL's orbit and shown to four figures. " +
    "JPL does not say how precisely it knows this position. Measurements " +
    "by other astronomers agree with JPL's place closely enough for four " +
    "figures.";
  var WORDS_CHECKED_LISTED = WORDS_CHECKED.replace(/\.$/, "") +
    "; they are listed under the i button.";
  var WORDS_CRAFT = "Taken from JPL's path and shown to four figures. JPL " +
    "states no uncertainty for this distance.";
  var WORDS_NOT_INCLUDED = "Shown to four figures: JPL's own uncertainty " +
    "for this position is not yet included.";
  // The bodies on the fallback whose four figures rest on a check on
  // record: the orrery's CHECKED_NAMES (position_accuracy.py), by Tony's
  // ruling to Part A, "Approve as recommended". Every other body on the
  // fallback takes sentence 5.
  // L-558 (Tony, Dec 1, 13:44): Callisto out; it takes sentence 5.
  // L-558 Part 4 (Dec 4): Titan out; JPL's published accuracy for it
  // (Jacobson 2022, SAT441) is served, so it is not on the fallback.
  var CHECKED_NAMES = ["Io", "Europa", "Ganymede",
                       "Halley", "Ikeya-Seki", "Bennu", "Charon"];
  // Four figures where no source states how finely a position is known
  // (provenance-discipline 2.41, statement 1: the fallback, not a
  // ceiling); a display rule, not a measurement.
  var FALLBACK_FIGURES = 4;
  // A million kilometres, the unit every distance prints in (the display
  // style's (c)); a definition.
  var KM_PER_MILLION = 1e6;

  // The builder's reason (tools/gallery_cache_builder.py,
  // build_position_uncertainty), served in the index's
  // position_uncertainty.missing, sorted into the three. Each prefix is
  // the builder's own words; documentation/smoke_solar_system_figures.js
  // finds every one in the builder and fails on a served reason none of
  // them matches, so a new reason cannot fall silently to the default.
  var MISSING_KINDS = [
    ["JPL gives no range uncertainty", "none"],
    ["JPL's 2xr answer for", "refused"],
    ["JPL's answer has an empty position column", "refused"],
    ["could not reach JPL", "not fetched"],
    ['no "you are here" point is served', "not asked"],
    ["it is not served measured from the Sun", "not asked"]
  ];

  function missingKind(why) {
    if (typeof why !== "string" || !why) { return null; }
    for (var i = 0; i < MISSING_KINDS.length; i++) {
      if (why.indexOf(MISSING_KINDS[i][0]) === 0) { return MISSING_KINDS[i][1]; }
    }
    return null;
  }

  // The sentence for a body that prints no number, from the builder's
  // reason (L-560: sentences 9 and 10). A body JPL gives none for is on the
  // fallback instead, and never reaches here; a reason not known here
  // keeps sentence 9.
  function noSourceSentence(why) {
    var kind = missingKind(why);
    if (kind === "refused") { return JPL_ANSWER_REFUSED; }
    return NO_SOURCE_ACCURACY;
  }

  // The Report test: the place whose half unit is nearest the error on
  // a log scale, a tie going to the coarser place.
  function reportPlace(uncertainty) {
    return Math.floor(Math.log10(2 * uncertainty) + 0.5);
  }

  // Round to a power-of-ten place, but never to fewer than one figure.
  function roundTo(value, place) {
    var lead = Math.floor(Math.log10(Math.abs(value)));
    var p = Math.min(place, lead);
    var unit = Math.pow(10, p);
    return { value: Math.round(value / unit) * unit, place: p };
  }

  function withCommas(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // L-560: THE COUNT, the orrery's (position_accuracy.py). The power of ten
  // of a value's leading digit.
  function topPlace(v) { return Math.floor(Math.log10(Math.abs(v))); }
  // The figures one unit earns alone: the Report test's place for its
  // error, never finer than its floor, never fewer than one figure.
  function ownCount(v, err, floorErr) {
    if (!v) { return 1; }
    var p = Math.max(reportPlace(Math.max(err, floorErr)), reportPlace(floorErr));
    return topPlace(v) - Math.min(p, topPlace(v)) + 1;
  }
  // Both units carry the count the more demanding of the two supports (the
  // display style's (a)); the floor is the whole kilometre in both.
  function earnedCount(km, errKm, kmPerAu) {
    return Math.max(ownCount(km, errKm, FINEST_KM),
                    ownCount(km / kmPerAu, errKm / kmPerAu, FINEST_KM / kmPerAu));
  }
  // The place n figures of a value reach, never finer than the floor.
  function placeAt(v, n, floorErr) {
    return Math.max(topPlace(v) - n + 1, reportPlace(floorErr));
  }
  // A plain decimal at a power-of-ten place, thousands separated; never
  // scientific notation (the display style's (e)).
  function plainAt(v, place) {
    var text = place >= 0
      ? String(Math.round(v / Math.pow(10, place)) * Math.pow(10, place))
      : v.toFixed(-place);
    var bits = text.split(".");
    bits[0] = bits[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return bits.join(".");
  }
  // One distance in both units, n figures each, each rounded once from the
  // full digits: {au, km, first, pair}. au leads from the Sun, kilometres
  // near a body (the display style's (d)).
  function pairText(km, n, kmPerAu, auFirst) {
    var au = km / kmPerAu;
    var auText = plainAt(au, placeAt(au, n, FINEST_KM / kmPerAu)) + " au";
    var kmPlace = placeAt(km, n, FINEST_KM);
    var unit = Math.pow(10, kmPlace);
    var kmText = plainAt(Math.round(km / unit) * unit / KM_PER_MILLION,
                         -Math.max(0, Math.round(Math.log10(KM_PER_MILLION)) - kmPlace)) +
                 " million km";
    return { au: auText, km: kmText, kmPlace: kmPlace,
             auPlace: placeAt(au, n, FINEST_KM / kmPerAu),
             first: auFirst ? auText : kmText,
             pair: auFirst ? auText + " (" + kmText + ")" : kmText + " (" + auText + ")" };
  }
  // "<pair's first> from <centre> (<the other>)".
  function lineFrom(p, from) {
    return p.first + " from " + from + " (" + (p.first === p.au ? p.km : p.au) + ")";
  }

  // The source's place in kilometres, read from a served
  // "position_accuracy" node. Its own unit when that is km, otherwise
  // the served "in" km entry; nothing is converted here.
  function sourcePlaceKm(node) {
    if (node === undefined || node === null) {
      return { km: null, why: null };
    }
    var v = null;
    if (node.unit === "km" && typeof node.value === "number") {
      v = node.value;
    } else if (node["in"] && node["in"].km &&
               typeof node["in"].km.value === "number") {
      v = node["in"].km.value;
    }
    if (!(typeof v === "number" && v > 0 && isFinite(v))) {
      return { km: null,
               why: "its position_accuracy serves no kilometres, so JPL's " +
                    "accuracy was not applied" };
    }
    return { km: v, why: null };
  }

  // L-399: the source's error in kilometres, from either kind of served
  // node. A "position_uncertainty" (range_3sigma_km) is the error itself;
  // a "position_accuracy" row is a place, so half a unit of it.
  function sourceError(node) {
    if (node && typeof node === "object" &&
        node.range_3sigma_km !== undefined) {
      var u = node.range_3sigma_km;
      if (!(typeof u === "number" && u > 0 && isFinite(u))) {
        return { km: null, errKm: 0, kind: "uncertainty",
                 why: "its position_uncertainty serves no kilometres, so " +
                      "JPL's uncertainty was not applied" };
      }
      return { km: u, errKm: u, kind: "uncertainty", why: null };
    }
    var p = sourcePlaceKm(node);
    return { km: p.km, errKm: (p.km === null) ? 0 : p.km / 2,
             kind: "place", why: p.why };
  }

  // pos: {x, y, z} in AU about its centre, as the assembler drew it.
  // trust: {rate_deg_per_day, element_epoch_jd} from the served cache.
  // epochJd: the minute drawn. accuracy: the served node -- a planet's or a
  // moon's "position_accuracy" or a small body's "position_uncertainty" --
  // or null. kmPerAu: from the served cache's frame constants. missingWhy:
  // the builder's reason no uncertainty is served, from the index (L-484),
  // or nothing. fromWords: the centre ("Earth"); the Sun unless given
  // (L-513). name (L-560): the body's name, for the fallback's sentence.
  //
  // L-560: returns {line, pair, note, figures, governs, errKm, driftKm,
  // sourceKm, kmPlace, auPlace, accuracyWhy, missingKind}. line is null,
  // with note sentence 9 or 10, where JPL holds a figure the page could not
  // get; the room then prints the sentence alone. errKm is the error the
  // page's own figures rest on (the larger of the drift, the source's and
  // half a kilometre), which the Room clock check holds the room's place
  // to; on the fallback the box prints coarser than it.
  //
  // L-557, L-558 (the night's measured miss): opts, when given, is
  // {measure, check}: measure the driver's {distance_km, position_km,
  // past, span_days, orbit_epoch_jd, basis, count, spacing_hours} or null,
  // check the body's served check block or null. With opts the distance is
  // rounded to measure.distance_km in place of the drift (driftKm then
  // holds that miss), no distance is printed where no miss is served, and
  // the result adds drawnKm and drawnText -- the miss in position, two
  // figures, when it is larger than the place the distance is rounded to
  // and the minute is not past what the night checked -- and past. Without
  // opts (the retired Earth room's Moon box, earth_geometry.js) the drift
  // is worked out from the trust block as before.
  function distanceLine(pos, trust, epochJd, accuracy, kmPerAu, missingWhy,
                        fromWords, name, opts) {
    // L-513: the centre the distance is from; the Sun unless one is given.
    var from = (typeof fromWords === "string" && fromWords) ? fromWords
                                                             : "the Sun";
    if (!(typeof kmPerAu === "number" && kmPerAu > 0)) {
      return { line: null, why: "kilometres per AU is not served" };
    }
    var x = pos && pos.x, y = pos && pos.y, z = pos && pos.z;
    var rAu = Math.sqrt(x * x + y * y + z * z);
    if (!(rAu > 0 && isFinite(rAu))) {
      return { line: null, why: "its position is not a number" };
    }
    var measured = (opts !== undefined && opts !== null && typeof opts === "object");
    var m = measured ? opts.measure : null;
    if (measured) {
      if (!m || typeof m.distance_km !== "number" || !isFinite(m.distance_km) ||
          typeof m.position_km !== "number" || !isFinite(m.position_km)) {
        return { line: null, why: "no measured error is served for it, " +
                                  "so no figures are earned" };
      }
    } else if (!trust || typeof trust.rate_deg_per_day !== "number" ||
        typeof trust.element_epoch_jd !== "number" ||
        typeof epochJd !== "number") {
      return { line: null, why: "no measured error is served for it, " +
                                "so no figures are earned" };
    }
    var rKm = rAu * kmPerAu;
    var driftKm = measured ? m.distance_km
      : rKm * trust.rate_deg_per_day *
        Math.abs(epochJd - trust.element_epoch_jd) * Math.PI / 180;
    var src = sourceError(accuracy);
    var sourceKm = src.errKm;
    var errKm = Math.max(driftKm, sourceKm, FINEST_KM);
    var kind = (src.km === null) ? missingKind(missingWhy) : null;
    var base = { errKm: errKm, driftKm: driftKm, sourceKm: sourceKm,
                 accuracyWhy: src.why, missingKind: kind };
    // JPL holds a figure the page could not get: no number, the true
    // reason (sentences 9 and 10). A served node the page cannot read is
    // that case too.
    if (src.km === null && (kind === "refused" || kind === "not fetched" ||
                            kind === "not asked" || src.why)) {
      return Object.assign(base, { line: null, pair: null, figures: 0,
        note: noSourceSentence(missingWhy),
        governs: "no number", why: "JPL's own uncertainty for it is not served" });
    }
    var auFirst = (from === "the Sun");
    var n, note, governs;
    if (src.km === null) {
      // The fallback: four figures, or fewer where the drift takes them.
      var nDrift = earnedCount(rKm, Math.max(driftKm, FINEST_KM), kmPerAu);
      if (nDrift < FALLBACK_FIGURES) {
        n = nDrift; note = WORDS_DRIFT; governs = "drift";
      } else {
        n = FALLBACK_FIGURES; governs = "fallback";
        note = CHECKED_NAMES.indexOf(name) < 0 ? WORDS_UNREAD
             : (measured && opts.check && typeof opts.check === "object")
               ? WORDS_CHECKED_LISTED : WORDS_CHECKED;
      }
    } else {
      // A source: what it and the page's own error earn, no sentence,
      // unless the drift takes figures from what the source alone earns.
      var nSource = earnedCount(rKm, Math.max(sourceKm, FINEST_KM), kmPerAu);
      n = earnedCount(rKm, errKm, kmPerAu);
      if (n < nSource) {
        note = WORDS_DRIFT; governs = "drift";
      } else {
        note = null;
        governs = (sourceKm <= FINEST_KM) ? "whole kilometres"
                : (src.kind === "uncertainty" ? "JPL's uncertainty" : "JPL's accuracy");
      }
    }
    var p = pairText(rKm, n, kmPerAu, auFirst);
    var out = Object.assign(base, {
      line: lineFrom(p, from), pair: p.pair, figures: n, note: note,
      governs: governs, kmPlace: p.kmPlace, auPlace: p.auPlace
    });
    if (measured) {
      // Q (Dec 1, 11:15): the second figure, only where the miss in
      // position is larger than the place the distance is rounded to, and
      // none past what the night checked.
      out.past = !!m.past;
      out.drawnKm = m.position_km;
      out.drawnText = (!m.past && m.position_km > Math.pow(10, p.kmPlace))
        ? aboutKm(m.position_km) : null;
    }
    return out;
  }

  // L-558: a miss printed "about": two figures, thousands separated, never
  // finer than a whole kilometre ("3,254" prints "3,300").
  function aboutKm(km) {
    if (!(typeof km === "number" && km > 0 && isFinite(km))) { return null; }
    return plainAt(km, Math.max(0, topPlace(km) - 1));
  }

  // Q's second sentence (Dec 1, 11:15), for a moon.
  var DRAWN_WORDS = function (kmText) {
    return "The moon is drawn within about " + kmText +
      " km of where JPL puts it.";
  };

  // E2, the panel line for a body whose box shows the second figure (Dec
  // 1, 11:26), and its variant for a body given several orbits a day
  // (Dec 2, 16:17). who: the body's name; centre: its parent's; kmText:
  // the miss in position (aboutKm); count and hours: its served list.
  // "the Moon", "Io": a body named inside a sentence; and a sentence's
  // first letter made a capital ("the Moon's" opening one).
  function plainName(name) {
    return (THE_NAMES.indexOf(name) >= 0 ? "the " : "") + name;
  }
  function capFirst(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  var E2_WORDS = function (who, centre, kmText) {
    return "Each night this page gets " + possessive(who) + " orbit from " +
      "JPL and works out from it where " + plainName(who) + " is at every " +
      "moment until the next night. That worked-out place slowly slips away " +
      "from where JPL itself would put " + plainName(who) + ": by up to about " +
      kmText + " km over two days. We check this slip every night. " +
      capFirst(possessive(who)) + " distance from " + centre + " is off by " +
      "much less than that, which is why the box shows two numbers.";
  };
  var E2_LIST_WORDS = function (who, centre, count, hours, kmText) {
    return subject(who) + " circles " + centre + " so quickly that one " +
      "description of its orbit a night would not keep up with it. So each " +
      "night this page gets " + count + " descriptions of " +
      possessive(who) + " orbit from JPL, one for every " + hours +
      " hours over three days, and works out where " + plainName(who) +
      " is from the one nearest each moment. Between two of them, that " +
      "worked-out place slips from where JPL itself would put " +
      plainName(who) + ": by up to about " + kmText + " km. We check this " +
      "slip every night. " + capFirst(possessive(who)) + " distance from " +
      centre + " is off by " +
      "less than that, which is why the box shows two numbers.";
  };

  // The panel's line naming the check other astronomers made (Tony, Dec
  // 2, 12:28, "yes on Morgado"), from the body's served check block: its
  // paper, address and nights ({year, km}). [the night / the two nights],
  // the years and N (the worst night, to the whole km) are filled from it.
  // Returns {text, cite} or null where no check is served or it cannot be
  // read whole.
  var NIGHT_COUNT = ["", "one", "two", "three", "four", "five"];
  function checkWords(check, who) {
    if (!check || typeof check !== "object" || !Array.isArray(check.nights) ||
        !check.nights.length || typeof check.paper !== "string") {
      return null;
    }
    var nights = check.nights.filter(function (n) {
      return n && typeof n.year === "number" && typeof n.km === "number" &&
        isFinite(n.km) && n.km >= 0;
    });
    if (nights.length !== check.nights.length || nights.length >= NIGHT_COUNT.length) {
      return null;
    }
    var author = /^([^,]+),/.exec(check.paper);
    var year = /\((\d{4})\)/.exec(check.paper);
    if (!author || !year) { return null; }
    var years = nights.map(function (n) { return String(n.year); });
    var worst = Math.round(Math.max.apply(null, nights.map(function (n) { return n.km; })));
    var one = nights.length === 1;
    who = plainName(who);
    var text = "Other astronomers have checked where JPL places " + who + ". " +
      author[1] + " and colleagues (" + year[1] + ") watched " + who +
      " pass in front of a distant star, which shows very precisely where " +
      "the moon was. On " + (one ? "the night" : "the " +
      NIGHT_COUNT[nights.length] + " nights") + " they measured, in " +
      (one ? years[0] : years.slice(0, -1).join(", ") + " and " +
       years[years.length - 1]) +
      ", JPL's place for " + who + " was within about " + worst +
      " km of theirs. The check covers " + NIGHT_COUNT[nights.length] +
      " night" + (one ? "" : "s") + " only, and it measures where " + who +
      " was across the sky, not how far it was from Earth.";
    var cite = check.paper + ((typeof check.address === "string" && check.address)
      ? ", " + check.address : "");
    return { text: text, cite: cite };
  }

  // L-443 build B: a spacecraft's distance. Its position is not worked
  // out from elements but between its served points (render_spacecraft),
  // so the page's own error is that working-out's -- errKm, handed to the
  // marker by the assembler -- and never finer than whole kilometres.
  // L-297: fromWords names the centre the distance is from, the Sun
  // unless given (a Lagrange point served around Earth: "Earth").
  // L-560 (rulings 2, 4 and 6): no source states how finely a path's
  // position is known, so it prints four figures, or fewer where the
  // working-out takes them, with one sentence: ruling 2's for a craft, the
  // figure-not-fetched sentence for a comet on an open path (kind
  // "comet"), sentence 4 where the working-out sets it. A Lagrange point
  // (kind "point") keeps its rounding, the whole kilometre or what the
  // working-out leaves, and its sentence, "JPL states no accuracy for
  // this position."
  function pathDistanceLine(pos, errKm, kmPerAu, fromWords, kind) {
    var from = (typeof fromWords === "string" && fromWords) ? fromWords
                                                             : "the Sun";
    if (!(typeof kmPerAu === "number" && kmPerAu > 0)) {
      return { line: null, why: "kilometres per AU is not served" };
    }
    var x = pos && pos.x, y = pos && pos.y, z = pos && pos.z;
    var rAu = Math.sqrt(x * x + y * y + z * z);
    if (!(rAu > 0 && isFinite(rAu))) {
      return { line: null, why: "its position is not a number" };
    }
    if (!(typeof errKm === "number" && errKm >= 0 && isFinite(errKm))) {
      return { line: null, why: "no error is served for its worked-out " +
                                "position, so no figures are earned" };
    }
    var useKm = Math.max(errKm, FINEST_KM);
    var rKm = rAu * kmPerAu;
    var earned = earnedCount(rKm, useKm, kmPerAu);
    var n, note, governs;
    if (kind === "point") {
      n = earned; note = JPL_STATES_NONE;
      governs = (useKm === FINEST_KM) ? "whole kilometres" : "working out between points";
    } else if (earned < FALLBACK_FIGURES) {
      n = earned; note = WORDS_BETWEEN; governs = "working out between points";
    } else {
      n = FALLBACK_FIGURES; governs = "fallback";
      note = (kind === "comet") ? WORDS_NOT_INCLUDED : WORDS_CRAFT;
    }
    var p = pairText(rKm, n, kmPerAu, from === "the Sun");
    return {
      line: lineFrom(p, from),
      pair: p.pair,
      note: note,
      governs: governs,
      figures: n,
      kmPlace: p.kmPlace,
      auPlace: p.auPlace,
      errKm: useKm
    };
  }

  // L-479: the orbit's near and far distance. Since L-443 build B part 2
  // (Tony, 2026-10-26: keep JPL's words, perihelion and aphelion, and
  // explain them): "Orbit: perihelion q AU, its closest to the Sun, to
  // aphelion Q AU, its farthest." aAu and e: the body's served
  // Sun-centred elements. errKm: the error the body's distance line used,
  // the larger of its drift and JPL's accuracy, at least half a km.
  var ORBIT_FIGURES = 3;
  function orbitLine(aAu, e, errKm, kmPerAu) {
    if (!(typeof aAu === "number" && aAu > 0 && isFinite(aAu))) {
      return { line: null, why: "no semi-major axis is served for it" };
    }
    if (!(typeof e === "number" && e >= 0 && isFinite(e))) {
      return { line: null, why: "no eccentricity is served for it" };
    }
    if (e >= 1) {
      return { line: null, why: "its orbit is open, so it has no far end" };
    }
    if (!(typeof errKm === "number" && errKm > 0 && isFinite(errKm)) ||
        !(typeof kmPerAu === "number" && kmPerAu > 0)) {
      return { line: null, why: "no measured error is served for it, " +
                                "so no figures are earned" };
    }
    // L-560, ruling 7: three figures, or fewer where the error earns
    // fewer, in both units, au first (it is from the Sun) with millions of
    // kilometres beside (the orrery's orbit_distance_text).
    var fmt = function (vAu) {
      var km = vAu * kmPerAu;
      var n = Math.min(ORBIT_FIGURES, earnedCount(km, Math.max(errKm, FINEST_KM), kmPerAu));
      return pairText(km, n, kmPerAu, true).pair;
    };
    return { line: "Orbit: perihelion " + fmt(aAu * (1 - e)) +
                   ", its closest to the Sun, to aphelion " +
                   fmt(aAu * (1 + e)) + ", its farthest.", why: null };
  }

  // A served value printed at its served figure count: rounded once to
  // that many significant figures, plain digits, and, when asked, the
  // separators the orrery's digits rule prints from 10,000 up.
  function servedFigures(part, separators) {
    if (!part || typeof part.value !== "number" || !isFinite(part.value) ||
        typeof part.figures !== "number" || !(part.figures >= 1)) {
      return null;
    }
    var n = Math.max(1, Math.min(21, Math.round(part.figures)));
    var rounded = Number(part.value.toPrecision(n));
    var decimals = rounded === 0 ? n - 1
        : n - 1 - Math.floor(Math.log10(Math.abs(rounded)));
    if (decimals < 0) { decimals = 0; }
    if (decimals > 20) { decimals = 20; }
    var text = rounded.toFixed(decimals);
    if (separators && Math.abs(rounded) >= 10000) {
      var bits = text.split(".");
      bits[0] = bits[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      text = bits.join(".");
    }
    return text;
  }

  // The period line(s) for a body's hover, from its served "period".
  // Returns { line, warning }: line is null for the Sun (no period) and
  // for a period that cannot be printed honestly, which is then named in
  // warning rather than shown.
  function periodLine(period) {
    if (period === undefined || period === null) {
      return { line: null, warning: null };
    }
    var kind = period.kind;
    if (kind === "none") {
      var w = (typeof period.words === "string" && period.words)
          ? period.words : "Not yet fetched from JPL.";
      return { line: "Orbital period: " + w.charAt(0).toLowerCase() +
                     w.slice(1), warning: null };
    }
    var shown;
    if (period.open_orbit) {
      shown = "none (open orbit)";
    } else {
      // Separators for JPL's period only, as the orrery prints it; a
      // typed value prints as typed (orbital_period._typed_strings).
      var days = servedFigures(period.days, kind === "fetched");
      if (period.days_only === true) {
        // L-513: under a year, the orrery serves the days alone.
        if (days === null) {
          return { line: null,
                   warning: "its period is served in days only without a " +
                            "value and figure count for the days, so it is " +
                            "not shown" };
        }
        shown = days + " days";
      } else {
        var years = servedFigures(period.years, kind === "fetched");
        if (years === null || days === null) {
          return { line: null,
                   warning: "its period is served without a value and " +
                            "figure count for both years and days, so it " +
                            "is not shown" };
        }
        shown = years + " years (" + days + " days)";
      }
    }
    if (kind === "typed") {
      return { line: "Orbital period: " + shown + ". " +
                     ((typeof period.words === "string" && period.words)
                      ? period.words : "Typed value, not fetched from JPL."),
               warning: null };
    }
    // L-558: sentence P (Tony, Dec 1, 11:36), the time once around as
    // the orrery measured it from JPL's positions, served whole.
    var once = period.once_around;
    if (once && typeof once === "object" && typeof once.sentence === "string" &&
        once.sentence) {
      return { line: once.sentence, warning: null, once_around: true };
    }
    if (kind !== "fetched") {
      return { line: null, warning: "its period is served as " +
                                    JSON.stringify(kind) + ", which this " +
                                    "page does not know" };
    }
    if (!period.center || !period.center_label) {
      return { line: null,
               warning: "its period is served from JPL with no centre, so " +
                        "it is not shown" };
    }
    // L-445: whose period it is, when it is another body's.
    var whose = (typeof period.target_label === "string" &&
                 period.target_label) ? "for " + period.target_label + ", "
                                      : "";
    // L-535: what set the digits, the orrery's sentence, as served.
    var why = (typeof period.reason === "string" && period.reason)
        ? " " + period.reason : "";
    return { line: "Orbital period: " + shown + ", " + whose + "around " +
                   period.center_label + ", from JPL Horizons, fetched " +
                   period.fetched + "." + why,
             warning: null };
  }

  // Is this period's centre the Sun? (The orrery's two-centre test picks
  // the Sun or the solar system's barycentre, "@0".)
  function periodAroundSun(period) {
    var c = period && period.center;
    return !c || ["@sun", "@10", "sun", "10"].indexOf(String(c).toLowerCase()) >= 0;
  }

  // A MOON'S BOX (L-515 step 2b, part 1; Tony's rulings 8 and 18 of
  // 2026-11-07 and 2026-11-09, by the Moon's pattern, L-513). Wherever a
  // moon is drawn -- the root, where it sits at its planet's place, or a
  // centre -- its box prints its distance from its PARENT, read from its
  // own JPL elements around the parent (rel, in AU), never from the sum the
  // root draws, by the larger of its drift and JPL's published accuracy
  // (distanceLine), and one sentence saying which set the digits. The
  // checked span is the trust block's delta_days either side of its
  // elements' date (element_epoch_jd): the stretch the cache builder
  // compared this page's working-out against JPL over. Past it, one more
  // sentence says so; the digits are then set by the measured drift, as
  // they always are once it is the larger (ruling 18: "past the checked
  // span the moon's box says so, its distance printed only as finely as
  // its measured drift allows"). Its words are proposals for Tony's phone
  // look and stand on the Typed facts check's ALLOWED list.

  // The span as a visitor reads it: whole hours under a day, else days to
  // one decimal. Null for a span not served as a positive number.
  function spanText(days) {
    if (!(typeof days === "number" && days > 0 && isFinite(days))) { return null; }
    if (days < 1) {
      var h = Math.max(1, Math.round(days * 24));
      return h === 1 ? "1 hour" : h + " hours";
    }
    return (Math.round(days * 10) / 10).toFixed(1) + " days";
  }

  // Whether the minute drawn lies outside the checked span.
  function pastSpan(trust, epochJd) {
    return !!trust && typeof trust.delta_days === "number" &&
      typeof trust.element_epoch_jd === "number" &&
      typeof epochJd === "number" && isFinite(epochJd) &&
      Math.abs(epochJd - trust.element_epoch_jd) > trust.delta_days;
  }

  // L-515 step 2b, Tony's phone look of 2026-11-10 (run record 12:11, on
  // Charon's box): "Can we replace 'the date of JPL's orbit' with the actual
  // date ... the explanation is obscure ... Maybe, correct me as you see
  // fit, 'The position show was worked out from JPL's orbit on 9 Nov 2026,
  // 0:00 UTC, but is outside the 19 hour best accuracy window for that
  // orbit.'" His words, with one correction: the orbit's date is printed
  // on JPL's own clock, not converted to UTC, by his ruling of 2026-10-29
  // (L-504) that the i panel's source line already follows ("dated 9
  // November 2026, midnight on JPL's ephemeris clock"). And "either side",
  // since the span runs both ways from that date.
  var SPAN_MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  // A Julian date as the source line prints it: "9 November 2026,
  // midnight", read on JPL's clock with no conversion; null if not a date.
  function epochText(jd) {
    if (!(typeof jd === "number" && isFinite(jd))) { return null; }
    var d = new Date(Math.round((jd - 2440587.5) * 86400000));
    if (isNaN(d.getTime())) { return null; }
    var midnight = Math.abs((jd - 0.5) - Math.round(jd - 0.5)) < 1e-9;
    return d.getUTCDate() + " " + SPAN_MONTHS[d.getUTCMonth()] + " " +
      d.getUTCFullYear() + (midnight ? ", midnight" : "");
  }
  // L-597 (Tony's approval of Dec 20, with his change (1): "say 'on
  // JPL's clock' after the orbit's date in place of ', midnight': the
  // date is JPL's, and without the clock named, midnight reads as UTC
  // midnight", L-541): the orbit's date as the two warnings print it,
  // "9 November 2026 on JPL's clock"; null if not a date. epochText stays
  // for the i panel's own uses.
  function orbitDateText(jd) {
    if (!(typeof jd === "number" && isFinite(jd))) { return null; }
    var d = new Date(Math.round((jd - 2440587.5) * 86400000));
    if (isNaN(d.getTime())) { return null; }
    return d.getUTCDate() + " " + SPAN_MONTHS[d.getUTCMonth()] + " " +
      d.getUTCFullYear() + " on JPL's clock";
  }
  // L-597 (Tony's answer of Dec 20, night, "Name, warnings, distance"):
  // the kinds a box keeps on a warning day, by the numbering of a moon's
  // box (childBox: 2 the distance, 3 drawn within, 4 the prediction) and
  // of a body's around the Sun (interactive.html's compose: 4 the
  // distance); a warning (0) is always shown.
  var WARNING_DAY_KEEPS = { moon: [2, 3, 4], body: [4] };
  // L-597 (L-572's pass, Tony's approval of Dec 20): the sentence past what
  // the night checked, shorter and in plain words. dated: orbitDateText.
  // Was: "The position shown was worked out from JPL's orbit dated <date>
  // on JPL's clock, but is outside that orbit's best-accuracy window of
  // <span> either side."
  var SPAN_WORDS = function (span, dated) {
    return "This position may be less accurate: the time shown is more than " +
      span + " from the date of JPL's orbit, " + dated + ".";
  };
  // The same, after a held sentence that has named the orbit's date: the
  // date said once (Tony's plan of Dec 20, item 2).
  var SPAN_AFTER_HELD_WORDS = function (span) {
    return "This position may be less accurate: the time shown is more than " +
      span + " from that date.";
  };

  // "the Moon's", "Io's": the possessive a sentence about a body's orbit
  // takes. The Moon and the Sun are called "the" in English; no other.
  var THE_NAMES = ["Moon", "Sun"];
  function possessive(name) {
    return (THE_NAMES.indexOf(name) >= 0 ? "the " : "") + name + "'s";
  }

  // A HELD BODY'S SENTENCE (L-525, hold the bad data; Tony's ruling of
  // 2026-11-11, 11:22: "Hold the bad data and report, then continue."). The
  // cache builder serves a body whose newer orbits failed its check against
  // JPL, or that JPL did not answer, from its last good build, with a
  // `hold` block on its entry. Its box says so in one sentence, naming the
  // date of the orbit it is drawn from on JPL's clock, as the span sentence
  // does (Tony, 2026-11-10). Settled by Tony's phone look of 2026-11-11,
  // 19:20 Chicago: "The hover is fine." Held by the Solar System figures
  // check; ?hold=<slug> shows them when nothing is held.
  // L-597 (L-572's pass; Tony's approval of Dec 20, with "on JPL's
  // clock" after the date): each kind shorter, in plain words, "our" for
  // "this page's" as the boxes' "our nightly check". dated: orbitDateText.
  // The words before, each kind "<who> is drawn from JPL's orbit dated
  // <date> on JPL's clock, the last one ...", are in L-525's and L-581's
  // records.
  var HELD_WORDS = {
    failed: function (who, dated) {
      return who + " is drawn from JPL's orbit of " + dated + ", the last " +
        "one that passed our check; newer ones have not passed yet.";
    },
    unanswered: function (who, dated) {
      return who + " is drawn from JPL's orbit of " + dated + ", the last " +
        "one we could check; JPL has not answered since.";
    },
    // L-581 (Dec 10, 2026): JPL answered, with positions that are not
    // numbers (Parker at the Sun's centre in its file of Dec 8).
    not_a_number: function (who, dated) {
      return who + " is drawn from JPL's orbit of " + dated + ", the last " +
        "one we could check; JPL's answers since gave no usable position.";
    },
    // L-525 (Dec 12, 2026): held after the night's checks, at the cache
    // the night replaced.
    check: function (who, dated) {
      return who + " is drawn from JPL's orbit of " + dated + ", the last " +
        "one that passed our nightly checks; the newer one has not passed yet.";
    },
    unchecked: function (who, dated) {
      return who + " is drawn from JPL's orbit of " + dated + ", the last " +
        "one we served; it has not passed our check.";
    }
  };
  // "Halley", "The Moon": the name a sentence opens on.
  function subject(name) {
    return (THE_NAMES.indexOf(name) >= 0 ? "The " : "") + name;
  }
  // The sentence for a held body, or null when it is not held. hold: the
  // served block; trust: its served trust, whose element_epoch_jd dates the
  // orbit it is drawn from. A hold whose orbit's date is not served is
  // {line: null, why}, so the room can name it rather than print less.
  function heldLine(hold, trust, name) {
    if (!hold || typeof hold !== "object") { return { line: null, why: null }; }
    var dated = orbitDateText(trust && trust.element_epoch_jd);
    if (!dated) {
      return { line: null, why: "held, but the date of the orbit it is drawn " +
                                "from is not served, so the sentence is not shown" };
    }
    var kind = hold.passed_before === false ? "unchecked"
             : hold.kind === "check" ? "check"
             : hold.kind === "not_a_number" ? "not_a_number"
             : (hold.kind === "failed" ? "failed" : "unanswered");
    return { line: HELD_WORDS[kind](subject(name), dated), why: null, dated: dated };
  }
  // L-597 (Tony's plan of Dec 20, item 2): the past-the-check sentence a
  // box prints, the orbit's date said once where the held sentence before
  // it named the same date; null where the span or the date is not served.
  function spanSentence(span, dated, held) {
    if (!span || !dated) { return null; }
    return (held && held.line && held.dated === dated)
      ? SPAN_AFTER_HELD_WORDS(span) : SPAN_WORDS(span, dated);
  }
  // The Mode 5 knob, read once at load: ?hold=halley (or several, by
  // commas) has the room treat those bodies as held, so Tony can see the
  // sentence on his phone when nothing is held, as ?freeze=1 does for the
  // freeze. Slugs, lower case; an empty list when the address has none.
  function holdKnob(search) {
    var m = /[?&]hold=([^&]*)/.exec(String(search || ""));
    if (!m) { return []; }
    return decodeURIComponent(m[1]).split(",").map(function (s) {
      return s.trim().toLowerCase();
    }).filter(Boolean);
  }
  // The hold a body is drawn with: its served one, or the knob's made-up
  // one when the address names it; null otherwise. L-597: ?hold=all holds
  // every body the room could hold, so the Box fit walk (and a phone
  // look) sees every box on a held day at once.
  function holdFor(served, slug, knob) {
    if (served && typeof served === "object") { return served; }
    if ((knob || []).indexOf(slug) >= 0 || (knob || []).indexOf("all") >= 0) {
      return { kind: "failed", passed_before: true, knob: true };
    }
    return null;
  }

  // child: {name, description, info_url, period, accuracy, trust:
  // {rate_deg_per_day, element_epoch_jd, delta_days}}, as the room's driver
  // serves it. rel: [x, y, z], the child around its parent, AU. Returns
  // {lines, meta, warnings, past, unserved}: lines the box's lines, its
  // name first; meta the panel's words (about, info_url); past whether the
  // minute is past the checked span; unserved which of the orrery's
  // description, link and period it has none of yet. hold (L-525,
  // optional): the hold the room draws it with (holdFor); left out, the
  // child's own served hold. words (L-558 Part 4, optional): a function
  // the prediction sentence passes through, the room's
  // SceneMoment.todayWords for a frozen room; left out, as served.
  function childBox(child, rel, epochJd, kmPerAu, parentName, hold, words) {
    var warnings = [];
    if (!child || typeof child !== "object") {
      return { lines: null, meta: null, past: false,
               warnings: ["no text box words served for this moon"] };
    }
    var name = (typeof child.name === "string" && child.name) ? child.name : "Moon";
    var lines = [name];
    var meta = {};
    // L-597 (Tony's rulings of Dec 19: every box fits the small phone; a
    // short box is chosen sentences, stored as numbers beside the words):
    // each line after the name is numbered by its kind, so a served
    // box_short names the same sentence whatever else the box holds:
    // 1 the description, 2 the distance, 3 how near it is drawn, 4 the
    // prediction, 5 the rounding's sentence, 6 the period; 0 a line always
    // shown (a held moon's sentence, the span past what the night checked).
    var slots = [];
    function put(line, slot) { lines.push(line); slots.push(slot); }
    // The orrery's words, link and period, copied by the objects mirror;
    // a moon the orrery does not key yet has none: listed in unserved.
    var unserved = [];
    if (typeof child.description === "string" && child.description) {
      put(child.description, 1);
      meta.about = child.description;
    } else {
      unserved.push("description");
    }
    if (typeof child.info_url === "string" && child.info_url) {
      meta.info_url = child.info_url;
    } else {
      unserved.push("link");
    }
    // L-525: a moon JPL did not answer is held at its last build; the
    // room hands the hold in (its served one, or the ?hold= knob's).
    var held = heldLine(hold === undefined ? child.hold : hold, child.trust, name);
    // L-597 (Tony's plan of Dec 20, item 2): a warning day, the box
    // carrying the held sentence or the one past the check.
    var warned = !!held.line;
    if (held.line) { put(held.line, 0); }
    else if (held.why) { warnings.push(name + ": " + held.why); }
    // L-557, L-558: the distance rounded to the night's measured miss
    // (child.measure, the driver's), and Q's second figure where it is
    // larger than the place the distance is rounded to. Past what the
    // night checked -- two days after its one orbit, or past the end of
    // its list -- the span sentence, dated from the orbit it is drawn
    // from, and no second figure.
    var measure = (child.measure && typeof child.measure === "object") ? child.measure : null;
    var dist = distanceLine({ x: rel[0], y: rel[1], z: rel[2] }, child.trust,
                            epochJd, child.accuracy, kmPerAu, null, parentName,
                            name, { measure: measure, check: child.check || null });
    var past = !!dist.past;
    // L-558 Part 4: the ring moons' served prediction sentence, printed
    // once, after the drawn-within line (or the distance), in every case.
    var predicted = predictionSentence(child.prediction);
    if (predicted && typeof words === "function") { predicted = words(predicted); }
    if (dist.line) {
      put(dist.line + ".", 2);
      if (dist.drawnText) {
        put(DRAWN_WORDS(dist.drawnText), 3);
        // E2 in the i panel (Dec 1, 11:26), or its variant for a moon
        // given several orbits a day (Dec 2, 16:17).
        meta.detail = (measure.basis === "orbit_list" &&
                       typeof measure.count === "number" &&
                       typeof measure.spacing_hours === "number")
          ? E2_LIST_WORDS(name, parentName, measure.count,
                          measure.spacing_hours, dist.drawnText)
          : E2_WORDS(name, parentName, dist.drawnText);
      }
      if (predicted) { put(predicted, 4); }
      var span = spanText(measure && measure.span_days);
      var dated = orbitDateText(measure && measure.orbit_epoch_jd);
      if (past && span && dated) { put(spanSentence(span, dated, held), 0); warned = true; }
      else if (past) { warnings.push(name + ": past what the night checked, whose span is not served"); }
      // L-560: the one sentence for what set the rounding, none where the
      // moon's own row sets it (the box's shape, 2026-11-27, 20:36).
      if (dist.note) { put(dist.note, 5); }
      if (dist.accuracyWhy) { warnings.push(name + ": " + dist.accuracyWhy); }
    } else if (dist.note) {
      if (predicted) { put(predicted, 4); }
      put(dist.note, 5);
      if (dist.accuracyWhy) { warnings.push(name + ": " + dist.accuracyWhy); }
    } else {
      if (predicted) { put(predicted, 4); }
      warnings.push(name + ": no distance shown -- " + dist.why);
    }
    if (child.prediction && !predicted) {
      warnings.push(name + ": its prediction block is served but its sentence cannot be read");
    }
    var per = periodLine(child.period);
    if (per.line) {
      put(per.line, 6);
    } else if (per.warning) {
      warnings.push(name + ": " + per.warning);
    } else {
      unserved.push("period");
    }
    // L-566's slice (the panel's words; Nov 30, 15:13): each moon's
    // accuracy citation reaches the panel under the heading "JPL's
    // published accuracy", its web address a link; and, where the moon's
    // entry serves a check (Io, Europa and Ganymede), the line naming it
    // (Dec 2, 12:28) and, under it, the paper with its full address.
    meta.citations = panelCitations(child, name);
    // L-597 (Tony's plan of Dec 20, item 2, and his answer of that night,
    // "Name, warnings, distance"): on a warning day the box is the name,
    // the warnings, the distance and how it was placed (drawn within, the
    // prediction), a short box of its own (WARNING_DAY_KEEPS); the
    // description (1), the rounding sentence (5) and the period (6) are
    // in the i panel that day, which prints the whole box.
    if (warned) {
      meta.box_short = { whole: WARNING_DAY_KEEPS.moon.slice() };
      meta.box_numbering = { whole: slots };
    // L-597: the served short box, and the numbering it is read by.
    } else if (child.box_short && typeof child.box_short === "object" &&
        !Array.isArray(child.box_short)) {
      meta.box_short = child.box_short;
      meta.box_numbering = { whole: slots };
    }
    // Not a warning: the box is honest without them (it prints what it is
    // given), and the room's notes are for what it could not draw. The
    // Solar System figures check prints every moon's list each run, so
    // the gap is seen until the orrery keys the moon (L-514's session 1).
    return { lines: lines, meta: meta, warnings: warnings, past: past,
             unserved: unserved };
  }

  // L-558 Part 4: the served prediction block's sentence, or null where
  // none is served or it is not a sentence of words.
  function predictionSentence(prediction) {
    if (!prediction || typeof prediction !== "object") { return null; }
    var s = prediction.sentence;
    return (typeof s === "string" && s.trim()) ? s.trim() : null;
  }

  // L-558 Part 4: the served prediction block's sources, each
  // {label, text}, its address after its words, so the panel makes it a
  // link (gallery/source_list.js). A source missing its words or its
  // address is left out; the box's warnings do not list it, since the
  // export's own test holds the three whole.
  function predictionCitations(prediction) {
    if (!prediction || typeof prediction !== "object" ||
        !Array.isArray(prediction.sources)) { return []; }
    var out = [];
    prediction.sources.forEach(function (src) {
      if (!src || typeof src !== "object" || typeof src.text !== "string" ||
          !src.text || typeof src.address !== "string" || !src.address) { return; }
      out.push({ label: (typeof src.label === "string" && src.label) ? src.label : null,
                 text: src.text + ", " + src.address });
    });
    return out;
  }

  // The citations a moon's i panel lists after its elements' source line:
  // [{label, text}], in order. Its accuracy row's citation, then the
  // check's line and its paper, then (L-558 Part 4) the prediction's
  // sources.
  function panelCitations(child, name) {
    var out = [];
    var acc = child && child.accuracy;
    if (acc && typeof acc === "object" && typeof acc.source === "string" && acc.source) {
      out.push({ label: "JPL's published accuracy", text: acc.source });
    }
    var chk = checkWords(child && child.check, name);
    if (chk) {
      out.push({ label: null, text: chk.text });
      out.push({ label: null, text: chk.cite });
    }
    return out.concat(predictionCitations(child && child.prediction));
  }

  // L-533 (ESCAPADE's path): a spacecraft's loiter, the months it looped
  // near Earth around a Lagrange point before a flyby, served as one event
  // of its path plan (the orrery's path_plan.py; Tony's ruling of
  // 2026-11-18). Words of documentation/WORDS_L533_escapade_20261118.md in
  // the orrery, as approved. L-297 (Tony, 2026-11-19): the point is named
  // as the room names it, "Earth-Sun L2", read by the driver from the
  // point's own entry (the loiter's point_name), never typed.
  // Tony's "Approved, with two changes" of 2026-11-18: a loiter that
  // begins at launch says "From its launch on <day>", the day of JPL's
  // first position, served on the event as its "launch".
  var LOITER_WORDS = function (point, from, to, flybyOf, atLaunch) {
    return "From " + (atLaunch ? "its launch on " : "") + from +
      (flybyOf ? " until its flyby of " + flybyOf +
      " on " + to : " to " + to) + ", it flew wide loops near Earth, " +
      "around the point called " + point + ".";
  };
  // The point's name as the room shows it: the loiter's point_name, which
  // the driver reads from the entry whose JPL name is the plan's ("SEMB-L2"
  // is the entry named "Earth-Sun L2"); null when no entry is served for
  // it, and then the box prints no loiter line and says why.
  function loiterPoint(loiter) {
    var n = loiter && loiter.point_name;
    return (typeof n === "string" && n) ? n : null;
  }
  // "YYYY-MM-DD HH:MM", a plan's moment on JPL's clock (TDB), as the box
  // prints a day ("14 November 2025"), the day on UTC: L-541 (the rooms'
  // clock; Tony's ruling of 2026-11-21, a plan's moment printed to a
  // visitor is UTC, converted). clockS is the seconds JPL's clock runs
  // ahead of UTC, as served (the index's clock block); the moment is taken
  // back by it before its day is read. Null if it is not a moment, or if
  // no difference is given: a day on the wrong clock is not printed.
  function planDay(s, clockS) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(String(s || ""));
    if (!m || +m[2] < 1 || +m[2] > 12) { return null; }
    if (!(typeof clockS === "number" && isFinite(clockS))) { return null; }
    var ms = Date.UTC(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0) -
      clockS * 1000;
    var d = new Date(ms);
    if (isNaN(d.getTime())) { return null; }
    return d.getUTCDate() + " " + SPAN_MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }
  // L-541 (the rooms' clock; the coordinating session's ruling of
  // 2026-11-21): A DAY FROM A SERVED POINT'S DATE IS TAKEN FROM THE
  // NEAREST MINUTE. jd is one of JPL's dates on a served point (a path's
  // first or last served point, a point's served days); clockS the seconds
  // JPL's clock runs ahead of UTC, as served. The date is taken back to UTC,
  // rounded to the nearest minute, and its day read. The builder asks its
  // daily points at 00:01:00 on JPL's clock, 9 seconds before UTC midnight,
  // and a printed day claims nothing finer than a minute, so a point asked
  // for a UTC day prints that day. With no difference served the date is
  // read as it stands, also to the nearest minute. Not for a plan's moments:
  // planDay above prints those as they are taken back.
  function servedUtcMs(jd, clockS) {
    if (!(typeof jd === "number" && isFinite(jd))) { return null; }
    var utc = (typeof clockS === "number" && isFinite(clockS)) ? jd - clockS / 86400 : jd;
    return Math.round((utc - 2440587.5) * 1440) * 60000;
  }
  function servedDay(jd, clockS) {
    var ms = servedUtcMs(jd, clockS);
    if (ms === null) { return null; }
    var d = new Date(ms);
    if (isNaN(d.getTime())) { return null; }
    return d.getUTCDate() + " " + SPAN_MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }
  // {line, why}: the loiter's sentence from what the page hands it,
  // {point, start, end, launch, flyby_of}, and the served difference
  // between JPL's clock and UTC (clockS, L-541); no line and no why for a
  // path with no loiter, a why for one the box cannot say.
  function loiterLine(loiter, clockS) {
    if (!loiter) { return { line: null, why: null }; }
    var point = loiterPoint(loiter);
    if (!point) {
      return { line: null, why: "its loiter is served at " +
               JSON.stringify(loiter.point) + ", and no point of that JPL " +
               "name is served, so the box cannot name it" };
    }
    if (!(typeof clockS === "number" && isFinite(clockS))) {
      return { line: null, why: "the difference between JPL's clock and " +
               "UTC is not served, so its loiter's days cannot be printed as UTC" };
    }
    var launch = loiter.launch ? planDay(loiter.launch, clockS) : null;
    var from = launch || planDay(loiter.start, clockS), to = planDay(loiter.end, clockS);
    if (!from || !to) {
      return { line: null, why: "its loiter's days are not served" };
    }
    return { line: LOITER_WORDS(point, from, to, loiter.flyby_of || null,
                                !!launch),
             why: null };
  }

  // L-297 (the Lagrange points): a point's text box. Its name; the
  // orrery's words (NASA's, as approved, copied by the objects mirror);
  // its distance from the centre it is served around -- Earth for an
  // Earth-Moon point, read from its own served position around Earth
  // (rel), never from the sum drawn; the Sun for an Earth-Sun point -- to
  // the place the working-out between its served points earns
  // (pathDistanceLine); and JPL's word on its accuracy, which is none:
  // asked by Horizons' vector table 2xr on 2026-11-19, JPL answered both
  // EM-L2 (3012) and SEMB-L2 (32) with every uncertainty column "n.a."
  // (L-297's note). A point has no orbit and no period; the box says
  // nothing of either. child: the driver's words for it; rel: [x, y, z]
  // AU around its centre; errKm: the marker's interp_err_km.
  // L-597 (Tony's plan of Dec 20, item 5: "A quotation is numbered as
  // one unit (L4's holds two sentences), so no cut keeps an opening
  // quotation mark without its close"): a description cut into its
  // sentences, a quotation one unit however many sentences it holds.
  function sentenceUnits(text) {
    var out = [], start = 0, inQuote = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === '"') { inQuote = !inQuote; }
      var end = !inQuote && text.charAt(i + 1) === " " &&
        (/[.!?]/.test(ch) || (ch === '"' && /[.!?]/.test(text.charAt(i - 1))));
      if (end) {
        out.push(text.slice(start, i + 1).trim());
        start = i + 2;
      }
    }
    var last = text.slice(start).trim();
    if (last) { out.push(last); }
    return out;
  }

  function pointBox(point, rel, errKm, kmPerAu, fromWords) {
    var warnings = [];
    if (!point || typeof point !== "object") {
      return { lines: null, meta: null,
               warnings: ["no text box words served for this point"] };
    }
    var name = (typeof point.name === "string" && point.name) ? point.name
                                                              : "Lagrange point";
    var lines = [name];
    var meta = {};
    // L-597: each unit of the description its own line, numbered from 1;
    // the distance and its sentence 0, always shown (numbering).
    var numbering = [];
    if (typeof point.description === "string" && point.description) {
      sentenceUnits(point.description).forEach(function (s, k) {
        lines.push(s); numbering.push(k + 1);
      });
      meta.about = point.description;
    } else {
      warnings.push(name + ": no description is served for it");
    }
    if (typeof point.info_url === "string" && point.info_url) {
      meta.info_url = point.info_url;
    }
    if (!Array.isArray(rel) || rel.length !== 3) {
      warnings.push(name + ": its position around its centre is not served");
      return { lines: lines, meta: meta, warnings: warnings, numbering: numbering };
    }
    var dist = pathDistanceLine({ x: rel[0], y: rel[1], z: rel[2] }, errKm,
                                kmPerAu, fromWords, "point");
    if (dist.line) {
      lines.push(dist.line + ".");
      lines.push(dist.note);
      numbering.push(0, 0);
    } else {
      warnings.push(name + ": no distance shown -- " + dist.why);
    }
    return { lines: lines, meta: meta, warnings: warnings, numbering: numbering };
  }

  global.SolarSystemFigures = {
    pointBox: pointBox,
    sentenceUnits: sentenceUnits,
    LOITER_WORDS: LOITER_WORDS,
    loiterPoint: loiterPoint,
    planDay: planDay,
    servedUtcMs: servedUtcMs,
    servedDay: servedDay,
    loiterLine: loiterLine,
    spanText: spanText,
    pastSpan: pastSpan,
    SPAN_WORDS: SPAN_WORDS,
    WARNING_DAY_KEEPS: WARNING_DAY_KEEPS,
    SPAN_AFTER_HELD_WORDS: SPAN_AFTER_HELD_WORDS,
    spanSentence: spanSentence,
    orbitDateText: orbitDateText,
    SPAN_MONTHS: SPAN_MONTHS,
    epochText: epochText,
    possessive: possessive,
    HELD_WORDS: HELD_WORDS,
    subject: subject,
    heldLine: heldLine,
    holdKnob: holdKnob,
    holdFor: holdFor,
    childBox: childBox,
    panelCitations: panelCitations,
    predictionSentence: predictionSentence,
    predictionCitations: predictionCitations,
    checkWords: checkWords,
    aboutKm: aboutKm,
    DRAWN_WORDS: DRAWN_WORDS,
    E2_WORDS: E2_WORDS,
    E2_LIST_WORDS: E2_LIST_WORDS,
    WORDS_CHECKED_LISTED: WORDS_CHECKED_LISTED,
    servedFigures: servedFigures,
    periodLine: periodLine,
    orbitLine: orbitLine,
    ORBIT_FIGURES: ORBIT_FIGURES,
    periodAroundSun: periodAroundSun,
    FINEST_KM: FINEST_KM,
    NO_SOURCE_ACCURACY: NO_SOURCE_ACCURACY,
    JPL_STATES_NONE: JPL_STATES_NONE,
    JPL_ANSWER_REFUSED: JPL_ANSWER_REFUSED,
    MISSING_KINDS: MISSING_KINDS,
    missingKind: missingKind,
    noSourceSentence: noSourceSentence,
    reportPlace: reportPlace,
    roundTo: roundTo,
    withCommas: withCommas,
    sourcePlaceKm: sourcePlaceKm,
    sourceError: sourceError,
    distanceLine: distanceLine,
    pathDistanceLine: pathDistanceLine,
    // L-560: the count, the form and the sentences.
    FALLBACK_FIGURES: FALLBACK_FIGURES,
    CHECKED_NAMES: CHECKED_NAMES,
    WORDS_BETWEEN: WORDS_BETWEEN,
    WORDS_UNREAD: WORDS_UNREAD,
    WORDS_DRIFT: WORDS_DRIFT,
    WORDS_CHECKED: WORDS_CHECKED,
    WORDS_CRAFT: WORDS_CRAFT,
    WORDS_NOT_INCLUDED: WORDS_NOT_INCLUDED,
    earnedCount: earnedCount,
    placeAt: placeAt,
    plainAt: plainAt,
    pairText: pairText
  };

})(typeof window !== "undefined" ? window : globalThis);
