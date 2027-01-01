#!/usr/bin/env python3
"""
Offline smoke test for gallery_cache_builder.py. Mocks the Horizons fetch layer
(no network) and exercises the pipeline: first-build -> derive -> structural
validation -> atomic swap, a nightly re-run (shrink gate), and the Guard v2
MONITOR path (warn + keep, never reject). Run: python3 this_file.py

Role: devtool
Domain: dev_tools

Module updated: August 2026 with Anthropic's Claude Opus 5 (L-256: expectations
brought forward to the Sun's features-only entry).

Module updated: August 2026 with Anthropic's Claude Opus 5 (L-238: the
shell invariant admits interior shells).

Module updated: September 2026 with Anthropic's Claude Opus 5 (L-216: the
swap's retry, roll-back and tracked swap log, and the sibling report's
view of folders the builder did not make).

Module updated: September 21, 2026 with Anthropic's Claude Opus 5 (L-216:
the builder's [SWAP] line and the maintenance run's swap line agree, the
maintenance run reads every rename, and main() prints its next steps after
a good hand run and only then).

Module updated: September 24, 2026 with Anthropic's Claude Opus 5.5 (L-322
Stage D, gallery patch G1: Earth's pole of date and the frame rows are
served and checked -- the pole fetch is mocked with a real Horizons day, a
failed pole fetch still builds, and #P refuses a tampered tilt).

Module updated: September 30, 2026 with Anthropic's Claude Opus 5.5 (L-363,
Half 2 step 2: mocks for Mercury, Venus, Mars, Uranus, Neptune and the
Pluto-Charon barycentre; the served-window check reads its heliocentric
participants from the config instead of a hand-typed list).

Module updated: October 11, 2026 with Anthropic's Claude Opus 5.5 (L-421,
Tony's option A: every build here is given a small stand-in for each
stored drawing the config names, made in the test's own tree by a
wrapper around run_build installed with the mocks, so the suite does not
depend on a pull; and three checks of serve_drawings():
a named drawing is copied into the served cache byte for byte and listed
in the run manifest, and a missing one ABORTs the build by name).

Module updated: October 11, 2026 with Anthropic's Claude Opus 5.5 (L-421,
the close: the stand-in drawings are written as bytes, so they are LF on
every machine. Written as text they were CRLF on Windows, which the
builder serves as LF, and "every named drawing served byte for byte"
failed on Tony's machine alone. A fourth check holds the builder's rule:
a drawing pulled with Windows line endings is served with LF).

Module updated: October 25, 2026 with Anthropic's Claude Opus 5.5 (L-443,
build B: the fake answers every spacecraft and the minute keys a path
fetched by its plan uses; the spacecraft sanity bound is 1,000 AU; and
nine checks of a spacecraft fetched by its plan: the whole span with its
event window kept, today's point served, the raw archive naming its plan,
a night asking only the tail, a new plan fetched whole and held out of the
shrink gate by name, that exemption shown live by a planted fault, a
window thinned at its own event's scale, and a path that ended years ago
serving no as_of_today; the trust checks hold every spacecraft; and a
stand-in plan for a spacecraft the config serves none, as for drawings.)

Module updated: October 29, 2026 with Anthropic's Claude Opus 5.5 (L-399:
every small body is served JPL's own 3-sigma range uncertainty from a
mocked 2xr answer at its served point's moment, and nothing else is; three
planted answers -- a position that does not match, no answer, an n.a.
uncertainty -- each serve nothing, named, with the orbit still served; the
match test shown able to fail; the 2xr parser read by column name.)
Module updated: October 17, 2026 with Anthropic's Claude Opus 5.5 (L-449:
four checks of the run records. The nightly re-run's [RUNS] lines say what
the copy carried; the Daily Run's compare_run_records, run on that build's
new and replaced folders, finds nothing lost and does not stop; a record
planted in the replaced folder alone stops it, named with its copy's path;
and a missing folder says it could not compare, never ok).
Module updated: October 17, 2026 with Anthropic's Claude Opus 5.5 (L-330:
a drawing in Earth radii with each dot's weight and belt is served byte
for byte; one whose weights are not one per dot aborts by name; and a
missing drawing's abort names every missing drawing, the belts' with the
Hills cloud's).
Module updated: October 22, 2026 with Anthropic's Claude Opus 5.5 (L-443:
stand-in answers for slice 1's fifty bodies; Encke and Halley are
anchored at today by Tony's ruling of this day, so the checks of the
perihelion-anchor path run on a copy of the config with Encke anchored
at perihelion again (_tp_cfg), and the path stays tested.)
Module updated: October 26, 2026 with Anthropic's Claude Opus 5.5 (L-443,
build B part 2: a comet on an open path is fetched by its plan like a
spacecraft. The fake answers a comet asked by its plan with a straight
line past the Sun; a comet the config serves no plan is given a stand-in
one, a year before its perihelion to a year after the suite's today; and
four checks: the config serves fourteen comets on open paths, each is
served as a path with open_path carried, one is fetched inside its plan's
span and no further, and one with no plan is named and not fetched. The
trust checks hold every comet on an open path as they hold a spacecraft.)
Module updated: October 26, 2026, evening, with Anthropic's Claude Opus 5.5
(L-443: the span check reads the comet's own plan's span, the config's
once the mirror has copied the orrery's plan; it had typed the stand-in's
dates and failed on the first real plans.)
Module updated: October 28, 2026 with Anthropic's Claude Opus 5.5 (L-501:
a stand-in answer for 2026 ED138, the first body added since slice 1.)
Module updated: October 29, 2026, evening, with Anthropic's Claude Opus 5.5
(L-399, the guard corrected: "another record" planted half an AU away;
an answer inside its own 3-sigma but beyond the 1e-7 AU floor is served;
one beyond the 1e-3 AU cap is refused, and served with the cap switched
off; a refusal's fields read back from the run record; and every one of
the builder's astroquery questions asks JPL afresh, cache=False, called
against a recorder, with the setting turned on as a planted fault.)
Module updated: November 2, 2026 with Anthropic's Claude Opus 5.5 (L-507:
an ended mission's last served point is on its span's last day, with a
planted fault, the last day not asked.)
Module updated: November 4, 2026, night, with Anthropic's Claude Opus
5.5 (L-510: piece C of C/2025 K1 is drawn as an orbit by JPL's database
e, as the orrery draws it; a stand-in orbit for it, and the comets on
open paths 13, named. patch_L510_1_piece_c_orbit_website.py.)
Module updated: November 5, 2026 with Anthropic's Claude Opus 5.5
(L-510: a saved position a year ahead and an old plan's stamp planted
in Hale-Bopp's file before the nightly re-run; both dropped and named.
patch_L510_2_orbit_body_drops_future_points.py.)
Module updated: November 11, 2026 with Anthropic's Claude Opus 5.5
(L-525, hold the bad data: hold_checks, eleven checks on real builds with a
body's check positions turned a few degrees, so its accuracy test fails
as Halley's did on Nov 10 and 11 -- the rest of the site's window as it
was, the body served from its last good build, the hold through two more
swaps, its end by name, the night's commit title naming it, a moon over
the limit not held, a moon JPL does not answer held, an unanswered test
held, a body with no good build not served and named, and more than
HOLD_LIMIT held a failed build with no swap; and the M2 check-vector
failure, which nulled the whole window, now holds the body.)
Module updated: November 18, 2026 with Anthropic's Claude Opus 5.5
(L-533, ESCAPADE's path: spacecraft_id_checks, no served spacecraft's
Horizons id resolves to a centre -- ESCAPADE-Blue's '-9' beside the
Pluto-Charon barycentre's '9' -- with a planted fault, an lstrip of '-'.)
Module updated: November 19, 2026 with Anthropic's Claude Opus 5.5
(L-297, the Lagrange points: point_checks, on real builds with a stand-in
JPL that answers each point by its name on a circle about its centre --
each served its positions across the window and a day past each edge,
today's point, no elements, in its config place; the window the same with
and without them, and narrowed when a point is let in (planted); #L
refusing elements, a short last day, a gap, no today's point and the
window's frame, each planted; a build aborting on a short file; JPL
answering a number as an asteroid refused by name; a failed fetch served
last-good; the nightly's shrink gate passing; and no point's number read
as a centre, with a planted lookup that reads 31 as 3.)
Module updated: November 21, 2026 with Anthropic's Claude Opus 5.5
(L-541, the rooms' clock: stand-ins for the clock question and the witness
(fake_clock_rows) and for astropy's clock, so the suite asks JPL nothing
and reads no leap-second table; the first build serves the clock block and
the witness; clock_checks stops the build by name on JPL a second off
astropy, a leap second inside the window with both agreeing (the window
check alone), JPL naming another body, JPL not answering, a witness
answered late and a witness not in the config; the fresh-answer check
holds the clock question to cache=False.)
Module updated: November 24, 2026 with Anthropic's Claude Opus 5.5
(L-538, the orbiters' printed error: capture_checks builds two stand-in
craft captured by Earth, a slow loop served its fine layer across the
window and a fast one served fine points in the band only past the limit,
the stand-in answering on JPL's clock at any step; checks the capture
line, both tests, the loop's reach, the check points' moving start,
Curve error's capture half with a planted thinning, the window left as it
is with a craft let into its frame, #O refusing a day missing, an hour
missing, yesterday's hours, a plan point inside the fine span, a figure
under its miss, a captured craft with no block and one past its
departure, the next night's layer made whole, and a craft at the question
limit served its saved layer or, with none, the night stopped by name.
Part B's second half, the same day: the room's floor worked by hand, the
reach served in the positions file and placed, Curve error's self-test per
craft with three planted faults, #O on the floor, a later arrival in the
plan (fault B), every fourth check point saved; and the check points kept
out of git, held on the night's own run (--night) and red there without
them, named as not held on any other run.
The spacecraft stand-in's arc now runs on within a day (FAKE_SC_R), so
the hourly band can be worked out on it; the fresh-answer check holds the
path's revision question to cache=False.)
Module updated: November 24, 2026 with Anthropic's Claude Opus 5.5
(L-553, one body JPL does not answer no longer stops the night:
night_hold_checks, planted nights on real builds, each fault sent through
the builder's own ask_jpl -- a moon's test, a Sun-centred body's fetch at
JPL's 503, a capture craft's questions, a path, a point, Earth -- with the
night's rows run on the planted folder: the Solar System figures check
whole (--served), Curve error's capture half at night, Artifact 1's T1;
each hold taken off, red by name; the second try answered, the cap
reached; a test that cannot apply not held; one more than HOLD_LIMIT a
failed build. --l553-only runs them alone. Two older pins moved on
purpose: L-149's Pluto, now held and not served on a first build, and
L-538's craft with no saved layer, now held with no distance instead of
the night stopped.)
Module updated: December 3, 2026 with Anthropic's Claude Opus 5.5 (L-533,
the website's night #83, red on Curve error; Tony's ruling of Dec 3):
one_last_day_point_checks. A first build answered by the minute on each
path's last day: each comet on an open path serves one point there, the
later minute, its raw archive keeps both, and a spacecraft keeps its
pair. A stand-in shaped like Comet West, its times printed to nine
decimals of a day as JPL prints them, passes Curve error's own test with
the rule; with the rule planted off, the pair's rounding is caught as a
miss larger than its printed error, by name.)
Module updated: December 12, 2026 with Anthropic's Claude Opus 5.5 (L-525,
hold the bad data, after night 112): night_hold_checks plants the hold
after the night's checks on real builds -- Phoebe (View centre) and a
body on a positions file held at the cache the swap replaced, the title
naming each with its check, the figures check green whole; a body already
held, one with nothing to hold at, and more than HOLD_LIMIT refused with
nothing written; the next build ending the hold by name, and a second
failure holding again with its first day kept.)
Module updated: January 1, 2027 with Anthropic's Claude Opus 5.6 (L-603:
stand-in answers for Didymos, Torifune, 1998 KY26, Gaspra and Ida.)
"""
import contextlib
import io
import json
import math
import os
import shutil
import sys
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

import gallery_cache_builder as b

# L-449: the Daily Run's records comparison, tested on this suite's
# builds. daily_run.py lives at the repository root, one folder up.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import daily_run as dr  # noqa: E402

FIXED_NOW = datetime(2026, 7, 9, tzinfo=timezone.utc)

# a_au, e per horizons_id (rough real values; enough to sit inside the guard band)
ELEMS = {
    '399': (1.000, 0.017), '599': (5.204, 0.049), '699': (9.583, 0.056),
    '301': (0.00257, 0.055), '501': (0.002819, 0.004), '606': (0.00817, 0.0288),
    '999': (1.39e-5, 0.001), '901': (1.17e-4, 0.0002),
    # L-514, 2026-11-15: Phobos and Deimos around Mars. Rough test
    # values like the rest of this table, used only by the mocks; never
    # served.
    '401': (6.27e-5, 0.015), '402': (1.568e-4, 0.0003),
    # L-558, 2026-12-02: Jupiter's seven other moons, by the ids the
    # orrery's export serves. Rough test values like the rest of this
    # table, used only by the mocks; never served.
    '516': (8.61e-4, 0.006), '515': (8.65e-4, 0.002), '505': (1.212e-3, 0.003),
    '514': (1.483e-3, 0.018), '502': (4.486e-3, 0.009), '503': (7.155e-3, 0.001),
    '504': (1.2585e-2, 0.007),
    # L-558 Part 4, 2026-12-04: Saturn's eleven other moons, by the ids
    # the orrery's export serves. Rough test values like the rest of this
    # table, used only by the mocks; never served.
    '618': (8.93e-4, 0.000), '616': (9.32e-4, 0.002), '617': (9.47e-4, 0.004),
    '601': (1.240e-3, 0.020), '602': (1.591e-3, 0.005), '603': (1.970e-3, 0.001),
    '604': (2.523e-3, 0.002), '605': (3.523e-3, 0.001), '607': (1.0033e-2, 0.123),
    '608': (2.380e-2, 0.029), '609': (8.655e-2, 0.156),
    # L-558, Uranus's fold, Part 4, 2026-12-05: Uranus's seven moons, by
    # the ids the orrery's export serves; a and e rounded from the orrery's
    # cache of JPL's elements around Uranus (data/osculating_cache.json at
    # orrery a3f4e606). Test values, used only by the mocks; never served.
    '712': (4.422e-4, 0.003), '726': (6.536e-4, 0.006), '705': (8.681e-4, 0.002),
    '701': (1.276e-3, 0.000), '702': (1.778e-3, 0.004), '703': (2.917e-3, 0.002),
    '704': (3.900e-3, 0.001),
    # L-558, Neptune's fold, Part 4, 2026-12-07: Neptune's six moons, by
    # the ids the orrery's export serves; a and e rounded from the orrery's
    # cache of JPL's elements around Neptune (data/osculating_cache.json at
    # orrery 54c6493e). Test values, used only by the mocks; never served.
    '805': (3.515e-4, 0.001), '806': (4.145e-4, 0.001), '807': (4.919e-4, 0.001),
    '808': (7.866e-4, 0.001), '801': (2.371e-3, 0.000), '802': (3.683e-2, 0.746),
    # L-558, Pluto's fold, Part 4, 2026-12-08: Pluto's four small moons, by
    # the ids the orrery's export serves; a and e rounded from the elements
    # around the Pluto-Charon barycentre ('@9') in its period records
    # (data/objects_export.json, pinned at orrery 3bff6b9f). Test values,
    # used only by the mocks; never served.
    '905': (2.894e-4, 0.026), '902': (3.268e-4, 0.009), '904': (3.886e-4, 0.005),
    '903': (4.343e-4, 0.002),
    '99942': (0.922, 0.191), '90000091': (2.215, 0.848),
    # L-395, 2026-10-01: Apophis under the orrery's id, which the
    # objects mirror writes into the config. The old key stays so the
    # suite passes on either side of the mirror's first run.
    '2004 MN4': (0.922, 0.191),
    '90000030': (17.8, 0.967),
    # L-363, 2026-09-30: Mercury, Venus, Mars, Uranus, Neptune and the
    # Pluto-Charon barycentre. Rough test values like the rest of this
    # table, used only by the mocks; never served.
    '199': (0.387, 0.206), '299': (0.723, 0.007), '499': (1.524, 0.093),
    '799': (19.2, 0.047), '899': (30.1, 0.009), '9': (39.5, 0.25),
    # L-443, 2026-10-22: slice 1's fifty bodies, under the ids the
    # objects mirror writes (a body's helio_id where it has one). Rough
    # test values like the rest of this table, used only by the mocks;
    # never served.
    '90000214': (3.0651, 0.5375),
    '90000356': (4.0581, 0.7083),
    'C/1965 S1-A': (91.5746, 0.9999),
    '90000703': (3.46, 0.65),
    '90000901': (3.1092, 0.5633),
    'C/1995 O1': (180.0, 0.995),
    'C/1996 B2': (1700.0, 0.9998),
    'C/2020 F3': (270.0, 0.999),
    'C/2025 A6': (122.053, 0.9957),
    'C/2025 R2': (86.31, 0.9942),
    'C/2026 A1': (153.54, 0.9999),
    'A898 PA': (1.4583, 0.2229),
    '1999 RQ36': (1.126, 0.2037),
    '1999 JU3': (1.1909, 0.1911),
    '1998 SF36': (1.3241, 0.2802),
    '2016 HO3': (1.0007, 0.1024),
    '2025 PN7': (1.0011, 0.1079),
    '2024 PT5': (1.0219, 0.0152),
    '2025 PY1': (1.1078, 0.2282),
    '2023 JF': (1.6248, 0.3916),
    '2024 DW': (2.3543, 0.6872),
    '2024 YR4': (2.5159, 0.6614),
    'A801 AA': (2.77, 0.08),
    'A807 FA': (2.36, 0.09),
    'A852 FA': (2.9235, 0.1342),
    'A852 VA': (2.43, 0.16),
    '1969 VC': (2.36, 0.15),
    '1981 EQ5': (2.3832, 0.187),
    '1999 VD57': (2.19, 0.11),
    '1973 SO': (5.233, 0.0903),
    'A906 UL': (5.2021, 0.1386),
    '1999 WB2': (5.1945, 0.0952),
    '1997 TS25': (5.3235, 0.0656),
    '1999 VQ10': (5.1234, 0.036),
    '1997 CU26': (15.74, 0.1702),
    '2004 DW': (39.3455, 0.2214),
    '2003 EL61': (43.0216, 0.1954),
    '2003 UB313': (67.9363, 0.4382),
    '2005 FY9': (45.5233, 0.1601),
    '2007 OR10': (66.8865, 0.5034),
    '2002 LM60': (43.1487, 0.0356),
    '2003 VB12': (539.8677, 0.8589),
    '2002 MS4': (41.6, 0.15),
    '2001 KX76': (39.6, 0.24),
    '2000 WR106': (43.0, 0.05),
    '2004 GV9': (42.0, 0.08),
    '2015 TG387': (1329.0369, 0.9513),
    '2017 OF201': (800.0, 0.95),
    '2023 KQ14': (250.0, 0.74),
    '2014 MU69': (44.3895, 0.0369),
    # L-501: 2026 ED138, a and e as JPL's Small-Body Database gave them on
    # 2026-10-28 (documentation/COORD_2026_ED138_words_20261028.md in the
    # orrery). A stand-in for the fake Horizons, never served.
    '2026 ED138': (42.948, 0.14174),
    # L-510, 2026-11-04: piece C of C/2025 K1, drawn as an orbit by
    # JPL's database e since that day. a from the orrery's period
    # (100,000 years), e from that a and its plan's perihelion
    # distance (49,948,760 km). A stand-in, never served.
    'C/2025 K1-C': (2154.0, 0.99984),
    # L-603, 2027-01-01: the five asteroids missions visit (Didymos,
    # Torifune, 1998 KY26, Gaspra, Ida), a and e rounded from the period
    # records in the orrery's export (data/objects_export.json at orrery
    # edbba1f5). Stand-ins for the fake Horizons, never served.
    '1996 GT': (1.6427, 0.3831),
    '2001 CC21': (1.0323, 0.2191),
    '1998 KY26': (1.2288, 0.2000),
    'A916 OJ': (2.2093, 0.1740),
    'A884 SB': (2.8614, 0.0462),
}


_MOCK_K_GAUSS = 0.01720209895  # mirrors render_orbits.py K_GAUSS; used ONLY to
                               # synthesize a self-consistent mock n column
                               # (M2 sec 5.6: "K_GAUSS-derived for heliocentric
                               # mocks is fine -- what matters is the code path
                               # reads n_deg_per_day from the block").


def fake_elements(horizons_id, id_type, center, epoch_jd, hkwargs=None):
    a, e = ELEMS[horizons_id]
    n_deg_per_day = math.degrees(_MOCK_K_GAUSS / (a ** 1.5))
    return {'a': a, 'e': e, 'i': 5.0, 'omega': 100.0, 'Omega': 50.0,
            'MA': 100.0, 'TA': None, 'TP': float(epoch_jd) - 3.0,
            'epoch_jd': float(epoch_jd), 'n': n_deg_per_day}


def _step_days(step):
    s = str(step).strip().lower()
    if s.endswith('d'):
        return max(1, int(s[:-1]))
    if s.endswith('h'):
        return max(1, int(s[:-1])) / 24.0
    return 1


def fake_vectors(horizons_id, id_type, center, start_dt, stop_dt, step='1d',
                 hkwargs=None, epoch_jds=None, key_fmt='%Y-%m-%d'):
    # M2 (Option B): a SEPARATE, additive branch for the trust measurement's
    # check-vector fetch, genuinely Kepler-consistent with fake_elements' own
    # i=5/omega=100/Omega=50/M0=100 convention and mocked n -- so the
    # measured error is 0 by construction, making window_days == cap
    # deterministic (FLAG-6). The static-point branch below (date-range
    # calling convention) is completely unchanged -- this is a new `if`
    # branch, not a modification of existing lines.
    if epoch_jds is not None:
        a, e = ELEMS[horizons_id]
        i = math.radians(5.0); node = math.radians(50.0); peri = math.radians(100.0)
        m0 = math.radians(100.0)
        n = _MOCK_K_GAUSS / (a ** 1.5)     # rad/day (same value fake_elements
                                            # reports in deg/day, pre-conversion)
        # The measurement epoch is the midpoint of the two requested check
        # epochs (epoch_jd -/+ delta average back to epoch_jd exactly) --
        # NOT always "today": Tp-anchored comets (Halley/Encke) are measured
        # at their solution-TP epoch via resolve_comet_conic's own
        # fetch_elements(..., sol_tp) call, which can be decades from
        # FIXED_NOW. Hardcoding FIXED_NOW here was wrong and produced a
        # large spurious error_rate for halley -- caught by sanity-checking
        # the actual numbers before writing the assertions, not assumed.
        epoch_jds = list(epoch_jds)
        # L-557 (2026-12-02): the accuracy test's question now carries the
        # miss's moments one and two days on after its two check moments,
        # so the measurement epoch is the midpoint of the FIRST TWO.
        epoch_jd = sum(epoch_jds[:2]) / len(epoch_jds[:2])
        out = {}
        # L-557 (2026-12-02): JPL answers a list of moments in TIME ORDER,
        # not in the order asked, and so does this stand-in; until then it
        # answered in the order asked, and a builder that read rows by
        # their place passed here and held 38 bodies against real JPL.
        for idx, t_jd in enumerate(sorted(epoch_jds)):
            mean_anom = m0 + n * (t_jd - epoch_jd)
            ecc_anom = b.solve_kepler(mean_anom, e)
            nu = 2.0 * math.atan2(math.sqrt(1.0 + e) * math.sin(ecc_anom / 2.0),
                                  math.sqrt(1.0 - e) * math.cos(ecc_anom / 2.0))
            x, y, z = b._elements_to_xyz_au(a, e, i, node, peri, nu)
            out[idx] = {'jd': t_jd, 'x': x, 'y': y, 'z': z}
        return out

    out = {}
    stride = _step_days(step)
    total = max((stop_dt - start_dt).days, 1)
    d = start_dt
    while d <= stop_dt:
        # L-443 build B: every spacecraft (an id starting with '-'), not
        # only Voyager 1, and the key format the builder asks for (a path
        # fetched by its plan is keyed to the minute).
        if str(horizons_id).startswith('-'):  # spacecraft: straight arc
            r = FAKE_SC_R(d)
            out[d.strftime(key_fmt)] = {'jd': b._dt_to_jd(d), 'x': r, 'y': 0.0, 'z': 0.0}
        elif horizons_id not in ELEMS:
            # L-443 build B part 2: a comet on an open path, asked by its
            # plan: a straight line past the Sun at 0.4 AU, nearest on
            # 2026-01-15.
            x = FAKE_COMET_AU_PER_DAY * (d - _COMET_T0).total_seconds() / 86400.0
            out[d.strftime(key_fmt)] = {'jd': b._dt_to_jd(d), 'x': x, 'y': 0.4, 'z': 0.0}
        else:
            a, e = ELEMS[horizons_id]
            out[d.strftime(key_fmt)] = {'jd': b._dt_to_jd(d), 'x': a, 'y': 0.0, 'z': 0.0}
        d += timedelta(days=stride)
    return out


# A spacecraft's distance from the Sun on a day: a straight arc, 1 AU in
# 1977 growing to about 160 AU in 2026 and on, so a path asked to 2100
# stays under the 1,000 AU sanity bound (L-443 build B). Until then the arc
# grew from wherever the asked range began, which a fixed day replaces so
# every fetch of one craft agrees.
_SC_T0 = datetime(1977, 9, 6, tzinfo=timezone.utc)


def FAKE_SC_R(d):
    # L-538: the arc runs on within a day too (it climbed in whole days,
    # a staircase no hourly point could be worked out on); at 00:00 it is
    # where it always was.
    return 1.0 + 3.25 * max((d - _SC_T0).total_seconds() / 86400.0,
                            0) / 365.25


# L-443 build B part 2: a comet on an open path, a straight line past the
# Sun (fake_vectors), nearest at 0.4 AU on this day.
_COMET_T0 = datetime(2026, 1, 15, tzinfo=timezone.utc)


# L-297: the Lagrange points. The stand-in JPL answers each by its JPL name
# on a circle about its centre -- the Earth-Moon points at the Moon's
# distance and pace, the Earth-Sun points at Earth's -- and a number it does
# not know as an asteroid, as JPL answers 3013 (L-297, Session 1).
FAKE_POINT_NAMES = {'3011': 'EM-L1', '3012': 'EM-L2', '3014': 'EM-L4',
                    '3015': 'EM-L5', '31': 'SEMB-L1', '32': 'SEMB-L2',
                    '34': 'SEMB-L4', '35': 'SEMB-L5'}


def fake_point_vectors(horizons_id, id_type, center, start_dt, stop_dt,
                       step='1d', key_fmt=None):
    hid = str(horizons_id)
    r, period = ((0.0029, 27.32) if hid.startswith('30') else (1.01, 365.25))
    out = {}
    d = start_dt
    while d <= stop_dt:
        jd = b._dt_to_jd(d)
        a = 2.0 * math.pi * (jd - 2451545.0) / period
        out[d.strftime(key_fmt or b.MINUTE_KEY)] = {
            'jd': jd, 'x': r * math.cos(a), 'y': r * math.sin(a), 'z': 0.0}
        d += timedelta(days=_step_days(step))
    name = FAKE_POINT_NAMES.get(hid)
    return out, ('%s (%s)' % (name, hid) if name
                 else '%s Dobrovoleva (1979 SD7)' % hid)


FAKE_COMET_AU_PER_DAY = 0.02


def fake_solution_tp(name, horizons_id=None, id_type='smallbody', hkwargs=None):
    if horizons_id == '90000091':
        return ('found', b._dt_to_jd(datetime(2023, 10, 22, tzinfo=timezone.utc)))
    if horizons_id == '90000030':
        return ('found', b._dt_to_jd(datetime(1986, 2, 9, tzinfo=timezone.utc)))
    return ('not_present', None)


# L-322 Stage D: Earth's pole and the Earth-Moon barycenter's orbit plane.
# The values are a real Horizons day, 2026-09-24, copied from the orrery's
# data/earth_pole_cache.json at orrery fb8d927e; tools/test_pole_of_date.py
# holds the same day against the orrery and ERFA.
FAKE_POLE = (0.71925, 89.85021)
FAKE_ORBIT_PLANE = (0.003485492460527331, 174.282459138182)


def fake_pole_radec(jd):
    return FAKE_POLE


# L-399: a small body's 2xr answer, in the shape the builder's parser
# gives it -- its position where fake_vectors put it (a, 0, 0) and a
# 1-sigma range uncertainty. FAKE_R_S_AU is a stand-in, never served.
FAKE_R_S_AU = 2e-8


def fake_2xr(horizons_id, id_type, center, jd, hkwargs=None, timeout=60):
    a, _e = ELEMS[horizons_id]
    return {'JDTDB': jd, 'X': a, 'Y': 0.0, 'Z': 0.0, 'R_s': FAKE_R_S_AU}


def fake_orbit_plane(jd):
    return FAKE_ORBIT_PLANE


# L-567: the stand-in JPL's orbits at a step and positions at a step for a
# body the build gives several orbits a day. By default the same orbit as
# fake_elements and fake_vectors give, so no slip; series_checks plants a
# moon whose served mean motion runs fast, as Metis's does.
def fake_elements_series(horizons_id, id_type, center, start_jd, stop_jd,
                         step, hkwargs=None):
    hours = float(str(step).rstrip('h'))
    n = int(round((stop_jd - start_jd) * 24.0 / hours))
    out = []
    for k in range(n + 1):
        el = fake_elements(horizons_id, id_type, center, start_jd + k * hours / 24.0)
        # each orbit on the same ellipse, its mean anomaly carried on
        el['MA'] = (100.0 + el['n'] * k * hours / 24.0) % 360.0
        out.append(el)
    return out


def fake_vectors_series(horizons_id, id_type, center, start_jd, stop_jd,
                        step, hkwargs=None):
    minutes = float(str(step).rstrip('m'))
    n = int(round((stop_jd - start_jd) * 1440.0 / minutes))
    jds = [start_jd + k * minutes / 1440.0 for k in range(n + 1)]
    pts = fake_vectors(horizons_id, id_type, center, None, None,
                       epoch_jds=[jds[0], jds[0]] + jds)
    return [pts[i + 2] for i in range(len(jds))]


REAL_RUN_BUILD = b.run_build


def run_build_with_stand_ins(config, out_dir, *args, **kwargs):
    """L-421: every build here gets the stand-in drawings first, in the
    data folder beside its served directory, unless they are there.
    L-443 build B: and every spacecraft served neither a path plan nor a
    typed start gets a stand-in plan, as the drawings do, so the suite does
    not depend on a pull: in the config as committed, a spacecraft's plan
    arrives only when the objects mirror copies it from the pulled export."""
    stand_in_drawings(config, Path(out_dir).parent)
    stand_in_orbits(config)
    return REAL_RUN_BUILD(stand_in_plans(config), out_dir, *args, **kwargs)


# L-510, 2026-11-05: a small body the objects mirror has just moved to an
# orbit (the e of its orbit solution in JPL's small-body database below 1)
# is asked its elements before anyone adds it to ELEMS above. It gets this
# stand-in, never served, and is named in STAND_IN_ORBITS_USED, so the
# night's run of this suite does not stop on a KeyError, as it would have
# for piece C of C/2025 K1 without a hand-made entry.
STAND_IN_ORBIT = (100.0, 0.9)
STAND_IN_ORBITS_USED = set()


def stand_in_orbits(cfg):
    for o in cfg.get('objects', []):
        hid = o.get('horizons_id')
        if (o.get('availability') == 'analytic' and not o.get('open_path')
                and o.get('category') in ('comet', 'asteroid', 'dwarf_planet')
                and hid and hid not in ELEMS):
            ELEMS[hid] = STAND_IN_ORBIT
            STAND_IN_ORBITS_USED.add(hid)


STAND_IN_PLAN = {'made': '2026-07-01',
                 'span': {'start': '1977-09-06', 'end': '2099-12-31'},
                 'backbone': {'step': '7d', 'thin_tol_au': 0.02},
                 'events': []}


# L-443 build B part 2: a comet on an open path's stand-in plan, by the
# span ruling's shape: a year before its perihelion to a year after the
# suite's today, its one event the perihelion.
STAND_IN_COMET_PLAN = {'made': '2026-07-01',
                       'span': {'start': '2025-01-15', 'end': '2027-07-09'},
                       'backbone': {'step': '7d', 'thin_tol_au': 0.02},
                       'events': [{'body': 'Sun', 'kind': 'perihelion',
                                   'stays': False,
                                   'closest': '2026-01-15 00:00',
                                   'dist_km': 59839148.3,
                                   'window': ['2026-01-05 00:00',
                                              '2026-01-25 00:00'],
                                   'step': '1d'}]}


def cfg_by_slug(cfg):
    return {o['slug']: o for o in cfg.get('objects', [])}


def _needs_plan(o):
    if o.get('path'):
        return False
    if o.get('open_path'):
        return True
    return (o.get('category') == 'spacecraft'
            and not (o.get('overrides') or {}).get('spacecraft', {})
            .get('start'))


def stand_in_plans(cfg):
    if not any(_needs_plan(o) for o in cfg.get('objects', [])):
        return cfg
    c = json.loads(json.dumps(cfg))
    for o in c['objects']:
        if _needs_plan(o):
            o['path'] = json.loads(json.dumps(
                STAND_IN_COMET_PLAN if o.get('open_path') else STAND_IN_PLAN))
    return c


# L-399, 2026-10-29: the builder's own JPL functions, kept before
# install_mocks replaces them, so fresh_answer_checks can call them against
# a recorder in place of astroquery.
_REAL_FETCHES = {n: getattr(b, n) for n in (
    'fetch_vectors_range', 'fetch_elements', 'fetch_solution_tp',
    'fetch_pole_radec', 'fetch_orbit_plane', 'fetch_point_vectors',
    'fetch_clock_rows', 'fetch_path_revised',
    'fetch_elements_series', 'fetch_vectors_series')}


# L-541 (the rooms' clock): stand-ins for the clock question and the
# witness, so the suite asks JPL nothing, and for astropy's clock, so it
# reads no leap-second table either. FAKE_CLOCK_S is a stand-in figure,
# not the served one; the real answer is read live at every build.
FAKE_CLOCK_S = 69.183


def fake_utc_jd_to_tdb_jd(utc_jd):
    return utc_jd + FAKE_CLOCK_S / 86400.0


def fake_astropy_tdb_minus_utc_s(utc_jd):
    return FAKE_CLOCK_S + 0.000004


def fake_astropy_clock_source():
    return "astropy (stand-in), Time, TDB minus UTC"


def fake_clock_rows(obj, tdb_jds, hkwargs=None):
    hid = str(obj['horizons_id'])
    return [{'jd': t, 'tdb_minus_ut_s': FAKE_CLOCK_S,
             'x': 1.0e7 + i, 'y': 2.0e7, 'z': 3.0e3,
             'targetname': 'Stand-in (%s)' % hid}
            for i, t in enumerate(tdb_jds)]


def fake_path_revised(obj):
    """L-538: JPL's header line for a path, a stand-in."""
    return {'target': 'stand-in %s' % obj.get('horizons_id'),
            'revised': 'Nov 24, 2026', 'fit': None, 'file': None}


def install_mocks():
    b.run_build = run_build_with_stand_ins
    b.fetch_pole_radec = fake_pole_radec
    b.fetch_orbit_plane = fake_orbit_plane
    b.fetch_elements = fake_elements
    b.fetch_vectors_range = fake_vectors
    b.fetch_point_vectors = fake_point_vectors      # L-297
    b.fetch_solution_tp = fake_solution_tp
    b.fetch_small_body_2xr = fake_2xr
    b.fetch_clock_rows = fake_clock_rows                    # L-541
    b.fetch_path_revised = fake_path_revised                # L-538
    b.fetch_elements_series = fake_elements_series          # L-567
    b.fetch_vectors_series = fake_vectors_series            # L-567
    b.utc_jd_to_tdb_jd = fake_utc_jd_to_tdb_jd
    b.astropy_tdb_minus_utc_s = fake_astropy_tdb_minus_utc_s
    b.astropy_clock_source = fake_astropy_clock_source
    b._NOW_OVERRIDE = FIXED_NOW


def stand_in_drawings(cfg, data_dir):
    """L-421: a small stand-in for each stored drawing the config names,
    in data_dir/drawings/, so a build here never depends on a pull. The
    real dots are the orrery's; what is tested is how they are served."""
    # L-503: and the drawings a room's row names (the belt's cloud).
    names = sorted(b._drawing_names([cfg.get('objects', []), cfg.get('rooms', {})]))
    (data_dir / 'drawings').mkdir(parents=True, exist_ok=True)
    for name in names:
        if (data_dir / 'drawings' / (name + '.json')).exists():
            continue
        # Bytes, not text: write_text() on Windows turns each newline into
        # CRLF, which the builder rightly serves as LF -- and the byte
        # comparison below then failed on Tony's machine only (2026-10-11).
        (data_dir / 'drawings' / (name + '.json')).write_bytes((json.dumps(
            {"schema": 1, "drawing": name, "unit": "au", "dots": 3,
             "x": [1, 2, 3], "y": [4, 5, 6], "z": [7, 8, 9]}) + "\n").encode('ascii'))
    return names



def _tp_cfg(cfg):
    """L-443: no served comet is anchored at perihelion since 2026-10-22
    (Tony's ruling: the comets are anchored at today). The builder keeps
    the perihelion-anchor path, so the tests that hold it use a copy of
    the config in which Encke is anchored at perihelion again."""
    out = json.loads(json.dumps(cfg))
    for o in out['objects']:
        if o['slug'] == 'encke':
            o.setdefault('overrides', {})['comet'] = {'anchor': 'Tp', 'max_distance_au': 100}
    return out

def main():
    install_mocks()
    # A-8 (updated L-114): config lives at data/objects_config.json -- a sibling
    # outside the swap dir, not next to this test in tools/. Fallback kept defensive.
    cfg_path = Path(__file__).resolve().parents[1] / 'data' / 'objects_config.json'
    if not cfg_path.exists():
        cfg_path = Path(__file__).with_name('objects_config.json')
    cfg = b.load_config(str(cfg_path))
    failures = []

    total = [0]

    def check(cond, msg):
        total[0] += 1
        print(("  ok  " if cond else " FAIL ") + msg)
        if not cond:
            failures.append(msg)

    # L-553: --l553-only runs the planted nights alone (each must be red at
    # the base and green after; the whole suite is the gate).
    if '--l553-only' in sys.argv[1:]:
        night_hold_checks(cfg, check)
        print("L-553 planted nights: %d checks, %d failures"
              % (total[0], len(failures)))
        return 1 if failures else 0

    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        drawing_names = sorted(b._drawing_names([cfg['objects'], cfg.get('rooms', {})]))

        # --- first build ---
        rm = b.run_build(cfg, out, mode='first-build', do_commit=False)
        # L-421: each stored drawing the config names is in the served
        # cache, byte for byte, and the run manifest lists it.
        check(bool(drawing_names) and all(
            (out / 'drawings' / (n + '.json')).read_bytes() ==
            (out.parent / 'drawings' / (n + '.json')).read_bytes()
            for n in drawing_names),
            "L-421: every named drawing served byte for byte (%s)"
            % ", ".join(drawing_names))
        check(rm.get('drawings') == {n: 3 for n in drawing_names},
              "L-421: the run manifest lists the drawings served (%r)"
              % rm.get('drawings'))
        check(rm['structural_validation'] == 'pass',
              "first-build structural validation passes (%s)" % rm['structural_validation'])
        check(not rm['guard_warnings'], "clean fakes -> no guard warnings")

        idx = json.load(open(out / 'coverage_index.json'))
        objs = idx['objects']
        # L-256: was a hardcoded 12, stale the moment the Sun landed. The
        # config is the thing being asked for and the index is what came
        # back, so comparing them tests the real invariant and cannot go
        # stale again. All config entries are served, including the
        # features-only frame origin, so there is no exception to carve.
        n_cfg = len(cfg['objects'])
        check(len(objs) == n_cfg,
              "every configured object served (%d of %d)" % (len(objs), n_cfg))
        check(idx['attribution'] == 'Data: JPL/NASA Horizons', "attribution present")
        check('served_window' in idx, "served_window field present")
        # L-541: the index serves the clock and the witness, read from the
        # stand-in JPL, so a room converts its UTC minute once.
        _ck, _wt = idx.get('clock') or {}, idx.get('witness') or {}
        check(_ck.get('tdb_minus_utc_s') == FAKE_CLOCK_S
              and _ck.get('figure_from') == 'jpl'
              and set(_ck.get('minutes_utc_jd') or {}) == {'start', 'at', 'end'}
              and bool((_ck.get('jpl') or {}).get('source'))
              and bool((_ck.get('astropy') or {}).get('source')),
              "L-541: the index serves the clock block, JPL's figure at the "
              "build's minute with both figures' sources (%r)"
              % _ck.get('tdb_minus_utc_s'))
        check(sorted((_wt.get('bodies') or {})) == sorted(b.WITNESS_BODIES)
              and abs((_wt.get('minute_tdb_jd', 0) - _wt.get('minute_utc_jd', 0))
                      * 86400 - FAKE_CLOCK_S) < 1e-3,
              "L-541: the index serves the witness, %s at the build's minute "
              "on JPL's clock" % ' and '.join(sorted(_wt.get('bodies') or {})))

        # schema parity fields present on a planet
        e = objs['earth']
        for f in ('name', 'horizons_id', 'category', 'availability', 'parent',
                  'stored_center', 'canonical_frame', 'trajectory_of', 'osculating',
                  'positions', 'presets', 'features', 'orbit_type', 'as_of_today',
                  'event_link'):
            check(f in e, "earth has parity/addition field '%s'" % f)
        osc = e['osculating']
        for f in ('center', 'epoch_jd', 'a_au', 'e', 'i_deg', 'node_deg',
                  'peri_deg', 'M0_deg', 'source'):
            check(f in osc, "earth.osculating has '%s'" % f)

        # spacecraft: positions present, osculating null
        v = objs['voyager_1']
        check(v['osculating'] is None and v['positions'] is not None,
              "voyager_1: osculating null, positions present")
        check((out / v['positions']['file']).exists(), "voyager_1 position file on disk")
        pf = json.load(open(out / v['positions']['file']))
        check(pf['unit'] == 'km', "position file unit km")
        check(idx.get('serving_base') and
              idx.get('scene_features') == ['asteroid_belt', 'kuiper_belt', 'heliosphere'],
              "B-3: serving_base + scene_features restored for v0.6 parity")
        check('step_hours' in v['positions'], "B-3: positions block carries step_hours")

        # --- L-443 build B part 2: a comet on an open path is a path ---
        paths = [s for s, o in cfg_by_slug(cfg).items() if o.get('open_path')]
        # L-510, 2026-11-05: was a fixed count (14, then 13 when piece C
        # of C/2025 K1 became an orbit by JPL's database e). Since the
        # objects mirror follows a body across e = 1 by itself, a fixed
        # count would turn the night red on the next one, so the config's
        # comets on open paths are compared with the orrery's export, by
        # name.
        export_path = cfg_path.parent / 'objects_export.json'
        exported = sorted(
            s for s, o in (json.load(open(export_path, encoding='utf-8'))
                           .get('objects') or {}).items()
            if o.get('open_path')) if export_path.exists() else None
        check(paths and sorted(paths) == exported,
              "L-443 part 2, L-510: the config serves as open paths exactly "
              "the comets the orrery's export does (%d: %s; export: %s)"
              % (len(paths), ", ".join(sorted(paths)),
                 "not found" if exported is None else ", ".join(exported)))
        bad = [s for s in paths if not (objs.get(s, {}).get('osculating') is None
                                        and objs.get(s, {}).get('positions')
                                        and objs.get(s, {}).get('open_path') is True
                                        and objs.get(s, {}).get('as_of_today'))]
        check(not bad, "L-443 part 2: each comet on an open path is served as a "
              "path -- positions and today's point, no elements, open_path "
              "carried (%s)" % (", ".join(bad) or "all 14"))
        if paths:
            # The comet's own plan's span: the config's, once the mirror has
            # copied the orrery's plan, else the suite's stand-in. FIXED: the
            # stand-in's dates were typed here, so the check failed on Tony's
            # machine the day the real plans arrived (2026-10-26), with the
            # builder right (West's plan runs from 1975).
            span = ((cfg_by_slug(cfg)[paths[0]].get('path') or
                     STAND_IN_COMET_PLAN)['span'])
            raw_w = sorted(b.load_raw_vectors(out, paths[0])['points'])
            span_ok = (raw_w and raw_w[0] >= span['start']
                       and raw_w[-1] <= span['end'] + ' 23:59')
            check(span_ok, "L-443 part 2: %s's path is fetched inside its "
                  "plan's span, %s to %s, nothing extended (%s to %s)"
                  % (paths[0], span['start'], span['end'],
                     raw_w[0] if raw_w else None,
                     raw_w[-1] if raw_w else None))
        probe = dict(cfg_by_slug(cfg)[paths[0]]) if paths else {}
        probe.pop('path', None)
        try:
            b.process_object(Path(tempfile.mkdtemp()), probe, cfg['defaults'],
                             'nightly', {'objects': {}, 'guard_warnings': []},
                             lambda m: None)
            named = False
        except ValueError as exc:
            named = 'no path plan is served for this comet' in str(exc)
        check(named, "L-443 part 2: a comet on an open path with no plan yet is "
              "named, not fetched")

        # --- L-322 Stage D: Earth's pole of date and the frame rows ---
        pod_blk = e.get('pole_of_date')
        check(isinstance(pod_blk, dict) and pod_blk.get('date') == '2026-07-09',
              "earth.pole_of_date served for the build's date (%s)"
              % (pod_blk or {}).get('date'))
        probs = b.pole_block_problems(pod_blk) if pod_blk else ['absent']
        check(probs == [], "earth.pole_of_date passes the #P checker (%s)"
              % (probs or 'no problems'))
        exp_rows = json.load(open(Path(__file__).resolve().parents[1]
                                  / 'data' / 'constants_export.json'))['rows']
        frame_deg = (exp_rows.get('EARTH_OBLIQUITY_J2000_DEG') or {}).get('value')
        want_tilt = (b.tilt_of_date_deg(FAKE_POLE[0], FAKE_POLE[1],
                                        FAKE_ORBIT_PLANE[0], FAKE_ORBIT_PLANE[1],
                                        frame_deg)
                     if isinstance(frame_deg, float) else 'no frame row')
        got_tilt = ((pod_blk or {}).get('tilt') or {}).get('value')
        check(got_tilt is not None and got_tilt == want_tilt,
              "earth tilt of date is the geometry's on the served inputs "
              "(%r deg)" % got_tilt)
        fc = (idx.get('frame_constants') or {}).get('rows', {})
        check(sorted(fc) == ['EARTH_OBLIQUITY_J2000_DEG', 'KM_PER_AU']
              and all(fc[k]['value'] == exp_rows.get(k, {}).get('value') for k in fc),
              "frame_constants serves KM_PER_AU and EARTH_OBLIQUITY_J2000_DEG "
              "from the export (%s)" % ', '.join(sorted(fc)))
        others = [s for s, o in objs.items() if s != 'earth' and 'pole_of_date' in o]
        check(not others, "no other object carries pole_of_date (%s)"
              % (', '.join(others) or 'none'))
        tampered = json.loads(json.dumps(idx))
        try:
            tampered['objects']['earth']['pole_of_date']['tilt']['value'] += 1e-6
        except (KeyError, TypeError):
            said = 'no served tilt to tamper with'
        else:
            try:
                b.assert_structural(tampered, out)
                said = 'no abort'
            except b.ValidationAbort as exc:
                said = str(exc)
        check(said.startswith('#P earth'),
              "#P aborts a build whose served tilt is not its inputs' (%s)"
              % said[:60])

        # as_of_today in km (earth |r| ~ KM_PER_AU, not ~1)
        r_km = math.sqrt(sum(e['as_of_today'][k] ** 2 for k in 'xyz'))
        check(r_km > 1e6, "earth as_of_today is km-scale (|r|=%.3g)" % r_km)

        # comet anchors
        # L-443 (Tony's ruling of 2026-10-22): the comets are anchored at
        # today, like every body, so none is served a perihelion anchor.
        enc = objs['encke']
        check(not enc.get('comet'),
              "encke is anchored at today: no perihelion anchor served")
        check(enc['orbit_type'] == 'elliptical', "encke orbit_type elliptical (e<1)")

        hal = objs['halley']
        check(not hal.get('comet'),
              "halley is anchored at today: no perihelion anchor served")
        check(hal['orbit_type'] == 'elliptical', "halley orbit_type elliptical (e<1)")        

        # pluto/charon barycenter center
        check(objs['pluto']['stored_center'] == 'pluto_barycenter'
              and objs['charon']['stored_center'] == 'pluto_barycenter',
              "pluto/charon centered on pluto_barycenter")

        # raw archive written
        check((out / 'raw' / 'vectors' / 'earth.json').exists(), "raw vectors written")
        check((out / 'raw' / 'elements' / 'earth.jsonl').exists(), "elements JSONL history written")
        run_files = list((out / 'raw' / 'runs').glob('*.json'))
        check(len(run_files) == 1, "run manifest written")

        # --- M1: feature_configs.json assembled from config (manifest v2 sec 4.4) ---
        fc = json.load(open(out / 'feature_configs.json'))
        feats = fc['features']
        check(fc['schema_version'] == b.SCHEMA_VERSION,
              "M1: feature_configs schema_version present")
        check(set(feats) == set(objs), "M1: feature_configs has all 12 object slugs")
        check(all(isinstance(v, dict) for v in feats.values()),
              "M1: every served feature entry is a dict (no lists survive)")
        ef = feats['earth']
        # L-291 (2026-09-07): Earth's entry is in the measured shape. These
        # pins describe what is SERVED; the numbers are read against the
        # orrery store by the live drift run, not re-typed here.
        for grp in ('earth_interior', 'earth_atmosphere', 'earth_exosphere',
                    'earth_orbital_zones', 'earth_geostationary',
                    'earth_magnetosphere', 'van_allen_belts', 'hill_sphere',
                    'orientation'):
            check(grp in ef, "M1: earth serves group '%s'" % grp)
        ibd = ef['van_allen_belts']['inner_belt_distance']
        check(isinstance(ibd, dict) and ibd.get('unit') == 'r_earth'
              and 'orrery_constant' in ibd and 'source' in ibd,
              "M1: earth inner_belt_distance is a measured entry in R_earth with source and pointer")
        check('lower_atmosphere' in ef['earth_atmosphere']
              and 'upper_atmosphere' in ef['earth_atmosphere'],
              "M1: earth earth_atmosphere has lower_atmosphere + upper_atmosphere")
        check('atmosphere_shell' not in ef,
              "M1: the pre-L-291 atmosphere_shell group is gone (no second home)")
        jf = feats['jupiter']
        check('radiation_belts' in jf and 'magnetosphere' not in jf,
              "M1: jupiter has radiation_belts and NOT magnetosphere")
        check(set(jf['ring_system'])
              == {'main_ring', 'halo_ring', 'amalthea_gossamer', 'thebe_gossamer'},
              "M1: jupiter ring_system has all four ring slugs")
        sf = feats['saturn']
        check(set(sf['ring_system'])
              == {'d_ring', 'c_ring', 'b_ring', 'a_ring', 'f_ring', 'g_ring', 'e_ring'},
              "M1: saturn ring_system has all seven ring slugs")
        check(feats['encke'] == {} and feats['halley'] == {},
              "M1: encke/halley present with empty {}")

        # --- M1: _validate_feature_shapes + the derive_served list-guard
        # actually ABORT on malformed input (manifest v2 M1 sec 4.3). These
        # paths were verified manually in the build session; this is the
        # permanent regression coverage that was missing. ---
        ring_bad = False
        try:
            b._validate_feature_shapes(
                'test', {'inner_radius_km': 5000, 'outer_radius_km': 4000})
        except b.ValidationAbort:
            ring_bad = True
        check(ring_bad, "M1: inverted ring (inner >= outer) ABORTS")

        color_bad = False
        try:
            b._validate_feature_shapes('test', {'color': 'blue'})
        except b.ValidationAbort:
            color_bad = True
        check(color_bad, "M1: malformed color string ABORTS")

        colors_bad = False
        try:
            b._validate_feature_shapes(
                'test', {'colors': ['rgb(1, 2, 3)', 'not-a-color']})
        except b.ValidationAbort:
            colors_bad = True
        check(colors_bad, "M1: malformed colors-list entry ABORTS")

        # --- L-238: the shell invariant admits interior shells. This branch
        # had no coverage at all before the relaxation, which is when it is
        # least affordable: a check loosened too far and a check that works
        # print the same green line. The ABORT half is the load-bearing one.
        interior_ok = True
        try:
            b._validate_feature_shapes('test', {'radius_fraction': 0.19151})
        except b.ValidationAbort:
            interior_ok = False
        check(interior_ok,
              "M1/L-238: interior shell (radius_fraction 0.19) PASSES")

        rf_aborts = []
        for bad_rf in (0.0, -0.5):
            aborted = False
            try:
                b._validate_feature_shapes('test', {'radius_fraction': bad_rf})
            except b.ValidationAbort:
                aborted = True
            rf_aborts.append(aborted)
        check(all(rf_aborts),
              "M1/L-238: radius_fraction 0.0 and -0.5 both ABORT")

        with tempfile.TemporaryDirectory() as td_shape:
            list_bad = False
            fake_result = [{
                'obj': {'name': 'Test', 'horizons_id': '0', 'category': 'planet',
                        'availability': 'analytic', 'parent': None,
                        'center_slug': 'sun', 'canonical_frame': 'heliocentric',
                        'features': ['not', 'a', 'dict']},
                'slug': 'test', 'osc_block': None, 'positions': None,
                'orbit_type': 'elliptical', 'as_of_today': None, 'comet': None,
            }]
            try:
                b.derive_served(Path(td_shape), fake_result, {})
            except b.ValidationAbort:
                list_bad = True
            check(list_bad,
                  "M1: a surviving features list (post-migration) ABORTS in derive_served")

        # --- M2: trust measurement + served_window (manifest v2 sec 5) ---
        for slug2, block2 in objs.items():
            tr = block2.get('trust')
            check(tr is not None, "M2: %s serves a trust block" % slug2)
            if block2.get('category') == 'spacecraft' or block2.get('open_path'):
                # L-443 build B: every spacecraft, not only Voyager 1; and
                # (part 2) every comet on an open path.
                check(tr.get('method') == 'fetched_positions',
                      "M2: %s trust method == fetched_positions" % slug2)
                check(tr.get('window') is None,
                      "M2: %s trust window is null" % slug2)
            elif block2.get('category') == b.POINT_CATEGORY:
                # L-297: a Lagrange point has no elements to test; it is
                # served JPL's own positions, and serves no window.
                check(tr.get('method') == 'served_positions'
                      and tr.get('window') is None,
                      "M2/L-297: %s (Lagrange point) trust method == "
                      "served_positions, window null" % slug2)
            elif block2.get('canonical_frame') == b.FEATURES_ONLY_FRAME:
                # L-256: a frame origin has no orbit because it IS the
                # centre, so features_only_result() serves 'not_applicable'
                # with a null window by design. Keyed on the frame rather
                # than on the slug 'sun', so this holds for any future
                # frame origin. Asserted rather than skipped: an origin
                # that acquired a real trust window is a defect and this
                # is the only place that would see it.
                check(tr.get('method') == 'not_applicable',
                      "M2/L-256: %s (frame origin) trust method == "
                      "not_applicable" % slug2)
                check(tr.get('window') is None and tr.get('window_days') is None,
                      "M2/L-256: %s (frame origin) serves no trust window"
                      % slug2)
            else:
                check(tr.get('method') == 'two_body_rate_v1',
                      "M2: %s trust method == two_body_rate_v1" % slug2)
                check(isinstance(tr.get('window_days'), float) and tr['window_days'] > 0,
                      "M2: %s has a finite positive window_days" % slug2)

        sw = idx.get('served_window')
        check(sw is not None, "M2: top-level served_window is non-null")
        as_of_jd = b._dt_to_jd(FIXED_NOW)
        check(bool(sw) and sw['start_jd'] < as_of_jd < sw['end_jd'],
              "M2: served_window brackets as_of (start < as_of < end)")

        # FLAG-6 determinism: the mocked error rate is ~0 for every category
        # (Option B's dedicated Kepler-consistent check-vector branch), so
        # window_days == that category's cap, exactly, per sec 5.6.
        def _mock_period_days(horizons_id):
            a_mock, _e_mock = ELEMS[horizons_id]
            n_mock = math.degrees(_MOCK_K_GAUSS / (a_mock ** 1.5))
            return 360.0 / n_mock

        earth_p = _mock_period_days('399')
        check(abs(objs['earth']['trust']['window_days'] - earth_p) < 1e-6,
              "M2: earth's window == its period cap (planet, cap=P)")
        moon_p = _mock_period_days('301')
        check(abs(objs['moon']['trust']['window_days'] - moon_p / 8.0) < 1e-9,
              "M2: moon's window == P/8 (moon cap)")
        halley_p = _mock_period_days('90000030')
        check(abs(objs['halley']['trust']['window_days'] - halley_p / 2.0) < 1e-6,
              "M2: halley's window == P/2 (comet cap)")

        # L-149: served_window must be controlled by a heliocentric
        # participant's window, never by pluto's (canonical_frame ==
        # barycenter-relative, excluded). Uses each object's OWN reported
        # window_days -- no hand-derived expectation to get wrong.
        # L-363: was a hand-typed tuple of six slugs, stale the moment a
        # seventh heliocentric body was added. The builder decides who
        # participates by canonical_frame, so the test reads the same field.
        helio_slugs = tuple(o['slug'] for o in cfg['objects']
                            if o.get('canonical_frame') == 'heliocentric')
        check(len(helio_slugs) >= 6,
              "L-363: the heliocentric participants are read from the config "
              "(%d: %s)" % (len(helio_slugs), ", ".join(helio_slugs)))
        expected_min = min(objs[s]['trust']['window_days'] for s in helio_slugs)
        sw_half = (sw['end_jd'] - sw['start_jd']) / 2.0
        check(abs(sw_half - expected_min) < 1e-6,
              "L-149: served_window half-width == min of heliocentric participants")
        check(objs['pluto']['trust']['window_days'] < expected_min,
              "L-149: pluto's own window is smaller than the controlling one (sanity -- "
              "proves the exclusion is doing real work, not vacuously true)")

        # --- M2 failure path: a check-vector fetch failure nulls that
        # object's trust and the global served_window (FLAG-3, EXERCISED
        # through the real dispatch, not just asserted from the design) ---
        with tempfile.TemporaryDirectory() as td_m2fail:
            out_m2fail = Path(td_m2fail) / 'data' / 'solar-system'
            _fv_current = b.fetch_vectors_range

            def flaky_vectors(hid, idt, ctr, start_dt, stop_dt, step='1d',
                              hkwargs=None, epoch_jds=None):
                if epoch_jds is not None and hid == '599':      # jupiter check-vector only
                    raise RuntimeError("simulated check-vector outage")
                return _fv_current(hid, idt, ctr, start_dt, stop_dt, step,
                                   hkwargs, epoch_jds=epoch_jds)

            b.fetch_vectors_range = flaky_vectors
            try:
                b.run_build(cfg, out_m2fail, mode='first-build', do_commit=False)
            finally:
                b.fetch_vectors_range = _fv_current
            idx_fail = json.load(open(out_m2fail / 'coverage_index.json'))
            # L-525 (Tony, 2026-11-11: "Hold the bad data and report,
            # then continue."): until then this failure nulled the WHOLE
            # site's window (FLAG-3). Now the body is held; on a first
            # build there is no good build to hold it at, so it is not
            # served, and named; the site keeps the window of the bodies
            # that passed.
            held_fail = [h for h in (idx_fail.get('holds') or {}).get('held', [])
                         if h.get('slug') == 'jupiter']
            check('jupiter' not in idx_fail['objects'] and bool(held_fail)
                  and held_fail[0].get('kind') == 'untested',
                  "L-525: forced check-vector failure on a first build -> jupiter "
                  "held with no good build, not served, and named")
            check(idx_fail['served_window'] is not None,
                  "L-525: forced check-vector failure -> served_window STAYS "
                  "non-null (was null under FLAG-3)")

        # L-149: the same failure-injection pattern, aimed at pluto instead
        # of jupiter. Before the fix this would ALSO have nulled
        # served_window (pluto counted as a participant); after the fix it
        # must not, since pluto is excluded (canonical_frame ==
        # barycenter-relative). This is the test that would have caught
        # tonight's live-Horizons finding before it ever needed live Horizons.
        with tempfile.TemporaryDirectory() as td_l149:
            out_l149 = Path(td_l149) / 'data' / 'solar-system'
            _fv_current2 = b.fetch_vectors_range

            def flaky_pluto_vectors(hid, idt, ctr, start_dt, stop_dt, step='1d',
                                     hkwargs=None, epoch_jds=None):
                if epoch_jds is not None and hid == '999':      # pluto check-vector only
                    raise RuntimeError("simulated check-vector outage")
                return _fv_current2(hid, idt, ctr, start_dt, stop_dt, step,
                                     hkwargs, epoch_jds=epoch_jds)

            b.fetch_vectors_range = flaky_pluto_vectors
            try:
                b.run_build(cfg, out_l149, mode='first-build', do_commit=False)
            finally:
                b.fetch_vectors_range = _fv_current2
            idx_l149 = json.load(open(out_l149 / 'coverage_index.json'))
            # L-553 moved this pin on purpose: a test JPL did not answer
            # now holds Pluto too ("a moon is not held" is for a test that
            # ran over the limit); on a first build there is no good build
            # to hold at, so it is not served, and named (L-525's rule).
            # Before L-553 it was served with a null window, 'error' in its
            # trust, which no box could print a distance from.
            pl_named = [h for h in (idx_l149.get('holds') or {}).get('held', [])
                        if h.get('slug') == 'pluto']
            check('pluto' not in idx_l149['objects'] and pl_named
                  and pl_named[0].get('served') is False
                  and 'accuracy test' in pl_named[0].get('why', ''),
                  "L-149, moved by L-553: forced pluto check-vector failure -> "
                  "pluto HELD, not served, named (%s)"
                  % (pl_named[0].get('line') if pl_named else 'not named'))
            check(idx_l149['served_window'] is not None,
                  "L-149: forced pluto check-vector failure -> served_window STAYS non-null "
                  "(pluto excluded from participation, so its failure can't gate the site)")
        # --- L-173/Option 3: swap raises partway through (the 2026-07-24
        # failure mode) -> no commit attempted, no crash, clean ABORT record.
        # This is the test that would have caught that incident before it
        # ever needed a human to notice a mass deletion in git. ---
        with tempfile.TemporaryDirectory() as td_swapfail:
            out_swapfail = Path(td_swapfail) / 'data' / 'solar-system'
            _swap_current = b.atomic_swap_dir

            def raising_swap(staging, live, run_id=None, attempts=None):
                raise OSError("simulated: file lock during promotion (e.g. OneDrive)")

            b.atomic_swap_dir = raising_swap
            try:
                rm_swapfail = b.run_build(cfg, out_swapfail, mode='first-build', do_commit=True)
            finally:
                b.atomic_swap_dir = _swap_current
            check(rm_swapfail['structural_validation'].startswith('fail: swap raised'),
                  "L-173: swap raising is caught, not propagated as an uncaught exception")
            check(rm_swapfail['committed'] is False,
                  "L-173: swap failure -> commit never attempted (committed stays False)")
            check(not out_swapfail.exists(),
                  "L-173: swap failure leaves out_dir exactly as atomic_swap_dir left it -- "
                  "missing, not half-written -- so next run's recover_incomplete_swap() "
                  "restores cleanly from .prev, not from a hand-patched state")

        # --- L-173/Option 3: swap call itself doesn't raise, but what's
        # actually sitting at out_dir afterward doesn't match this run's
        # build (defense in depth beyond the try/except above) ---
        with tempfile.TemporaryDirectory() as td_mismatch:
            out_mismatch = Path(td_mismatch) / 'data' / 'solar-system'
            _swap_current2 = b.atomic_swap_dir

            def swap_then_corrupt(staging, live, run_id=None, attempts=None):
                _swap_current2(staging, live, run_id, attempts)  # real promotion
                stale = json.load(open(live / 'coverage_index.json'))
                stale['generated'] = '2000-01-01T00:00:00+00:00'  # pretend it's old
                json.dump(stale, open(live / 'coverage_index.json', 'w'))

            b.atomic_swap_dir = swap_then_corrupt
            try:
                rm_mismatch = b.run_build(cfg, out_mismatch, mode='first-build', do_commit=True)
            finally:
                b.atomic_swap_dir = _swap_current2
            check(rm_mismatch['structural_validation'].startswith('fail: post-swap verification'),
                  "L-173: post-swap content mismatch caught even though the swap call itself "
                  "did not raise")
            check(rm_mismatch['committed'] is False,
                  "L-173: post-swap mismatch -> commit never attempted")
            check(out_mismatch.exists() and (out_mismatch / 'coverage_index.json').exists(),
                  "L-173: unlike the raised-exception case, the (bad) promoted data is left in "
                  "place here, not deleted -- verify_promoted_data only refuses to commit it")

        # --- L-216: the swap's renames are retried, a swap that still
        # cannot finish puts the previous generation back, and every run
        # that reaches the swap leaves a line in a TRACKED file outside the
        # generation. The lock cannot be produced in a sandbox, so os.replace
        # is simulated through the builder's own _rename seam -- the same
        # name the real build path goes through. ---
        import hashlib as _hashlib
        import io as _io
        import contextlib as _contextlib
        # The maintenance run's swap line is checked here too, so the two
        # accounts of one swap -- the builder's and the log read back -- are
        # held to agreeing.
        sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
        import gallery_maintenance_run as _gmr

        def _refuse(real, when):
            """A stand-in for os.replace that refuses the renames `when`
            says to refuse and otherwise does the real thing."""
            def _r(src, dst):
                if when(Path(src), Path(dst)):
                    raise OSError(13, "simulated: Access is denied")
                return real(src, dst)
            return _r

        def _to_live_from_staging(src, dst):
            return dst.name == 'solar-system' and src.name.startswith('.staging_')

        def _any_to_live(src, dst):
            return dst.name == 'solar-system'

        def _log_rows(out):
            # Absent is a RESULT, not a crash. A missing log has to fail a
            # named check; an exception here would kill the suite and hide
            # every check after it.
            path = out.parent / b.SWAP_LOG_NAME
            if not path.exists():
                return []
            return [r for r in path.read_text().splitlines() if r.strip()]

        def _last_log(out):
            rows = _log_rows(out)
            return json.loads(rows[-1]) if rows else None

        def _tree_fp(root):
            h = _hashlib.md5()
            for p in sorted(Path(root).rglob('*')):
                if p.is_file():
                    h.update(str(p.relative_to(root)).encode())
                    h.update(p.read_bytes())
            return h.hexdigest()

        _real_rename = b._rename
        _real_waits = b.SWAP_RENAME_WAITS
        # Zero the waits so the suite stays fast. What is under test is the
        # attempt count and the outcome, not the clock.
        b.SWAP_RENAME_WAITS = (0.0, 0.0, 0.0, 0.0, 0.0)

        try:
            # 1. refused twice, then allowed.
            with tempfile.TemporaryDirectory() as td_retry:
                out_retry = Path(td_retry) / 'data' / 'solar-system'
                out_retry.mkdir(parents=True)
                state = {'n': 0}

                def _twice(src, dst):
                    if _to_live_from_staging(src, dst):
                        state['n'] += 1
                        return state['n'] <= 2
                    return False

                b._rename = _refuse(_real_rename, _twice)
                said_retry = _io.StringIO()
                try:
                    with _contextlib.redirect_stdout(said_retry):
                        rm_retry = b.run_build(cfg, out_retry,
                                               mode='first-build',
                                               do_commit=False)
                finally:
                    b._rename = _real_rename
                check(rm_retry['structural_validation'] == 'pass',
                      "L-216: a rename refused twice then allowed -> the run "
                      "still passes")
                check((out_retry / 'coverage_index.json').exists(),
                      "L-216: the NEW generation is live after the retry")
                rows = _log_rows(out_retry)
                check(len(rows) == 1,
                      "L-216: the run left exactly ONE line in the tracked "
                      "swap log (found %d)" % len(rows))
                row = _last_log(out_retry)
                check(row and row['outcome'] == 'ok',
                      "L-216: the swap log says ok")
                check(row and row['attempts'].get('staging_to_live') == 3,
                      "L-216: the swap log says 3 attempts -- a line with more "
                      "than one attempt and outcome ok is a failure this build "
                      "absorbed (%r)"
                      % (row and row['attempts'].get('staging_to_live')))
                check("[SWAP] the new cache is in place after a refused "
                      "rename: staging_to_live took 3 tries"
                      in said_retry.getvalue(),
                      "L-216: the builder SAYS a refusal was absorbed, and on "
                      "which rename, on the screen the build ran from")
                note = _gmr.swap_log_note(td_retry)
                check("staging_to_live took 3 attempts" in note
                      and "absorbed" in note,
                      "L-216: the maintenance run reads the same thing back "
                      "from the log (%r)" % note)

            # 2. staging -> live refused every time; the roll-back allowed.
            with tempfile.TemporaryDirectory() as td_roll:
                out_roll = Path(td_roll) / 'data' / 'solar-system'
                out_roll.mkdir(parents=True)
                b.run_build(cfg, out_roll, mode='first-build', do_commit=False)
                before_fp = _tree_fp(out_roll)
                b._rename = _refuse(_real_rename, _to_live_from_staging)
                try:
                    rm_roll = b.run_build(cfg, out_roll, mode='nightly',
                                          do_commit=True)
                finally:
                    b._rename = _real_rename
                check(out_roll.exists() and _tree_fp(out_roll) == before_fp,
                      "L-216: the swap fails -> the OLD generation is live "
                      "again, byte for byte")
                check(not (out_roll.parent / 'solar-system.prev').exists(),
                      "L-216: the roll-back consumed .prev rather than leaving "
                      "a second copy behind")
                kept = list(out_roll.parent.glob('.staging_*'))
                check(len(kept) == 1,
                      "L-216: the new generation is KEPT at its staging path")
                check(rm_roll['committed'] is False,
                      "L-216: a rolled-back run never commits")
                row = _last_log(out_roll)
                check(row and row['outcome'] == 'rolled_back',
                      "L-216: the swap log says rolled_back (%r)"
                      % (row and row['outcome']))
                check(row and row['attempts'].get('staging_to_live')
                      == b.SWAP_RENAME_ATTEMPTS,
                      "L-216: the log records every attempt that was made")

            # 3. refused every time on both the swap and the roll-back.
            with tempfile.TemporaryDirectory() as td_dead:
                out_dead = Path(td_dead) / 'data' / 'solar-system'
                out_dead.mkdir(parents=True)
                b.run_build(cfg, out_dead, mode='first-build', do_commit=False)
                b._rename = _refuse(_real_rename, _any_to_live)
                said = _io.StringIO()
                try:
                    with _contextlib.redirect_stdout(said):
                        rm_dead = b.run_build(cfg, out_dead, mode='nightly',
                                              do_commit=True)
                finally:
                    b._rename = _real_rename
                spoken = said.getvalue()
                check(not out_dead.exists(),
                      "L-216: both refused -> the live directory is missing")
                check((out_dead.parent / 'solar-system.prev').exists(),
                      "L-216: the previous generation is still on disk in .prev")
                check("DO NOT COMMIT THAT" in spoken,
                      "L-216: the plain-words block is printed, and it says not "
                      "to commit the deletions")
                check("discard the changes" in spoken
                      and "rename" in spoken,
                      "L-216: it names BOTH hand recoveries -- discard and "
                      "re-run, or rename the staging folder")
                check("self-heal" not in spoken,
                      "L-216: it never says 'will self-heal' without saying "
                      "what Tony does")
                row = _last_log(out_dead)
                check(row and row['outcome'] == 'failed',
                      "L-216: the swap log says failed (%r)"
                      % (row and row['outcome']))
                check(rm_dead['committed'] is False,
                      "L-216: a failed swap never commits")

            # 4. a dry run writes nothing to the log.
            with tempfile.TemporaryDirectory() as td_dry:
                out_dry = Path(td_dry) / 'data' / 'solar-system'
                out_dry.mkdir(parents=True)
                said_first = _io.StringIO()
                with _contextlib.redirect_stdout(said_first):
                    b.run_build(cfg, out_dry, mode='first-build',
                                do_commit=False)
                check("every rename worked on the first try"
                      in said_first.getvalue(),
                      "L-216: a clean swap says so too -- success carries "
                      "evidence instead of silence")
                check("succeeded first time" in _gmr.swap_log_note(td_dry),
                      "L-216: and the maintenance run agrees, reading the log")
                before_rows = _log_rows(out_dry)
                check(len(before_rows) == 1,
                      "L-216: the first build wrote a swap log line to "
                      "compare the dry run against (found %d)"
                      % len(before_rows))
                b.run_build(cfg, out_dry, mode='nightly', only_slug='earth',
                            dry_run=True)
                check(_log_rows(out_dry) == before_rows,
                      "L-216: a dry run leaves the swap log untouched")
        finally:
            b._rename = _real_rename
            b.SWAP_RENAME_WAITS = _real_waits

        # The maintenance run's swap line reads EVERY rename. At L-216's
        # first cut it read only staging -> live, so a refusal the retry
        # absorbed on the .prev cleanup -- the rename the lock catches most
        # -- would have printed "succeeded first time".
        with tempfile.TemporaryDirectory() as td_note:
            (Path(td_note) / 'data').mkdir()
            (Path(td_note) / 'data' / b.SWAP_LOG_NAME).write_text(
                json.dumps({'run_id': 'x', 'time': 't', 'mode': 'nightly',
                            'reached': 'staging_to_live', 'outcome': 'ok',
                            'error': None,
                            'attempts': {'live_to_prev': 3,
                                         'staging_to_live': 1}}) + '\n')
            note = _gmr.swap_log_note(td_note)
            check("first time" not in note
                  and "live_to_prev took 3 attempts" in note,
                  "L-216: a refusal absorbed on an EARLIER rename is reported, "
                  "not read as 'succeeded first time' (%r)" % note)

        # 5. the sibling report sees folders the builder did not make. Before
        # L-216 it globbed only builder-made names, so four OneDrive conflict
        # copies sitting beside the cache printed as "no sibling directories".
        sys.path.insert(0, str(Path(__file__).resolve().parents[1]
                               / 'documentation'))
        import check_cache_siblings as ccs

        with tempfile.TemporaryDirectory() as td_sib:
            data_sib = Path(td_sib) / 'data'
            for name in ('solar-system', 'solar-system (1)',
                         '123-solar-system', 'solar-system.prev',
                         'solar-system.quarantine_20260901T120000Z',
                         'drawings', 'drawings (1)'):
                (data_sib / name).mkdir(parents=True)
            found = ccs.classify(data_sib)
            # L-421: data/drawings/ is known by its exact name; a conflict
            # copy of it is still a stray.
            check(found['known'] == ['drawings'] and
                  'drawings (1)' in found['foreign'],
                  "L-421: data/drawings/ is a known folder, its conflict copy "
                  "a stray (%r, %r)" % (found['known'], found['foreign']))
            found['foreign'].remove('drawings (1)')
            check(found['foreign'] == ['123-solar-system', 'solar-system (1)'],
                  "L-216: the sibling report NAMES the folders the builder did "
                  "not make (%r)" % (found['foreign'],))
            check(found['builder']
                  == ['solar-system.quarantine_20260901T120000Z'],
                  "L-216: a builder-made sibling is still classed as the "
                  "builder's")
            check(found['live'] is not None and found['prev'] is not None,
                  "L-216: the live cache and .prev are not reported as strays")

        # --- nightly re-run: shrink gate must pass, frozen dates stable ---
        earth_before = json.load(open(out / 'raw' / 'vectors' / 'earth.json'))['points']
        old_date = sorted(earth_before)[0]
        old_pt = earth_before[old_date]
        # L-510 (2026-11-05): an orbit body left with a saved position
        # a year ahead, and an old plan's stamp, as piece C of C/2025 K1
        # was. The nightly drops both and names it; without that the
        # planted point is taken as today's and #T stops the re-run.
        _hb_path = out / 'raw' / 'vectors' / 'hale_bopp.json'
        _hb = json.load(open(_hb_path))
        _hb_last = _hb['points'][sorted(_hb['points'])[-1]]
        _hb['points']['2099-01-01'] = dict(_hb_last, jd=_hb_last['jd'] + 365.0)
        _hb['plan_made'] = '2026-10-26'
        json.dump(_hb, open(_hb_path, 'w'))
        _said_449 = io.StringIO()
        with contextlib.redirect_stdout(_said_449):
            rm2 = b.run_build(cfg, out, mode='nightly', do_commit=False)
        sys.stdout.write(_said_449.getvalue())
        check(rm2['structural_validation'] == 'pass', "nightly structural validation passes")
        earth_after = json.load(open(out / 'raw' / 'vectors' / 'earth.json'))['points']
        check(len(earth_after) >= len(earth_before), "nightly did not shrink earth")
        check(earth_after.get(old_date) == old_pt, "frozen past point unchanged byte-for-byte")
        _hb_after = json.load(open(_hb_path))
        check('2099-01-01' not in _hb_after['points']
              and 'plan_made' not in _hb_after,
              "L-510: an orbit body's saved position after today, and its "
              "old plan's stamp, are dropped (hale_bopp, planted)")
        check("hale_bopp: drawn as an orbit, not a path; 1 saved position(s) "
              "after today dropped" in _said_449.getvalue(),
              "L-510: the drop is named (hale_bopp)")

        # L-449 (2026-10-17): the run records. The builder says what its
        # copy carried, and the Daily Run's comparison, run here on this
        # real build's two folders, passes on nothing lost and stops on
        # a planted loss, naming the record and its copy's path.
        prev449 = out.parent / (out.name + '.prev')
        old_runs = prev449 / 'raw' / 'runs'
        new_runs = out / 'raw' / 'runs'
        n_old = len(list(old_runs.glob('*.json')))
        runs_said = [l for l in _said_449.getvalue().splitlines()
                     if l.startswith('[RUNS]')]
        check(n_old > 0 and len(runs_said) == 2 and
              all(('%d run record' % n_old) in l for l in runs_said),
              "L-449: the builder printed what its copy carried (%s)"
              % " | ".join(runs_said))
        r449 = dr.compare_run_records(str(new_runs), str(old_runs))
        check(r449['status'] == 'ok' and not r449['lost'] and
              r449['old_count'] == n_old and not dr.records_result(r449)[1],
              "L-449: a good build loses no record and does not stop (%s)"
              % dr.report_run_records(r449)[0])
        planted = old_runs / '20260101T000000Z.json'
        planted.write_bytes(b'{}\n')
        r449 = dr.compare_run_records(str(new_runs), str(old_runs))
        said449 = "\n".join(dr.report_run_records(r449))
        check(r449['status'] == 'lost' and
              r449['lost'] == ['20260101T000000Z.json'] and
              str(planted) in said449 and dr.records_result(r449)[1],
              "L-449: a planted loss STOPS the Daily Run, naming the record "
              "and its copy (%s)" % r449['lost'])
        planted.unlink()
        r449 = dr.compare_run_records(str(new_runs),
                                      str(prev449 / 'raw' / 'no_such'))
        check(r449['status'] == 'cannot' and 'no_such' in r449['reason'] and
              not dr.records_result(r449)[0].startswith('ok'),
              "L-449: a missing folder says it could not compare, never ok")

    # --- Guard v2 MONITOR unit checks (warn + keep, never reject) ---
    charon_a, charon_e = ELEMS['901']
    clean = {'2026-07-01': {'jd': 1.0, 'x': charon_a, 'y': 0, 'z': 0}}
    w_clean = b.guard_monitor('charon', 'moon', clean, charon_a, charon_e, 2.0, None)
    check(not w_clean, "guard: clean charon point -> no warning")

    contaminated = dict(clean)
    contaminated['2026-07-02'] = {'jd': 2.0, 'x': 35.7, 'y': 0, 'z': 0}  # heliocentric leak
    w_bad = b.guard_monitor('charon', 'moon', contaminated, charon_a, charon_e, 2.0, None)
    check(len(w_bad) == 1, "guard: 35.7 AU point -> exactly one warning")
    check(w_bad and w_bad[0]['severity'] == 'likely-contamination',
          "guard: outer-bound trip tagged likely-contamination")
    check(len(contaminated) == 2, "guard KEPT the point (monitor, not reject)")

    # spacecraft sanity path
    w_sc = b.guard_monitor('voyager_1', 'spacecraft',
                           {'d': {'jd': 1.0, 'x': 1500.0, 'y': 0, 'z': 0}}, None, None, 2.0, None)
    check(len(w_sc) == 1, "guard: spacecraft |r|>1,000 AU -> sanity warning")
    w_sc2 = b.guard_monitor('voyager_1', 'spacecraft',
                            {'d': {'jd': 1.0, 'x': 450.0, 'y': 0, 'z': 0}}, None, None, 2.0, None)
    check(not w_sc2, "L-443 build B: a spacecraft at 450 AU (the Voyagers by "
                     "2100, in JPL's data) is no sanity warning")

    # --- A-1/N1: a crash mid whole-generation swap must not lose the archive ---
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / 'data').mkdir(parents=True)
        out = Path(td) / 'data' / 'solar-system'
        b.run_build(cfg, out, mode='first-build', do_commit=False)
        prev = out.parent / (out.name + '.prev')
        full = sum(len(json.load(open(p)).get('points', {}))
                   for p in (out / 'raw' / 'vectors').glob('*.json'))
        os.replace(out, prev)   # N1: crash after live->.prev, before staging->live (whole dir)
        rm = b.run_build(cfg, out, mode='nightly', do_commit=False)
        check(out.exists(), "A-1/N1: nightly recovered the whole generation from .prev after a crash")
        recovered = sum(len(json.load(open(p)).get('points', {}))
                        for p in (out / 'raw' / 'vectors').glob('*.json'))
        check(recovered >= full, "A-1: archive not thinned by recovery (%d >= %d)" % (recovered, full))
        check(rm['structural_validation'] == 'pass', "A-1: recovered nightly validates")
        shutil.rmtree(out)                                  # true unrecovered loss
        p2 = out.parent / (out.name + '.prev')
        if p2.exists():
            shutil.rmtree(p2)
        rm2 = b.run_build(cfg, out, mode='nightly', do_commit=False)
        check(str(rm2['structural_validation']).startswith('fail'),
              "A-1: nightly with no generation ABORTS instead of committing thin")

    # --- A-2: main() exit code reflects structural pass/fail ---
    _orig = b.run_build
    try:
        b.run_build = lambda *a, **k: {'structural_validation': 'fail: induced'}
        rc_fail = b.main(['--nightly', '--config', str(cfg_path)])
        b.run_build = lambda *a, **k: {'structural_validation': 'pass'}
        rc_ok = b.main(['--nightly', '--config', str(cfg_path)])
    finally:
        b.run_build = _orig
    check(rc_fail == 1, "A-2: main() exits nonzero on structural abort")
    check(rc_ok == 0, "A-2: main() exits 0 on pass")

    # --- L-216: main() prints the next steps after a good HAND run, the
    # maintenance run first, and stays quiet everywhere else ---
    import io as _io_steps
    import contextlib as _ctx_steps

    def _main_says(result, argv):
        said = _io_steps.StringIO()
        saved = b.run_build
        try:
            b.run_build = lambda *a, **k: dict(result)
            with _ctx_steps.redirect_stdout(said):
                b.main(argv + ['--config', str(cfg_path)])
        finally:
            b.run_build = saved
        return said.getvalue()

    good = _main_says({'structural_validation': 'pass'}, ['--nightly'])
    check("WHAT TO DO NEXT" in good,
          "L-216: a good hand run ends by printing its next steps")
    at_maint = good.find("python gallery_maintenance_run.py\n")
    at_commit = good.find("Commit and push")
    check(0 <= at_maint < at_commit,
          "L-216: the maintenance run comes BEFORE the commit in those steps "
          "(maintenance at %d, commit at %d)" % (at_maint, at_commit))
    check("--live" in good[at_commit:],
          "L-216: the live check comes AFTER the push")
    check("WHAT TO DO NEXT" not in _main_says(
              {'structural_validation': 'fail: induced'}, ['--nightly']),
          "L-216: a failed run does NOT print the next steps -- a failure "
          "prints its own advice")
    check("WHAT TO DO NEXT" not in _main_says(
              {'structural_validation': 'pass'}, ['--dry-run']),
          "L-216: a dry run does NOT print them -- it changed nothing")
    check("WHAT TO DO NEXT" not in _main_says(
              {'structural_validation': 'pass'}, ['--nightly', '--commit']),
          "L-216: a --commit run does NOT print them -- it has already "
          "committed, so 'before you commit' would be wrong")

    # --- A-4: id_type normalization (majorbody/id -> None) ---
    check(b._norm_id_type('majorbody') is None and b._norm_id_type('id') is None,
          "A-4: majorbody/id -> None")
    check(b._norm_id_type('smallbody') == 'smallbody' and b._norm_id_type(None) is None,
          "A-4: smallbody/None pass through unchanged")

    # --- Douglas-Peucker: drop straight runs, keep bends ---
    straight = {"2020-01-%02d" % (i + 1): {'jd': float(i), 'x': float(i), 'y': 0.0, 'z': 0.0}
                for i in range(9)}
    check(len(b.douglas_peucker(straight, 0.01)) == 2, "DP: straight line -> 2 endpoints")
    bent = dict(straight)
    bent["2020-01-05"] = {'jd': 4.0, 'x': 4.0, 'y': 5.0, 'z': 0.0}   # off-line spike
    dp2 = b.douglas_peucker(bent, 0.01)
    check("2020-01-05" in dp2 and len(dp2) >= 3, "DP: keeps the bend")

    # --- A-3: a failed fetch serves last-good conic with as_of_today NULLED ---
    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'; out.mkdir(parents=True)
        b.run_build(cfg, out, mode='first-build', do_commit=False)   # seeds elements history
        _oe = b.fetch_elements
        def failing_elements(hid, *a, **k):
            if hid == '606':   # Titan
                raise RuntimeError("simulated Horizons outage")
            return _oe(hid, *a, **k)
        b.fetch_elements = failing_elements
        try:
            rm = b.run_build(cfg, out, mode='nightly', do_commit=False)
        finally:
            b.fetch_elements = _oe
        idx = json.load(open(out / 'coverage_index.json'))
        t = idx['objects'].get('titan')
        check(t is not None, "A-3: failed Titan still SERVED (not vanished)")
        check(t and t['osculating'] is not None, "A-3: Titan conic served from last-good")
        check(t and t['as_of_today'] is None, "A-3: Titan as_of_today NULLED (no stale marker)")
        check(rm['structural_validation'] == 'pass', "A-3: run validates with a stale object")

    # --- L-322 Stage D: a pole that cannot be fetched never stops a build ---
    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'; out.mkdir(parents=True)
        _fp = b.fetch_pole_radec
        def failing_pole(jd):
            raise RuntimeError("simulated Horizons outage")
        b.fetch_pole_radec = failing_pole
        try:
            rm = b.run_build(cfg, out, mode='first-build', do_commit=False)
        finally:
            b.fetch_pole_radec = _fp
        idx = json.load(open(out / 'coverage_index.json'))
        ea = idx['objects'].get('earth') or {}
        check(rm['structural_validation'] == 'pass',
              "pole fetch fails: the build still validates (%s)"
              % rm['structural_validation'])
        check('pole_of_date' in ea and ea['pole_of_date'] is None
              and ea.get('osculating') is not None,
              "pole fetch fails: Earth served, orbit kept, pole_of_date null")
        said = (rm.get('pole_of_date') or {}).get('earth')
        check(said == 'not served (fetch failed)',
              "pole fetch fails: the run manifest says so (%s)" % said)

    # --- N4/#B3: served km must equal raw AU x KM_PER_AU (convert/serialize) ---
    with tempfile.TemporaryDirectory() as td:
        st = Path(td) / 'stg'; (st / 'raw' / 'vectors').mkdir(parents=True)
        tjd = b._dt_to_jd(FIXED_NOW)
        json.dump({'points': {'2026-07-09': {'jd': tjd, 'x': 1.0, 'y': 0.0, 'z': 0.0}}},
                  open(st / 'raw' / 'vectors' / 'x.json', 'w'))
        def mk(xkm):
            return {'generated': FIXED_NOW.isoformat(),
                    'objects': {'x': {'category': 'planet', 'stored_center': 'sun',
                                      'canonical_frame': 'heliocentric',
                                      'osculating': {'center': 'sun'}, 'positions': None,
                                      'as_of_today': {'t': tjd, 'x': xkm, 'y': 0.0, 'z': 0.0}}}}
        try:
            b.assert_structural(mk(1.0 * b.KM_PER_AU), st); ok_b3 = True
        except b.ValidationAbort:
            ok_b3 = False
        check(ok_b3, "N4/#B3: correct km conversion passes")
        raised = False
        try:
            b.assert_structural(mk(1.0), st)
        except b.ValidationAbort as e:
            raised = '#B3' in str(e)
        check(raised, "N4/#B3: un-converted (AU-valued) served point ABORTS")

    # --- N3: dropping a previously-served object ABORTS ---
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / 'data').mkdir(parents=True)
        out = Path(td) / 'data' / 'solar-system'
        b.run_build(cfg, out, mode='first-build', do_commit=False)
        reduced = dict(cfg); reduced['objects'] = [o for o in cfg['objects'] if o['slug'] != 'titan']
        rmn = b.run_build(reduced, out, mode='nightly', do_commit=False)
        check(str(rmn['structural_validation']).startswith('fail: N3') and 'titan' in str(rmn['structural_validation']),
              "N3: dropping a served object (titan) ABORTS the publication")

    # --- N5: an operational solution-TP failure serves last-good, not today-anchor ---
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / 'data').mkdir(parents=True)
        out = Path(td) / 'data' / 'solar-system'
        tcfg = _tp_cfg(cfg)
        b.run_build(tcfg, out, mode='first-build', do_commit=False)   # seeds Encke last-good
        _os = b.fetch_solution_tp
        b.fetch_solution_tp = lambda *a, **k: ('request_failed', None)
        try:
            rm5 = b.run_build(tcfg, out, mode='nightly', do_commit=False)
        finally:
            b.fetch_solution_tp = _os
        check(rm5['structural_validation'] == 'pass' and 'served last-good' in str(rm5['objects'].get('encke', '')),
              "N5: solution-TP request failure serves last-good (not silent today-anchor)")

    # --- N2: git_commit distinguishes committed_local from pushed_remote ---
    with tempfile.TemporaryDirectory() as td:
        import subprocess as _sp
        r = Path(td)
        _sp.run(['git', '-C', str(r), 'init', '-q'], check=True)
        _sp.run(['git', '-C', str(r), 'config', 'user.email', 't@t'], check=True)
        _sp.run(['git', '-C', str(r), 'config', 'user.name', 't'], check=True)
        (r / 'data').mkdir()
        (r / 'data' / 'f.txt').write_text('x')
        st2 = b.git_commit(r, 'data', '2026-07-10')
        check(st2['committed_local'] and not st2['pushed_remote'] and st2['sha'],
              "N2: local commit succeeds but no-remote push is NOT reported as pushed")

    # --- P2-2: --dry-run --object is runnable in BOTH repo states ---
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / 'data').mkdir(parents=True)
        out = Path(td) / 'data' / 'solar-system'
        b.run_build(cfg, out, mode='first-build', do_commit=False)
        rmd = b.run_build(cfg, out, mode='nightly', only_slug='earth', dry_run=True)
        check(rmd['structural_validation'] == 'pass' and rmd.get('dry_run') is True,
              "P2-2: --dry-run --object clears N3 + no-raw against an existing generation")
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / 'data').mkdir(parents=True)
        out = Path(td) / 'data' / 'solar-system'
        rmd2 = b.run_build(cfg, out, mode='nightly', only_slug='earth', dry_run=True)
        check(rmd2['structural_validation'] == 'pass',
              "P2-2: --dry-run --object works on a clean machine (no raw archive)")

    # --- P2-1: spacecraft arc ENDS today regardless of stride phase (adversarial NOW) ---
    _save = b._NOW_OVERRIDE
    b._NOW_OVERRIDE = datetime(2026, 7, 3, tzinfo=timezone.utc)
    try:
        with tempfile.TemporaryDirectory() as td:
            (Path(td) / 'data').mkdir(parents=True)
            out = Path(td) / 'data' / 'solar-system'
            rmp = b.run_build(cfg, out, mode='first-build', do_commit=False)
            idxp = json.load(open(out / 'coverage_index.json'))
            aot = idxp['objects']['voyager_1']['as_of_today']
            today_jd = b._dt_to_jd(datetime(2026, 7, 3, tzinfo=timezone.utc))
            check(rmp['structural_validation'] == 'pass',
                  "P2-1: spacecraft first-build passes #T (arc ends today, not a stale stride point)")
            check(aot is not None and abs(aot['t'] - today_jd) < 2.0,
                  "P2-1: spacecraft as_of_today is fresh regardless of stride phase")
    finally:
        b._NOW_OVERRIDE = _save

    # --- #B3 component-wise: a swapped axis (magnitude-preserving) is caught ---
    with tempfile.TemporaryDirectory() as td:
        stg = Path(td) / 'stg'; (stg / 'raw' / 'vectors').mkdir(parents=True)
        tjd = b._dt_to_jd(FIXED_NOW)
        json.dump({'points': {'2026-07-09': {'jd': tjd, 'x': 1.0, 'y': 2.0, 'z': 0.0}}},
                  open(stg / 'raw' / 'vectors' / 'x.json', 'w'))
        AU = b.KM_PER_AU
        def mkc(x, y):
            return {'generated': FIXED_NOW.isoformat(),
                    'objects': {'x': {'category': 'planet', 'stored_center': 'sun',
                                      'canonical_frame': 'heliocentric',
                                      'osculating': {'center': 'sun'}, 'positions': None,
                                      'as_of_today': {'t': tjd, 'x': x, 'y': y, 'z': 0.0}}}}
        try:
            b.assert_structural(mkc(1.0 * AU, 2.0 * AU), stg); okc = True
        except b.ValidationAbort:
            okc = False
        check(okc, "#B3: correct per-component conversion passes")
        swapped = False
        try:
            b.assert_structural(mkc(2.0 * AU, 1.0 * AU), stg)
        except b.ValidationAbort as e:
            swapped = '#B3' in str(e)
        check(swapped, "#B3: swapped axes (magnitude-preserving) ABORTS component-wise")

    # --- P2-9: a stale comet carries its comet block forward, not nulled ---
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / 'data').mkdir(parents=True)
        out = Path(td) / 'data' / 'solar-system'
        tcfg = _tp_cfg(cfg)
        b.run_build(tcfg, out, mode='first-build', do_commit=False)
        _os2 = b.fetch_solution_tp
        b.fetch_solution_tp = lambda *a, **k: ('request_failed', None)
        try:
            b.run_build(tcfg, out, mode='nightly', do_commit=False)
        finally:
            b.fetch_solution_tp = _os2
        idxc = json.load(open(out / 'coverage_index.json'))
        ecb = idxc['objects']['encke'].get('comet')
        check(ecb is not None and 'Tp_jd' in ecb,
              "P2-9: stale comet carries its comet block forward (not nulled)")

    # --- L-274: the sibling sweep ages by NAME, not by mtime ---------
    # The sweep ran at every build start for six weeks and reaped
    # nothing, because st_mtime is wrong in both directions here: a
    # rename preserves it, and OneDrive refreshes it. These pin the
    # parser against the name shapes the builder actually mints, and pin
    # the reap decision against an mtime that is lying.
    now274 = datetime(2026, 9, 1, 18, 0, 0, tzinfo=timezone.utc)

    # Expected age is built from the timestamp read off the NAME by hand,
    # so this pins that the parser extracted those digits correctly --
    # not that two identical expressions agree.
    want274 = (now274 - datetime(2026, 8, 29, 17, 41, 49,
                                 tzinfo=timezone.utc)).total_seconds()
    age, src = b._sibling_age_seconds('solar-system.quarantine_20260829T174149Z',
                                      now274)
    check(src == 'name' and abs(age - want274) < 2,
          "L-274: run id with Z parses from the name (%s)" % src)

    age, src = b._sibling_age_seconds('solar-system.quarantine_20260901T170000',
                                      now274)
    check(src == 'name' and abs(age - 3600) < 2,
          "L-274: run id WITHOUT Z parses -- the run_id=None fallback shape")

    age, src = b._sibling_age_seconds(
        '.staging_solar-system_voyager_1_20260830T180000Z', now274)
    check(src == 'name' and abs(age - 2 * 86400) < 2,
          "L-274: an interposed object slug does not defeat the parser (L-148)")

    age, src = b._sibling_age_seconds('solar-system.quarantine_nonsense', now274)
    check(src is None and age is None,
          "L-274: an unparseable name returns None so the caller falls back")

    age, src = b._sibling_age_seconds('solar-system.quarantine_20261301T180000Z',
                                      now274)
    check(src is None and age is None,
          "L-274: a well-shaped but impossible date is refused, not accepted")

    with tempfile.TemporaryDirectory() as td:
        out274 = Path(td) / 'data' / 'solar-system'
        out274.mkdir(parents=True)
        par = out274.parent

        old = par / 'solar-system.quarantine_20260820T120000Z'
        recent = par / 'solar-system.quarantine_20260901T120000Z'
        stg = par / '.staging_solar-system_20260810T120000Z'
        for d in (old, recent, stg):
            d.mkdir()
            (d / 'marker.txt').write_text('x')

        # The case that started this: mtime says "touched seconds ago" on
        # a directory whose name says it is twelve days old. Before
        # L-274 this survived every sweep forever.
        os.utime(old, None)
        os.utime(stg, None)

        b._sweep_siblings(out274, keep_days=3, now_utc=now274)

        check(not old.exists(),
              "L-274: a 12-day-old quarantine is reaped even though mtime is now")
        check(not stg.exists(),
              "L-274: a stale .staging sibling is reaped on the same rule")
        check(recent.exists(),
              "L-274: a same-day quarantine is KEPT as an autopsy (A-11)")
        check(out274.exists(),
              "L-274: the live served directory is never a sweep target")

    # L-421: a drawing pulled with Windows line endings is served with LF,
    # the builder's own rule, so the served copy reads the same on every
    # machine and the gallery's Drawings check compares like with like.
    with tempfile.TemporaryDirectory() as tdcr:
        outcr = Path(tdcr) / 'data' / 'solar-system'
        outcr.mkdir(parents=True)
        crlf_names = stand_in_drawings(cfg, outcr.parent)
        for n in crlf_names:
            p = outcr.parent / 'drawings' / (n + '.json')
            p.write_bytes(p.read_bytes().replace(b', ', b',\r\n'))
        b.run_build(cfg, outcr, mode='first-build', do_commit=False)
        check(bool(crlf_names) and all(
            b'\r\n' not in (outcr / 'drawings' / (n + '.json')).read_bytes() and
            (outcr / 'drawings' / (n + '.json')).read_bytes() ==
            (outcr.parent / 'drawings' / (n + '.json')).read_bytes()
            .replace(b'\r\n', b'\n') for n in crlf_names),
            "L-421: a drawing pulled with Windows line endings is served with "
            "LF, otherwise byte for byte (%s)" % ", ".join(crlf_names))

    # L-421: a drawing a served feature names, missing from data/drawings/,
    # stops the build by name -- the cache would otherwise serve a feature
    # naming a drawing it does not hold.
    with tempfile.TemporaryDirectory() as td421:
        out421 = Path(td421) / 'data' / 'solar-system'
        out421.mkdir(parents=True)
        rm421 = REAL_RUN_BUILD(cfg, out421, mode='first-build', do_commit=False)
        verdict = str(rm421.get('structural_validation'))
        check(verdict.startswith('fail') and 'drawing' in verdict and
              all(n in verdict for n in sorted(b._drawing_names(
                  [cfg['objects'], cfg.get('rooms', {})]))),
              "L-421: a missing named drawing ABORTs the build by name (%s)"
              % verdict[:90])

    # L-330: Earth's belts are a drawing in Earth radii, each dot with its
    # weight and belt. Served byte for byte; weights that are not one per
    # dot stop the build by name.
    belt_doc = {"schema": 1, "drawing": "probe_belts", "unit": "r_earth",
                "belts": ["inner", "outer"], "dots": 3,
                "x": [1.5, 0, 4], "y": [0, 1.5, 0], "z": [0, 0, 0.5],
                "w": [1, 0.5, 0.2], "belt": [0, 0, 1]}
    with tempfile.TemporaryDirectory() as td330:
        root330 = Path(td330)
        (root330 / 'drawings').mkdir()
        (root330 / 'drawings' / 'probe_belts.json').write_bytes(
            (json.dumps(belt_doc) + "\n").encode('ascii'))
        idx330 = {'objects': {'earth': {'features': {'van_allen_belts': {
            'drawing': {'dots': 'probe_belts'}}}}}}
        stage330 = root330 / 'stage'
        served330 = b.serve_drawings(stage330, idx330, root330 / 'drawings')
        check(served330 == {'probe_belts': 3} and
              (stage330 / 'drawings' / 'probe_belts.json').read_bytes() ==
              (root330 / 'drawings' / 'probe_belts.json').read_bytes(),
              "L-330: a drawing in Earth radii with weights and belts is "
              "served byte for byte (%s)" % served330)
        belt_doc["w"] = [1, 0.5]
        (root330 / 'drawings' / 'probe_belts.json').write_bytes(
            (json.dumps(belt_doc) + "\n").encode('ascii'))
        try:
            b.serve_drawings(stage330, idx330, root330 / 'drawings')
            why330 = "served"
        except b.ValidationAbort as e:
            why330 = str(e)
        check("probe_belts" in why330 and "belt" in why330,
              "L-330: a drawing whose weights are not one per dot ABORTs by "
              "name (%s)" % why330[:90])

    path_by_plan_checks(cfg, check)
    last_day_checks(cfg, check)          # L-533
    one_last_day_point_checks(cfg, check)  # L-533, night #83
    uncertainty_checks(cfg, check)
    fresh_answer_checks(check)
    series_checks(cfg, check)            # L-557, L-567
    side_change_checks(cfg_path, check)
    hold_checks(cfg, check)
    night_hold_checks(cfg, check)        # L-553
    spacecraft_id_checks(cfg, check)
    point_checks(cfg, check)
    clock_checks(cfg, check)
    capture_checks(cfg, check)

    print("\n%s (%d checks, %d failures)"
          % ("PASS" if not failures else "FAIL", total[0], len(failures)))
    return 1 if failures else 0


def _plan_cfg(cfg, made, events=True, start='1977-09-06', end='2099-12-31',
              dist_km=None):
    """A copy of the config with Voyager 1 served a path plan, as the
    objects mirror copies one from the orrery's export (L-443 build B), and
    every other spacecraft left out, so the counts below are Voyager's."""
    c = json.loads(json.dumps(cfg))
    c['objects'] = [o for o in c['objects']
                    if o.get('category') != 'spacecraft'
                    or o.get('slug') == 'voyager_1']
    for o in c['objects']:
        if o.get('slug') == 'voyager_1':
            o.pop('overrides', None)
            o['path'] = {
                'made': made,
                'span': {'start': start, 'end': end},
                'backbone': {'step': '7d', 'thin_tol_au': 0.02},
                'events': ([{'body': 'Jupiter', 'kind': 'flyby',
                             'closest': '1979-03-05 12:05',
                             'window': ['1979-03-04 16:00', '1979-03-06 08:00'],
                             'step': '1h'}] if events else []),
                'searched': ['Sun', 'Jupiter'],
            }
            if dist_km is not None:
                o['path']['events'][0]['dist_km'] = dist_km
    return c


def spacecraft_ids_as_centres(cfg, resolve):
    """[(slug, id, what it resolved to)] for each served spacecraft whose
    Horizons id, bare or '@'-prefixed, a centre lookup would read as a
    centre. resolve is the builder's resolve_center_slug or a planted
    stand-in for it."""
    out = []
    for o in cfg['objects']:
        hid = str(o.get('horizons_id') or '')
        if o.get('category') != 'spacecraft' or not hid.startswith('-'):
            continue
        for asked in (hid, '@' + hid):
            try:
                out.append((o['slug'], asked, resolve(asked)))
            except ValueError:
                pass
    return out


def spacecraft_id_checks(cfg, check):
    """L-533 (ESCAPADE's path): ESCAPADE-Blue's Horizons id is '-9', and
    CENTER_SLUG_MAP reads '9' and '@9' as the Pluto-Charon barycentre.
    No served spacecraft's id may ever resolve to a centre, and each is
    served around the Sun. Planted fault: the lookup's lstrip taking '-'
    as well as '@', which turns '-9' into '9'."""
    craft = [o for o in cfg['objects'] if o.get('category') == 'spacecraft']
    bad = spacecraft_ids_as_centres(cfg, b.resolve_center_slug)
    off_sun = [o['slug'] for o in craft
               if b.resolve_center_slug(o['canonical_center']) != 'sun']
    names = ", ".join("%s %s" % (o['slug'], o['horizons_id']) for o in craft
                      if o['slug'].startswith('escapade'))
    check(craft and not bad and not off_sun,
          "L-533: no spacecraft's Horizons id resolves to a centre, and each "
          "is served around the Sun (%d spacecraft examined, %s; read as a "
          "centre: %s; not around the Sun: %s)"
          % (len(craft), names or "no ESCAPADE entry", bad or "none",
             off_sun or "none"))

    def planted(center_body):
        slug = b.CENTER_SLUG_MAP.get(center_body)
        if slug is None:
            slug = b.CENTER_SLUG_MAP.get(str(center_body).lstrip('@-'))
        if slug is None:
            raise ValueError("Unmapped center_body: %r" % (center_body,))
        return slug
    caught = spacecraft_ids_as_centres(cfg, planted)
    check(any(slug == 'escapade_blue' and got == 'pluto_barycenter'
              for slug, _asked, got in caught),
          "L-533: planted fault caught -- an lstrip of '-' reads "
          "ESCAPADE-Blue's '-9' as the Pluto-Charon barycentre (%s)"
          % (caught or "nothing caught"))


def path_by_plan_checks(cfg, check):
    """L-443 build B: a spacecraft fetched by its plan. Voyager 1 is given
    a plan with one event window; the fake arc is straight, so the thinned
    backbone keeps its ends and the window keeps every hourly point."""
    calls = []
    real = b.fetch_vectors_range

    def spy(*a, **k):
        calls.append((a[0], a[3], a[4], a[5] if len(a) > 5 else k.get('step')))
        return real(*a, **k)

    b.fetch_vectors_range = spy
    try:
        with tempfile.TemporaryDirectory() as td:
            (Path(td) / 'data').mkdir(parents=True)
            out = Path(td) / 'data' / 'solar-system'
            c1 = _plan_cfg(cfg, '2026-07-01')
            del calls[:]
            rm = b.run_build(c1, out, mode='first-build', do_commit=True)
            raw = b.load_raw_vectors(out, 'voyager_1')
            keys = sorted(raw['points'])
            window = [k for k in keys if '1979-03-04 16' <= k <= '1979-03-06 08:00']
            idx = json.load(open(out / 'coverage_index.json'))
            v = idx['objects']['voyager_1']
            today_jd = b._dt_to_jd(FIXED_NOW.replace(hour=0, minute=0))
            check(rm['structural_validation'] == 'pass'
                  and 'path fetched by its plan made 2026-07-01'
                  in rm['objects']['voyager_1'],
                  "L-443 build B: a spacecraft with a plan is fetched by it "
                  "(%s)" % rm['objects'].get('voyager_1'))
            check(len(window) >= 40 and all(len(k) == 16 for k in keys),
                  "L-443 build B: the event window's hourly points are all "
                  "kept, every point keyed to the minute (%d in the window)"
                  % len(window))
            check(keys[-1][:10] >= '2099-12-24' and keys[0][:10] == '1977-09-06',
                  "L-443 build B: the path runs across the plan's whole span, "
                  "JPL's predicted part included (%s to %s)" % (keys[0], keys[-1]))
            aot = v['as_of_today']
            check(aot is not None and 0.0 <= today_jd + 0.5 - aot['t'] < 1.0,
                  "L-443 build B: as_of_today is today's point, not the last "
                  "point of the plan's span (t %s)" % (aot and aot['t']))
            check(raw.get('plan_made') == '2026-07-01',
                  "L-443 build B: the raw archive records the plan it was "
                  "fetched by")
            # FIXED 2026-10-25: JPL refuses a stop past the end of its data,
            # and its span's end is in its own time, so no stop asked, once
            # utc_to_tdb has added its 69 s, may pass the span's end
            # L-533 (every path to its span's last day), restated: the
            # backbone, event and tail questions (every one but the last
            # day's, at '1m') never stop past the span's end instant; the
            # last day's question asks into that day, its first two UTC
            # minutes, and never past them.
            span_end = b._parse_calendar('2099-12-31')
            past = [c_ for c_ in calls if c_[0] == '-31' and c_[3] != '1m'
                    and b.utc_to_tdb(c_[2]) > span_end]
            lastq = [c_ for c_ in calls if c_[0] == '-31' and c_[3] == '1m']
            lastq_past = [c_ for c_ in lastq
                          if c_[2] > span_end + timedelta(minutes=1)
                          or c_[1] < span_end - timedelta(minutes=2)]
            check(not past and any(b.utc_to_tdb(c_[2]) == span_end
                                   for c_ in calls if c_[0] == '-31'
                                   and c_[3] != '1m')
                  and len(lastq) == 1 and not lastq_past,
                  "L-443 build B, restated by L-533: no backbone, event or "
                  "tail stop passes the span's end, one is the end exactly, "
                  "and the one last-day question stays in the day's first two "
                  "UTC minutes (%d stop(s) past it; %d last-day question(s), "
                  "%d outside those minutes)"
                  % (len(past), len(lastq), len(lastq_past)))
            real_span = b._plan_span
            b._plan_span = lambda p: (b._parse_calendar(p['span']['start']),
                                      b._parse_calendar(p['span']['end']))
            del calls[:]
            try:
                b.fetch_path_by_plan(
                    dict(c1['objects'][[o.get('slug') for o in c1['objects']]
                                       .index('voyager_1')],
                         horizons_id='-31', id_type='id',
                         canonical_center='@10', slug='voyager_1'),
                    [o for o in c1['objects']
                     if o.get('slug') == 'voyager_1'][0]['path'],
                    FIXED_NOW, 7, lambda m: None)
            finally:
                b._plan_span = real_span
            check(any(b.utc_to_tdb(c_[2]) > span_end for c_ in calls
                      if c_[3] != '1m'),
                  "L-443 build B: planted fault caught -- the span's end "
                  "taken as it stands asks JPL past the end of its data, as "
                  "the Voyagers' first build did")
            # the same plan, a night later: only the tail
            del calls[:]
            rm2 = b.run_build(c1, out, mode='nightly', do_commit=True)
            sc_calls = [c_ for c_ in calls if c_[0] == '-31']
            check(rm2['structural_validation'] == 'pass' and len(sc_calls) == 1
                  and sc_calls[0][3] == '1d',
                  "L-443 build B: with the same plan, a night asks only the "
                  "daily tail (%d question(s) for Voyager 1)" % len(sc_calls))
            # a new plan with no event: fetched whole again, fewer points,
            # and the shrink gate holds it out by name
            c2 = _plan_cfg(cfg, '2026-07-08', events=False)
            del calls[:]
            seen = []
            rm3 = b.run_build(c2, out, mode='nightly', do_commit=True)
            n_after = len(b.load_raw_vectors(out, 'voyager_1')['points'])
            check(rm3['structural_validation'] == 'pass'
                  and 'voyager_1' in rm3.get('replanned', [])
                  and n_after < len(keys),
                  "L-443 build B: a new plan fetches the path whole again, "
                  "with fewer points, and the shrink gate holds it out (%d -> "
                  "%d, %s)" % (len(keys), n_after,
                               rm3['structural_validation']))
            # planted fault: the shrink gate's exemption off
            c3 = _plan_cfg(cfg, '2026-07-15', events=True)
            b.run_build(c3, out, mode='nightly', do_commit=True)
            real_gate = b.shrink_gate
            b.shrink_gate = (lambda st, lv, w, replanned=():
                             real_gate(st, lv, w))
            try:
                c4 = _plan_cfg(cfg, '2026-07-22', events=False)
                rm4 = b.run_build(c4, out, mode='nightly', do_commit=False)
            finally:
                b.shrink_gate = real_gate
            check(str(rm4['structural_validation']).startswith('fail')
                  and 'voyager_1' in str(rm4['structural_validation']),
                  "L-443 build B: planted fault caught -- without the "
                  "exemption the shrink gate refuses the same re-fetch (%s)"
                  % str(rm4['structural_validation'])[:70])
            # a window is thinned at its event's scale: the fake arc is a
            # straight line, so with a distance served only the window's
            # two ends are left
            c6 = _plan_cfg(cfg, '2026-08-05', dist_km=348436.0)
            rm6 = b.run_build(c6, out, mode='nightly', do_commit=False)
            k6 = sorted(b.load_raw_vectors(out, 'voyager_1')['points'])
            w6 = [k for k in k6 if '1979-03-04 16' <= k <= '1979-03-06 08:00']
            check(rm6['structural_validation'] == 'pass' and 1 <= len(w6) <= 3,
                  "L-443 build B: a window is thinned at its own event's "
                  "scale -- on a straight arc only its ends are left (%d "
                  "points, where 41 were kept with no distance)" % len(w6))
            # a path whose data ended long ago serves no 'you are here'
            c5 = _plan_cfg(cfg, '2026-07-29', events=False, end='2003-09-29')
            rm5 = b.run_build(c5, out, mode='nightly', do_commit=False)
            got5 = (json.load(open(out / 'coverage_index.json'))
                    ['objects']['voyager_1'].get('as_of_today', 'absent'))
            check(rm5['structural_validation'] == 'pass' and got5 is None,
                  "L-443 build B: a path whose JPL data ended years ago "
                  "serves no as_of_today, and passes #T (%s)"
                  % rm5['structural_validation'])
            # L-507: an ended mission's last served point is on its span's
            # last day, where the room puts its marker. The 7-day backbone
            # from 1977-09-06 stops at 2003-09-23, six days short, so the
            # planted fault (the last day not asked) must fail.
            c7 = _plan_cfg(cfg, '2026-08-12', events=False, end='2003-09-29')
            rm7 = b.run_build(c7, out, mode='nightly', do_commit=False)
            k7 = sorted(b.load_raw_vectors(out, 'voyager_1')['points'])
            check(rm7['structural_validation'] == 'pass'
                  and k7[-1][:10] == '2003-09-29',
                  "L-507: an ended mission's last served point is on its "
                  "span's last day (%s)" % k7[-1])
            real_last = b.fetch_path_last_day
            b.fetch_path_last_day = lambda obj, plan, today: {}
            try:
                c8 = _plan_cfg(cfg, '2026-08-19', events=False, end='2003-09-29')
                b.run_build(c8, out, mode='nightly', do_commit=False)
                k8 = sorted(b.load_raw_vectors(out, 'voyager_1')['points'])
            finally:
                b.fetch_path_last_day = real_last
            check(k8[-1][:10] != '2003-09-29',
                  "L-507: planted fault caught -- without the last day asked, "
                  "the 7-day backbone stops short of it (%s)" % k8[-1])
    finally:
        b.fetch_vectors_range = real


# A 2xr answer as Horizons prints it, its columns in an order the parser
# must not assume, and one uncertainty JPL does not give ("n.a.").
SAMPLE_2XR = """*******************************************************************
 JDTDB, Calendar Date (TDB), R_s, X, Y, Z, VX, VY, VZ, VR_s, VT_s, VN_s,
$$SOE
2461342.500000000, A.D. 2026-Oct-29 00:00:00.0000,  n.a., 4.2E+01, 1.5E+00, -2.0E-01, 1.0E-03, 2.0E-03, 0.0E+00, n.a., n.a., n.a.,
$$EOE
"""


def uncertainty_checks(cfg, check):
    """L-399: each small body's own position uncertainty, asked of JPL's
    vector table 2xr at its served "you are here" moment."""
    small = sorted(o['slug'] for o in cfg['objects'] if b.is_small_body_target(o))
    real_fetch = b.fetch_small_body_2xr
    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        rm = b.run_build(cfg, out, mode='first-build', do_commit=False)
        idx = json.load(open(out / 'coverage_index.json'))
        objs = idx['objects']
        want_km = 3 * FAKE_R_S_AU * b.KM_PER_AU
        bad = [s for s in small
               if not ((objs[s].get('position_uncertainty') or {}).get('range_3sigma_km') == want_km
                       and objs[s]['position_uncertainty'].get('jd') == objs[s]['as_of_today']['t'])]
        check(rm['structural_validation'] == 'pass' and small and not bad,
              "L-399: every small body (%d) is served JPL's 3-sigma range "
              "uncertainty, three times R_s, at its served point's moment (%s)"
              % (len(small), ', '.join(bad) or 'all'))
        check('2026_ed138' in small or any('ed138' in s for s in small),
              "L-399: 2026 ED138, Tony's test case, is among them")
        others = sorted(s for s, o in objs.items()
                        if s not in small and 'position_uncertainty' in o)
        check(not others, "L-399: no planet, Pluto, spacecraft or comet on an "
              "open path is served one (%s)" % (', '.join(others) or 'none'))
        summ = idx.get('position_uncertainty') or {}
        check(summ.get('asked') == small and summ.get('missing') == {}
              and summ.get('sigma') == 3,
              "L-399: the index names the %d asked and none missing"
              % len(summ.get('asked') or []))

        # Planted: three answers that must serve nothing, each named, and
        # the build still passes with the body's orbit served. Since
        # 2026-10-29 the match is the body's own 3-sigma, floored and
        # capped (b.uncertainty_match_tolerance), so "another record" sits
        # half an AU away, a different body's distance, beyond any body's
        # tolerance; and two more: an answer inside its own 3-sigma but
        # beyond the floor, which is served (2026 ED138's case), and one
        # inside its 3-sigma but beyond the cap, which is not (a split
        # comet's piece standing in for another).
        victims = small[:5]
        inside_r_s, inside_shift = 1e-4, 1e-5      # 3-sigma 3e-4 AU
        cap_r_s, cap_shift = 1e-2, 2e-3            # 3-sigma 3e-2, cap 1e-3

        def planted(horizons_id, id_type, center, jd, hkwargs=None, timeout=60):
            row = fake_2xr(horizons_id, id_type, center, jd)
            slug = [o['slug'] for o in cfg['objects']
                    if o.get('horizons_id') == horizons_id][0]
            if slug == victims[0]:
                row['X'] += 0.5                  # another record answered
            elif slug == victims[1]:
                raise ConnectionError('planted: no answer')
            elif slug == victims[2]:
                row['R_s'] = None                # JPL printed n.a.
            elif slug == victims[3]:
                row['R_s'] = inside_r_s          # JPL revised the orbit
                row['X'] += inside_shift
            elif slug == victims[4]:
                row['R_s'] = cap_r_s             # a close piece answered
                row['X'] += cap_shift
            return row
        b.fetch_small_body_2xr = planted
        try:
            rm2 = b.run_build(cfg, out, mode='nightly', do_commit=False)
            idx2 = json.load(open(out / 'coverage_index.json'))
            miss = (idx2.get('position_uncertainty') or {}).get('missing') or {}
            o2 = idx2['objects']
            refused = (rm2.get('position_uncertainty') or {}).get('refused') or {}
            check(rm2['structural_validation'] == 'pass'
                  and all('position_uncertainty' not in o2[v] and o2[v].get('osculating')
                          for v in victims[:3] + victims[4:])
                  and 'another record answered' in miss.get(victims[0], '')
                  and 'could not reach JPL' in miss.get(victims[1], '')
                  and 'no range uncertainty' in miss.get(victims[2], '')
                  and 'another record answered' in miss.get(victims[4], ''),
                  "L-399: planted -- a position half an AU off, no answer, "
                  "an n.a. uncertainty, and a position inside its 3-sigma but "
                  "beyond the cap each serve nothing, named, and the orbit is "
                  "still served (%s)" % miss)
            got3 = (o2[victims[3]].get('position_uncertainty') or {}).get('range_3sigma_km')
            check(got3 == 3 * inside_r_s * b.KM_PER_AU and victims[3] not in miss,
                  "L-399: an answer %g AU off, beyond the %g AU floor but "
                  "inside the body's own 3-sigma (%g AU), is served (%s)"
                  % (inside_shift, b.UNCERTAINTY_MATCH_AU, 3 * inside_r_s, got3))
            # The refusal names its items, in the run record.
            r0 = refused.get(victims[0]) or {}
            hid0 = [o['horizons_id'] for o in cfg['objects'] if o['slug'] == victims[0]][0]
            check(r0.get('asked_id') == hid0
                  and len(r0.get('answer_au') or []) == 3
                  and len(r0.get('served_au') or []) == 3
                  and abs(r0['answer_au'][0] - r0['served_au'][0] - 0.5) < 1e-9
                  and r0.get('r_s_au') == FAKE_R_S_AU
                  and r0.get('tolerance_au') == b.UNCERTAINTY_MATCH_AU
                  and abs(r0.get('off_au', 0) - 0.5) < 1e-9
                  and hid0 in miss.get(victims[0], '')
                  and set(refused) == {victims[0], victims[4]},
                  "L-399: a refusal names the id asked, JPL's X, Y, Z, the "
                  "served point's, the R_s, the distance and the tolerance, "
                  "in the run record and its reason (%s)" % sorted(refused))
            # The match test can fail: with it switched off, the mismatched
            # answer would have been served.
            real_tol = b.UNCERTAINTY_MATCH_AU
            b.UNCERTAINTY_MATCH_AU = float('inf')
            try:
                b.run_build(cfg, out, mode='nightly', do_commit=False)
                leaked = 'position_uncertainty' in json.load(
                    open(out / 'coverage_index.json'))['objects'][victims[0]]
            finally:
                b.UNCERTAINTY_MATCH_AU = real_tol
            check(leaked, "L-399: planted fault caught -- without the match "
                  "test, another record's uncertainty is served")
            # And the cap can fail: without it, the close piece is served.
            real_cap = b.UNCERTAINTY_MATCH_CAP_AU
            b.UNCERTAINTY_MATCH_CAP_AU = float('inf')
            try:
                b.run_build(cfg, out, mode='nightly', do_commit=False)
                leaked_cap = 'position_uncertainty' in json.load(
                    open(out / 'coverage_index.json'))['objects'][victims[4]]
            finally:
                b.UNCERTAINTY_MATCH_CAP_AU = real_cap
            check(leaked_cap, "L-399: planted fault caught -- without the "
                  "cap, a close piece's uncertainty is served")
        finally:
            b.fetch_small_body_2xr = real_fetch
    rows = b.parse_vectors_2xr(SAMPLE_2XR)
    check(len(rows) == 1 and rows[0].get('X') == 42.0 and rows[0].get('R_s') is None
          and rows[0].get('Z') == -0.2,
          "L-399: the 2xr parser reads columns by name, in any order, and "
          "reads n.a. as missing, never zero")
    check(b.is_small_body_target({'horizons_id': '90000030', 'id_type': 'id'})
          and not b.is_small_body_target({'horizons_id': '599', 'id_type': 'majorbody'})
          and not b.is_small_body_target({'horizons_id': '-31', 'id_type': 'smallbody'})
          and not b.is_small_body_target({'horizons_id': '2026 ED138',
                                          'id_type': 'smallbody', 'open_path': True}),
          "L-399: a pinned comet record is a small body; a planet, a "
          "spacecraft id and a path are not")



class _AskStop(Exception):
    pass


class _AskRecorder:
    """Stands in for astroquery's Horizons: records each question's cache
    setting, then stops the call before anything is parsed."""
    asked = []

    def __init__(self, **kw):
        pass

    def _ask(self, name, kw):
        _AskRecorder.asked.append((name, kw.get('cache', 'not passed')))
        raise _AskStop(name)

    def vectors(self, **kw):
        self._ask('vectors', kw)

    def vectors_async(self, **kw):
        self._ask('vectors_async', kw)

    def elements(self, **kw):
        self._ask('elements', kw)

    def ephemerides(self, **kw):
        self._ask('ephemerides', kw)


def served_side(o):
    """L-510: how a built index serves one body: 'path' (positions, no
    elements, open_path), 'orbit' (elements, no open_path), else None."""
    if not o:
        return None
    if o.get('osculating') is None and o.get('positions') and \
            o.get('open_path') is True:
        return 'path'
    if o.get('osculating') and not o.get('open_path'):
        return 'orbit'
    return None


def side_change_checks(cfg_path, check):
    """L-510: the night survives a body moving across e = 1 both ways. The
    orrery's export is changed as JPL's new solutions would change it (West
    to an orbit, Hale-Bopp to a path), the objects mirror writes the
    config from it, and that config is built and read back."""
    import mirror_objects as mo
    export_path = cfg_path.parent / 'objects_export.json'
    if not export_path.exists():
        check(False, "L-510: no data/objects_export.json to plant the side "
              "changes on")
        return
    text = cfg_path.read_text(encoding='utf-8')
    export = json.load(open(export_path, encoding='utf-8'))
    west, hale = export['objects']['west'], export['objects']['hale_bopp']
    plan_copy = west.get('path')
    west.pop('open_path', None)
    west['path'] = None
    west['period'] = {'kind': 'fetched', 'center': '@sun', 'days': 5.0e8}
    hale['open_path'] = True
    hale['path'] = plan_copy
    hale['period'] = None
    edits, changes, failures, _l = mo.plan(text, export, today='2026-11-05')
    check(not failures and any(c.startswith('west: drawn as an orbit now')
                               for c in changes)
          and any(c.startswith('hale_bopp: drawn as a path now')
                  for c in changes),
          "L-510: the objects mirror follows West to an orbit and Hale-Bopp "
          "to a path, refusing nothing (%s)" % (failures or 'none refused'))
    with tempfile.TemporaryDirectory() as td:
        data = Path(td) / 'data'
        out = data / 'solar-system'
        out.mkdir(parents=True)
        flipped = data / 'objects_config.json'
        flipped.write_text(mo.apply(text, edits), encoding='utf-8')
        cfg2 = b.load_config(str(flipped))
        buf = io.StringIO()
        try:
            with contextlib.redirect_stdout(buf):
                rm = b.run_build(cfg2, out, mode='first-build',
                                 do_commit=False)
            idx = json.load(open(out / 'coverage_index.json'))
            objs = idx['objects']
            why = rm['structural_validation']
        except Exception as exc:  # the build's own words, for the reader
            print(buf.getvalue()[-2000:])
            objs, why = {}, 'raised %s' % exc
        sides = (served_side(objs.get('west')),
                 served_side(objs.get('hale_bopp')))
        check(why == 'pass' and sides == ('orbit', 'path'),
              "L-510: a config the mirror has flipped builds and passes, West "
              "served as an orbit and Hale-Bopp as a path (%s; %s, %s)"
              % (why, sides[0], sides[1]))
    # The contrast, so the reading above can fail: the same test on bodies
    # served on the other side gives the other answer.
    check(served_side({'osculating': None, 'positions': {'2026-07-09': {}},
                       'open_path': True}) == 'path'
          and served_side({'osculating': {'a': 1.0}}) == 'orbit'
          and served_side({'osculating': {'a': 1.0}, 'open_path': True})
          is None,
          "L-510: the served-side reading tells a path from an orbit, and "
          "names a half-moved body neither")
    print("  L-510: stand-in orbits used for bodies with none in ELEMS: %s"
          % (", ".join(sorted(STAND_IN_ORBITS_USED)) or "none"))


def fresh_answer_checks(check):
    """L-399, 2026-10-29: every question the builder asks through
    astroquery goes to JPL, never to astroquery's week-long saved answers,
    which served a same-day rebuild the earlier build's orbit for 2026
    ED138. Each real fetch function is called against a recorder."""
    day = datetime(2026, 10, 29, tzinfo=timezone.utc)
    calls = [
        ('positions by range', lambda: _REAL_FETCHES['fetch_vectors_range'](
            'x', 'smallbody', '@sun', day, day + timedelta(days=1))),
        ('positions by epochs', lambda: _REAL_FETCHES['fetch_vectors_range'](
            'x', 'smallbody', '@sun', None, None, epoch_jds=[2461342.5])),
        ('elements', lambda: _REAL_FETCHES['fetch_elements'](
            'x', 'smallbody', '@sun', 2461342.5)),
        ('solution TP', lambda: _REAL_FETCHES['fetch_solution_tp']('x')),
        ('pole of date', lambda: _REAL_FETCHES['fetch_pole_radec'](2461342.5)),
        ('orbit plane', lambda: _REAL_FETCHES['fetch_orbit_plane'](2461342.5)),
        ('a Lagrange point', lambda: _REAL_FETCHES['fetch_point_vectors'](
            '3012', 'id', '@399', day, day + timedelta(days=1))),
        # L-541: the clock question and the witness.
        ('the clock and the witness', lambda: _REAL_FETCHES['fetch_clock_rows'](
            {'horizons_id': '199', 'id_type': 'majorbody',
             'canonical_center': '@sun'}, [2461342.5])),
        # L-538: a capture craft's path, its header read for its revision.
        ("a path's revision", lambda: _REAL_FETCHES['fetch_path_revised'](
            {'horizons_id': '-121', 'id_type': 'id',
             'canonical_center': '@sun'})),
        # L-567: a fast moon's orbits every hour, and its positions every
        # 15 minutes, each one question by start, stop and step.
        ('orbits at a step', lambda: _REAL_FETCHES['fetch_elements_series'](
            '516', 'majorbody', '@599', 2461342.5, 2461345.5, '1h')),
        ('positions at a step', lambda: _REAL_FETCHES['fetch_vectors_series'](
            '516', 'majorbody', '@599', 2461342.5, 2461345.5, '15m')),
    ]
    real_h, real_req = b.Horizons, b._require_astro

    def ask_all():
        _AskRecorder.asked = []
        for _name, call in calls:
            try:
                with contextlib.redirect_stdout(io.StringIO()):
                    call()
            except _AskStop:
                pass
        return list(_AskRecorder.asked)

    b.Horizons, b._require_astro = _AskRecorder, (lambda: None)
    try:
        asked = ask_all()
        real_cache = b.HORIZONS_CACHE
        b.HORIZONS_CACHE = True
        try:
            planted = ask_all()
        finally:
            b.HORIZONS_CACHE = real_cache
    finally:
        b.Horizons, b._require_astro = real_h, real_req
    check(len(asked) == len(calls) and all(c is False for _n, c in asked),
          "L-399: every one of the builder's %d astroquery questions asks "
          "JPL afresh, cache=False (%s)" % (len(calls),
                                           ', '.join('%s %s' % a for a in asked)))
    check(len(planted) == len(calls) and all(c is True for _n, c in planted),
          "L-399: planted fault caught -- with the setting turned on, every "
          "question would read astroquery's saved answers")


def clock_checks(cfg, check):
    """L-541 (the rooms' clock): build_clock and build_witness on the
    stand-in JPL. The figure served is JPL's at the build's minute; each
    fault stops the build by name -- JPL a second off astropy, a leap
    second inside the window with JPL and astropy agreeing (the window
    check alone), JPL naming another body, JPL not answering, a witness
    answered at another moment, and a witness not in the config."""
    win = {'start_jd': 2461278.4, 'end_jd': 2461454.4}
    now = 2461366.5 + 7.5 / 1440.0

    def stopped(fetch=None, astro=None, objs=None, witness_fetch=None):
        real = b.astropy_tdb_minus_utc_s
        if astro:
            b.astropy_tdb_minus_utc_s = astro
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                blk, rows = b.build_clock(objs or cfg['objects'], win, now, fetch=fetch)
                b.build_witness(objs or cfg['objects'], blk, rows, fetch=witness_fetch)
            return None
        except b.ValidationAbort as exc:
            return str(exc)
        finally:
            b.astropy_tdb_minus_utc_s = real

    with contextlib.redirect_stdout(io.StringIO()):
        blk, rows = b.build_clock(cfg['objects'], win, now)
        wit = b.build_witness(cfg['objects'], blk, rows)
    check(blk['tdb_minus_utc_s'] == FAKE_CLOCK_S
          and blk['minutes_utc_jd']['at'] == math.floor(now * 1440) / 1440
          and wit['bodies']['mercury']['x_km'] == rows[1]['x'],
          "L-541: the clock is JPL's figure at the build's whole minute, and "
          "Mercury's witness is the clock question's own answer there")

    def shifted(start=0.0, end=0.0, name=None, gone=False):
        def f(obj, tdb_jds, hkwargs=None):
            if gone:
                raise RuntimeError("no answer")
            r = fake_clock_rows(obj, tdb_jds, hkwargs)
            r[0]['tdb_minus_ut_s'] += start
            r[-1]['tdb_minus_ut_s'] += end
            if name:
                for x in r:
                    x['targetname'] = name
            return r
        return f

    why = stopped(fetch=shifted(start=1.0))
    check(why is not None and 'apart' in why,
          "L-541: JPL a second off astropy at the window's start stops the "
          "build by name (%s)" % (why or 'NOT stopped')[:80])
    def astro_leap(utc_jd):
        return FAKE_CLOCK_S + (1.0 if utc_jd >= win['end_jd'] - 1e-9 else 0.0)
    why = stopped(fetch=shifted(end=1.0), astro=astro_leap)
    check(why is not None and 'moves' in why and 'leap second' in why,
          "L-541: a leap second inside the window, JPL and astropy agreeing, "
          "stops the build by the window check alone (%s)" % (why or 'NOT stopped')[:80])
    why = stopped(fetch=shifted(name='Venus (299)'))
    check(why is not None and 'named' in why,
          "L-541: JPL naming another body for the clock stops the build (%s)"
          % (why or 'NOT stopped')[:70])
    why = stopped(fetch=shifted(gone=True))
    check(why is not None and 'did not answer' in why,
          "L-541: JPL not answering the clock question stops the build (%s)"
          % (why or 'NOT stopped')[:70])

    def late(obj, tdb_jds, hkwargs=None):
        return fake_clock_rows(obj, [t + 120.0 / 86400.0 for t in tdb_jds], hkwargs)
    why = stopped(witness_fetch=late)
    check(why is not None and 'answered JD' in why,
          "L-541: a witness answered two minutes late stops the build (%s)"
          % (why or 'NOT stopped')[:70])
    without = [o for o in cfg['objects'] if o.get('slug') != 'atlas_3i']
    why = stopped(objs=without)
    check(why is not None and 'atlas_3i' in why and 'not in the config' in why,
          "L-541: a witness not in the config stops the build (%s)"
          % (why or 'NOT stopped')[:70])


def series_checks(cfg, check):
    """L-557 and L-567 (Dec 2, 2026): the page's own miss one and two days
    on, and several orbits a day for a body past 2.4 degrees. A small
    world (the Sun, Mercury, Earth, Jupiter, Io, 3I/ATLAS) where the stand-in JPL moves Io
    along its orbit slower than the served mean motion says, by a planted
    number of degrees a day, as Metis slips (16 a day measured Dec 2): its
    one-orbit miss is over the limit, so it is asked its orbits every hour
    and its positions every 15 minutes, and served the widest spacing that
    stays inside the limit. Then the three planted faults of the brief's
    item 5, each caught by the pre-swap check (#M): a slip over 2.4 served
    at a wider spacing, an orbit list not in time order, a miss measured
    from another orbit than the one served. And the ceiling, and a list
    JPL cannot give."""
    import copy
    small = copy.deepcopy(cfg)
    # Mercury and 3I/ATLAS too: the clock is asked of Mercury and
    # witnessed by 3I/ATLAS (L-541).
    small['objects'] = [o for o in cfg['objects']
                        if o['slug'] in ('sun', 'mercury', 'earth', 'jupiter',
                                         'io', 'atlas_3i')]
    _fe, _fv = b.fetch_elements, b.fetch_vectors_range
    _fes, _fvs = b.fetch_elements_series, b.fetch_vectors_series

    def planted(drift, series_fails=False):
        def fe(hid, *a, **k):
            el = _fe(hid, *a, **k)
            if hid == '501':
                el = dict(el, n=el['n'] + drift)
            return el

        def fes(hid, *a, **k):
            if series_fails and hid == '501':
                raise ValueError('a planted refusal')
            out = _fes(hid, *a, **k)
            if hid == '501':
                out = [dict(el, n=el['n'] + drift) for el in out]
            return out
        b.fetch_elements, b.fetch_elements_series = fe, fes

    def unplant():
        b.fetch_elements, b.fetch_vectors_range = _fe, _fv
        b.fetch_elements_series, b.fetch_vectors_series = _fes, _fvs

    def build(drift, series_fails=False):
        td = tempfile.mkdtemp()
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        planted(drift, series_fails)
        said = io.StringIO()
        try:
            with contextlib.redirect_stdout(said):
                rm = b.run_build(small, out, mode='first-build', do_commit=False)
        finally:
            unplant()
        return rm, json.load(open(out / 'coverage_index.json')), said.getvalue(), out

    def aborts(idx, staging):
        try:
            b.assert_structural(idx, staging, small['objects'])
            return None
        except b.ValidationAbort as e:
            return str(e)

    # 1. The planted slip, 16 degrees a day: 8 hours apart slips 2.67
    # degrees at the half-way time, 6 hours apart 2.0, so 6 is served.
    rm, idx, said, out = build(16.0)
    io_ = idx['objects']['io']
    ser, miss = io_.get('osculating_series') or {}, io_.get('miss') or {}
    check(rm['structural_validation'] == 'pass' and bool(miss.get('over_limit'))
          and 30.0 < miss['one_orbit']['worst']['position_deg'] < 34.0,
          "L-557: a moon slipping 16 degrees a day is measured over the "
          "limit, %.1f degrees two days on, from the accuracy test's own "
          "answer (%s)" % ((miss.get('one_orbit') or {}).get('worst', {}).get(
              'position_deg', -1), rm['structural_validation']))
    check(ser.get('spacing_hours') == 6 and len(ser.get('orbits') or []) == 13
          and not ser.get('ceiling')
          and [t['spacing_hours'] for t in ser.get('tried', [])] == [12, 8, 6]
          and all(t['position_deg'] > 2.4 for t in ser['tried'][:2])
          and 1.9 < ser['worst']['position_deg'] <= 2.4,
          "L-567: served 13 orbits every 6 hours, 12 and 8 tried first and "
          "over the limit, worst slip %.2f degrees (%s)"
          % (ser.get('worst', {}).get('position_deg', -1),
             [(t['spacing_hours'], round(t['position_deg'], 2))
              for t in ser.get('tried', [])]))
    check(miss.get('served', {}).get('basis') == 'orbits_every_6_hours'
          and miss['served']['position_deg'] == ser['worst']['position_deg']
          and miss['served']['distance_km'] == ser['worst']['distance_km']
          and io_['osculating']['epoch_jd'] == ser['orbits'][0]['epoch_jd'],
          "L-567: the miss served for the box is the one at its spacing, "
          "both figures, and the list starts at tonight's orbit")
    check('[SEVERAL ORBITS] io:' in said and 'every 6 hours' in said
          and (rm.get('miss') or {}).get('several_orbits', {}).get('io', {})
          .get('orbits') == 13 and idx.get('orbit_ceiling') == [],
          "L-567: the build names the body, its count and its spacing, and "
          "the index's ceiling list is empty")
    earth = idx['objects']['earth'].get('miss') or {}
    check(earth.get('served', {}).get('basis') == 'one_orbit'
          and not earth.get('over_limit')
          and 'osculating_series' not in idx['objects']['earth']
          and [d['offset_days'] for d in earth['one_orbit']['days']] == [1.0, 2.0],
          "L-557: a body under the limit is served its one-orbit miss, one "
          "and two days on, and no list")
    check(aborts(idx, out) is None,
          "L-567: the pre-swap check passes the list as built")

    # 2. The three planted faults, each caught by #M.
    fault = copy.deepcopy(idx)
    f_ser = fault['objects']['io']['osculating_series']
    wide = f_ser['orbits'][::2]
    f_ser.update(spacing_hours=12, orbits=wide,
                 worst={k: f_ser['tried'][0][k] for k in
                        ('position_km', 'position_deg', 'distance_km')},
                 orbits_print=b.orbit_fingerprint(wide))
    fault['objects']['io']['miss']['served'].update(
        f_ser['worst'], spacing_hours=12, basis='orbits_every_12_hours',
        orbit_print=b.orbit_fingerprint(wide))
    why = aborts(fault, out) or ''
    check('#M io' in why and 'over the 2.4 limit' in why,
          "L-567 planted fault caught: a slip over 2.4 served at a wider "
          "spacing (%s)" % why[:110])
    fault = copy.deepcopy(idx)
    f_orb = fault['objects']['io']['osculating_series']['orbits']
    f_orb[1], f_orb[2] = f_orb[2], f_orb[1]
    why = aborts(fault, out) or ''
    check('#M io' in why and 'not in time order' in why,
          "L-567 planted fault caught: an orbit list not in time order (%s)"
          % why[:110])
    fault = copy.deepcopy(idx)
    fault['objects']['io']['osculating_series']['orbits'][3]['M0_deg'] += 0.5
    why = aborts(fault, out) or ''
    check('#M io' in why and 'other orbits than the ones served' in why,
          "L-567 planted fault caught: a miss measured from another orbit "
          "than the one served (%s)" % why[:110])
    fault = copy.deepcopy(idx)
    fault['objects']['earth']['osculating']['M0_deg'] += 0.5
    why = aborts(fault, out) or ''
    check('#M earth' in why and 'another orbit than the one served' in why,
          "L-557 planted fault caught: a one-orbit miss measured from "
          "another orbit than the one served (%s)" % why[:110])

    # 3. The ceiling: 200 degrees a day slips 4.2 at half an hour, so one
    # hour is served and named, not red.
    rm, idx, said, out = build(200.0)
    ser = idx['objects']['io'].get('osculating_series') or {}
    check(rm['structural_validation'] == 'pass' and bool(ser.get('ceiling'))
          and ser.get('spacing_hours') == 1 and len(ser.get('orbits') or []) == 73
          and [c['slug'] for c in idx.get('orbit_ceiling') or []] == ['io']
          and 'STILL OVER THE LIMIT AT ONE HOUR' in said,
          "L-567: a body still over the limit at one hour is served at one "
          "hour, 73 orbits, and named in the index's ceiling list, not red "
          "(%s)" % rm['structural_validation'])

    # 4. A list JPL cannot give costs only the list.
    rm, idx, said, out = build(16.0, series_fails=True)
    io_ = idx['objects']['io']
    check(rm['structural_validation'] == 'pass'
          and 'osculating_series' not in io_
          and io_['miss']['served']['basis'] == 'one_orbit'
          and 'list NOT served (a planted refusal)' in said,
          "L-567: a list JPL cannot give leaves one orbit served with its "
          "one-orbit miss, named, and the build goes on")


def hold_checks(cfg, check):
    """L-525 (hold the bad data; Tony, 2026-11-11, 11:22: "Hold the bad
    data and report, then continue."). Each check is on real builds with
    the fakes, a fault planted by turning a body's check positions a few
    degrees about the pole, so its accuracy test fails as Halley's did:
    - one planted bad body leaves the rest of the site's window as it was;
    - the held body is served from the last good build, and its hold
      survives two more swaps unchanged;
    - the hold ends when the test passes, and says so by name;
    - the held body is in the night's commit title by name (daily_run.py,
      the one home of the title's words);
    - a moon over the limit is NOT held (the coordinator's change 1 of
      Nov 11): it keeps its fresh orbit; a moon JPL does not answer is;
    - a test JPL does not answer holds a Sun-centred body too;
    - a body with no good build to hold at is not served, and named;
    - more than HOLD_LIMIT bodies held is a failed build, not holds: no
      swap, the live cache as it was (the coordinator's change 2)."""
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
    import daily_run as dr
    _fv = b.fetch_vectors_range
    _fe = b.fetch_elements

    def turned(hids, deg=2.0):
        c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))

        def fv(hid, *a, **k):
            pts = _fv(hid, *a, **k)
            if k.get('epoch_jds') is not None and hid in hids:
                pts = {key: dict(p, x=p['x'] * c - p['y'] * s,
                                 y=p['x'] * s + p['y'] * c)
                       for key, p in pts.items()}
            return pts
        return fv

    def build(out, mode, fv=None, fe=None):
        b.fetch_vectors_range = fv or _fv
        b.fetch_elements = fe or _fe
        try:
            return b.run_build(cfg, out, mode=mode, do_commit=False)
        finally:
            b.fetch_vectors_range = _fv
            b.fetch_elements = _fe

    def index(out):
        with open(out / 'coverage_index.json') as f:
            return json.load(f)

    def title(out):
        held, ended, err = dr.served_holds(str(out.parent.parent))
        return err or dr.held_title(held, ended)

    def half(idx):
        sw = idx.get('served_window')
        return None if sw is None else (sw['end_jd'] - sw['start_jd']) / 2.0

    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        build(out, 'first-build')
        build(out, 'nightly')
        clean = index(out)
        good_jupiter = clean['objects']['jupiter']

        rm1 = build(out, 'nightly', fv=turned({'599'}))
        n1 = index(out)
        j1 = n1['objects'].get('jupiter') or {}
        check(rm1['structural_validation'] == 'pass' and j1.get('hold') is not None
              and j1['hold'].get('kind') == 'failed',
              "L-525: a planted bad body (Jupiter, its test 2 degrees off) is HELD "
              "(%s)" % (j1.get('hold') or {}).get('why'))
        check(half(n1) is not None and half(n1) == half(clean),
              "L-525: one planted bad body leaves the rest of the site's window as "
              "it was (%.1f days either side, %.1f before)"
              % (half(n1) or -1, half(clean) or -1))
        check(j1.get('osculating') == good_jupiter['osculating']
              and j1.get('trust') == good_jupiter['trust']
              and j1.get('as_of_today') is None,
              "L-525: the held body is served from the last good build "
              "(its orbit and its own span), its 'you are here' point cleared")
        check(title(out) == "HELD Jupiter -- ",
              "L-525: the held body is in the night's commit title by name (%r)"
              % title(out))

        build(out, 'nightly', fv=turned({'599'}))
        build(out, 'nightly', fv=turned({'599'}))
        n3 = index(out)
        j3 = n3['objects'].get('jupiter') or {}
        check(j3.get('hold') == j1.get('hold')
              and j3.get('osculating') == good_jupiter['osculating']
              and half(n3) == half(clean),
              "L-525: the hold survives two more swaps unchanged (since %s, "
              "drawn from the build of %s)"
              % ((j3.get('hold') or {}).get('since'),
                 ((j3.get('hold') or {}).get('from_generated') or '')[:10]))

        build(out, 'nightly')
        n4 = index(out)
        ended = [e.get('slug') for e in (n4.get('holds') or {}).get('ended', [])]
        check('hold' not in n4['objects']['jupiter'] and ended == ['jupiter']
              and title(out) == "HOLD ENDED Jupiter -- ",
              "L-525: the hold ends when the test passes, by name (%r)" % title(out))

        rm5 = build(out, 'nightly', fv=turned({'301'}))
        n5 = index(out)
        moon = n5['objects'].get('moon') or {}
        worst = max([s['error_deg'] for s in (moon.get('trust') or {}).get('samples', [])]
                    or [0.0])
        check('hold' not in moon and worst > b.TRUST_TOLERANCE_DEG
              and half(n5) == half(clean) and title(out) == "",
              "L-525: a moon over the limit is NOT held: its fresh orbit and its "
              "own short span (worst sample %.2f degrees)" % worst)

        def moon_unanswered(hid, *a, **k):
            if hid == '301':
                raise RuntimeError("simulated: JPL did not answer")
            return _fe(hid, *a, **k)
        build(out, 'nightly', fe=moon_unanswered)
        n6 = index(out)
        moon6 = n6['objects'].get('moon') or {}
        check((moon6.get('hold') or {}).get('kind') == 'unanswered'
              and moon6.get('osculating') == moon.get('osculating'),
              "L-525: a moon JPL does not answer is held, from the last build")

        def jupiter_untested(hid, *a, **k):
            if k.get('epoch_jds') is not None and hid == '599':
                raise RuntimeError("simulated check-vector outage")
            return _fv(hid, *a, **k)
        build(out, 'nightly', fv=jupiter_untested)
        n7 = index(out)
        check(((n7['objects'].get('jupiter') or {}).get('hold') or {}).get('kind')
              == 'untested' and half(n7) == half(clean),
              "L-525: a test JPL does not answer holds the body, and the site "
              "keeps its window")

        before = (out / 'coverage_index.json').read_bytes()

        def dead(*a, **k):
            raise RuntimeError("simulated: JPL down")
        rm8 = build(out, 'nightly', fe=dead, fv=dead)
        check(str(rm8['structural_validation']).startswith('fail')
              and 'held' in str(rm8['structural_validation'])
              and (out / 'coverage_index.json').read_bytes() == before,
              "L-525: more than %d bodies held is a failed build, not holds: no "
              "swap, the live cache as it was (%s)"
              % (b.HOLD_LIMIT, str(rm8['structural_validation'])[:90]))

    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        rm9 = build(out, 'first-build', fv=turned({'599'}))
        n9 = index(out)
        named = [h for h in (n9.get('holds') or {}).get('held', [])
                 if h.get('slug') == 'jupiter']
        check(rm9['structural_validation'] == 'pass'
              and 'jupiter' not in n9['objects'] and named
              and named[0].get('served') is False and half(n9) is not None,
              "L-525: a body with no good build to hold at is not served, and "
              "named (%s)" % (named[0].get('line') if named else 'not named'))


def _no_answer(what):
    """L-553: the error a request that got no answer raises, the shape run
    #58's Deimos met: a connection that timed out."""
    import requests
    return requests.exceptions.ConnectTimeout(
        "HTTPSConnectionPool(host='ssd.jpl.nasa.gov', port=443): Max retries "
        "exceeded (simulated for %s: connect timeout=30)" % what)


def _jpl_503():
    """L-553: JPL's own "temporarily unavailable", as Chariklo met it."""
    import requests
    resp = requests.models.Response()
    resp.status_code = 503
    resp.reason = 'Service Temporarily Unavailable'
    return requests.exceptions.HTTPError(
        "503 Server Error: Service Temporarily Unavailable for url: "
        "https://ssd.jpl.nasa.gov/api/horizons.api (simulated)", response=resp)


def _raise(exc):
    raise exc


def night_hold_checks(cfg, check):
    """L-553 (one body JPL does not answer no longer stops the night;
    Tony, 2026-11-24: "i thought that our rule was that if one body fails,
    we continue and report not turn the whole night red"). Planted nights
    on real builds with the stand-in JPL; each planted fault goes through
    the builder's own ask_jpl, as every real request does, so the second
    try is the builder's. The night's own rows are run on the planted
    folder: the Solar System figures check whole (node, --served), Curve
    error's capture half (hold_captures, night=True), and Artifact 1's
    first test (t1_line).
    1. a moon's test timed out, twice: held (path A);
    2. a moon's test that cannot apply: not held (a guard);
    3. a Sun-centred body's fetch met JPL's 503, twice: held, accepted by
       the figures check by name (path B);
    4. the same with its hold taken off the served entry: red, by name;
    5. a capture craft's questions timed out: held, on its saved layer a
       night old, no distance on the day it does not reach, in the title,
       accepted by Curve error at night; and with no saved layer, the
       build goes on (path C);
    6. the same with its hold taken off: red, by name;
    7. a spacecraft's fetch failed: held, accepted (path D);
    8. a Lagrange point's fetch failed: held, accepted (path E);
    9. Earth held: Artifact 1's T1 names the hold; with it taken off, FAIL;
    10. THE PLANTED NIGHT, 1, 3 and 5 at once: the figures check green
        whole, Curve error's capture half green, the title "HELD Deimos,
        Chariklo, Juno -- ";
    11. one more held than HOLD_LIMIT: a failed build, no swap, as today;
    12. L-581: a path and a Sun-centred body answered with positions that
        are not numbers (0, 0, 0, as JPL's Parker file of Dec 8 gave):
        held at once, no second try (an answer JPL gave; L-553's rule
        stands, Tony's correction of Dec 10), kind not_a_number, the
        figures check green naming both, the night's title naming both;
        with the path's hold taken off, red;
    and the second try: a first try timed out and a second answered, the
    body not held, the count printed; the cap reached, no more second tries.
    """
    import subprocess
    import test_curve_error as tce
    groot = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    gallery_dir = os.path.join(groot, 'gallery')
    if gallery_dir not in sys.path:
        sys.path.insert(0, gallery_dir)
    ask = getattr(b, 'ask_jpl', None) or (lambda call, what=None: call())
    _fv, _fe = b.fetch_vectors_range, b.fetch_elements
    _fp, _bcl = b.fetch_point_vectors, b.build_capture_layer
    saved = dict((n, getattr(b, n, None)) for n in
                 ('SECOND_TRY_PAUSE_S', 'SECOND_TRY_CAP'))
    if hasattr(b, 'SECOND_TRY_PAUSE_S'):
        b.SECOND_TRY_PAUSE_S = 0.0
    tries = getattr(b, 'SECOND_TRIES', {})

    def plant(tests=(), test_once=(), elements=(), paths=(), points=(),
              captures=(), no_n=(), zeros=()):
        """Install a planted JPL: `tests` -- hids whose accuracy test times
        out on every try; `test_once` -- on the first try only; `elements`
        -- hids whose elements fetch meets JPL's 503; `paths` -- path hids
        whose fetch fails; `points` -- point hids; `captures` -- slugs
        whose capture questions time out; `no_n` -- hids served no mean
        motion (a test that cannot apply); `zeros` -- hids whose positions
        JPL answers at 0, 0, 0, read by the builder's own check (L-581)."""
        first = set()

        def fv(hid, *a, **k):
            hid = str(hid)
            if k.get('epoch_jds') is not None and hid in tests:
                return ask(lambda: _raise(_no_answer(hid)), 'the test of %s' % hid)
            if k.get('epoch_jds') is not None and hid in test_once:
                def once():
                    if hid not in first:
                        first.add(hid)
                        raise _no_answer(hid)
                    return _fv(hid, *a, **k)
                return ask(once, 'the test of %s' % hid)
            if k.get('epoch_jds') is None and hid in paths:
                return ask(lambda: _raise(_no_answer(hid)), 'the path of %s' % hid)
            if k.get('epoch_jds') is None and hid in zeros:
                got = _fv(hid, *a, **k)
                flat = dict((day, dict(pt, x=0.0, y=0.0, z=0.0))
                            for day, pt in got.items())
                ctr = a[1] if len(a) > 1 else k.get('center')
                return ask(lambda: b.positions_checked(
                    flat, 'for %s' % hid, hid, ctr), 'the positions of %s' % hid)
            return _fv(hid, *a, **k)

        def fe(hid, *a, **k):
            hid = str(hid)
            if hid in elements:
                return ask(lambda: _raise(_jpl_503()), 'the elements of %s' % hid)
            got = _fe(hid, *a, **k)
            if hid in no_n:
                got = dict(got, n=None)
            return got

        def fp(hid, *a, **k):
            if str(hid) in points:
                return ask(lambda: _raise(_no_answer(hid)), 'the point %s' % hid)
            return _fp(hid, *a, **k)

        def bcl(obj, *a, **k):
            if obj['slug'] in captures:
                return ask(lambda: _raise(_no_answer(obj['slug'])),
                           "%s's capture questions" % obj['slug'])
            return _bcl(obj, *a, **k)
        b.fetch_vectors_range, b.fetch_elements = fv, fe
        b.fetch_point_vectors, b.build_capture_layer = fp, bcl

    def unplant():
        b.fetch_vectors_range, b.fetch_elements = _fv, _fe
        b.fetch_point_vectors, b.build_capture_layer = _fp, _bcl

    def build(out, mode, day=0, **planted):
        plant(**planted)
        b._NOW_OVERRIDE = FIXED_NOW + timedelta(days=day)
        try:
            with contextlib.redirect_stdout(io.StringIO()) as said:
                rm = b.run_build(cfg, out, mode=mode, do_commit=False)
        finally:
            unplant()
            b._NOW_OVERRIDE = FIXED_NOW
        return rm, said.getvalue()

    def index(out):
        with open(out / 'coverage_index.json') as f:
            return json.load(f)

    def figures(out):
        """The Solar System figures check, whole, on the planted folder:
        (exit, its accepted line, its FAIL lines)."""
        try:
            r = subprocess.run(['node', os.path.join(groot, 'documentation',
                                                     'smoke_solar_system_figures.js'),
                                '--served', str(out)],
                               capture_output=True, text=True, cwd=groot)
        except OSError as e:
            return -1, 'node could not run (%s)' % e, []
        acc = [x for x in r.stdout.splitlines()
               if x.startswith('Held bodies accepted')]
        fails = [x.strip() for x in r.stdout.splitlines() if x.startswith('  ')
                 and r.returncode != 0]
        return r.returncode, (acc[0] if acc else 'no accepted line'), fails

    def held_of(idx):
        return [h.get('slug') for h in (idx.get('holds') or {}).get('held', [])]

    def title(out):
        held, ended, err = dr.served_holds(str(out.parent.parent))
        return err or dr.held_title(held, ended)

    def strip_hold(out, slug):
        p = out / 'coverage_index.json'
        whole = p.read_bytes()
        d = json.loads(whole.decode('ascii'))
        d['objects'][slug].pop('hold', None)
        p.write_bytes(json.dumps(d).encode('ascii'))
        return lambda: p.write_bytes(whole)

    try:
        # ---- the planted night: Deimos's test, Chariklo's fetch, Juno's
        # capture questions, a day after the last good build.
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            out.mkdir(parents=True)
            build(out, 'first-build')
            build(out, 'nightly')
            good = index(out)
            rm, said = build(out, 'nightly', day=1, tests={'402'},
                             elements={'1997 CU26'}, captures={'juno'})
            n = index(out)
            o = n['objects']
            de, ch, ju = o.get('deimos') or {}, o.get('chariklo') or {}, o.get('juno') or {}
            jc = ju.get('capture') or {}
            check(rm['structural_validation'] == 'pass'
                  and (de.get('hold') or {}).get('kind') == 'untested'
                  and 'did not answer its accuracy test' in (de.get('hold') or {}).get('why', '')
                  and de.get('trust') == good['objects']['deimos']['trust']
                  and de.get('osculating') == good['objects']['deimos']['osculating'],
                  "L-553 (1, path A): Deimos's test timed out twice; Deimos HELD "
                  "at its last good build, its measured error kept (%s)"
                  % (de.get('hold') or {}).get('why', 'not held'))
            check((ch.get('hold') or {}).get('kind') == 'unanswered'
                  and '503' in (ch.get('hold') or {}).get('why', '')
                  and ch.get('as_of_today') is None,
                  "L-553 (3, path B): Chariklo's fetch met JPL's 503 twice; held, "
                  "served with no 'you are here' point (%s)"
                  % (ch.get('hold') or {}).get('why', 'not held'))
            nf = jc.get('no_figure_days') or []
            jp = json.load(open(out / ju['positions']['file'])) if ju.get('positions') else {}
            nfj = tce.rs.nofig_of(jp) if hasattr(tce.rs, 'nofig_of') else None
            at = tce.rs.position_at(tce.rs._series(jp), nfj[0] + 0.5, nofig=nfj) \
                if nfj else None
            check(jc.get('last_good') is True and jc.get('saved_layer') is True
                  and len(nf) == 1 and nf[0] == b._jd_to_dt(
                      jc['span']['end_jd'] - 0.5).strftime(b.DAY_KEY)
                  and (ju.get('hold') or {}).get('kind') == 'capture'
                  and at is not None and at['err_km'] is None,
                  "L-553 (5, path C): Juno's capture questions timed out; held "
                  "on its saved layer a night old, no distance on the one day "
                  "it does not reach (%s), the room giving no figure there (%s)"
                  % (', '.join(nf) or 'none', (at or {}).get('err_from')))
            listed = held_of(n)
            check(sorted(listed) == ['chariklo', 'deimos', 'juno']
                  and title(out) == "HELD Deimos, Chariklo, Juno -- "
                  and tries.get('made') == 3 and tries.get('answered') == 0
                  and '[SECOND TRY] 3 second tries made, 0 answered' in said,
                  "L-553 (10): the planted night's title names all three (%r); "
                  "three second tries made, none answered, said in the summary"
                  % title(out))
            code, acc, fails = figures(out)
            check(code == 0 and 'accepted by their named hold (2)' in acc
                  and 'deimos (untested' in acc and 'chariklo (unanswered' in acc,
                  "L-553 (10): the Solar System figures check, whole, is GREEN "
                  "on the planted night (exit %d): %s%s"
                  % (code, acc, ('; ' + '; '.join(fails[:3])) if fails else ''))
            lines, bad, _held = tce.hold_captures(n, cfg, night=True, served=str(out))
            acc_c = [x for x in lines if 'accepted by their named hold' in x]
            check(not bad and acc_c and '(1): juno' in acc_c[0],
                  "L-553 (10): Curve error's capture half, at night, is GREEN "
                  "on the planted night: %s%s"
                  % ((acc_c[0].strip() if acc_c else 'no accepted line'),
                     ('; ' + '; '.join(bad[:2])) if bad else ''))
            undo = strip_hold(out, 'chariklo')
            try:
                code4, _a4, fails4 = figures(out)
            finally:
                undo()
            check(code4 == 1 and any('chariklo' in f and 'no hold is named' in f
                                     for f in fails4),
                  "L-553 (4): planted -- Chariklo's hold taken off, the figures "
                  "check is RED by name (%s)"
                  % ('; '.join(f for f in fails4 if 'no hold is named' in f)[:110]
                     or code4))
            n_strip = json.loads(json.dumps(n))
            n_strip['objects']['juno'].pop('hold', None)
            _l6, bad6, _h6 = tce.hold_captures(n_strip, cfg, night=True,
                                               served=str(out))
            check(any('juno' in x and 'no hold named' in x for x in bad6),
                  "L-553 (6): planted -- Juno's hold taken off, Curve error is "
                  "RED by name (%s)" % ('; '.join(bad6)[:110] or 'not red'))

        # ---- a capture craft with no saved layer: its first night.
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            out.mkdir(parents=True)
            rm, _s = build(out, 'first-build', captures={'juno'})
            n = index(out) if (out / 'coverage_index.json').exists() else {}
            ju = (n.get('objects') or {}).get('juno') or {}
            jc = ju.get('capture') or {}
            days = int(round(jc['span']['end_jd'] - jc['span']['start_jd'])) \
                if jc.get('span') else -1
            lines, bad, _h = tce.hold_captures(n, cfg, night=True, served=str(out)) \
                if n else ([], ['no cache built'], [])
            check(rm['structural_validation'] == 'pass'
                  and jc.get('saved_layer') is False
                  and len(jc.get('no_figure_days') or []) == days
                  and 'juno' in held_of(n) and not bad,
                  "L-553 (5): a capture craft with no saved layer no longer "
                  "stops the build at #O (%s): held, no distance on all %d "
                  "day(s), Curve error green at night%s"
                  % (str(rm['structural_validation'])[:40], days,
                     ('; ' + '; '.join(bad[:2])) if bad else ''))

        # ---- a path and a point JPL does not answer; Earth held.
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            out.mkdir(parents=True)
            build(out, 'first-build')
            build(out, 'nightly')
            rm, _s = build(out, 'nightly', day=1, paths={'-31'}, points={'3012'},
                           elements={'399'})
            n = index(out)
            o = n['objects']
            v1, l2, ea = o.get('voyager_1') or {}, o.get('em_l2') or {}, o.get('earth') or {}
            code, acc, fails = figures(out)
            check(rm['structural_validation'] == 'pass'
                  and (v1.get('hold') or {}).get('kind') == 'unanswered'
                  and (l2.get('hold') or {}).get('kind') == 'unanswered'
                  and code == 0 and 'voyager_1 (unanswered' in acc
                  and 'em_l2 (unanswered' in acc,
                  "L-553 (7, 8, paths D and E): Voyager 1's path and EM-L2's "
                  "days unanswered; both held, the figures check green and "
                  "naming both (exit %d): %s%s"
                  % (code, acc, ('; ' + '; '.join(fails[:3])) if fails else ''))
            why_a1 = None
            try:
                from assembler.tests import test_artifact1_earth as a1
                t1 = getattr(a1, 't1_line', None)
            except Exception as e:      # the check fails, by name
                t1, why_a1 = None, str(e)
            if t1 is not None:
                line9 = t1(ea, n)[0]
                n9 = json.loads(json.dumps(n))
                n9['objects']['earth'].pop('hold', None)
                line9b = t1(n9['objects']['earth'], n9)[0]
            else:
                line9 = line9b = 'no t1_line (%s)' % (why_a1 or 'not in the test')
            check((ea.get('hold') or {}).get('kind') == 'unanswered'
                  and line9.endswith('OK') and 'HELD' in line9
                  and line9b.endswith('FAIL'),
                  "L-553 (9, path F): Earth held; Artifact 1's T1 names the "
                  "hold (%s); planted -- its hold taken off, T1 FAILs"
                  % line9[:110])

        # ---- L-581: positions that are not numbers, a path and an orbit.
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            out.mkdir(parents=True)
            build(out, 'first-build')
            build(out, 'nightly')
            rm, said = build(out, 'nightly', day=1, zeros={'-31', '1997 CU26'})
            n = index(out)
            o = n['objects']
            v1, ch = o.get('voyager_1') or {}, o.get('chariklo') or {}
            hv, hc = v1.get('hold') or {}, ch.get('hold') or {}
            words = getattr(b, 'NOT_A_NUMBER_WORDS', 'no words')
            code, acc, fails = figures(out)
            ttl = title(out)
            check(rm['structural_validation'] == 'pass'
                  and hv.get('kind') == 'not_a_number' and words in hv.get('why', '')
                  and hc.get('kind') == 'not_a_number' and words in hc.get('why', '')
                  and v1.get('as_of_today') is None
                  and sorted(held_of(n)) == ['chariklo', 'voyager_1']
                  and tries.get('made') == 0 and words not in
                  ' '.join(x for x in said.splitlines() if '[SECOND TRY]' in x)
                  and code == 0 and 'voyager_1 (not_a_number' in acc
                  and 'chariklo (not_a_number' in acc
                  and ttl.startswith('HELD ') and 'Voyager 1' in ttl
                  and 'Chariklo' in ttl,
                  "L-581 (12): Voyager 1's path and Chariklo answered at 0, 0, 0; "
                  "no second try (an answer JPL gave); both HELD at once "
                  "by name (%s), the night's title %r, the figures check "
                  "green (exit %d): %s%s"
                  % (hv.get('why', 'not held')[:90], ttl, code, acc,
                     ('; ' + '; '.join(fails[:3])) if fails else ''))
            back = strip_hold(out, 'voyager_1')
            try:
                code2, _acc2, fails2 = figures(out)
            finally:
                back()
            check(code2 != 0 and any('voyager_1' in f for f in fails2),
                  "L-581 (12), planted: Voyager 1's hold taken off its served "
                  "entry, the figures check red, naming it (exit %d): %s"
                  % (code2, '; '.join(f for f in fails2 if 'voyager_1' in f)[:140]
                     or 'no FAIL line'))

        # ---- the second try, the cap, a test that cannot apply, the limit.
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            out.mkdir(parents=True)
            build(out, 'first-build')
            rm, said = build(out, 'nightly', test_once={'402'})
            de = index(out)['objects'].get('deimos') or {}
            check('hold' not in de and (de.get('trust') or {}).get('window_days')
                  and tries.get('made') == 1 and tries.get('answered') == 1
                  and '[SECOND TRY] 1 second tries made, 1 answered' in said,
                  "L-553: the second try -- Deimos's test timed out once and "
                  "was answered the second time; not held, the count said")
            if hasattr(b, 'SECOND_TRY_CAP'):
                b.SECOND_TRY_CAP = 2
            try:
                rm, said = build(out, 'nightly', tests={'401', '402', '501', '606'})
            finally:
                if hasattr(b, 'SECOND_TRY_CAP'):
                    b.SECOND_TRY_CAP = saved['SECOND_TRY_CAP']
            held = held_of(index(out))
            check(tries.get('made') == 2 and tries.get('refused_by_cap') == 2
                  and sorted(held) == ['deimos', 'io', 'phobos', 'titan']
                  and 'the cap refused 2 more' in said,
                  "L-553: the cap -- four tests timed out, two second tries "
                  "made, the cap refused two more; all four held (%s)"
                  % ', '.join(held))
            rm, _s = build(out, 'nightly', no_n={'402'})
            de = index(out)['objects'].get('deimos') or {}
            check('hold' not in de and (de.get('trust') or {}).get('window_days') is None,
                  "L-553 (2): a guard -- a moon's test that cannot apply (no "
                  "mean motion) is NOT held; it keeps its own treatment")
            before = (out / 'coverage_index.json').read_bytes()
            rm, _s = build(out, 'nightly', tests={'301', '401', '402', '501', '606'},
                           elements={'1997 CU26'})
            check(str(rm['structural_validation']).startswith('fail')
                  and 'more than %d' % b.HOLD_LIMIT in rm['structural_validation']
                  and (out / 'coverage_index.json').read_bytes() == before,
                  "L-553 (11): a guard -- six held, one more than HOLD_LIMIT: a "
                  "failed build, no swap, as today (%s)"
                  % str(rm['structural_validation'])[:90])

        # ---- L-525 (Dec 12, 2026; Tony's words of 20:22, "this was
        # intended as a general rule when single bodies failed for some
        # reason is not cause to make the entire night fail"): a hold after
        # the night's checks, at the cache the swap replaced. Night 112's
        # Phoebe (View centre) and a body on a positions file (Curve
        # error's Dec 3 comet).
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            prev = out.parent / 'solar-system.prev'
            out.mkdir(parents=True)
            build(out, 'first-build')
            build(out, 'nightly')
            build(out, 'nightly', day=1)
            good = json.load(open(prev / 'coverage_index.json'))
            path_slug = sorted(k for k, v in good['objects'].items()
                               if isinstance(v.get('positions'), dict)
                               and v['positions'].get('file') and not v.get('hold')
                               and v.get('capture') is None
                               and v.get('point') is None)[0]
            line = ('with saturn at the middle its 32-bit error is 0.5496 km, '
                    'not under 0.5 km')
            before = (out / 'coverage_index.json').read_bytes()
            with contextlib.redirect_stdout(io.StringIO()):
                held, refused = b.hold_after_checks(out, prev, [
                    ('phoebe', 'View centre', line),
                    (path_slug, 'Curve error', 'at JD 2461389.5000: missed by '
                     '9 km, printed by 3 km')], today='2026-12-13')
            n = index(out)
            ph, pp = n['objects'].get('phoebe') or {}, n['objects'].get(path_slug) or {}
            hp = ph.get('hold') or {}
            same = dict(good['objects']['phoebe'], as_of_today=None)
            same_p = dict(good['objects'][path_slug], as_of_today=None)
            pf = good['objects'][path_slug]['positions']['file']
            check(not refused and hp.get('kind') == 'check'
                  and hp.get('check') == 'View centre'
                  and hp.get('since') == '2026-12-13' and line in hp.get('why', '')
                  and hp.get('from_generated') == good['generated']
                  and hp.get('passed_before') is True
                  and dict(ph, hold=None) == dict(same, hold=None)
                  and dict(pp, hold=None) == dict(same_p, hold=None)
                  and (out / pf).read_bytes() == (prev / pf).read_bytes()
                  and sorted(held_of(n)) == sorted(['phoebe', path_slug]),
                  "L-525 (Dec 12): Phoebe (View centre) and %s (Curve error) "
                  "HELD after the checks at the cache the swap replaced, whole, "
                  "its positions file with it (%s)"
                  % (path_slug, '; '.join(refused) or hp.get('why', 'not held')[:60]))
            t = title(out)
            check(t.startswith("HELD ") and "Phoebe (View centre)" in t
                  and "(Curve error)" in t,
                  "L-525 (Dec 12): the night's title names each body with its "
                  "check (%r)" % t)
            code, acc, fails = figures(out)
            check(code == 0 and 'phoebe (check since 2026-12-13)' in acc,
                  "L-525 (Dec 12): the Solar System figures check, whole, is "
                  "GREEN with Phoebe held after the checks (exit %d): %s%s"
                  % (code, acc, ('; ' + '; '.join(fails[:3])) if fails else ''))
            after = (out / 'coverage_index.json').read_bytes()
            check(after != before, "L-525 (Dec 12): the hold wrote the served index")
            # A body already held is not held again; nothing is written.
            with contextlib.redirect_stdout(io.StringIO()):
                h2, r2 = b.hold_after_checks(out, prev, [('phoebe', 'View centre', line)])
            check(not h2 and any('already held' in x for x in r2)
                  and (out / 'coverage_index.json').read_bytes() == after,
                  "L-525 (Dec 12): a guard -- a body already held is not held "
                  "again, and nothing is written (%s)" % '; '.join(r2))
            # A body the replaced cache does not serve: refused, nothing written.
            prev2 = Path(td) / 'prev2'
            prev2.mkdir()
            g2 = json.loads(json.dumps(good))
            g2['objects'].pop('titan', None)
            (prev2 / 'coverage_index.json').write_text(json.dumps(g2))
            with contextlib.redirect_stdout(io.StringIO()):
                h3, r3 = b.hold_after_checks(out, prev2, [('titan', 'View centre', line)])
            check(not h3 and any('titan' in x and 'does not serve it' in x for x in r3)
                  and (out / 'coverage_index.json').read_bytes() == after,
                  "L-525 (Dec 12): a guard -- a body with nothing to hold at is "
                  "refused, by name, and nothing is written (%s)" % '; '.join(r3))
            # More than HOLD_LIMIT in all: refused, nothing written.
            moons = [k for k, v in good['objects'].items()
                     if v.get('stored_center') not in (None, 'sun') and k != 'phoebe'
                     and not v.get('hold')][:b.HOLD_LIMIT]
            with contextlib.redirect_stdout(io.StringIO()):
                h4, r4 = b.hold_after_checks(out, prev, [(m, 'View centre', line) for m in moons])
            check(not h4 and any('more than HOLD_LIMIT' in x for x in r4)
                  and (out / 'coverage_index.json').read_bytes() == after,
                  "L-525 (Dec 12): a guard -- more than HOLD_LIMIT held in all "
                  "is refused, and nothing is written (%s)" % '; '.join(r4))
            # The next build makes Phoebe fresh and ends its hold by name.
            build(out, 'nightly', day=2)
            n2 = index(out)
            ended = [e for e in (n2.get('holds') or {}).get('ended', [])
                     if e.get('slug') == 'phoebe']
            check(not (n2['objects']['phoebe'].get('hold'))
                  and ended and "its fresh orbit passed tonight's checks" in ended[0]['line'],
                  "L-525 (Dec 12): the next build serves Phoebe fresh and ends its "
                  "hold by name (%s)" % (ended[0]['line'] if ended else 'no line'))
            # Failing again that night: held again, its first day kept.
            with contextlib.redirect_stdout(io.StringIO()):
                h5, r5 = b.hold_after_checks(out, prev, [('phoebe', 'View centre', line)],
                                             today='2026-12-14')
            n3 = index(out)
            hp5 = n3['objects']['phoebe'].get('hold') or {}
            check(not r5 and hp5.get('since') == '2026-12-13'
                  and not [e for e in n3['holds']['ended'] if e.get('slug') == 'phoebe'],
                  "L-525 (Dec 12): held again the next night, its first day kept "
                  "and its HOLD ENDED line taken back (%s)"
                  % ('; '.join(r5) or hp5.get('since')))
    finally:
        unplant()
        for k, v in saved.items():
            if v is not None:
                setattr(b, k, v)


# L-297: the stand-in entries for the points, used when the config has none
# yet (the objects mirror fills a point's words from the orrery's export);
# the config's own when it has them.
def point_cfg(cfg):
    c = json.loads(json.dumps(cfg))
    if any(o.get('category') == b.POINT_CATEGORY for o in c['objects']):
        return c
    for slug, hid, name, centre in (('em_l2', '3012', 'EM-L2', 'earth'),
                                    ('semb_l1', '31', 'SEMB-L1', 'sun')):
        c['objects'].append({
            'slug': slug, 'name': slug, 'horizons_id': hid, 'id_type': 'id',
            'horizons_name': name, 'category': b.POINT_CATEGORY,
            'availability': 'point', 'parent': centre,
            'canonical_center': '@399' if centre == 'earth' else '@sun',
            'center_slug': centre, 'canonical_frame': 'arc-natural',
            'trajectory_of': None, 'trace_policy': 'none'})
    return c


def point_checks(cfg, check):
    """L-297 (the Lagrange points): the fourth serving shape, on real
    builds with the stand-in JPL above."""
    pc = point_cfg(cfg)
    pts = [o for o in pc['objects'] if b.is_point(o)]
    slugs = [o['slug'] for o in pts]
    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        with contextlib.redirect_stdout(io.StringIO()):
            rm = b.run_build(pc, out, mode='first-build', do_commit=False)
        idx = json.load(open(out / 'coverage_index.json'))
        objs, sw = idx['objects'], idx['served_window']
        bad = {}
        for s in slugs:
            got = b.point_problems(objs.get(s, {}), sw, out) if s in objs \
                else ['not served']
            o = objs.get(s, {})
            if not (o.get('osculating') is None and o.get('positions')
                    and o.get('as_of_today')
                    and (o.get('point') or {}).get('last_good') is False):
                got = got + ['not served as a fresh point']
            if got:
                bad[s] = got
        check(rm['structural_validation'] == 'pass' and sw and not bad,
              "L-297: each Lagrange point served its positions across the "
              "window and a day past each edge, today's point, no elements "
              "(%d: %s; %s; problems: %s)"
              % (len(slugs), ", ".join(slugs), rm['structural_validation'],
                 bad or "none"))
        served_order = list(objs)
        config_order = [o['slug'] for o in pc['objects']]
        check(served_order == config_order,
              "L-297: every body served in its config place, the points "
              "though fetched last (%s at %s)"
              % (slugs[0], served_order.index(slugs[0])
                 if slugs[0] in served_order else 'nowhere'))
        pf = json.load(open(out / objs[slugs[0]]['positions']['file']))
        t = pf['data']['t']
        check(pf['unit'] == 'km' and t[0] <= sw['start_jd'] - 1 + 1e-3
              and t[-1] >= sw['end_jd'] + 1 - 1e-3,
              "L-297: %s's file runs JD %.2f to %.2f, the window JD %.2f to "
              "%.2f, %d points" % (slugs[0], t[0], t[-1], sw['start_jd'],
                                 sw['end_jd'], len(t)))

        # The window is the same with and without the points.
        with tempfile.TemporaryDirectory() as td2:
            out2 = Path(td2) / 'data' / 'solar-system'
            out2.mkdir(parents=True)
            bare = json.loads(json.dumps(pc))
            bare['objects'] = [o for o in bare['objects'] if not b.is_point(o)]
            with contextlib.redirect_stdout(io.StringIO()):
                b.run_build(bare, out2, mode='first-build', do_commit=False)
            sw2 = json.load(open(out2 / 'coverage_index.json'))['served_window']
        half = (sw['end_jd'] - sw['start_jd']) / 2.0
        check(sw2 and abs(half - (sw2['end_jd'] - sw2['start_jd']) / 2.0) < 1e-6,
              "L-297: the window is as wide with the points as without them "
              "(%.2f days either side)" % half)

        # Planted: a point let into the window, with a half-day span.
        results = [{'slug': o['slug'], 'obj': o,
                    'trust': objs.get(o['slug'], {}).get('trust'),
                    'hold': objs.get(o['slug'], {}).get('hold')}
                   for o in pc['objects']]
        leak = dict(pts[0], canonical_frame='heliocentric')
        results.append({'slug': 'leak', 'obj': leak,
                        'trust': {'window_days': 0.5}})
        kept, _f = b.served_window_from(results, 2461000.0)
        real = b.is_point
        b.is_point = lambda o: False
        try:
            narrowed, _f2 = b.served_window_from(results, 2461000.0)
        finally:
            b.is_point = real
        check(kept and abs(kept['end_jd'] - 2461000.0 - half) < 1e-6
              and narrowed and abs(narrowed['end_jd'] - 2461000.5) < 1e-9,
              "L-297: a point in the window's frame with a half-day span "
              "leaves the window as it is (%.2f days); planted fault caught -- "
              "let in, it narrows the window to %.1f days"
              % ((kept['end_jd'] - 2461000.0) if kept else -1,
                 (narrowed['end_jd'] - 2461000.0) if narrowed else -1))

        # #L, each way a served point can be wrong, planted on copies.
        o0 = objs[slugs[0]]
        path = out / o0['positions']['file']
        whole = path.read_bytes()

        def with_file(keep):
            d = json.loads(whole.decode('ascii'))
            idxs = [i for i in range(len(d['data']['t'])) if keep(i)]
            for ax in ('t', 'x', 'y', 'z'):
                d['data'][ax] = [d['data'][ax][i] for i in idxs]
            path.write_bytes(json.dumps(d).encode('ascii'))

        n = len(t)
        # an hour inside the band near today, and a day far from it
        hour_i = next(i for i in range(1, n - 1) if t[i + 1] - t[i - 1] < 0.1)
        plants = [
            ("elements served", dict(o0, osculating={'a_au': 1.0}), None,
             "elements"),
            ("the window's frame", dict(o0, canonical_frame='heliocentric'),
             None, "frame"),
            ("no today's point", dict(o0, as_of_today=None), None,
             "today's point"),
            ("the last day short of the edge", o0, lambda i: i < n - 2,
             "last day"),
            ("a gap of two days", o0, lambda i: i != 5, "days between"),
            # Tony's ruling of 2026-11-19: an hour apart near today.
            ("an hour missing near today", o0, lambda i: i != hour_i,
             "hours near today"),
            ("no hours near today", dict(o0, point=dict(o0['point'],
                                                        near=None)),
             None, "no hours near today"),
        ]
        caught = []
        for label, block, keep, word in plants:
            if keep:
                with_file(keep)
            got = b.point_problems(block, sw, out)
            path.write_bytes(whole)
            caught.append((label, any(word in g for g in got)))
        check(all(c for _l, c in caught),
              "L-297: #L refuses each planted fault (%s)"
              % ", ".join("%s %s" % (l, "caught" if c else "MISSED")
                          for l, c in caught))
        # A dry run of one point serves no window: the point's own is used,
        # and with neither the check says so rather than pass.
        with_file(lambda i: i < n - 2)
        own = b.point_problems(o0, None, out)
        none = b.point_problems(dict(o0, point=dict(o0['point'], window=None)),
                                None, out)
        path.write_bytes(whole)
        check(any('last day' in g for g in own)
              and any('no window' in g for g in none),
              "L-297: with no served window, a short file is held to the "
              "window the point was fetched across (%s); with none at all, "
              "named (%s)" % ('; '.join(own)[:60], '; '.join(none)[:40]))
        with_file(lambda i: i < n - 2)
        try:
            b.assert_structural(idx, out)
            why = "passed"
        except b.ValidationAbort as e:
            why = str(e)
        path.write_bytes(whole)
        check(why.startswith('#L %s' % slugs[0]),
              "L-297: a build whose point stops short of the window ABORTs "
              "by name (%s)" % why[:100])

        # A failed fetch: served last-good, today's point nulled.
        # L-553 moved this pin on purpose: a point served its saved days is
        # now HELD and counts against HOLD_LIMIT, so JPL failing every
        # point at once (eight here) is a failed build, as any outage of
        # more than five bodies is; the case plants one point.
        real_fp = b.fetch_point_vectors
        one = next(o for o in pts if o['slug'] == slugs[0])['horizons_id']

        def dead_one(hid, *a, **k):
            if str(hid) == str(one):
                raise RuntimeError("simulated: JPL did not answer this point")
            return real_fp(hid, *a, **k)

        def dead(*a, **k):
            raise RuntimeError("simulated: JPL down")
        b.fetch_point_vectors = dead_one
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                rm2 = b.run_build(pc, out, mode='nightly', do_commit=False)
        finally:
            b.fetch_point_vectors = real_fp
        idx2 = json.load(open(out / 'coverage_index.json'))
        o2 = idx2['objects'].get(slugs[0], {})
        held2 = [h.get('slug') for h in (idx2.get('holds') or {}).get('held', [])]
        check(rm2['structural_validation'] == 'pass'
              and o2.get('as_of_today') is None
              and (o2.get('point') or {}).get('last_good') is True
              and o2.get('positions')
              and (o2.get('hold') or {}).get('kind') == 'unanswered'
              and held2 == [slugs[0]],
              "L-297, moved by L-553: a point JPL does not answer is served "
              "its archived days, last_good, today's point nulled, and HELD "
              "by name (%s; held %s)"
              % (rm2['structural_validation'], ', '.join(held2) or 'none'))
        if len(slugs) > b.HOLD_LIMIT:
            before2 = (out / 'coverage_index.json').read_bytes()
            b.fetch_point_vectors = dead
            try:
                with contextlib.redirect_stdout(io.StringIO()):
                    rm2b = b.run_build(pc, out, mode='nightly', do_commit=False)
            finally:
                b.fetch_point_vectors = real_fp
            check(str(rm2b['structural_validation']).startswith('fail')
                  and (out / 'coverage_index.json').read_bytes() == before2,
                  "L-553: JPL answering none of the %d points is more than "
                  "HOLD_LIMIT held: a failed build, no swap (%s)"
                  % (len(slugs), str(rm2b['structural_validation'])[:80]))
        with contextlib.redirect_stdout(io.StringIO()):
            rm3 = b.run_build(pc, out, mode='nightly', do_commit=False)
        check(rm3['structural_validation'] == 'pass',
              "L-297: the next nightly build passes, the shrink gate with it "
              "(%s)" % rm3['structural_validation'])

    # JPL answering a number under another name: refused by name.
    wrong = json.loads(json.dumps(pc))
    wrong['objects'] = [o for o in wrong['objects'] if not b.is_point(o)]
    wrong['objects'].append(dict(pts[0], slug='em_l3_probe',
                                 horizons_id='3013', horizons_name='EM-L3'))
    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        with contextlib.redirect_stdout(io.StringIO()):
            rm4 = b.run_build(wrong, out, mode='first-build', do_commit=False)
    said = rm4['objects'].get('em_l3_probe', '')
    check('JPL answered' in said and 'Dobrovoleva' in said
          and 'dropped' in said,
          "L-297: a point JPL answers as an asteroid is refused by name, "
          "not served (%s)" % said[:110])

    # No point's number is read as a centre; planted: a lookup that reads
    # 31 as 3, the Earth-Moon barycentre.
    def asked_as_centre(resolve):
        found = []
        for o in pts:
            for asked in (o['horizons_id'], '@' + o['horizons_id']):
                try:
                    found.append((o['slug'], asked, resolve(asked)))
                except ValueError:
                    pass
        return found

    def planted_lookup(c):
        got = b.CENTER_SLUG_MAP.get(str(c).lstrip('@')[:1])
        if got is None:
            raise ValueError(c)
        return got
    read = asked_as_centre(b.resolve_center_slug)
    caught = asked_as_centre(planted_lookup)
    check(not read and any(g == 'earth_moon_barycenter'
                           for _s, _a, g in caught),
          "L-297: no Lagrange point's number resolves to a centre (%d "
          "points, %s); planted fault caught -- a lookup reading the first "
          "digit takes %s as the Earth-Moon barycentre"
          % (len(pts), read or "none read",
             caught[0][1] if caught else "none"))


# L-538 (the orbiters' printed error): two stand-in craft captured by
# Earth on 2026-01-01, each looping around it as the planet goes round the
# Sun. The slow one's loop (5 days, 30,000 km) is too fast for a point a
# day and slow enough for a fine layer across the whole window; the fast
# one's (4 hours, 4,500 km) would need more fine points across the window
# than the limit, so it is served fine points in the band only. The
# stand-in answers on JPL's clock, 69 s ahead of the UTC asked, and for
# any step in minutes, hours or days.
LOOPS = {'-901': (5.0, 2e-4), '-902': (4.0 / 24.0, 3e-5)}
_LOOP_J0 = 2461041.5          # 2026-01-01 00:00
_LOOP_TDB = 69.184 / 86400.0


def _loop_stride_min(step):
    s = str(step).strip().lower()
    for unit, mult in (('d', 1440), ('h', 60), ('m', 1)):
        if s.endswith(unit):
            return mult * int(s[:-1])
    return 1440


def loop_position(hid, jd, around_planet=False):
    period, rad = LOOPS[hid]
    th = 2 * math.pi * (jd - _LOOP_J0) / 365.25
    ph = 2 * math.pi * (jd - _LOOP_J0) / period
    loop = (rad * math.cos(ph), rad * math.sin(ph), 0.3 * rad * math.sin(ph))
    if around_planet:
        return loop
    return (math.cos(th) + loop[0], math.sin(th) + loop[1], loop[2])


def capture_cfg(cfg, departure=None):
    """Every body but the paths and the points, and the two stand-in
    craft, each with a plan whose arrival at Earth stays (or leaves on
    `departure`)."""
    c = json.loads(json.dumps(cfg))
    base = next(o for o in c['objects'] if o.get('category') == 'spacecraft')
    keep = [o for o in c['objects']
            if o.get('category') not in ('spacecraft', b.POINT_CATEGORY)]
    events = [{'body': 'Earth', 'kind': 'arrival', 'stays': departure is None,
               'closest': '2026-01-01 00:00', 'dist_km': 30000.0,
               'window': ['2025-12-31 00:00', '2026-01-02 00:00'],
               'step': '1d'}]
    if departure:
        events.append({'body': 'Earth', 'kind': 'departure', 'stays': False,
                       'closest': departure, 'dist_km': 30000.0,
                       'window': [departure, departure], 'step': '1d'})
    for slug, hid in (('orbiter_slow', '-901'), ('orbiter_fast', '-902')):
        o = json.loads(json.dumps(base))
        o.update(slug=slug, name=slug, horizons_id=hid, horizons_name=slug)
        o.pop('overrides', None)
        o['path'] = {'made': '2026-07-01',
                     'span': {'start': '2025-01-01', 'end': '2028-01-01'},
                     'backbone': {'step': '7d', 'thin_tol_au': 0.02},
                     'events': json.loads(json.dumps(events))}
        keep.append(o)
    c['objects'] = keep
    return c


def capture_checks(cfg, check):
    """L-538: a craft inside a capture is served a fine layer across the
    window, day by day, by both tests, or in the band only past the limit;
    the validator's #O refuses each way it can be wrong, planted."""
    import test_curve_error as tce
    stand_in = b.fetch_vectors_range

    def loop_vectors(horizons_id, id_type, center, start_dt, stop_dt,
                     step='1d', hkwargs=None, epoch_jds=None,
                     key_fmt='%Y-%m-%d'):
        if str(horizons_id) not in LOOPS or epoch_jds is not None:
            return stand_in(horizons_id, id_type, center, start_dt, stop_dt,
                            step, hkwargs, epoch_jds, key_fmt)
        around = str(center).lstrip('@') not in ('sun', '10', '0')
        stride = timedelta(minutes=_loop_stride_min(step))
        out = {}
        d = start_dt
        while d <= stop_dt:
            jd = b._dt_to_jd(d) + _LOOP_TDB
            x, y, z = loop_position(str(horizons_id), jd, around)
            key = (d + timedelta(seconds=69.184)).strftime(key_fmt)
            out[key] = {'jd': jd, 'x': x, 'y': y, 'z': z}
            d += stride
        return out

    cc = capture_cfg(cfg)
    b.fetch_vectors_range = loop_vectors
    try:
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            out.mkdir(parents=True)
            with contextlib.redirect_stdout(io.StringIO()) as said:
                rm = b.run_build(cc, out, mode='first-build', do_commit=False)
            idx = json.load(open(out / 'coverage_index.json'))
            objs, sw = idx['objects'], idx['served_window']
            slow, fast = objs.get('orbiter_slow', {}), objs.get('orbiter_fast', {})
            cs, cf = slow.get('capture') or {}, fast.get('capture') or {}
            fine_steps = sorted(set(cs.get('steps', {}).values()))
            check(rm['structural_validation'] == 'pass'
                  and cs.get('shape') == 'whole' and cf.get('shape') == 'band'
                  and min(fine_steps or [1440]) < 1440
                  and '[CAPTURE] orbiter_slow by Earth since 2026-01-01; '
                      'orbiter_fast by Earth since 2026-01-01' in said.getvalue(),
                  "L-538: each craft in a capture found by its plan and named; "
                  "the slow loop served whole across the window, refined to "
                  "steps %s; the fast loop served in the band only (%s); %s"
                  % (fine_steps, (cf.get('why') or 'no reason')[:70],
                     rm['structural_validation']))
            check(cs.get('held_out', {}).get('over') == 0
                  and cs.get('checks', {}).get('over') == 0
                  and cs.get('checks', {}).get('count', 0) > 1000
                  and cf.get('held_out', {}).get('over') == 0
                  and cf.get('checks', {}).get('over') == 0
                  and cf.get('checks', {}).get('over_without_floor', 0) > 0,
                  "L-538: the slow craft's figure is never under its miss, by "
                  "%d held out and %d of JPL's check points; the fast craft's "
                  "neither, by %d and %d, with the loop's floor outside the "
                  "band, and without it %d check points there are over the "
                  "chord's figure, which the floor is for"
                  % (cs.get('held_out', {}).get('count', 0),
                     cs.get('checks', {}).get('count', 0),
                     cf.get('held_out', {}).get('count', 0),
                     cf.get('checks', {}).get('count', 0),
                     cf.get('checks', {}).get('over_without_floor', 0)))
            ff = json.load(open(out / fast['positions']['file']))
            rt, rk = ff['data'].get('reach_t') or [], ff['data'].get('reach_km') or []
            band_days = set(k for k, v in (cf.get('steps') or {}).items()
                            if v <= 60)
            daily_days = set(k for k, v in (cf.get('steps') or {}).items()
                             if v == 1440)
            served_days = set(b._jd_to_dt(d + 1e-3).strftime(b.DAY_KEY)
                              for d in rt)
            pf = json.load(open(out / slow['positions']['file']))
            t = pf['data']['t']
            check(rk and all(v > 0 for v in rk) and len(rt) == len(rk)
                  and served_days == daily_days and not (served_days & band_days)
                  and abs(max(rk) - 3e-5 * b.KM_PER_AU * 1.044) < 300
                  and (cf.get('reach') or {}).get('days') == len(rt)
                  and 'reach_t' not in pf['data'] and cs.get('reach') is None
                  and len(band_days) == 4,
                  "L-538: the fast craft's loop reach served in its positions "
                  "file for each of its %d days a point a day apart and none "
                  "of its 4 band days, %.0f km at most (its loop, 4,488 km and "
                  "a little out of plane), the block saying how many; none "
                  "for the slow craft" % (len(rt), max(rk) if rk else -1))
            chk = json.load(open(out / 'raw' / 'checks' / 'orbiter_slow.json'))
            n_tested = cs.get('checks', {}).get('count', 0)
            check(chk['data']['t'] and chk['offset_min']
                  == b.capture_check_offset(FIXED_NOW)
                  and b.capture_check_offset(FIXED_NOW)
                  != b.capture_check_offset(FIXED_NOW + timedelta(days=1))
                  and len(chk['data']['t']) == (n_tested + 3) // 4
                  == cs['checks'].get('saved') and chk.get('saved_every') == 4,
                  "L-538: JPL's check points, %d tested, every fourth saved "
                  "beside the archive (%d), the block saying both; from %d "
                  "minutes past the span's start, a start that moves each "
                  "night (%d tomorrow)"
                  % (n_tested, len(chk['data']['t']), chk['offset_min'],
                     b.capture_check_offset(FIXED_NOW + timedelta(days=1))))

            # The room's floor: position_at adds R x (1 + L) on a day that
            # carries a reach, says 'loop' where it is the larger part, and
            # a point at a day's first minute does not pull in the day
            # before.
            rows_ = [(2461000.5 + i, 0.0, 0.0, 0.0) for i in range(5)]
            rows_[2] = (2461002.5, 100.0, 0.0, 0.0)
            bare_at = tce.rs.position_at(rows_, 2461002.0)
            day_r = [(2461001.5, 1000.0)]
            floor_at = tce.rs.position_at(rows_, 2461002.0, reach=day_r)
            lsum = 0.125 + 0.75 + 0.375
            before = tce.rs.position_at(rows_[2:], 2461003.0,
                                        reach=[(2461001.5, 1000.0)])
            check(bare_at['err_from'] == 'chord'
                  and abs(floor_at['err_km'] - (bare_at['err_km']
                                                + 1000.0 * (1 + lsum))) < 1e-6
                  and floor_at['err_from'] == 'loop'
                  and floor_at['km'] == bare_at['km']
                  and before['err_from'] == 'chord',
                  "L-538: the room's figure is the chord's %.1f km plus the "
                  "loop's term R x (1 + L) = %.1f km, said 'loop', the marker "
                  "unmoved; a trio starting at the next day's first minute "
                  "takes no reach from the day before (%s)"
                  % (bare_at['err_km'], floor_at['err_km'] - bare_at['err_km'],
                     before['err_from']))

            # The gallery run's Curve error row holds the same craft.
            rows = tce.rs._series(pf)
            cases = tce.capture_cases(rows, tce.check_rows(chk), cs)
            daily = [r for r in rows if not (cs['span']['start_jd'] - 1e-3
                     <= r[0] <= cs['span']['end_jd'] + 1e-3)
                     or abs(((r[0] - _LOOP_TDB) - 0.5) % 1.0) < 1e-3
                     or abs(((r[0] - _LOOP_TDB) - 0.5) % 1.0 - 1) < 1e-3]
            thin = tce.capture_cases(daily, tce.check_rows(chk), cs)
            check(cases and not tce.capture_over(cases)
                  and len(tce.capture_over(thin)) > 0,
                  "L-538: Curve error holds the slow craft, %d cases, none "
                  "over; planted fault caught -- thinned to a point a day, "
                  "%d of its figures are smaller than their miss"
                  % (len(cases), len(tce.capture_over(thin))))
            # Its self-test, craft by craft (fault A of the second go-ahead).
            frows, freach = tce.rs._series(ff), tce.rs.reach_of(ff)
            fchk = tce.check_rows(json.load(open(out / 'raw' / 'checks' /
                                                 'orbiter_fast.json')))
            fcases = tce.capture_cases(frows, fchk, cf, freach)
            st_s = tce.capture_self_test('orbiter_slow', rows,
                                         tce.check_rows(chk), cs, None)
            st_f = tce.capture_self_test('orbiter_fast', frows, fchk, cf,
                                         freach)
            planted_a = tce.capture_self_test('orbiter_fast', frows, fchk, cf,
                                              None)
            planted_b = tce.capture_self_test(
                'orbiter_slow', rows, tce.check_rows(chk),
                dict(cs, shape='band'), [(cs['span']['start_jd'], 1.0)])
            real_room = tce.CAPTURE_ROOM_KM
            tce.CAPTURE_ROOM_KM = 1e12
            try:
                planted_c = tce.capture_self_test('orbiter_slow', rows,
                                                  tce.check_rows(chk), cs, None)
            finally:
                tce.CAPTURE_ROOM_KM = real_room
            check(fcases and not tce.capture_over(fcases)
                  and not st_s[1] and not st_f[1]
                  and 'outside the band' in st_f[0][0]
                  and any('carries no loop' in x for x in planted_a[1])
                  and any('floor is what holds it' in x for x in planted_b[1])
                  and any('not all read' in x for x in planted_c[1]),
                  "L-538: Curve error holds the fast craft with its reach, %d "
                  "cases, none over, and its self-test is its own (%s); "
                  "planted faults caught by name -- its reach gone, a band "
                  "craft whose point a day never misses, check points not "
                  "compared"
                  % (len(fcases), st_f[0][0].strip()[:150]))

            # The check points are never committed (Tony's ruling of Nov
            # 24, 14:00): the night's own run holds them where the build
            # wrote them, and is red by name without them; any other run
            # names the craft whose JPL half it could not hold, with the
            # night's own test as served, never counted as held.
            groot = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            if groot not in sys.path:
                sys.path.insert(0, groot)
            import gallery_maintenance_run as gmr
            l_n, bad_n, held_n = tce.hold_captures(idx, cc, night=True,
                                                   served=str(out))
            chk_dir = out / 'raw' / 'checks'
            away = out / 'raw' / 'checks_away'
            chk_dir.rename(away)
            try:
                l_gone, bad_gone, held_gone = tce.hold_captures(
                    idx, cc, night=True, served=str(out))
                l_day, bad_day, held_day = tce.hold_captures(
                    idx, cc, night=False, served=str(out))
            finally:
                away.rename(chk_dir)
            ignore = open(os.path.join(groot, '.gitignore')).read().split()
            cv = [r for r in gmr.night_checkers() if r[0] == 'Curve error']
            cv_day = [r for r in gmr.OFFLINE_CHECKERS if r[0] == 'Curve error']
            not_here = [x for x in l_day if 'NOT HELD HERE' in x]
            check(sorted(held_n) == ['orbiter_fast', 'orbiter_slow']
                  and not bad_n
                  and all(any(c in x for x in bad_gone)
                          for c in ('orbiter_fast', 'orbiter_slow'))
                  and not held_gone and not held_day and not bad_day
                  and all(any(c in x for x in not_here)
                          for c in ('orbiter_fast', 'orbiter_slow'))
                  and all("the night's own test, as served" in x
                          for x in not_here)
                  and 'data/solar-system/raw/checks/' in ignore
                  and cv and cv[0][2][-1] == '--night'
                  and cv_day and '--night' not in cv_day[0][2],
                  "L-538: the check points are kept out of git (.gitignore) "
                  "and held on the night's own run, told by --night, which "
                  "only the night's pass hands Curve error; planted -- the "
                  "folder gone, the night is red naming both craft (%s), and "
                  "any other run names both as not held here, with the "
                  "night's own test as served, none counted as held"
                  % ('; '.join(bad_gone)[:120]))

            # The window is the same with a capture craft let into its frame.
            results = [{'slug': s, 'obj': next(o for o in cc['objects']
                                               if o['slug'] == s),
                        'trust': objs[s].get('trust'), 'hold': objs[s].get('hold')}
                       for s in objs]
            leak = dict(next(o for o in cc['objects']
                             if o['slug'] == 'orbiter_slow'),
                        canonical_frame='heliocentric')
            results.append({'slug': 'leak', 'obj': leak,
                            'trust': {'window_days': 0.5}})
            kept, _f = b.served_window_from(results, 2461000.0)
            real_path = b.is_path_body
            b.is_path_body = lambda o: False
            try:
                narrowed, _f2 = b.served_window_from(results, 2461000.0)
            finally:
                b.is_path_body = real_path
            half = (sw['end_jd'] - sw['start_jd']) / 2.0
            check(kept and abs(kept['end_jd'] - 2461000.0 - half) < 1e-6
                  and narrowed and abs(narrowed['end_jd'] - 2461000.5) < 1e-9,
                  "L-538: a capture craft in the window's frame with a "
                  "half-day span leaves the window as it is (%.2f days); "
                  "planted fault caught -- let in, it narrows it to %.1f"
                  % ((kept['end_jd'] - 2461000.0) if kept else -1,
                     (narrowed['end_jd'] - 2461000.0) if narrowed else -1))

            # #O, each way a capture craft's entry can be wrong, planted.
            path = out / slow['positions']['file']
            whole = path.read_bytes()
            t = sorted(t)

            def with_times(keep=None, add=()):
                d = json.loads(whole.decode('ascii'))
                rows_ = sorted(zip(d['data']['t'], d['data']['x'],
                                   d['data']['y'], d['data']['z']))
                if keep:
                    rows_ = [r for r in rows_ if keep(r[0])]
                rows_ = sorted(rows_ + [(j, 1.0, 0.0, 0.0) for j in add])
                for i, ax in enumerate(('t', 'x', 'y', 'z')):
                    d['data'][ax] = [r[i] for r in rows_]
                path.write_bytes(json.dumps(d).encode('ascii'))

            day_in = [v for v in t if cs['span']['start_jd'] + 20 < v
                      < cs['span']['start_jd'] + 22]
            gone_day = (day_in[0], day_in[-1] + 1e-6)
            b0 = cs['band']['start_jd']
            band_t = [v for v in t if b0 + 0.3 < v < b0 + 0.5]
            before_band = [b0 - 1 + h / 24.0 + _LOOP_TDB for h in range(1, 5)]
            plants = [
                ("a day missing in the window", slow,
                 lambda v: not (gone_day[0] <= v <= gone_day[1]), (), "a day missing"),
                ("an hour missing in the band", slow,
                 lambda v: v not in band_t[:2], (), "an hour missing near today"),
                ("yesterday's hours still served", slow, None, before_band,
                 "yesterday's hours"),
                ("a plan point inside the fine span", slow, None,
                 [cs['span']['start_jd'] + 40.3], "off its day's grid"),
                ("a figure smaller than its miss", dict(slow, capture=dict(
                    cs, checks=dict(cs['checks'], over=3))), None, (),
                 "more than the figure"),
                ("captured by its plan, served no block",
                 dict(slow, capture=None), None, (), "no capture block"),
            ]
            caught = []
            for label, block, keep, add, word in plants:
                if keep or add:
                    with_times(keep, add)
                got = b.capture_problems(block, sw, out, captured=True)
                path.write_bytes(whole)
                caught.append((label, any(word in g for g in got), got))
            got = b.capture_problems(slow, sw, out, captured=False)
            caught.append(("past its departure, served a block",
                           any('past its departure' in g for g in got), got))
            clean = b.capture_problems(slow, sw, out, captured=True)
            check(not clean and all(c for _l, c, _g in caught),
                  "L-538: #O passes the served craft (%s) and refuses each "
                  "planted fault (%s)"
                  % ('; '.join(clean) or 'clean',
                     ", ".join("%s %s" % (l, "caught" if c else "MISSED: %s" % g)
                               for l, c, g in caught)))
            # The floor, planted in the served files: the fast craft's
            # reach gone, or a reach served for the slow craft.
            fpath = out / fast['positions']['file']
            fwhole = fpath.read_bytes()
            d = json.loads(fwhole.decode('ascii'))
            d['data'].pop('reach_t')
            d['data'].pop('reach_km')
            fpath.write_bytes(json.dumps(d).encode('ascii'))
            got_f = b.capture_problems(fast, sw, out, captured=True)
            fpath.write_bytes(fwhole)
            d = json.loads(whole.decode('ascii'))
            d['data']['reach_t'] = [cs['span']['start_jd']]
            d['data']['reach_km'] = [10.0]
            path.write_bytes(json.dumps(d).encode('ascii'))
            got_s = b.capture_problems(slow, sw, out, captured=True)
            path.write_bytes(whole)
            clean_f = b.capture_problems(fast, sw, out, captured=True)
            check(not clean_f
                  and any("without its loop's reach" in g for g in got_f)
                  and any('served whole' in g for g in got_s),
                  "L-538: #O passes the fast craft with its reach (%s) and "
                  "refuses it with its reach gone (%s) and the slow craft "
                  "served one (%s)" % ('; '.join(clean_f) or 'clean',
                                       '; '.join(got_f)[:80],
                                       '; '.join(got_s)[:80]))

            # Fault B of the second go-ahead: a craft orbiting one body with
            # a later arrival in its plan is still in its first capture.
            two = capture_cfg(cfg)
            for o in two['objects']:
                if o.get('slug') == 'orbiter_slow':
                    o['path']['events'].append(
                        {'body': 'Mars', 'kind': 'arrival', 'stays': True,
                         'closest': '2027-09-01 00:00', 'dist_km': 5000.0,
                         'window': ['2027-08-31 00:00', '2027-09-02 00:00'],
                         'step': '1d'})
                    two_o = o
            cap2 = b.capture_of(two_o, sw)
            try:
                b.assert_structural(idx, out, two['objects'])
                why2 = 'passed'
            except b.ValidationAbort as e:
                why2 = str(e)
            real_of = b.capture_of
            b.capture_of = lambda o, w=None: (b.captures_of(o) or [None])[-1]
            try:
                try:
                    b.assert_structural(idx, out, two['objects'])
                    old2 = 'passed'
                except b.ValidationAbort as e:
                    old2 = str(e)
            finally:
                b.capture_of = real_of
            check(cap2 and cap2['body'] == 'Earth'
                  and cap2['end'] == datetime(2027, 9, 1, tzinfo=timezone.utc)
                  and b.capture_of(two_o)['body'] == 'Mars'
                  and why2 == 'passed' and old2.startswith('#O orbiter_slow'),
                  "L-538: a craft with a later arrival in its plan is still in "
                  "its first capture tonight (by %s, to %s); planted fault "
                  "caught -- read by its last arrival, the served craft "
                  "ABORTs (%s)"
                  % (cap2 and cap2['body'], cap2 and cap2['end'], old2[:70]))

            # The plan rule, by the config: a departure before the window
            # puts the craft in no capture; with the block served, ABORT.
            gone = capture_cfg(cfg, departure='2026-03-01 00:00')
            try:
                b.assert_structural(idx, out, gone['objects'])
                why = 'passed'
            except b.ValidationAbort as e:
                why = str(e)
            check(why.startswith('#O orbiter_') and 'departure' in why,
                  "L-538: a craft past its departure served as captured "
                  "ABORTs by name (%s)" % why[:90])

            # The next night: yesterday's hours are not asked again and
            # the archive does not grow by them.
            n_before = len(t)
            fine0 = json.load(open(out / 'raw' / 'vectors' /
                                   'orbiter_slow.json'))['fine']
            b._NOW_OVERRIDE = FIXED_NOW + timedelta(days=1)
            try:
                with contextlib.redirect_stdout(io.StringIO()):
                    rm2 = b.run_build(cc, out, mode='nightly', do_commit=False)
            finally:
                b._NOW_OVERRIDE = FIXED_NOW
            o2 = json.load(open(out / 'coverage_index.json'))['objects']['orbiter_slow']
            fine1 = json.load(open(out / 'raw' / 'vectors' /
                                   'orbiter_slow.json'))['fine']
            old_band0 = b0
            left = [p for p in fine1['points'].values()
                    if old_band0 - 0.01 < p['jd'] - _LOOP_TDB < old_band0 + 0.99
                    and abs(((p['jd'] - _LOOP_TDB) - 0.5) % 1.0) > 1e-3]
            n_after = o2['positions']['n_points']
            check(rm2['structural_validation'] == 'pass' and not left
                  and abs(n_after - n_before) < 24
                  and fine1['made'] != fine0['made'],
                  "L-538: the next night's fine layer is made again whole: "
                  "the hours of the day that left the band are gone (%d "
                  "left), the file %d points against %d the night before"
                  % (len(left), n_after, n_before))

            # At the limit: the craft fails by name and is served the
            # fine layer saved the night before, last_good.
            real_limit = b.CAPTURE_QUESTION_LIMIT
            b.CAPTURE_QUESTION_LIMIT = 2
            try:
                with contextlib.redirect_stdout(io.StringIO()) as said3:
                    rm3 = b.run_build(cc, out, mode='nightly', do_commit=False)
            finally:
                b.CAPTURE_QUESTION_LIMIT = real_limit
            o3 = json.load(open(out / 'coverage_index.json'))['objects']['orbiter_slow']
            check(rm3['structural_validation'] == 'pass'
                  and (o3.get('capture') or {}).get('last_good') is True
                  and 'past the limit of 2 questions' in
                  (o3['capture'].get('last_good_why') or '')
                  and 'orbiter_slow: CAPTURE FAILED' in said3.getvalue(),
                  "L-538: a craft at the question limit is named and served "
                  "its saved fine layer, last_good (%s)"
                  % (o3.get('capture') or {}).get('last_good_why'))
        # With none saved: until L-553 the night ABORTed by name (#O). Now,
        # by Tony's "with the no-distance option" (2026-11-24), the build
        # goes on, the craft is HELD by name, and every day of its capture
        # prints no distance (no_figure_days); the room's position_at gives
        # no figure there.
        with tempfile.TemporaryDirectory() as td:
            out = Path(td) / 'data' / 'solar-system'
            out.mkdir(parents=True)
            b.CAPTURE_QUESTION_LIMIT = 2
            try:
                with contextlib.redirect_stdout(io.StringIO()):
                    rm4 = b.run_build(cc, out, mode='first-build', do_commit=False)
            finally:
                b.CAPTURE_QUESTION_LIMIT = real_limit
            idx4 = json.load(open(out / 'coverage_index.json')) \
                if (out / 'coverage_index.json').exists() else {}
            o4 = (idx4.get('objects') or {}).get('orbiter_slow') or {}
            c4 = o4.get('capture') or {}
            p4 = json.load(open(out / o4['positions']['file'])) \
                if o4.get('positions') else {}
            nf4 = tce.rs.nofig_of(p4) if hasattr(tce.rs, 'nofig_of') else None
            span_days = int(round(c4['span']['end_jd'] - c4['span']['start_jd'])) \
                if c4.get('span') else -1
            mid4 = (c4['span']['start_jd'] + c4['span']['end_jd']) / 2.0 \
                if c4.get('span') else 0.0
            at4 = tce.rs.position_at(tce.rs._series(p4), mid4, nofig=nf4) \
                if nf4 else None
            listed4 = [h.get('slug') for h in (idx4.get('holds') or {}).get('held', [])]
            check(rm4['structural_validation'] == 'pass'
                  and c4.get('last_good') is True and c4.get('saved_layer') is False
                  and len(c4.get('no_figure_days') or []) == span_days
                  and nf4 and len(nf4) == span_days
                  and at4 is not None and at4['err_km'] is None
                  and at4['err_from'] == 'no_figure'
                  and (o4.get('hold') or {}).get('kind') == 'capture'
                  and 'orbiter_slow' in listed4,
                  "L-553: a craft at the limit with no saved fine layer no "
                  "longer stops the night: built (%s), held by name, its plan's "
                  "points served with no distance on all %d day(s) of its "
                  "capture, the room giving no figure there (%s)"
                  % (str(rm4['structural_validation'])[:60], span_days,
                     (at4 or {}).get('err_from')))
        capture_last_day_checks(cfg, check, tce)
    finally:
        b.fetch_vectors_range = stand_in


def capture_last_day_checks(cfg, check, tce):
    """L-533 (every path to its span's last day): a capture craft whose
    window reaches its span's end. The fine layer stops at the last whole
    day before the end; the path's last-day pair is a day later; the days
    between print no distance (capture_end_days, folded into
    no_figure_days). Planted fault: the days not marked, and the room then
    works a figure out along a chord across a day of loops. Runs with
    capture_checks' loop stand-in installed."""
    end = (FIXED_NOW + timedelta(days=30)).strftime(b.DAY_KEY)
    cc = capture_cfg(cfg)
    for o in cc['objects']:
        if o.get('slug') == 'orbiter_slow':
            o['path']['span']['end'] = end
    day_before = (b._parse_calendar(end) - timedelta(days=1)).strftime(b.DAY_KEY)

    def build(td):
        out = Path(td) / 'data' / 'solar-system'
        out.mkdir(parents=True)
        with contextlib.redirect_stdout(io.StringIO()):
            rm = b.run_build(cc, out, mode='first-build', do_commit=False)
        idx = json.load(open(out / 'coverage_index.json'))
        o = idx['objects'].get('orbiter_slow') or {}
        cb = o.get('capture') or {}
        p = json.load(open(out / o['positions']['file'])) if o.get('positions') else {}
        rows = tce.rs._series(p)
        z = (cb.get('span') or {}).get('end_jd') or 0.0
        after = [r[0] for r in rows if r[0] > z + 1e-3]
        mid = (z + after[0]) / 2.0 if after else z
        at = tce.rs.position_at(rows, mid, reach=tce.rs.reach_of(p),
                                nofig=tce.rs.nofig_of(p)) if after else None
        return rm, cb, rows, after, at

    with tempfile.TemporaryDirectory() as td:
        rm, cb, rows, after, at = build(td)
    nf = cb.get('no_figure_days') or []
    check(rm['structural_validation'] == 'pass'
          and day_before in nf and end in nf
          and after and b._utc_day(after[-1]) == end
          and at is not None and at['err_km'] is None
          and at['err_from'] == 'no_figure',
          "L-533: a capture craft whose window reaches its span's end ends on "
          "that day (%s), and the days between its fine layer and it print no "
          "distance (%s; the room at the gap's middle: %s)"
          % (b._utc_day(after[-1]) if after else 'no point after the layer',
             ", ".join(d for d in nf if d >= day_before) or 'none',
             (at or {}).get('err_from')))
    real_end_days = b.capture_end_days
    b.capture_end_days = lambda cap, span, plan: []
    try:
        with tempfile.TemporaryDirectory() as td:
            rm8, cb8, rows8, after8, at8 = build(td)
    finally:
        b.capture_end_days = real_end_days
    check(at8 is not None and at8['err_km'] is not None
          and end not in (cb8.get('no_figure_days') or []),
          "L-533: planted fault caught -- without those days marked, the room "
          "works out a figure of %s km along a chord across a day of loops "
          "(%s)" % ((at8 or {}).get('err_km'), (at8 or {}).get('err_from')))
    # the rule's two edges: a window that stops short of the end, and a
    # capture that ends at a departure, mark nothing
    plan = next(o for o in cc['objects'] if o.get('slug') == 'orbiter_slow')['path']
    cap = b.captures_of({'category': 'spacecraft', 'path': plan})[-1]
    near = {'start_jd': b._dt_to_jd(FIXED_NOW - timedelta(days=60)),
            'end_jd': b._dt_to_jd(FIXED_NOW + timedelta(days=10))}
    dep = dict(cap, end=cap['end'] - timedelta(days=3))
    far = {'start_jd': near['start_jd'],
           'end_jd': b._dt_to_jd(FIXED_NOW + timedelta(days=60))}
    short = b.capture_end_days(cap, b.capture_span(cap, near), plan)
    left = b.capture_end_days(dep, b.capture_span(dep, far), plan)
    whole = b.capture_end_days(cap, b.capture_span(cap, far), plan)
    check(short == [] and left == [] and whole == [day_before, end],
          "L-533: the end days are marked only where the window reaches the "
          "span's end and the capture runs to it (window short: %s; ended at "
          "a departure: %s; reaching it: %s)" % (short, left, whole))


def last_day_checks(cfg, check):
    """L-533 (every path to its span's last day). A path still flying is
    asked its span's last day, as an ended mission is; a night that fetches
    only the tail asks it of a path saved without it, once; where JPL's data
    ends at that day's first instant (the Voyagers), JPL's refusal turns the
    question to that instant, and a night does not ask it again. Each with
    its planted fault."""
    span_end = '2099-12-31'
    limit = b._parse_calendar(span_end)          # JPL's end, on its clock
    stand_in = b.fetch_vectors_range
    real_has = b.path_has_last_day
    asked = []

    def jpl_like(horizons_id, id_type, center, start_dt, stop_dt, step='1d',
                 hkwargs=None, epoch_jds=None, key_fmt='%Y-%m-%d'):
        """Voyager 1 as JPL serves it: asked on UTC, answered on JPL's
        clock to the minute (utc_to_tdb's 69 s, the seconds dropped as the
        builder's strftime drops them), and refused past the end of its
        data in JPL's own words."""
        if str(horizons_id) != '-31' or epoch_jds is not None:
            return stand_in(horizons_id, id_type, center, start_dt, stop_dt,
                            step, hkwargs, epoch_jds, key_fmt)
        t0 = b.utc_to_tdb(start_dt).replace(second=0, microsecond=0)
        t1 = b.utc_to_tdb(stop_dt).replace(second=0, microsecond=0)
        asked.append((start_dt, stop_dt, step, t1 > limit))
        if t1 > limit:
            raise ValueError(
                'Horizons Error: No ephemeris for target "Voyager 1 '
                '(spacecraft)" after A.D. %s TD'
                % limit.strftime('%Y-%b-%d %H:%M:%S.0000').upper())
        stride = timedelta(minutes=_loop_stride_min(step))
        out = {}
        d = t0
        while d <= t1:
            r = FAKE_SC_R(d)
            out[d.strftime(key_fmt)] = {'jd': b._dt_to_jd(d), 'x': r,
                                        'y': 0.0, 'z': 0.0}
            d += stride
        return out

    def counting(fv):
        def spy(*a, **k):
            if a[0] == '-31':
                asked.append((a[3], a[4], a[5] if len(a) > 5 else k.get('step'),
                              None))
            return fv(*a, **k)
        return spy

    def night(out, c):
        del asked[:]
        with contextlib.redirect_stdout(io.StringIO()) as said:
            rm = b.run_build(c, out, mode='nightly', do_commit=False)
        pts = b.load_raw_vectors(out, 'voyager_1')['points']
        return rm, pts, list(asked), said.getvalue()

    def strip_last_day(out):
        raw = b.load_raw_vectors(out, 'voyager_1')
        first = b._dt_to_jd(limit) - 2.0 / 1440.0
        raw['points'] = dict((k, p) for k, p in raw['points'].items()
                             if p['jd'] < first)
        b.save_raw_vectors(out, 'voyager_1', raw)
        return max(p['jd'] for p in raw['points'].values())

    last_jd = lambda pts: max(p['jd'] for p in pts.values())
    on_day = lambda pts: max(pts, key=lambda k: pts[k]['jd'])[:10]
    try:
        # (1) a path still flying ends on its span's last day
        b.fetch_vectors_range = counting(stand_in)
        with tempfile.TemporaryDirectory() as td:
            (Path(td) / 'data').mkdir(parents=True)
            out = Path(td) / 'data' / 'solar-system'
            c1 = _plan_cfg(cfg, '2026-07-01', events=False, end=span_end)
            with contextlib.redirect_stdout(io.StringIO()):
                rm1 = b.run_build(c1, out, mode='first-build', do_commit=False)
            p1 = b.load_raw_vectors(out, 'voyager_1')['points']
            check(rm1['structural_validation'] == 'pass' and on_day(p1) == span_end
                  and b.path_has_last_day(p1, c1['objects'][[
                      o.get('slug') for o in c1['objects']].index('voyager_1')]['path']),
                  "L-533: a path still flying ends on its span's last day "
                  "(its last point %s, its span's end %s)"
                  % (max(p1, key=lambda k: p1[k]['jd']), span_end))
            real_last = b.fetch_path_last_day

            def old_rule(obj, plan, today):
                day = b._parse_calendar(plan['span']['end'])
                if day + timedelta(days=1) > today:
                    return {}
                return real_last(obj, plan, today)
            b.fetch_path_last_day = old_rule
            try:
                c1b = _plan_cfg(cfg, '2026-07-02', events=False, end=span_end)
                with contextlib.redirect_stdout(io.StringIO()):
                    b.run_build(c1b, out, mode='nightly', do_commit=False)
                p1b = b.load_raw_vectors(out, 'voyager_1')['points']
            finally:
                b.fetch_path_last_day = real_last
            check(on_day(p1b) < span_end,
                  "L-533: planted fault caught -- with the last day asked only "
                  "for an ended mission, the 7-day backbone stops short (%s)"
                  % max(p1b, key=lambda k: p1b[k]['jd']))

            # (2) a night asks a missing last day once
            with contextlib.redirect_stdout(io.StringIO()):
                b.run_build(c1, out, mode='nightly', do_commit=False)
            strip_last_day(out)
            rm2, p2, q2, _s2 = night(out, c1)
            rm3, p3, q3, _s3 = night(out, c1)
            check(on_day(p2) == span_end and len(q2) == 2
                  and sorted(q[2] for q in q2) == ['1d', '1m']
                  and 'voyager_1' in rm2.get('last_day_asked', [])
                  and len(q3) == 1 and q3[0][2] == '1d'
                  and not rm3.get('last_day_asked'),
                  "L-533: a night asks a path saved without its last day for it "
                  "once (%d question(s): %s), and the next night the tail alone "
                  "(%d)" % (len(q2), ", ".join(str(q[2]) for q in q2), len(q3)))
            strip_last_day(out)
            b.path_has_last_day = lambda points, plan: True
            try:
                _r, p4, _q, _s = night(out, c1)
            finally:
                b.path_has_last_day = real_has
            check(on_day(p4) < span_end,
                  "L-533: planted fault caught -- with the night's ask off, a "
                  "path saved without its last day stays short (%s)"
                  % max(p4, key=lambda k: p4[k]['jd']))

        # (3) JPL's data ending at the day's first instant (the Voyagers)
        b.fetch_vectors_range = jpl_like
        with tempfile.TemporaryDirectory() as td:
            (Path(td) / 'data').mkdir(parents=True)
            out = Path(td) / 'data' / 'solar-system'
            del asked[:]
            c5 = _plan_cfg(cfg, '2026-07-01', events=False, end=span_end)
            with contextlib.redirect_stdout(io.StringIO()) as said5:
                rm5 = b.run_build(c5, out, mode='first-build', do_commit=False)
            p5 = b.load_raw_vectors(out, 'voyager_1')['points']
            refused5 = [q for q in asked if q[3]]
            check(rm5['structural_validation'] == 'pass'
                  and abs(last_jd(p5) - b._dt_to_jd(limit)) < 1e-6
                  and len(refused5) == 1 and '[LAST DAY] voyager_1' in said5.getvalue(),
                  "L-533: where JPL's data ends at the span's last day's first "
                  "instant, the last point is that instant (%s, JD %.6f), nothing "
                  "past it, one question refused (%d)"
                  % (max(p5, key=lambda k: p5[k]['jd']), last_jd(p5), len(refused5)))
            real_ends = b.JPL_DATA_ENDS
            b.JPL_DATA_ENDS = __import__('re').compile(r'(?!x)x')
            try:
                vo = [o for o in c5['objects'] if o.get('slug') == 'voyager_1'][0]
                b.fetch_path_last_day(dict(vo, horizons_id='-31', id_type='id',
                                           canonical_center='@10'),
                                      vo['path'], FIXED_NOW)
                why6 = 'answered'
            except ValueError as e:
                why6 = str(e)
            finally:
                b.JPL_DATA_ENDS = real_ends
            check('No ephemeris' in why6,
                  "L-533: planted fault caught -- without reading JPL's refusal, "
                  "the Voyager's last day is not served and the path fails (%s)"
                  % why6[:70])

            # (2, the coordinating session's addition) a Voyager healed by
            # its last instant, and not asked again the next night
            strip_last_day(out)
            rm7, p7, q7, s7 = night(out, c5)
            rm8, p8, q8, _s8 = night(out, c5)
            check(abs(last_jd(p7) - b._dt_to_jd(limit)) < 1e-6
                  and [q[2] for q in q7] == ['1d', '1m', '1m']
                  and [q[3] for q in q7] == [False, True, False]
                  and 'voyager_1' in rm7.get('last_day_asked', [])
                  and len(q8) == 1 and q8[0][2] == '1d'
                  and not rm8.get('last_day_asked'),
                  "L-533: a Voyager saved without its last day is healed by its "
                  "last instant (%s; questions %s, the second refused), and the "
                  "next night asks its tail alone (%d question(s))"
                  % (max(p7, key=lambda k: p7[k]['jd']),
                     ", ".join(str(q[2]) for q in q7), len(q8)))
            b.path_has_last_day = lambda points, plan: any(
                b._utc_day(p['jd']) == plan['span']['end'] for p in points.values())
            try:
                _r9, _p9, q9, _s9 = night(out, c5)
            finally:
                b.path_has_last_day = real_has
            check(len(q9) == 3,
                  "L-533: planted fault caught -- judged by the UTC day the box "
                  "prints (31 December 2099), the Voyager's last instant is "
                  "asked again every night (%d question(s))" % len(q9))
    finally:
        b.fetch_vectors_range = stand_in
        b.path_has_last_day = real_has


def one_last_day_point_checks(cfg, check):
    """L-533, the website's night #83 (Dec 3, 2026; Tony's ruling of that
    night): a comet on an open path serves ONE point on its span's last
    day, the later of the two minutes JPL answers, and the raw archive
    keeps both. A build of the whole config shows it for every such comet,
    and a spacecraft keeping its pair. Then a stand-in shaped like Comet
    West (far out, slow, nearly straight, each time printed to nine
    decimals of a day as JPL prints it) is held by Curve error's own test:
    it passes with the rule, and with the rule planted off the pair's
    rounding is caught as a miss larger than its printed error, by name."""
    import test_curve_error as tce
    stand_in = b.fetch_vectors_range

    def by_the_minute(horizons_id, id_type, center, start_dt, stop_dt,
                      step='1d', hkwargs=None, epoch_jds=None,
                      key_fmt='%Y-%m-%d'):
        """The last day as JPL answers it: a point for each minute asked
        (the suite's stand-in answers a day at most once)."""
        if step != '1m' or epoch_jds is not None:
            return stand_in(horizons_id, id_type, center, start_dt, stop_dt,
                            step, hkwargs, epoch_jds, key_fmt)
        got, d = {}, start_dt
        while d <= stop_dt:
            got.update(stand_in(horizons_id, id_type, center, d, d, '1d',
                                hkwargs, None, key_fmt))
            d += timedelta(minutes=1)
        return got
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / 'data').mkdir(parents=True)
        out = Path(td) / 'data' / 'solar-system'
        b.fetch_vectors_range = by_the_minute
        try:
            with contextlib.redirect_stdout(io.StringIO()) as said:
                rm = b.run_build(cfg, out, mode='first-build', do_commit=False)
        finally:
            b.fetch_vectors_range = stand_in
        planned = stand_in_plans(cfg)
        comets = [o for o in planned['objects'] if o.get('open_path')]
        right, wrong = [], []
        for o in comets:
            first = b.path_last_day_jd(o['path']) - 1e-6
            raw = (b.load_raw_vectors(out, o['slug']) or {}).get('points') or {}
            ppath = out / 'positions' / ('%s.json' % o['slug'])
            rows = (tce.rs._series(json.loads(ppath.read_text()))
                    if ppath.exists() else [])
            raw_on = sorted(p['jd'] for p in raw.values() if p['jd'] >= first)
            served_on = [r[0] for r in rows if r[0] >= first]
            ok = (len(raw_on) == 2 and served_on == raw_on[-1:]
                  and len(rows) == len(raw) - 1)
            (right if ok else wrong).append('%s (raw %d, served %d on the day)'
                                            % (o['slug'], len(raw_on),
                                               len(served_on)))
        vo = [o for o in planned['objects'] if o.get('slug') == 'voyager_1'][0]
        vfirst = b.path_last_day_jd(vo['path']) - 1e-6
        vpath = out / 'positions' / 'voyager_1.json'
        vrows = (tce.rs._series(json.loads(vpath.read_text()))
                 if vpath.exists() else [])
        v_on = [r[0] for r in vrows if r[0] >= vfirst]
        check(rm['structural_validation'] == 'pass' and comets and not wrong
              and said.getvalue().count("[LAST DAY]") >= len(comets),
              "L-533, night #83: each of the %d comets on an open path serves "
              "one point on its span's last day, the later minute, and its raw "
              "archive keeps both: %s%s"
              % (len(comets), ", ".join(right),
                 ("; WRONG: " + ", ".join(wrong)) if wrong else ""))
        check(len(v_on) == 2,
              "L-533, night #83: a spacecraft keeps its pair on its span's "
              "last day (Voyager 1, %d served there)" % len(v_on))

    # The stand-in shaped like Comet West, held by Curve error's own test.
    end_day = '2027-11-25'
    last = b.path_last_day_jd({'span': {'end': end_day}})
    r0 = (31.0, -71.0, 6.8)                     # AU, about 78 AU out
    v = (0.0006, -0.0014, 0.00006)              # AU a day, about 4.8 km/s
    rr = math.sqrt(sum(c * c for c in r0))
    acc = tuple(-1e-6 * 86400.0 ** 2 / (b.KM_PER_AU * 1000.0) * c / rr
                for c in r0)                    # the Sun's pull at 78 AU
    jerk = 3e-13                                # AU a day cubed: a near-straight path

    def at(jd):
        d = jd - last
        return {'jd': round(jd, 9),             # as JPL prints it
                'x': r0[0] + v[0] * d + 0.5 * acc[0] * d * d + jerk * d ** 3,
                'y': r0[1] + v[1] * d + 0.5 * acc[1] * d * d + jerk * d ** 3,
                'z': r0[2] + v[2] * d + 0.5 * acc[2] * d * d + jerk * d ** 3}
    pts = dict(('2026-12-%02d 00:01' % (k + 1), at(last - 354 + k + 1 / 1440.0))
               for k in range(20))
    pts['2027-11-23 00:01'] = at(last - 2 + 1 / 1440.0)
    pts['2027-11-25 00:01'] = at(last + 1 / 1440.0)
    pts['2027-11-25 00:02'] = at(last + 2 / 1440.0)
    west = {'slug': 'west', 'center_slug': 'sun',
            'canonical_frame': 'arc-natural', 'horizons_id': 'C/1975 V1-A',
            'canonical_center': '@sun', 'open_path': True,
            'path': {'span': {'start': '1975-02-25', 'end': end_day}}}

    def held(rule):
        real = b.served_last_day
        if not rule:
            b.served_last_day = lambda obj, raw_points: (raw_points, [])
        try:
            with tempfile.TemporaryDirectory() as td, \
                    contextlib.redirect_stdout(io.StringIO()):
                kept = dict(pts)
                b.build_position_file(Path(td), 'west', west, kept)
                rows = tce.rs._series(json.loads(
                    (Path(td) / 'positions' / 'west.json').read_text()))
        finally:
            b.served_last_day = real
        found = tce.held_out(rows)
        return (len(rows), kept == pts, tce.over(found),
                max(f[2] / f[1] for f in found))
    n1, raw1, over1, w1 = held(True)
    check(n1 == len(pts) - 1 and raw1 and not over1 and w1 < 1.0,
          "L-533, night #83: a stand-in shaped like Comet West, its times "
          "printed as JPL prints them, serves %d of its %d points and passes "
          "Curve error's test (worst miss %.3f of its printed error)"
          % (n1, len(pts), w1))
    n2, _raw2, over2, w2 = held(False)
    named = ", ".join("JD %.4f: missed by %.4g km, printed by %.4g km"
                      % (f[0], f[2], f[1]) for f in over2)
    check(n2 == len(pts) and over2 and w2 > 1.0,
          "L-533, night #83: planted fault caught -- with both minutes "
          "served, Curve error finds the pair's rounding (worst %.3f; %s)"
          % (w2, named or "nothing found"))


if __name__ == '__main__':
    sys.exit(main())
