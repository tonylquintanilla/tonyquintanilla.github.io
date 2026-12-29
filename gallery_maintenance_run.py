#!/usr/bin/env python3
"""
gallery_maintenance_run.py - one pass over the gallery's generators
and checkers.

THE OTHER RUNNER
The orrery repo has its own, orrery_maintenance_run.py (L-188), and
it is a different program: four generators and eleven checkers over
the orrery's files. Both were called maintenance_run.py until
2026-08-29, when that cost the orrery's copy three commits of not
existing -- this one was downloaded, that one was displaced, and the
dashboard button reported a file that was not there. Renamed under
L-264.

Role: devtool
Domain: dev_tools

The orrery has a runner and the gallery, which is the PUBLIC surface, has
had none. Three of the four defects found when the Sun exhibit shipped on
2026-08-29 were on this side, and no orrery check could reach any of them:
GitHub Pages serving no .py file at all, orphan info markers in the shared
renderer, and data/objects_config.json drifting from the orrery's
constants_new.py. (L-236.)

TWO MOMENTS, NOT ONE
====================
The orrery's runner is one thing that happens before a push, and
everything it reads is on disk. The gallery's most valuable check cannot
work that way. The Jekyll failure was invisible on Tony's machine and
invisible in the repository. It existed only on the live site, and only
after a push.

    python gallery_maintenance_run.py           before you commit
    python gallery_maintenance_run.py --live    after you push
    python gallery_maintenance_run.py --pull    the Daily Run's step 2
    python gallery_maintenance_run.py --night   the offline pass, at night

The default pass is offline and deterministic. The --live pass adds the
two checks that can only mean something once GitHub Pages has deployed,
and it does NOT re-run the offline ones.

THE PULLS COME FIRST (L-446)
============================
--pull runs only the five pull-and-mirror generators (PULL_ROWS below)
and exits 1 if any failed. The Daily Run runs it BEFORE the cache
builder, so one Daily Run carries what the orrery exported, already
checked against JPL in the orrery, straight into the build (Tony,
2026-10-15: "Yes"). Before, the pulls ran only here, AFTER the build, so
each build read the previous run's pull (L-380). The list has one home,
GENERATORS; --pull reads it rather than keeping a copy. The offline pass
keeps the same rows, and on the Daily Run's second pass they print "no
change", which is the proof the first pass did the work.

A PULL THAT CANNOT FETCH FAILS (L-388). It prints FAIL by name and exits
1. A mirror whose pull failed is NOT run (FED_BY below): its row is red
and names the pull, never "no change", because a mirror run after a
failed pull writes the config from the old export. And a generator that
fails makes the whole run fail and is named in the summary: a FAIL row
under a green "N of N passed" is the shape L-388 was.

THE NIGHT'S PASS (L-485, the website's nightly run)
===================================================
--night is the offline pass with two differences, for the night form of
the Daily Run (daily_run.py --night, on GitHub's computers). The Module
atlas is SKIPPED, printed by name with its reason: it writes
MODULE_ATLAS.md and MODULE_INDEX.md, which are documents, and Tony's R1
forbids the night committing a page or a word (NIGHT_SKIPS). Every
checker runs; none opens a window or reads a git diff. And a row that
could not run, UNREACHABLE, turns the night red: node missing on a
runner is a setup fault, not an outside failure, and a night that did
not check is not a clean night. By day an UNREACHABLE row still neither
passes nor fails. daily_run.py --night calls night_pass() in-process, so
the night's record carries each row's verdict. One exception, NOT RUN,
below: a walk whose library the night could not install is reported,
not red.

THREE STATES, NOT TWO
=====================
PASS, FAIL, and UNREACHABLE. A check that could not run is never folded
into "N of N passed", because a check that did not run looks exactly like
a check that passed -- which is the whole of A Check That Cannot Fail Is
Not Passing. Node missing is UNREACHABLE. No network is UNREACHABLE. A
site serving different bytes than your working copy is UNREACHABLE, not
a pass, because the thing you meant to check is not the thing that
answered.

THE WALKS (L-545). Seven rows, "Drawer walk", "Clock walk", "Reset walk",
"Held walk", "Encounter walk" (those three since Dec 12, 2026, L-578
part H), "Scene walk" (since L-578's push 4, the same evening) and
"Surface walk" (since Dec 16, 2026, L-558), are
of the runner kind "walk": tools/headless/run_walk.py, run under this
Python, which walks the real interactive.html under jsdom and then a
planted copy that must fail (the scene walk's plant is in a copy of the
served config, which it serves to the page). Exit 3 is UNREACHABLE: Node or the library (jsdom
24.1.3 and the packages tools/headless/walks_library/package-lock.json
pins, in the folder palomas_orrery_walks in the home folder) is missing
or is not the lock's, and its line names the command that installs it.
Exit 4 is NOT RUN, which only the night can print: the workflow's step
that installs the library failed (Tony's ruling B, 2026-11-26). A NOT
RUN row did not run, so it is never a pass; it is listed apart and is
not red, since an outside failure is reported and never halts the night
(L-485's R4), and the night's commit title starts "WALKS NOT RUN:
library did not install". A walk's library missing on any other night
is UNREACHABLE, and red.

REPORT-ONLY ROWS
================
Two rows never gate, whatever they exit with, and both are deliberate.
Their content is the verdict, not their exit code, and the summary
quotes them in the passing and the failing branch alike so a red
report-only row cannot hide behind a green run. Anything added later
gates by default, which is the safe direction.

    (Artifact 1 assembler used to sit here. It does not any more: it
    now runs documentation/pin_artifact1_known_failure.py and GATES.
    The old exemption was written for T5, which compares the fingerprint
    against itself and so cannot fail -- but the row was failing on T3,
    a different check and a real one. An exemption for one thing does
    not cover a failure in another, and a row that fails identically
    every run hides the next real change behind the known one. The pin
    compares the five verdicts and T3's feature set against the
    2026-08-31 state, so the row means "nothing moved" and can say so
    falsely. T5's self-comparison is still not load-bearing; that is
    still L-237's to fix.)
    Store drift            a report, not a gate. It moves nothing and
                           fixes nothing; it converts a silent hole into
                           a loud one. It is NOT the cross-repo transport
                           (master plan segment 2) and does not replace
                           it.

THE SERVED COPY CARRIES WHAT THE STORE CARRIES
==============================================
How many significant figures a value should have is settled ONCE, in the
orrery, under provenance-discipline: Report to the Figures You Have, and
The Store Carries the Verified Figure. This check does not re-open that
question and does not hand it to a reader. It asks one thing -- does the
copy still say what the store says -- and the answer is exact. A rounded
tail in data/objects_config.json is a finding, not a rounding, because a
copy at a different precision is a second store of the number.

The significant-figure depth printed beside a drift is triage, not a
verdict. Two values agreeing to one figure means information from a
source went missing; agreeing to nine means somebody truncated a float
tail. Both are drift and both are reported. The number just says which
kind you are looking at before you open the file.

Units are converted using KM_PER_AU and SOLAR_RADIUS_AU READ FROM THE
STORE. No conversion factor is typed into this file, because a factor
typed here would be exactly the shadow constant this check exists to
find.

Run it with VS Code's Run button from the gallery repo root. There is
deliberately no dashboard entry: the dashboard lives in the orrery, and
a button there would reach across into a sibling directory, which is the
same cross-repo reach that put this runner in the gallery in the first
place.

Module created: August 2026 with Anthropic's Claude Opus 5 (L-236).
Module updated: September 27, 2026 with Anthropic's Claude Opus 5.5
(L-281: the "Daily run steps" checker runs daily_run.py --check, and the
"Guest book updater" checker runs
tools/test_guestbook_updater.py; since September 26 the "Guest book"
checker runs documentation/smoke_guestbook.js, and the --live pass
fetches gallery/guestbook.js and data/guestbook.json).
Module updated: October 6, 2026 with Anthropic's Claude Opus 5.5
(L-300: the "Collapsed features" checker runs
sweep_collapsed_features.py).
Module updated: October 10, 2026 with Anthropic's Claude Opus 5.5
(L-395: the "Horizons check suite" checker runs
tools/test_horizons_check.py, and "Horizons confirmations" runs
tools/check_horizons_confirmations.py; both gate).
Module updated: October 11, 2026 with Anthropic's Claude Opus 5.5
(L-421, Tony's option A: the "Drawings pull" generator runs
tools/pull_drawings.py, which brings each stored drawing the config
names from the orrery at a recorded SHA; the "Drawings" checker runs
tools/check_drawings.py and gates; the --live pass fetches the served
Hills cloud, data/solar-system/drawings/hills_cloud.json).
Module updated: October 14, 2026 with Anthropic's Claude Opus 5.5
(L-431 build 3, with L-395's move: the "Horizons check suite" row goes
with the check into the orrery; "Horizons confirmations" stays and reads
the dates from the pulled export; "Drawn orbit" runs
tools/test_drawn_orbit.py and gates).
Module updated: October 15, 2026 with Anthropic's Claude Opus 5.5
(L-446, with L-380 and L-388: --pull runs the five pull-and-mirror rows
alone, for the Daily Run's step before the builder; a mirror whose pull
failed is not run; a failed generator fails the run and is named; the
"Pull failures" checker runs tools/test_pull_failures.py and gates).
Module updated: October 16, 2026 with Anthropic's Claude Opus 5.5
(L-421 parts 2 and 3: the "Typed facts" checker runs
documentation/smoke_typed_facts.js and gates; the Config mirror check,
the same row as before, now also compares each served number's
citation with its orrery row's).
Module updated: October 18, 2026 with Anthropic's Claude Opus 5.5
(L-455: the "Typed numbers" checker runs documentation/smoke_typed_numbers.js
and gates: a number in a served word with no row behind it fails, named).
Module updated: October 20, 2026 with Anthropic's Claude Opus 5.5
(L-410 with L-131: the live check also fetches the Sun's two new stored
drawings, the corona's and the zodiacal dust cloud's.)
Module updated: October 20, 2026 with Anthropic's Claude Opus 5.5
(L-456: the "Source list" checker runs documentation/smoke_source_list.js
and gates; the live check also fetches gallery/source_list.js, which the
page loads with a script tag.)
Module updated: October 21, 2026 with Anthropic's Claude Opus 5.5
(L-460: the "Drawer order" checker runs documentation/smoke_drawer_order.js
and gates; the live check also fetches gallery/drawer_order.js, which the
page loads with a script tag.)
Module updated: October 21, 2026 with Anthropic's Claude Opus 5.5
(L-460, second patch: the "Drawn ends" checker runs
documentation/smoke_drawn_ends.js and gates.)
Module updated: October 22, 2026 with Anthropic's Claude Opus 5.5
(L-434 and L-468: the live check also fetches the two new stored
drawings, the outer Oort cloud's and the galactic tide's; and the
"Label words" checker runs documentation/smoke_label_words.js and gates.)
Module updated: October 25, 2026 with Anthropic's Claude Opus 5.5
(L-443 build B: the live check also fetches the eleven new spacecraft
positions files, which the Solar System room fetches before it draws.)
Module updated: October 26, 2026 with Anthropic's Claude Opus 5.5
(L-443 build B part 2: and the fourteen comets on open paths' positions
files, fetched the same way.)
Module updated: October 26, 2026, night, with Anthropic's Claude Opus 5.5
(Direction arrows: gallery/direction_arrows.js and its check, which
gates, and the live check fetches the file.)
Module updated: October 27, 2026 with Anthropic's Claude Opus 5.5
(L-497, one text box for a tap and Go To: the live check also fetches
gallery/text_box.js, which the page loads with a script tag; the Hover
budget row's check now holds the box's words, with a planted fault.)
Module updated: October 31, 2026 with Anthropic's Claude Opus 5.5
(L-485, the gallery half: --night and night_pass(), the offline pass with
the Module atlas skipped by name and UNREACHABLE counted red, for the
night form of the Daily Run.)
Module updated: November 6, 2026 with Anthropic's Claude Opus 5.5
(L-423, the website's checks: the live check's positions files are read
from data/objects_config.json by the cache builder's is_path_body() --
every spacecraft and every comet on an open path -- instead of typed,
so a body that crosses e = 1 changes the list by itself; a config that
cannot give the list turns the check red; the "Served list" checker
runs tools/test_served_list.py and gates, with five planted faults.)
Module updated: November 7, 2026 with Anthropic's Claude Opus 5.5
(L-515 step 1, one nested tree: the "Tree parents" checker runs
tools/check_tree_parents.py and gates -- every object's parent is the
centre JPL serves it around, with four planted faults.)
Module updated: November 7, 2026, night, with Anthropic's Claude Opus 5.5
(L-515 part 4, the freeze past the served window: the "Scene moment"
checker runs documentation/smoke_scene_moment.js and gates; every tool
runs with PO_PYTHON set to this run's Python, which that check uses to
ask the real resolver; the live check also fetches
gallery/scene_moment.js, which the page loads with a script tag.)
Module updated: November 8, 2026 with Anthropic's Claude Opus 5.5
(L-517 part 1, the Solar System pictures beside their rows: the
"Picture folds" checker runs documentation/smoke_picture_folds.js and
gates, its self-test breaking two files five ways; the live check also
fetches gallery/picture_folds.js, which the page loads with a script
tag, and gallery/gallery_metadata.json, which the Solar System room now
reads to place the pictures.)
Module updated: November 8, 2026, night, with Anthropic's Claude Opus 5.5
(L-518, the shared scene link: the "Scene address" checker runs
documentation/smoke_scene_address.js and gates, its self-test breaking
the real file three ways; the live check also fetches
gallery/scene_address.js, which the page loads with a script tag.)
Module updated: November 9, 2026 with Anthropic's Claude Opus 5.5
(L-519, Featured's rethink: Scenes. The "Scene cards" checker runs
tools/test_scene_card.py, the logic behind the gallery editor's New Scene
window, and gates, its self-test breaking the real file three ways; the
Picture folds checker now also holds the Scenes fold under the Sun's row.)
Module updated: November 9, 2026, evening, with Anthropic's Claude Opus
5.5 (L-519 part 2, places: the "Drawer places" checker runs
tools/test_drawer_places.py, the logic behind the gallery editor's drawer
tree and Places list, and gates; the Picture folds checker now holds a card
in several places, beside any row, the Sun's shells and the belt's cloud
among them.)
Module updated: November 10, 2026 with Anthropic's Claude Opus 5.5
(L-515 step 2b, part 1: the "Compose children" checker runs
tools/test_compose_children.py and gates -- each moon drawn at its
planet's place by adding; gallery/assembler/compose_children.py joins
SERVED_FILES.)
Module updated: November 11, 2026 with Anthropic's Claude Opus 5.5
(L-522 step 2 and L-523: the "As-built names" checker runs
tools/check_as_built_names.py and gates -- every code name
INTERACTIVE_AS_BUILT.md gives is in the code; the "Tap hover" checker
runs documentation/smoke_tap_hover.js and gates -- a finger's tap that
Plotly sends as a hover opens the box; the live check also fetches
gallery/tap_hover.js, which the page loads with a script tag.)
Module updated: November 11, 2026 with Anthropic's Claude Opus 5.5
(L-524: the "Kepler solver" checker runs tools/test_kepler_solver.py and
gates -- the assembler's solve_kepler answers every e below 1 and every
mean anomaly, or raises.)
Module updated: November 12, 2026 with Anthropic's Claude Opus 5.5
(L-527, a first visit's guide: the "First guide" checker runs
documentation/smoke_first_guide.js and gates -- each card ends only on
its own action, the setting and the address decide whether it runs, the
page loads Plotly 2.35.2 and the ring's sum is 2.35.2's own; the live
check also fetches gallery/first_guide.js, which the page loads with a
script tag. Later that day, Part 3: the same row holds the front page --
its two served lines, the start card's title and sentence, its ways in
and the Tutorial row, wired to the same file.)
Module updated: November 20, 2026, night, with Anthropic's Claude Opus 5.5
(L-540: the "Link cards" checker runs tools/test_link_card.py, the logic
behind the gallery editor's New Link Card window, and gates, its
self-test breaking the real file two ways.)
Module updated: November 21, 2026 with Anthropic's Claude Opus 5.5
(L-541, the rooms' clock: the "Room clock" checker runs
documentation/smoke_room_clock.js and gates, in the night pass too -- the
room's places of the builder's two witnesses, Mercury and 3I/ATLAS, held
within their boxes' error of JPL's places at the minute shown, the same
with the clock block taken out shown red every run, and every body from
served points keeping its place at the window's last minute, a planted
case named.)
Module updated: November 24, 2026 with Anthropic's Claude Opus 5.5
(L-538, the orbiters' printed error: the night's pass hands the "Curve
error" row --night (NIGHT_ARGS), so the night's own run, where tonight's
build has just written JPL's check points, is red on a capture craft with
none, and every other run names the craft it could not hold. The check
points are not committed, by Tony's ruling of Nov 24, 14:00.)
Module updated: November 26, 2026 with Anthropic's Claude Opus 5.5
(L-545, the walks in the website's maintenance run: the "Drawer walk"
and "Clock walk" checkers run tools/headless/run_walk.py and gate, by
day and at night; the runner kind "walk", whose exit 3 is UNREACHABLE
and exit 4 NOT RUN, reported and not red at night, Tony's ruling B.)
Module updated: December 10, 2026 with Anthropic's Claude Opus 5.5
(L-554, BepiColombo's refit: --pull's summary prints the Objects mirror's
NOTES REMOVED line as the mirror wrote it, after the table, so the Daily
Run can read it; a passing row's own output is otherwise not shown.)
Module updated: December 11, 2026 with Anthropic's Claude Opus 5.5
(L-578, the lobby build's first push: the "Analytics" checker runs
documentation/smoke_analytics.js and gates -- a visit is counted unless
the browser was marked with ?me, the word leaves the address, and both
counted pages load the one file; gallery/analytics.js joins
SERVED_FILES. Earth's three views are no longer behind a pilot link.)
Module updated: December 12, 2026 with Anthropic's Claude Opus 5.5
(L-578 part H, the lobby build's third push; Tony, Dec 11, 16:14:
"Agree."): three hand-run walks become gated rows of the kind "walk",
"Reset walk" (walk_shell_reset.js, both rooms), "Held walk"
(walk_held_body.js) and "Encounter walk" (walk_encounter.js), each with
a planted fault shown caught by tools/headless/run_walk.py. On Dec 11
push 1 broke Earth's Reset under a green night; only a hand run of the
shell Reset walk caught it.)
Module updated: December 12, 2026 with Anthropic's Claude Opus 5.5
(L-525, hold the bad data, after night 112): HOLDABLE_ROWS names the four
rows whose failure can be one body's served data -- Solar System figures,
View centre, Curve error, Compose children -- each printing BODY FAULT
lines when every failure it found is one body's; body_faults reads them
for the night (daily_run.py), and anything else stays red.)
Module updated: December 16, 2026 with Anthropic's Claude Opus 5.5
(L-558, the website's half of seven planets' surfaces): the row "Surface
walk", tools/headless/run_walk.py surface, holds each planet's surface's
i panel to the orrery's sentences; its dashboard button is owed in the
orrery, with the Scene walk's (L-550).)
Module updated: December 19, 2026 with Anthropic's Claude Opus 5.5
(L-597, after Tony's phone look): the row "Box fit walk",
tools/headless/run_walk.py fit, holds every text box of the nine lines,
in every view, to the small phone's band; its dashboard button is owed
in the orrery, with the Scene and Surface walks' (L-550).)
Module updated: December 20, 2026 with Anthropic's Claude Opus 5.5
(L-597, Tony's "Yes" of 18:11 to the plan's first part): NIGHT_ARGS hands
the Box fit walk --night, so at night a box over the band is named in the
row's line and does not fail the night (L-525: a hold lengthens a box);
by day it fails as before.)
Module updated: December 22, 2026 with Anthropic's Claude Opus 5.6
(L-596): the row "Box fit walk" measures ten lines, the Pluto line with
the nine; the row's wiring is unchanged.)
Module updated: December 23, 2026 with Anthropic's Claude Opus 5.6
(L-588): the row "Surface walk" holds nine surfaces, Earth's crust and the
Sun's photosphere with the seven; the row's wiring is unchanged.)
Module updated: December 28, 2026 with Anthropic's Claude Opus 5.6
(L-615, the front page's cards): the rows "Front page",
documentation/smoke_front_page.js, and "Front page editor",
tools/test_front_page_card.py; the live check also fetches
gallery/front_cards.js and the front page cards' pictures.)
Module updated: December 28, 2026 with Anthropic's Claude Opus 5.6
(L-485): the row "Night push", tools/test_night_push.py, after "Pull
failures": what the night does when its push is refused. "Pull failures"
now also tests that a passing fault is tried again; its wiring is
unchanged.)
"""

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request

# ============================================================
# CONFIGURATION
# ============================================================

PROBE = os.path.join("data", "objects_config.json")

SITE = "https://palomasorrery.com/"
ORRERY_REPO = "tonylquintanilla/palomas_orrery"
ORRERY_BRANCH = "main"

TOOL_TIMEOUT_SECONDS = 900

# L-545: a "walk" row's exit codes (tools/headless/run_walk.py), and the
# state a walk prints when the night could not install its library.
WALK_UNREACHABLE_EXIT = 3
WALK_NOT_RUN_EXIT = 4
NOT_RUN = "NOT RUN"
HTTP_TIMEOUT_SECONDS = 30

NOTE_INDENT = 36
NOTE_WIDTH = 34

# ---- generators: rewrite a file, safe to run every time -------------
# (label, argv-tail, cwd relative to root, output files to fingerprint)
GENERATORS = [
    ("Module atlas", ["module_atlas.py"], ".",
     ["MODULE_ATLAS.md", "MODULE_INDEX.md"]),

    # L-322: the orrery exports its constants and the gallery reads that
    # file instead of parsing orrery source. The pull records the SHA it
    # fetched at; the mirror writes the served numbers into the config
    # the page boots from. The mirror runs second because it reads what
    # the pull wrote.
    ("Constants export pull", ["tools/pull_constants_export.py"], ".",
     ["data/constants_export.json", "data/constants_export.sha"]),

    ("Config mirror", ["tools/mirror_constants.py", "--write"], ".",
     ["data/objects_config.json"]),

    # L-395 (2026-10-01): the orrery's object list is the one definition
    # of each object. The pull brings its export at a recorded SHA; the
    # mirror writes each linked object's name, Horizons id, description
    # and NASA link into the config, and prints every field it moved.
    ("Objects export pull", ["tools/pull_objects_export.py"], ".",
     ["data/objects_export.json", "data/objects_export.sha"]),

    ("Objects mirror", ["tools/mirror_objects.py", "--write"], ".",
     ["data/objects_config.json"]),

    # L-421 (2026-10-11, Tony's option A): dots the orrery places and the
    # website draws as given -- the Hills cloud first. The pull brings
    # each drawing the config names at a recorded SHA; the cache builder
    # serves it; "Drawings" below checks the two copies and the tilt.
    ("Drawings pull", ["tools/pull_drawings.py"], ".",
     ["data/drawings/hills_cloud.json", "data/drawings/van_allen_belts.json",
      "data/drawings/earth_exosphere.json", "data/drawings/pulled_at.sha"]),
]

# L-446: the rows --pull runs, before the cache builder, in GENERATORS'
# order. Named here, read from GENERATORS, so the list has one home.
PULL_ROWS = ["Constants export pull", "Config mirror",
             "Objects export pull", "Objects mirror", "Drawings pull"]

# L-388: a mirror reads what its pull wrote, so it does not run after
# that pull failed. mirror -> the pull that feeds it.
FED_BY = {"Config mirror": "Constants export pull",
          "Objects mirror": "Objects export pull"}

# L-485: the one generator the night does not run, and why. Printed by
# name every night; the night's gate refuses the two files besides.
NIGHT_SKIPS = {
    "Module atlas": ("writes MODULE_ATLAS.md and MODULE_INDEX.md, which are "
                     "documents; the night commits no page or word (Tony's "
                     "R1, 2026-10-25)"),
}

# L-538 (the orbiters' printed error): arguments the night's pass adds to a
# row, by its label. The night is told by this flag, never guessed from
# the computer it runs on: JPL's check points are written by the night's
# own build and are not committed (Tony's ruling of Nov 24, 14:00), so only
# the night's run can require them.
NIGHT_ARGS = {
    "Curve error": ["--night"],
    # L-597, Tony's "Yes" of Dec 20, 2026, 18:11: at night a box over the
    # small phone's band is named, not failed. A night that holds a body
    # (L-525) gives its box the held sentence and runs the pass again; the
    # walk must not fail the night on the box the hold made longer. By day
    # the row fails as before (tools/headless/run_walk.py, "night").
    "Box fit walk": ["--night"],
}

# L-525 (hold the bad data), made general by Tony's words of Dec 12, 2026,
# 20:22: "this was intended as a general rule when single bodies failed
# for some reason is not cause to make the entire night fail". The rows
# whose failure can be one body's served data, which a hold mends: each
# prints, when every failure it found names one body, a line a body,
# "BODY FAULT <slug>: <the failure>", and no such line when any failure
# names no body or is its own self-test. At night (daily_run.py --night)
# a red pass whose every red row is one of these, with such lines, holds
# those bodies at the cache the swap replaced and runs the pass again.
# Not here, each red by its own rule: the Kepler solver (it names a body
# by its orbit's shape, but its fault is in the maths, which a hold would
# hide); the Room clock (it tests the clock, which is no body, L-553);
# Cache in step (a body whose config and cache disagree disagrees at its
# older data too); Drawer order (two rows, not one body).
HOLDABLE_ROWS = ("Solar System figures", "View centre", "Curve error",
                 "Compose children")
BODY_FAULT = "BODY FAULT "


def body_faults(results):
    """L-525: (wanted, red) from a pass's result rows. wanted: [(slug,
    row, line)] for each BODY FAULT line of a failed HOLDABLE_ROWS row;
    red: a sentence for each failure no hold can mend -- a failed row
    outside HOLDABLE_ROWS, one that printed no BODY FAULT line, a failed
    generator, an UNREACHABLE row. A pass with nothing red and nothing
    wanted is (, ): green."""
    wanted, red = [], []
    for row in results:
        state, label, only, checker = row[0], row[1], row[5], row[6]
        if not checker:
            if state == "FAIL":
                red.append("the generator %s failed" % label)
            continue
        if only:
            continue
        if state == "N-A":
            red.append("%s could not run (UNREACHABLE)" % label)
            continue
        if state != "FAIL":
            continue
        if label not in HOLDABLE_ROWS:
            red.append("%s failed, and it names no single body a hold can "
                       "mend" % label)
            continue
        lines = []
        for text in (row[4] or "").splitlines():
            t = text.strip()
            if not t.startswith(BODY_FAULT):
                continue
            rest = t[len(BODY_FAULT):]
            slug, sep, why = rest.partition(": ")
            if sep and slug and all(c.isalnum() or c in "_-" for c in slug):
                lines.append((slug, label, why))
        if not lines:
            red.append("%s failed on something that is not one body's data "
                       "(no BODY FAULT line)" % label)
            continue
        wanted.extend(lines)
    return wanted, red

# ---- offline checkers ------------------------------------------------
# (label, runner, argv-tail, cwd, verdict hint, report_only)
#
# runner is "python", "node" or "walk". A node row whose interpreter is
# missing reports UNREACHABLE; it is never skipped and never counted as a
# pass. A walk row is Python whose exit 3 is UNREACHABLE and exit 4 NOT RUN
# (L-545; the header's THE WALKS).
OFFLINE_CHECKERS = [
    ("Cache builder suite", "python",
     ["test_gallery_cache_builder_offline.py"], "tools", None, False),

    # L-322 Stage D (2026-09-24): the builder's copy of the orrery's tilt
    # geometry, held to the orrery's own results on two real Horizons
    # days and to ERFA, and each of those checks re-run with one input
    # altered, where it must fail. Needs astropy, which the builder
    # needs anyway; without it the ERFA checks FAIL, never skip.
    ("Pole of date", "python",
     ["tools/test_pole_of_date.py"], ".", None, False),

    # L-322, the gallery half. The suite proves the mirror's verdicts on
    # fixtures, because no link in the real config can produce a
    # relabel, a conflict or a definition until those rows are exported.
    # The two checks below share the mirror's own reading, so one cause
    # prints one explanation.
    ("Mirror suite", "python",
     ["test_mirror_constants.py"], "tools", None, False),

    # L-334 piece 5 (2026-09-18): the writer that changes the WORDS in
    # data/objects_config.json, beside the mirror that changes its
    # NUMBERS -- they share one scanner, so the two cannot come to
    # disagree about the file's layout. The suite runs its own fixtures
    # first, every run, so a pass means each refusal path actually ran,
    # and then walks every shell and every word field of the real
    # config in both rooms.
    ("Store writer suite", "python",
     ["tools/test_store_writer.py"], ".", None, False),

    # L-334 piece 5 (2026-09-19): the editor window's logic, checked
    # WITHOUT opening the window -- which rows the form shows, which
    # ticks the arrival panel shows, what counts as a change, and what
    # the save message says about deploying. Run it by hand with
    # --window to also open a real window and walk every row and tick;
    # this runner does not, because that would put a window on the
    # screen in the middle of a check.
    ("Store editor suite", "python",
     ["tools/test_exhibit_store_editor.py"], ".", None, False),

    # L-395: the mirror's refusals, each forced on a fixture, then the
    # real config; and the config's copies against the export, so a
    # hand edit to a linked object's words fails the run.
    ("Objects mirror suite", "python",
     ["test_mirror_objects.py"], "tools", "MIRROR OBJECTS SUITE:", False),

    ("Objects mirror check", "python",
     ["tools/mirror_objects.py"], ".", "OBJECTS MIRROR:", False),

    ("Config mirror check", "python",
     ["tools/check_constants_links.py", "--mirror"], ".", None, False),

    # L-446, with L-388 (2026-10-15): each pull run with its network
    # replaced by one that fails, three ways, in a throwaway copy: it
    # must exit 1, print FAIL naming the address, and write nothing; and
    # the mirror after a failed pull must not run. Three faults planted
    # first. A down network is rare on Tony's machine, so this is what
    # exercises those branches every day.
    ("Pull failures", "python",
     ["tools/test_pull_failures.py"], ".", "PULL FAILURES:", False),

    # L-485 (2026-12-28): a night whose push is refused replays its
    # commit, yields or ends red (tools/night_push.py). Real git, on
    # throwaway repositories, never GitHub, with a shallow clone for the
    # night as the workflow's is; every fault planted first, each caught
    # by name. The orrery's run holds the two repositories' copies equal.
    ("Night push", "python",
     ["tools/test_night_push.py"], ".", "NIGHT PUSH TEST:", False),

    # L-395 (2026-10-10), moved by L-431 build 3 (2026-10-14): JPL is
    # asked by the ORRERY now, in its maintenance run, and the export
    # carries each object's confirmation dates. This reads them from the
    # pulled export and fails on an entry never confirmed, overdue (the
    # export's cadence_days), or changed since -- and on a fetched period
    # the same way -- so the website shows it when the orrery's run has
    # not been run. It first fails on a fabricated export 31 days old.
    # The check's own suite left with the check. Gates.
    ("Horizons confirmations", "python",
     ["tools/check_horizons_confirmations.py"], ".",
     "HORIZONS CONFIRMATIONS:", False),

    ("Pointer join", "python",
     ["tools/check_constants_links.py", "--join"], ".", None, False),

    # L-515 step 1 (2026-11-07, Tony's ruling 6: "What is the fetched
    # center should rule"): the website's rooms are one tree, and each
    # object sits under the centre JPL is asked around for it. Every
    # object's parent must be its center_slug, the Sun's null the one
    # root, and every parent an object the config lists. Four faults are
    # planted on copies first. It found Pluto and Charon, both served
    # around pluto_barycenter, filed under the Sun and Pluto. Gates.
    ("Tree parents", "python",
     ["tools/check_tree_parents.py"], ".", "TREE PARENTS:", False),

    # 2026-09-17: the rooms draw their shells from the served cache, not
    # from data/objects_config.json, and the cache only follows the config
    # when the cache builder runs. L-322's gallery half was pushed ahead
    # of the cache and the live rooms lost 23 shells under a green run.
    # This compares the two, value for value, and names each difference.
    # When it fails: run the cache builder, then commit both together.
    ("Cache in step", "python",
     ["tools/check_cache_in_step.py"], ".", None, False),

    # L-431 build 3 (2026-10-14): a body whose orbital period is taken
    # around the solar system's barycentre is drawn around it, moved to
    # where the barycentre sits seen from the Sun -- on Sedna's real pair
    # of element sets -- and the planted faults (the orbit drawn around
    # the Sun, drawn unmoved, a set from another date paired) are each
    # caught. Gates.
    ("Drawn orbit", "python",
     ["tools/test_drawn_orbit.py"], ".", "DRAWN ORBIT:", False),

    # L-515 step 2b, part 1 (2026-11-10): each moon is drawn in the Solar
    # System room at its planet's place, by ADDING the planet's position to
    # the moon's own elements around it, never by subtracting two answers;
    # its orbit is centred on its planet's marker and its distance is its
    # own. Worked cases, the real served moons, the page's wiring; its
    # self-test breaks the module three ways first. Gates.
    ("Compose children", "python",
     ["tools/test_compose_children.py"], ".", "COMPOSE CHILDREN:", False),

    # L-297 (2026-11-19, Tony's ruling: the curve's error "on for the
    # Lagrange points and the open-path comets only ... so it can fail"):
    # every served point of those kinds is held out and predicted as the
    # box predicts it, and the real miss must never exceed the printed
    # error. Self-test first: with the figure undoubled it must find
    # misses larger. Gates.
    ("Curve error", "python",
     ["tools/test_curve_error.py"], ".", "CURVE ERROR:", False),

    # L-524 (2026-11-11): the assembler's Kepler solver answers every e
    # below 1 and every mean anomaly, or raises. Every drawn position comes
    # through it, and so does the builder's trust measurement that sets the
    # site's window. A sweep of e and M, the served bodies' own e by name,
    # Halley's served elements of that day; its self-test runs the solver
    # as it was before that day and must go red. Gates.
    ("Kepler solver", "python",
     ["tools/test_kepler_solver.py"], ".", "KEPLER SOLVER:", False),

    # L-421 (2026-10-11): each stored drawing the config names is pulled,
    # served byte for byte, and tilted as it records -- the plane through
    # the served dots fitted again here. Red right after a pull that moved
    # the dots, like Cache in step: run the cache builder.
    ("Drawings", "python",
     ["tools/check_drawings.py"], ".", "DRAWINGS:", False),

    # L-300 (2026-10-06, Tony's ruling of 2026-09-07): every served
    # feature group is either a shell stored as itself or a known
    # group collapsed into parallel lists (belts, rings). The sweep
    # names each collapsed one and exits 0; it exits 2 on a group it
    # cannot classify, which is the case that should stop a push.
    # The verdict line is its count line: N stored as themselves,
    # N collapsed, N unclassified. Gates.
    ("Collapsed features", "python",
     ["sweep_collapsed_features.py"], ".", " unclassified.", False),

    ("Feature renderers", "node",
     ["documentation/smoke_features.js", "gallery/feature_renderers.js"],
     ".", None, False),

    # L-262: the framing helpers live in the TEST page, not the live one --
    # interactive.html has neither slice marker. The second file supplies
    # window.GalleryFeatures at process.argv[3]; without it the script
    # throws once the page fix lets it get that far.
    ("Page framing", "node",
     ["documentation/smoke_framing.js",
      "gallery/solar_system_earth_test2.html",
      "gallery/feature_renderers.js"],
     ".", None, False),

    ("Sun shells", "node",
     ["documentation/smoke_sun_shells.js", "gallery/feature_renderers.js",
      "data/objects_config.json"],
     ".", None, False),

    # L-291 step 3: the Earth room composed headless from the driver's
    # real output of 2026-09-08 -- axis, equator, GEO, terminator, Sun
    # line, the Moon's trusted arc, and the arrival policy. Gates.
    ("Earth scene geometry", "node",
     ["documentation/smoke_earth_geometry.js", "gallery/feature_renderers.js",
      "gallery/earth_geometry.js"],
     ".", "===", False),

    # L-231 follow-up (2026-09-15): the width rule's missing twin. Its
    # sibling checks that no hover LINE exceeds 90 characters, and every
    # line of the 32-line bow shock hover passed that comfortably while the
    # box ran off the bottom of the phone. This counts the lines, over every
    # hover in every fixture the other suites carry, and names the worst.
    # A ratchet: the ceiling may be lowered, never raised. Gates.
    # L-318 round 4 (2026-09-15): given the page as well, it also measures
    # the phone's labels with the page's own wrapper, and fails on a hard
    # line break inside a sentence.
    ("Hover budget", "node",
     ["documentation/smoke_hover_budget.js", "gallery/feature_renderers.js",
      "gallery/earth_geometry.js", "interactive.html"],
     ".", "===", False),

    # L-421 part 2 (2026-10-16): no fact about nature is typed in the
    # rooms' code. It builds the Sun and Earth rooms three ways -- as
    # served, with every served word replaced by a marker, and with
    # every served number scaled -- and fails, naming the room, the
    # feature and the sentence, on any sentence still printed without
    # the marker that is not the pointer line, a served number's own
    # label line, or on its short named ALLOWED list. It reads what a
    # served word is from tools/store_writer.py and fails on a served
    # string it cannot classify. It reads each room's description in
    # interactive.html sentence by sentence. Sentences held for Tony's
    # ruling (L-451) are printed every run and do not fail. Gates.
    ("Typed facts", "node",
     ["documentation/smoke_typed_facts.js"], ".", "TYPED FACTS:", False),

    # L-455 (2026-10-18, Tony: "mask every served number that has a row
    # behind it and fail on any digit left standing"): every number a
    # visitor reads in the served words comes from a row. It builds the
    # Sun and Earth rooms from the config with every served number scaled
    # and with every served word masked, and fails, naming the room, the
    # feature and the sentence with the digit in brackets, on a number in
    # a served word that did not move with a row -- unless it is part of a
    # name, a citation's locator, or a date whose source is named where it
    # is read, each list printed in full. Findings on a ledger row are
    # HELD and printed every run. Its self-test plants a typed number in
    # each room and takes a date's source away, and must fail. Gates.
    ("Typed numbers", "node",
     ["documentation/smoke_typed_numbers.js"], ".", "TYPED NUMBERS:", False),

    # L-334 (2026-09-17, piece 1; stage B 2026-09-18): what each room
    # opens on. It requires gallery/arrival.js, applies it to both
    # rooms with the served arrival blocks, and fails unless exactly
    # the expected things are drawn -- the photosphere alone; the
    # crust with the axis, the Sun direction and the terminator --
    # and the Moon is not. It prints what it found drawn, and it
    # checks that an object with no arrival block is left as it was.
    # Stage B: it also checks that every trace the feature renderers
    # build carries its shell key, because an unstamped shell reads as
    # a frame element and would be drawn.
    ("Arrival", "node",
     ["documentation/smoke_arrival.js"], ".", None, False),

    # L-342 (2026-09-20): every number in a hover shows the figures its
    # source supports. It reads BUILT HOVERS rather than the formatter,
    # because the fault it was written for reached a DIFFERENT
    # formatter: the upper atmosphere told a visitor its altitude was
    # 574 km where its source says 600, and a formatter test could not
    # see it. It builds Earth's hovers from the SERVED CACHE, which is
    # the file the browser fetches, and fails if the cache and the
    # config would build different hovers -- so a config pushed ahead of
    # its cache is caught here too. Gates.
    ("Display figures", "node",
     ["documentation/smoke_display_figures.js"], ".", None, False),

    # L-398 (2026-10-01): the Solar System room prints each distance to
    # the place the larger of two errors earns -- the measured drift and
    # JPL's own accuracy for the body's group. It requires the real
    # gallery/solar_system_figures.js, works six cases by hand, checks
    # that every drawer body points at its group's row, prints each
    # body's distance from the SERVED cache naming which error set its
    # figures, and fails unless Uranus, Neptune and Pluto print to JPL's
    # ten-thousands place. Its self-test breaks the real file three ways
    # first, so a green run has shown it can go red. Gates.
    ("Solar System figures", "node",
     ["documentation/smoke_solar_system_figures.js"], ".", "===", False),

    # L-463 (2026-10-21): a drawn line that reaches far past the view is
    # cut to the view's box before a phone draws it. Tony's phone drew the
    # Galactic Plane's ring and pole line, at 100,000 AU, as a wide pink
    # band whenever the view was close in. It requires the real
    # gallery/far_lines.js, works six cases by hand, builds the Sun room
    # from the served config and names the lines it looks after, checks
    # every drawn point lies inside three boxes, and fails if the page
    # stops cutting before the first draw or after a frame change. Its
    # self-test breaks the real file three ways first. Gates.
    ("Far lines", "node",
     ["documentation/smoke_far_lines.js"], ".", "===", False),

    # 2026-10-26 (Tony, at his phone): a small arrowhead ahead of each
    # body in the Solar System room, pointing the way it travels. It
    # requires the real gallery/direction_arrows.js, works six cases by
    # hand -- a circle each way round, the seam of a closed orbit, the end
    # of a path, a body outside the view, a line straight at the Sun --
    # and checks the page loads the file, keeps each arrow in its body's
    # group with no hover, and places the arrows before the first draw and
    # after every frame change. Its self-test breaks the real file three
    # ways first. Gates.
    ("Direction arrows", "node",
     ["documentation/smoke_direction_arrows.js"], ".", "===", False),

    # L-363 step 3b (2026-10-02): the Solar System room's drawer. It
    # requires the real gallery/solar_system_drawer.js, works the design's
    # rules on a small list of rows -- the Sun never ticked, See more
    # hiding only what is not ticked, Home falling back through the tick
    # order, All / none leaving the Sun alone, a room offered only where
    # one exists -- reads the room's rows from the served config, and
    # fails if interactive.html stops asking the file. Its self-test
    # breaks the logic three ways first. Gates.
    ("Solar System drawer", "node",
     ["documentation/smoke_solar_system_drawer.js"], ".", "===", False),

    # L-515 step 2b, part 2 (2026-11-10): the view's middle. It requires
    # the real gallery/view_centre.js and works Tony's rulings 15 to 17 and
    # 20 by hand -- the trail as the path down the tree, what Center on
    # ticks, the shift keeping its gaps; measures the 32-bit error on every
    # moon the root draws, from the Sun and with its planet at the middle,
    # and prints it; and checks the page hands every reader the shift. Its
    # self-test breaks the real file five ways first (the fifth since
    # Tony's phone look of 2026-11-10: a body's place left out of its own
    # line). Gates.
    ("View centre", "node",
     ["documentation/smoke_view_centre.js"], ".", "===", False),

    # L-523 (2026-11-11): a finger's tap that Plotly sends as a hover.
    # Plotly 2.35.2's 3D scene sends a pick as plotly_click only under 5 px
    # from the finger, else as plotly_hover, which the page ignored for a
    # finger. It requires the real gallery/tap_hover.js and works 25 cases
    # -- a tap opens, a drag, a pinch, a mouse, a late re-sent hover and a
    # served press do not; the widened pick is any finger's (Tony, "Yes,
    # any finger") -- and checks the page loads the file and opens a click
    # and a hover-tap by one function. Its self-test breaks the real file
    # five ways first. Gates.
    ("Tap hover", "node",
     ["documentation/smoke_tap_hover.js"], ".", "===", False),

    # L-527 (2026-11-12): a first visit's guide in the Solar System room.
    # It requires the real gallery/first_guide.js and works each card ending
    # only on its own action, the setting (none counts as on; a storage that
    # throws keeps nothing), whether the address runs it (a shared link
    # never), step 1's turn, where a card goes so it never covers its
    # target, and the words as ruled. The ring's check can fail: it reads
    # the Plotly version from interactive.html's script line and is red,
    # naming both, if it is not 2.35.2, and holds the ring's sum to Plotly
    # 2.35.2's own placement (documentation/fixture_plotly_2_35_2_placement.js)
    # on 2,000 cameras. And the page's wiring. Since Part 3, the front page
    # too: the two lines under the name (gallery_config.json), the start
    # card's title and sentence (gallery_metadata.json and the page), the
    # ways in, each carrying the choice in the room's address, and the
    # Tutorial row, drawn from the one setting. Its self-test breaks the real
    # file eighteen ways and plants a page on another Plotly, three wrong
    # sideways lines and a front page four ways first. Gates.
    ("First guide", "node",
     ["documentation/smoke_first_guide.js"], ".", "===", False),

    # L-615 (2026-12-28): the front page as a visitor meets it. It draws
    # the real page's own code on a stand-in page, with the real served
    # files, on a first visit and a return: every part in Tony's order of
    # Dec 27; "Show me around" at the top on the first alone; a "Happening
    # now" card shown through its last day and no longer, never with no
    # day, not selected or not checked; the heading gone with the last. It
    # prints each card checked, its last day and whether it shows today; a
    # past day is not a failure. Its self-test plants thirteen faults
    # first. Gates.
    ("Front page", "node",
     ["documentation/smoke_front_page.js"], ".", "===", False),

    # L-615 (2026-12-28): the gallery editor's half of the same rule, and
    # L-312's copy and second file. It checks tools/front_page_card.py
    # without the window: why a check is grayed out, in words; a day that
    # is not a day; a picture not in its folder, by its exact name; a
    # copy's fields; and every real card's day, picture, line and alt text.
    # Its self-test breaks the real file five ways first. Gates.
    ("Front page editor", "python",
     ["tools/test_front_page_card.py"], ".", "===", False),

    # L-578 (2026-12-11, the lobby build's first push): the visitor count
    # with Tony's own visits left out. It requires the real
    # gallery/analytics.js and works its cases against a stand-in window:
    # a plain visit adds Google's script once, from the right address;
    # ?me keeps the switch, adds no script and leaves the address; a later
    # visit on that browser adds none; ?me=off clears it; a browser that
    # keeps nothing is still counted. It checks that index.html and
    # interactive.html load the file in their head and carry no inline
    # tag, and that SERVED_FILES lists it. Its self-test breaks the real
    # file three ways first. Gates.
    ("Analytics", "node",
     ["documentation/smoke_analytics.js"], ".", "===", False),

    # L-517 part 1 (2026-11-08): the saved Solar System pictures, each in a
    # fold beside its body's row in that drawer. It requires the real
    # gallery/picture_folds.js and solar_system_drawer.js, works which twin
    # a phone and a desktop are offered, where a picture is placed and Find
    # on a small list; holds every Solar System card in the real metadata
    # to a place naming a row the room serves, twins together, and prints
    # every fold by row for a phone and a desktop; and fails if either page
    # stops wiring the folds or the way back. Its self-test breaks the two
    # files five ways first. Gates.
    ("Picture folds", "node",
     ["documentation/smoke_picture_folds.js"], ".", "===", False),

    # L-519 (2026-11-09, Featured's rethink): SCENES, a shared link kept as
    # a card by the gallery editor's New Scene window. It checks
    # tools/scene_card.py without the window: a pasted link cleaned to the
    # card's address (the website's address and the minute taken off and
    # named), a link that cannot be a scene refused, a key no row has
    # named, a link already on a card refused; the rows each room's
    # address may name, read from the real config; and every scene in the
    # real metadata clean, its rows found. Its self-test breaks the real
    # file three ways first. Gates.
    ("Scene cards", "python",
     ["tools/test_scene_card.py"], ".", "===", False),

    # L-540 (2026-11-20, a reel on a Featured card): LINK CARDS, a card that
    # is only a link to another website, made by the gallery editor's New
    # Link Card window. It checks tools/link_card.py without the window:
    # an address as a site's Share gives it cleaned of the sharing marks,
    # each named; the website's own address refused, with New Scene named;
    # an address already on a card refused; and every link card in the
    # real metadata clean, on no other card, and out of the drawer. Its
    # self-test breaks the real file two ways first. Gates.
    ("Link cards", "python",
     ["tools/test_link_card.py"], ".", "===", False),

    # L-529 (2026-11-20, guided encounters, slice 1): ENCOUNTERS. Every
    # encounter card and its package under data/encounters/ (written by
    # tools/encounter_fetch.py from JPL): the card's address is its
    # encounter's; every body holds one position, velocity and speed for
    # each moment; the frames are every hour of the window, none missing;
    # every minute of each craft's flyby window (its entry's path.events)
    # is there; each pass is its entry's event, at the plan's closest, at
    # the plan's distance, and no minute nearer -- the alarm if the
    # orrery's plan ever moves a completed pass; the page's files are in
    # SERVED_FILES, the night's allow-list holds nothing under
    # data/encounters/, and the sibling check knows the folder. Its
    # self-test plants seven faults first and must catch each. Gates.
    ("Encounters", "python",
     ["tools/check_encounters.py"], ".", "===", False),

    # L-519 part 2 (2026-11-09, evening): PLACES. The gallery editor's
    # tree for the Solar System door is the room's own drawer, and a card
    # may sit beside one or several of its rows. It checks
    # tools/drawer_places.py without the editor: the tree in the website's
    # order (worked out by node from gallery/solar_system_drawer.js), the
    # Sun's shells under the Sun, a card's places written as the website
    # reads them, twins together, and every real card's places rows the
    # drawer lists. Its self-test breaks the real file three ways first.
    # Gates.
    ("Drawer places", "python",
     ["tools/test_drawer_places.py"], ".", "===", False),

    # L-522 step 2 (2026-11-11): what interactive.html does moved out of
    # the interactive-exhibit skill into INTERACTIVE_AS_BUILT.md, changed
    # in the commit that changes the page. Every code name it gives in
    # backticks must be in the code, the gallery's or the orrery's; it
    # prints how many names it examined, what it set aside as not names
    # by kind, and each name not found. The orrery's own names are on a
    # list, not examined on GitHub's night, which has no orrery. Its
    # self-test plants three faults on a throwaway copy first. Gates.
    ("As-built names", "python",
     ["tools/check_as_built_names.py"], ".", "AS-BUILT NAMES:", False),

    # L-456 (2026-10-20): the i panel lists its sources one to a line,
    # each web address a link. It requires the real gallery/source_list.js,
    # works where an address ends and what the list holds, builds the Sun
    # room and Earth's recorded scene and names, for every feature, how
    # many citations it lists and how many carry a link, and fails if a
    # listed citation disagrees with the joined line or an address is lost
    # from the list. Its self-test breaks the file two ways first. Gates.
    ("Source list", "node",
     ["documentation/smoke_source_list.js"], ".", "===", False),

    # L-460 (2026-10-21, Tony: "the order goes by the distance of the
    # nearest part of the feature"): the Sun and Earth rooms' drawers.
    # It builds both rooms with the real renderers and the stored
    # drawings, and holds the order gallery/drawer_order.js plans to an
    # order it works out from the same served rows by its own arithmetic
    # (each stored drawing's nearest dot read from its file). It fails,
    # naming the room and the first row out of place. Its self-test moves
    # one row's edge and breaks the file, and must go red both times.
    # Gates.
    ("Drawer order", "node",
     ["documentation/smoke_drawer_order.js"], ".", "===", False),

    # L-460 (2026-10-21, Tony: "we should double check our drawings for
    # correct distances"): every drawing in the Sun and Earth rooms starts
    # and stops on a length its own served row gives, or on a HELD end
    # with its reason and the distance it was measured at. It builds both
    # rooms with the real renderers and the served drawings, measures each
    # shell's nearest and farthest drawn point, and fails, naming the
    # room, the shell and the end, on an end no row sets that is not held,
    # or a held end that moved. Its self-test plants the corona back at
    # the Sun's surface and a Hills cloud dot at 257 AU. Since L-529 (Dec
    # 26, 2026) Mercury's shells too, its sodium tail held to the side
    # away from the Sun. Gates.
    ("Drawn ends", "node",
     ["documentation/smoke_drawn_ends.js"], ".", "===", False),

    # L-468 (2026-10-22): naming a drawer row opens that row's own
    # feature's words. The corona's row opened the streamer belt's,
    # whose cross came first in the row. It builds both rooms with the
    # real renderers and asks the page's own rule
    # (GalleryFeatures.labelTraceIndex) which words each row opens; a
    # shell's row must open words that begin with its own name. Its
    # self-test plants the bug that was found. Gates.
    ("Label words", "node",
     ["documentation/smoke_label_words.js"], ".", "===", False),

    # L-515 part 4, with L-165 (2026-11-07, Tony's ruling: past the
    # served window a room draws at the last day its data covers and says
    # so plainly). It requires the real gallery/scene_moment.js, works
    # nine cases by hand, hands the frozen moment and the moment asked to
    # the real resolver on the served cache (the first must be accepted,
    # the second refused), holds the two sentences that say "today", and
    # checks the page asks the file for EPOCH_ISO and says so under the
    # title and in the i panel. Its self-test breaks the real file three
    # ways first. Since Dec 8 (L-485) it also holds the clock walk's
    # runner (run_walk.last_minute_of) to the page's frozen minute for 58
    # window ends, its old rule planted beside it. Gates.
    ("Scene moment", "node",
     ["documentation/smoke_scene_moment.js"], ".", "===", False),

    # L-518 (2026-11-08, the shared scene link): the address carries the
    # rows ticked (?show=) and the minute shown (?at=). It requires the
    # real gallery/scene_address.js, works its cases by hand (the minute
    # read and written, a shared minute drawn, one older than the data
    # opening at now, one past it frozen by SceneMoment, the rows a link
    # ticks and the keys no row has, the address written and read back to
    # the same scene), holds every served row and shell to a plain key,
    # and checks the page's wiring. Its self-test breaks the real file
    # three ways first. Gates.
    ("Scene address", "node",
     ["documentation/smoke_scene_address.js"], ".", "===", False),

    # L-541 (2026-11-21, the rooms' clock): a body is drawn where JPL
    # puts it at the UTC minute the date line shows. It reads the served
    # clock block and witness (JPL's places of Mercury and 3I/ATLAS at the
    # build's minute), works the two places out with the real assembler
    # and prints each against the error its box prints by, the real
    # gallery/solar_system_figures.js's; the same with the clock block
    # taken out must be red, by about 69 seconds of motion, every run; and
    # at the window's last minute every body from served points keeps its
    # place, a planted case named. Gates.
    ("Room clock", "node",
     ["documentation/smoke_room_clock.js"], ".", "===", False),

    # L-545 (2026-11-26, Tony: "Option 3 and add it to the dashboard"):
    # the two walks of the real page, under jsdom, each with its scenes
    # made fresh at the run's minute and a planted page that must fail.
    # The drawer walk: the Solar System room's drawer, step by step, 383
    # checks today; its planted fault, an ended mission's last day one day
    # early. The clock walk: both rooms, opened plainly and frozen at the
    # served window's last minute; its planted fault, the freeze that
    # never answers. Gate.
    ("Drawer walk", "walk",
     ["tools/headless/run_walk.py", "drawer"], ".", "DRAWER WALK:", False),

    ("Clock walk", "walk",
     ["tools/headless/run_walk.py", "clock"], ".", "CLOCK WALK:", False),

    # L-578 part H (Dec 12, 2026; Tony, Dec 11, 16:14: "Agree."): three
    # walks run by hand until now, gated like the two above, at night
    # too. Each walks the real page on the Solar System room's scene at
    # the run's minute, then a planted page that must fail. The Reset
    # walk: Reset in ?exhibit=sun and ?exhibit=earth puts back the view's
    # opening (planted: Reset that leaves the visitor's ticks, in earth).
    # The held walk: a held body's box says so (planted: the held
    # sentence never handed its hold). The encounter walk: ESCAPADE's
    # pass from its row to Back (planted: "Back to Earth" without the
    # room's address). Measured Dec 12 on Tony's computer: 82, 13 and
    # 17 s. Gate.
    ("Reset walk", "walk",
     ["tools/headless/run_walk.py", "reset"], ".", "RESET WALK:", False),

    ("Held walk", "walk",
     ["tools/headless/run_walk.py", "held"], ".", "HELD-BODY WALK:", False),

    ("Encounter walk", "walk",
     ["tools/headless/run_walk.py", "encounter"], ".", "ENCOUNTER WALK:", False),

    # L-529 (Dec 26, 2026): BepiColombo's arrival, an encounter that is a
    # story, from its row under Mercury to Back: the card's sentences are
    # the orrery's, and at every picture the Hill sphere, the sodium tail,
    # the gold and the craft are where the package and the orrery's rows
    # put them. Planted: the tail drawn toward the Sun. Its dashboard
    # button is owed in the orrery (L-550). Gate.
    ("Story walk", "walk",
     ["tools/headless/run_walk.py", "story"], ".", "STORY WALK:", False),

    # L-578 push 4 (Dec 12, 2026; Tony's change 2 of that evening): every
    # line of the front page opens its scene; the walk prints each line's
    # rows drawn by name, on arrival and after Reset, against the brief's
    # R2 and R4, the list closed and its button naming the group, and the
    # rows whose description comes first (R7). Planted: Nereid added to
    # Neptune's served scene, in a copy of the config. Its dashboard
    # button is owed in the orrery (L-550). Gate.
    ("Scene walk", "walk",
     ["tools/headless/run_walk.py", "scene"], ".", "SCENE WALK:", False),

    # L-558 (Dec 16, 2026; the brief's Part 2, the sentences check): each
    # planet's surface's i panel, opened as a visitor opens it, says the
    # orrery's sentences under its three headings, to the letter and in
    # number (195 today, Earth's crust and the Sun's photosphere among them
    # since L-588, with their sources and their boxes by view), from the record tools/surface_words.py keeps,
    # documentation/fixture_surface_words_L558.json; Pluto's named as
    # waiting on L-587. Where the orrery is beside the website, as on
    # Tony's computer, the orrery's words now are held to that record
    # first; at night its line says the record stands unchecked. Planted:
    # the panel printing "What we infer" under "What we measure", and in
    # the walk a changed word in Mercury's served words. Its dashboard
    # button is owed in the orrery, with the Scene walk's (L-550). Gate.
    ("Surface walk", "walk",
     ["tools/headless/run_walk.py", "surface"], ".", "SURFACE WALK:", False),

    # L-597 (Dec 19, 2026; Tony's "Yes the Small phone", 20:59): every
    # row's text box, in the ten lines (the Sun's room, the Earth room, the
    # seven planets' lines and, since L-596, the Pluto system's), with no view pressed and in each view,
    # wrapped as the phone wraps it, runs to no more lines than the small
    # phone's band holds (SUN_LABEL_BAND_LINES, 21). Planted: the page
    # showing the whole box where a short box is served, caught at
    # Jupiter's line. Its dashboard button is owed in the orrery, with the
    # Scene and Surface walks' (L-550). Gate.
    ("Box fit walk", "walk",
     ["tools/headless/run_walk.py", "fit"], ".", "BOX FIT WALK:", False),

    # L-281 (2026-09-26): the lobby's guest book. It renders the real
    # data/guestbook.json with the real gallery/guestbook.js and fails
    # on a missing time, name or text, or a link the page would drop;
    # then checks newest-first order, escaping, and that a visitor's
    # entry never carries a link. Its self-test makes every check go
    # red on a broken renderer first. Gates.
    ("Guest book", "node",
     ["documentation/smoke_guestbook.js"], ".", None, False),

    # L-281 (2026-09-27): the tool that writes data/guestbook.json. Three
    # scripted runs in a throwaway folder against made-up submissions:
    # approve, decline, later, a reply, an entry of Tony's with a
    # misspelt link refused, a removal. Nothing real is written and
    # nothing is fetched. Its self-test first shows the link check
    # refusing made-up pages and accepting real ones. Gates.
    ("Guest book updater", "python",
     ["tools/test_guestbook_updater.py"], ".", None, False),

    # L-281 (2026-09-27): the Daily Run calls its scripts by path (three
    # again since L-431 build 3 moved the Horizons check into the orrery,
    # 2026-10-14). This
    # fails, naming the path, if any of them is missing -- so a rename
    # that would break the Daily Run fails here the same day, not the
    # next morning. Runs nothing. Gates.
    ("Daily run steps", "python",
     ["daily_run.py", "--check"], ".", None, False),

    # L-423 (2026-11-06): the live check's positions files are read from
    # the config, not typed. This holds that list to the config, holds
    # the typed list free of positions files, and plants five faults --
    # a comet joining and one leaving, two configs that cannot give a
    # list, and a 404 on Pioneer 10's file -- each of which must be
    # caught. Fetches nothing. Gates.
    ("Served list", "python",
     ["tools/test_served_list.py"], ".", None, False),

    # L-237: this used to call the test directly and print FAIL every
    # run, which made a real regression indistinguishable from the known
    # one. The pin runs the same test and compares its five verdicts, and
    # T3's feature set, against the 2026-08-31 state. It GATES, so a
    # green run is now a claim that can be false.
    ("Artifact 1 assembler", "python",
     ["documentation/pin_artifact1_known_failure.py"], ".", "===", False),

    # L-274: report-only by design. Siblings accumulating is not a reason
    # to refuse a commit -- they are gitignored and harmless. It is a
    # reason to LOOK, because the builder's sweep failed silently for six
    # weeks and nothing in this runner would have said so. The row makes
    # the next silence visible in a day rather than in six weeks.
    ("Cache siblings", "python",
     ["documentation/check_cache_siblings.py"], ".", None, True),
]

# ---- live: what the site must actually serve -------------------------
# The underscore-prefixed module is in this list deliberately. It is the
# first name Jekyll drops, and every previous test ran over
# `python -m http.server`, which serves it happily.
SERVED_FILES = [
    "interactive.html",
    "gallery/feature_renderers.js",
    "gallery/earth_geometry.js",
    "gallery/assembler/resolver.py",
    "gallery/assembler/__init__.py",
    "data/solar-system/coverage_index.json",
    "data/solar-system/feature_configs.json",
    # L-339 (2026-09-18): three files the browser fetches that nothing
    # compared against the working copy. The page loads nav_cluster.js
    # and arrival.js with script tags and reads objects_config.json at
    # boot -- and the arrival block is read from that config directly,
    # not from the cache, so a stale served copy changes what a visitor
    # sees on opening with nothing saying so.
    "gallery/arrival.js",
    "gallery/nav_cluster.js",
    # L-398 (2026-10-01): the page loads it with a script tag.
    "gallery/solar_system_figures.js",
    # L-363 step 3b (2026-10-02): likewise.
    "gallery/solar_system_drawer.js",
    "data/objects_config.json",
    # L-281 (2026-09-26): the lobby's guest book. The page loads the
    # script with a tag and fetches the entries file.
    "gallery/guestbook.js",
    "data/guestbook.json",
    # L-421 (2026-10-11): the Hills cloud's dots, which the Sun room
    # fetches from the served cache before it draws.
    "data/solar-system/drawings/hills_cloud.json",
    # L-410 (2026-10-17): the Earth room fetches its two the same way --
    # the belts' (L-330, missed from this list by patch 3 and found while
    # adding the exosphere's) and the exosphere's.
    "data/solar-system/drawings/van_allen_belts.json",
    "data/solar-system/drawings/earth_exosphere.json",
    # L-410 with L-131 (2026-10-20): the Sun room fetches the corona's and
    # the zodiacal dust cloud's the same way.
    "data/solar-system/drawings/sun_corona.json",
    "data/solar-system/drawings/zodiacal_dust.json",
    # L-434 (2026-10-22): the outer Oort cloud's and the galactic tide's.
    "data/solar-system/drawings/outer_oort_cloud.json",
    "data/solar-system/drawings/galactic_tide.json",
    # L-456 (2026-10-20): the page loads it with a script tag.
    "gallery/source_list.js",
    # L-463 (2026-10-21): likewise.
    "gallery/far_lines.js",
    # 2026-10-26: likewise, the direction arrows.
    "gallery/direction_arrows.js",
    # L-460 (2026-10-21): likewise.
    "gallery/drawer_order.js",
    # L-497 (2026-10-27): likewise, the one text box's words.
    "gallery/text_box.js",
    # L-515 part 4 (2026-11-07): likewise, the moment a room opens on.
    "gallery/scene_moment.js",
    # L-518 (2026-11-08): likewise, the shared scene link.
    "gallery/scene_address.js",
    # L-517 (2026-11-08): likewise, the saved pictures' folds; and the
    # metadata, which the Solar System room now reads to place them.
    "gallery/picture_folds.js",
    "gallery/gallery_metadata.json",
    # L-515 step 2b (2026-11-10): the assembler module the root loads to
    # draw each moon at its planet's place (SUN_ASSEMBLER_MODULES).
    "gallery/assembler/compose_children.py",
    # L-515 step 2b, part 2: the page loads it with a script tag, the
    # view's middle (gallery/view_centre.js).
    "gallery/view_centre.js",
    # L-523: the page loads it with a script tag, whether a finger's
    # hover is its tap (gallery/tap_hover.js).
    "gallery/tap_hover.js",
    # L-527: the page loads it with a script tag, a first visit's guide
    # (gallery/first_guide.js).
    "gallery/first_guide.js",
    # L-615: the page loads it with a script tag, the front page's cards
    # (gallery/front_cards.js), and shows their pictures.
    "gallery/front_cards.js",
    "gallery/pictures/bepicolombo_arrival.jpg",
    "earth/el_nino.png",
    # L-529 (2026-11-20): the page loads it with a script tag, an
    # encounter (gallery/encounter.js); and an encounter fetches its
    # package, named on its card. tools/check_encounters.py fails if a
    # card's package is not listed here.
    "gallery/encounter.js",
    "data/encounters/escapade_earth_2026.json",
    # L-529 (2026-12-26): a story, BepiColombo's arrival: the page loads
    # its script with a tag, and it fetches its package and the orrery's
    # words for it.
    "gallery/encounter_story.js",
    "data/encounters/bepicolombo_mercury_2026.json",
    "data/objects_export.json",
    # L-578 (2026-12-09): the page loads it with a script tag, a room's
    # three views, on every ?exhibit=earth since Dec 11
    # (gallery/room_views.js).
    "gallery/room_views.js",
    # L-578 (2026-12-11): both counted pages load it with a script tag,
    # the visitor count with Tony's visits left out (gallery/analytics.js).
    "gallery/analytics.js",
    # The positions files are not typed here (L-423, 2026-11-06).
    # positions_files() below reads them from the config. The typed list
    # had kept piece C of C/2025 K1's file after the comet became an
    # orbit on 2026-11-04 (a false "not served" on 2026-11-05) and had
    # left out the seven ended missions' files.
]

# A served .py or .json that comes back as an HTML page is a 404 wearing
# a 200, which is what a Jekyll-shaped failure looks like from outside.
HTML_TELLS = (b"<!DOCTYPE html", b"<!doctype html", b"<html")


def positions_files(root):
    """(files, problem) -- the positions files the Solar System room
    fetches, read from the config rather than typed (L-423, 2026-11-06).

    Which bodies are drawn from a positions file is a rule with one home,
    the cache builder's is_path_body(): a spacecraft, or a comet the
    config marks open_path (by JPL's database e, L-510). The builder
    writes each such body's file as positions/<slug>.json, and the page
    asks the same question before it draws (solarSystemPositionFiles in
    interactive.html). So a body that crosses e = 1 changes this list
    by itself.

    files is in the config's order. problem is None, or says why no
    list could be made: a config that cannot be read, a builder that
    cannot be imported, or a config naming no such body. A list that
    cannot be made is a blind spot, and check_served turns red on it
    rather than fetching the typed files alone and passing."""
    try:
        with open(os.path.join(root, PROBE), "rb") as handle:
            config = json.loads(handle.read().decode("utf-8"))
    except (OSError, ValueError) as exc:
        return [], "could not read %s: %s" % (PROBE, exc)
    tools = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                         "tools")
    if tools not in sys.path:
        sys.path.insert(0, tools)
    try:
        # L-297: and each Lagrange point's, served across the window
        # (serves_positions: a path, or a point).
        from gallery_cache_builder import serves_positions
    except Exception as exc:                      # a missing dependency
        return [], ("could not import the cache builder's serves_positions: "
                    "%s" % exc)
    objects = config.get("objects") if isinstance(config, dict) else None
    if isinstance(objects, dict):
        objects = list(objects.values())
    files = ["data/solar-system/positions/%s.json" % obj["slug"]
             for obj in (objects or [])
             if isinstance(obj, dict) and obj.get("slug")
             and serves_positions(obj)]
    if not files:
        return [], ("%s names no spacecraft, no comet on an open "
                    "path and no Lagrange point" % PROBE)
    return files, None


# ============================================================
# SMALL HELPERS
# ============================================================

def find_repo_root():
    here = os.path.dirname(os.path.abspath(__file__))
    for label, folder in (("beside this script", here),
                          ("working directory", os.getcwd())):
        if os.path.isfile(os.path.join(folder, PROBE)):
            return folder, label
    return None, None


def wrapped(text, width=NOTE_WIDTH):
    words = " ".join((text or "").split()).split(" ")
    lines, current = [], ""
    for word in words:
        candidate = (current + " " + word).strip()
        if len(candidate) > width and current:
            lines.append(current)
            current = word
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines or [""]


def print_row(state, label, seconds, note):
    lines = wrapped(note)
    print("  %-4s %-22s %6.1fs  %s"
          % (state, label, seconds, lines[0]))
    for extra in lines[1:]:
        print(" " * NOTE_INDENT + extra)


def last_meaningful_line(text):
    for line in reversed((text or "").splitlines()):
        if line.strip():
            return line.strip()
    return "(no output)"


def line_containing(text, hint):
    for line in (text or "").splitlines():
        if hint in line:
            return line.strip()
    return last_meaningful_line(text)


def snapshot(path):
    if not os.path.isfile(path):
        return None
    with open(path, "rb") as handle:
        return hashlib.md5(handle.read()).hexdigest()


# ============================================================
# RUNNING A TOOL
# ============================================================

def run_tool(root, runner, argv_tail, cwd):
    """Return (state, seconds, output). state is PASS / FAIL / N-A."""
    if runner == "node":
        interpreter = shutil.which("node") or shutil.which("nodejs")
        if interpreter is None:
            return ("N-A", 0.0,
                    "node is not installed, so this suite did not run. "
                    "It is not passing and it is not failing.")
        argv = [interpreter] + argv_tail
    else:                                   # "python", and "walk" (L-545)
        argv = [sys.executable] + argv_tail

    workdir = os.path.join(root, cwd)
    if not os.path.isdir(workdir):
        return ("N-A", 0.0, "no such directory: %s" % cwd)

    started = time.time()
    try:
        # L-515 part 4: a node check that asks the real assembler in
        # Python (Scene moment) runs it under this run's own Python.
        completed = subprocess.run(
            argv, cwd=workdir, stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT, timeout=TOOL_TIMEOUT_SECONDS,
            env=dict(os.environ, PO_PYTHON=sys.executable))
    except subprocess.TimeoutExpired:
        return ("FAIL", time.time() - started,
                "timed out after %d seconds" % TOOL_TIMEOUT_SECONDS)
    except OSError as exc:
        return ("N-A", time.time() - started, "could not start: %s" % exc)

    output = completed.stdout.decode("utf-8", "replace")
    state = "PASS" if completed.returncode == 0 else "FAIL"
    if runner == "walk" and completed.returncode == WALK_UNREACHABLE_EXIT:
        state = "N-A"
    elif runner == "walk" and completed.returncode == WALK_NOT_RUN_EXIT:
        state = NOT_RUN
    return (state, time.time() - started, output)


# ============================================================
# LIVE CHECK 1 -- DOES THE SITE ACTUALLY SERVE IT
# ============================================================

def fetch(url):
    """Return (status, body, error). status is None when unreachable."""
    request = urllib.request.Request(
        url, headers={"User-Agent": "palomas-orrery-maintenance-run"})
    try:
        with urllib.request.urlopen(request,
                                    timeout=HTTP_TIMEOUT_SECONDS) as response:
            return response.getcode(), response.read(), None
    except urllib.error.HTTPError as exc:
        return exc.code, b"", None
    except Exception as exc:                      # network, DNS, TLS, proxy
        return None, b"", str(exc)


def same_content(left, right):
    """True when two files differ only in their line endings.

    .gitattributes normalises this repo to LF on commit, so Pages
    serves LF. Any tool writing in text mode on Windows leaves the
    WORKING COPY as CRLF -- gallery_cache_builder.py writes
    coverage_index.json and feature_configs.json with open(path,
    'w'), which is why exactly those two reported stale on every
    live run while everything else matched.

    The content is identical and the deploy is current. Comparing
    raw bytes called that stale forever, on the one check whose
    whole value is being believed.
    """
    return left.replace(b"\r\n", b"\n") == right.replace(b"\r\n",
                                                            b"\n")


def check_served(root, fetch_one=None):
    """Fetch each critical-path file from the live site and judge it.

    The files are SERVED_FILES, typed, and the positions files, read
    from the config (positions_files, L-423). fetch_one stands in for
    fetch() in tools/test_served_list.py's planted cases; the live run
    passes nothing."""
    fetch_one = fetch_one or fetch
    positions, problem = positions_files(root)
    if problem:
        print("")
        print("  the positions files: %s" % problem)
        return ("FAIL", "no list of positions files could be made: %s. "
                "A list that cannot be made is not a short list, so "
                "nothing was fetched." % problem)
    names = SERVED_FILES + positions
    print("")
    print("  fetching %d files from %s (%d typed, %d positions files "
          "read from %s)" % (len(names), SITE, len(SERVED_FILES),
                              len(positions), PROBE))

    results = []
    unreachable = 0
    for relative in names:
        status, body, error = fetch_one(SITE + relative)
        local_path = os.path.join(root, relative.replace("/", os.sep))
        local = None
        if os.path.isfile(local_path):
            with open(local_path, "rb") as handle:
                local = handle.read()

        if status is None:
            verdict, detail = "N-A", error
            unreachable += 1
        elif status == 404:
            verdict, detail = "MISSING", "HTTP 404"
        elif status != 200:
            # A proxy, a captive network or an outage answers every
            # request the same way. That is not the site refusing to
            # serve a file, and calling it one would cry wolf on a
            # check whose whole value is being believed.
            verdict, detail = "N-A", "HTTP %s" % status
            unreachable += 1
        elif (not relative.endswith((".html", ".js"))
              and body[:200].lstrip().startswith(HTML_TELLS)):
            verdict, detail = "MISSING", "200 but served an HTML page"
        elif local is None:
            verdict, detail = "SERVED", "no local copy to compare"
        elif local == body:
            verdict, detail = "SERVED", "matches the working copy"
        elif same_content(local, body):
            # Reported rather than swallowed: the row still says the
            # bytes differ, and says why they are not a difference.
            verdict, detail = "SERVED", ("matches (the working copy "
                                         "is CRLF)")
        else:
            verdict, detail = "STALE", "differs from the working copy"

        results.append((verdict, relative, detail))
        print("    %-8s %-46s %s" % (verdict, relative, detail))

    missing = [row for row in results if row[0] == "MISSING"]
    stale = [row for row in results if row[0] == "STALE"]

    # A 404 on a .py while the .html returns 200 is the Jekyll shape:
    # the site is up and is refusing to serve one family of files. That
    # asymmetry is the signal, which is why a blanket failure above is
    # read as unreachable and a partial one here is read as broken.

    if unreachable == len(results):
        return ("N-A",
                "none of the %d files could be reached; the network, a "
                "proxy or the host is the problem, not the site's "
                "contents." % len(results))
    if missing:
        return ("FAIL",
                "%d of %d files are NOT SERVED: %s. If you pushed in the "
                "last few minutes, wait and re-run before believing it."
                % (len(missing), len(results),
                   ", ".join(row[1] for row in missing)))
    if stale:
        return ("N-A",
                "all %d files served, but %d differ from your working copy, "
                "so this describes an older deploy or you have uncommitted "
                "edits. NOT YET DEPLOYED, not a pass."
                % (len(results), len(stale)))
    return ("PASS", "all %d files served and byte-identical to the working "
                    "copy" % len(results))


# ============================================================
# LIVE CHECK 2 -- STORE DRIFT (REPORT ONLY)
# ============================================================

SAFE_OPS = (
    "Add", "Sub", "Mult", "Div", "Pow", "USub", "UAdd",
)

COEFFICIENT = re.compile(r"^([0-9.]+) \* SOLAR_RADIUS_AU$")
BARE_NUMBER = re.compile(r"^-?[0-9.]+$")

# The store declares a constant's unit in its NAME, which is the one
# thing here that is read by convention rather than stated outright. A
# name carrying no unit suffix is REPORTED, never assumed -- so the
# convention can only cost coverage, never produce a false match. A
# declared unit beside the value would remove even that, and belongs
# with the status line (L-256, L-240).
#
# L-305 (2026-09-11): the magnetosphere serves quantities that are not
# lengths -- Shue's eight coefficients, Jelinek's eps and lambda, the
# bow shock cut angle, and the declared solar wind conditions. Measured
# before this change, twelve of those fifteen pointers reported NO UNIT
# and went unexamined while the run stayed green, so L-305's own "MATCH
# by name for every new pointer" was not reachable. Measured at gallery
# 9c056d1a the served config had 53 pointers, 48 MATCH and 0 NO UNIT, so
# nothing that passed then changes.
#
# TRANSITIONAL, and L-322 retires this. The six entries below for
# non-length units are a STOPGAP. L-322 rules that a unit is a field
# DECLARED in the orrery's store -- a `# Unit:` line beside the value --
# and that this suffix reader is then retired rather than kept as a
# fallback, because two declarations of one fact can disagree. It is
# still here only because the store has no `# Unit:` lines yet:
# measured, dropping the reader before they exist puts 46 of 48 checks
# dark while the run stays green, which is why the order is units
# first.
#
# DO NOT NAME A CONSTANT TO SATISFY THIS TABLE. "_DIMENSIONLESS" as a
# suffix especially invites renaming a constant to turn it green. Under
# L-322 dimensionless is a declared KEY in a `# Unit:` line, never a
# name. L-305's fifteen new constants get `# Unit:` lines; until the
# export lands, twelve of them report NO UNIT, and that is recorded as
# one class row on L-322, not fixed by renaming.
#
# What SURVIVES L-322 is below this table, not in it: the scalar-unit
# comparison rule and the UNIT MISMATCH verdict are about how two
# values compare, not about reading a name, and the design keeps both.
#
# LONGEST SUFFIX FIRST. "_PER_NT" also ends in "_NT", so a shorter-first
# scan would read a per-nanotesla coefficient as a field strength -- a
# FALSE MATCH, the one outcome the paragraph above promises this
# convention cannot produce. The sort enforces the order rather than
# trusting the order the tuple happens to be written in.
UNIT_BY_SUFFIX = (
    ("_RADII", "r_sun"),
    ("_AU", "au"),
    ("_KM", "km"),
    ("_PER_NT", "per_nt"),
    ("_NT", "nt"),
    ("_NPA", "npa"),
    ("_DEG", "deg"),
    ("_KM_S", "km_s"),
    ("_DIMENSIONLESS", "dimensionless"),
)
UNIT_BY_SUFFIX = tuple(sorted(UNIT_BY_SUFFIX, key=lambda pair: -len(pair[0])))

# Units with no factor to AU, and none is wanted: a nanotesla does not
# convert to a length. A scalar is compared EXACTLY and only against
# ITSELF; a scalar meeting a different unit is a finding, never a
# conversion. Keeping them out of the AU table is also what stops a
# speed in km_s from being read as a distance in km.
#
# Dimensionless is a DECLARED unit here. Spelled in the name only
# because the store has nowhere else to put it yet; under L-322 it is
# spelled in the value's own `# Unit:` line. Either way it is a
# declaration, not the absence of one. A constant that simply carries no suffix still reports
# NO UNIT, which keeps the promise above intact: the reader is told,
# never guessed at.
# l_shell is a scalar here for the same reason a nanotesla is, and for
# one more.  L is a shell LABEL, not a length: it equals a geocentric
# radius only where that shell crosses the magnetic equator, and nowhere
# else on the shell.  So it must never acquire a factor in the AU table.
# Registered 2026-09-14 (L-305 item 7), which is also what makes
# EARTH_VAN_ALLEN_OUTER_RADII report UNIT MISMATCH rather than sitting
# quietly among the pointers that could not be examined: its name
# declares r_earth and its served row declares l_shell.
SCALAR_UNITS = frozenset(
    ("per_nt", "nt", "npa", "deg", "km_s", "dimensionless", "l_shell"))


def unit_of_constant(name):
    """The unit a constant's NAME declares, or None.

    L-291 (2026-09-07): *_RADII meant solar radii while the Sun was the
    only exhibit. An EARTH_-prefixed *_RADII is in Earth radii. The
    factor for r_earth comes from the store (store_conversions), never
    from a number typed here.
    """
    if name.startswith("EARTH_") and name.endswith("_RADII"):
        return "r_earth"
    for suffix, unit_name in UNIT_BY_SUFFIX:
        if name.endswith(suffix):
            return unit_name
    return None


def parse_constants(source):
    """Top-level numeric assignments, evaluated without executing anything.

    Returns {name: (value, expression_text)}. A name whose expression this
    cannot evaluate is left OUT rather than guessed at -- it then reports
    downstream as something that could not be examined, which is the
    announcement, not a silence.
    """
    import ast

    tree = ast.parse(source)
    values, expressions = {}, {}

    def evaluate(node):
        if isinstance(node, ast.Constant) and isinstance(node.value,
                                                         (int, float)):
            return float(node.value)
        if isinstance(node, ast.Name):
            return values.get(node.id)
        if isinstance(node, ast.UnaryOp):
            if type(node.op).__name__ not in SAFE_OPS:
                return None
            inner = evaluate(node.operand)
            if inner is None:
                return None
            return -inner if isinstance(node.op, ast.USub) else inner
        if isinstance(node, ast.BinOp):
            if type(node.op).__name__ not in SAFE_OPS:
                return None
            left, right = evaluate(node.left), evaluate(node.right)
            if left is None or right is None:
                return None
            try:
                if isinstance(node.op, ast.Add):
                    return left + right
                if isinstance(node.op, ast.Sub):
                    return left - right
                if isinstance(node.op, ast.Mult):
                    return left * right
                if isinstance(node.op, ast.Div):
                    return left / right
                if isinstance(node.op, ast.Pow):
                    return left ** right
            except (ZeroDivisionError, OverflowError, ValueError):
                return None
        return None

    for node in tree.body:
        if not isinstance(node, ast.Assign):
            continue
        if len(node.targets) != 1 or not isinstance(node.targets[0], ast.Name):
            continue
        value = evaluate(node.value)
        if value is None:
            continue
        name = node.targets[0].id
        values[name] = value
        segment = ast.get_source_segment(source, node.value) or ""
        expressions[name] = " ".join(segment.split())

    return dict((name, (values[name], expressions[name])) for name in values)


def collect_pointers(config):
    """Every dict in objects_config.json carrying an orrery_constant."""
    found = []

    def walk(node, path):
        if isinstance(node, dict):
            if "orrery_constant" in node:
                found.append((path, node))
            for key, value in node.items():
                walk(value, path + "/" + key)
        elif isinstance(node, list):
            for index, value in enumerate(node):
                walk(value, path + "/%d" % index)

    walk(config, "")
    return found


def config_value(entry):
    """The number this pointer sits beside, and its unit."""
    if "value" in entry:
        return entry["value"], str(entry.get("unit") or "").lower()
    for value in entry.values():
        if isinstance(value, dict) and "value" in value:
            return value["value"], str(value.get("unit") or "").lower()
    return None, ""


def store_conversions(constants):
    """Unit factors, taken FROM THE STORE rather than typed in here.

    KM_PER_AU is the IAU definition and SOLAR_RADIUS_AU is the AU-to-solar-
    radii factor the orrery already derives. Typing either number into
    this file would make it a shadow constant, which is the failure this
    check exists to find. If the store stops carrying them, the check
    says so and does not fall back on a remembered value.
    """
    if "KM_PER_AU" not in constants or "SOLAR_RADIUS_AU" not in constants:
        return None
    km_per_au = constants["KM_PER_AU"][0]
    solar_radius_au = constants["SOLAR_RADIUS_AU"][0]
    if not km_per_au or not solar_radius_au:
        return None
    factors = {"au": 1.0, "km": 1.0 / km_per_au, "r_sun": solar_radius_au}
    # L-291: Earth radii, from the store's equatorial radius. Absent from
    # the store means the unit is absent here, and an r_earth pointer then
    # reports NO UNIT -- the announcement, not a silence.
    if "EARTH_EQUATORIAL_RADIUS_KM" in constants:
        earth_km = constants["EARTH_EQUATORIAL_RADIUS_KM"][0]
        if earth_km:
            factors["r_earth"] = earth_km / km_per_au
    return factors


def agreement_depth(left, right):
    """How many significant figures two numbers share. Triage, not verdict."""
    if left == right:
        return None
    for digits in range(15, 0, -1):
        if float("%.*g" % (digits, left)) == float("%.*g" % (digits, right)):
            return digits
    return 0


def judge(name, expression, orrery_value, value, unit, to_au):
    """MATCH or a finding, for one pointer.

    The served copy must carry WHAT THE STORE CARRIES. How many figures a
    value should have is settled in the orrery under provenance-discipline
    and is not re-litigated here; this check only asks whether the copy
    still says the same thing. So the comparison is EXACT when both sides
    are already in the same unit, and any difference at all -- including a
    rounded tail -- is a finding rather than a judgement call handed back
    to a reader.
    """
    if value is None:
        return "NO VALUE", "pointer sits beside no value"

    # Fast path, and the exact one: a coefficient times the solar radius
    # compared against a config value already in solar radii is a
    # comparison of two literals with no arithmetic in between.
    match = COEFFICIENT.match(expression)
    if match and unit == "r_sun":
        coefficient = float(match.group(1))
        if coefficient == value:
            return "MATCH", ""
        return "DRIFT", ("orrery %.12g, config %.12g -- %s"
                         % (coefficient, value,
                            _depth_note(coefficient, value)))

    orrery_unit = unit_of_constant(name)
    if orrery_unit is None:
        return "NO UNIT", "the constant's name declares no unit"
    # A scalar unit converts to nothing, so it is compared against
    # itself or it is a finding. Crossing units is reported rather than
    # converted, which is what keeps a speed in km_s from passing as a
    # distance in km (L-305).
    if orrery_unit in SCALAR_UNITS or unit in SCALAR_UNITS:
        if orrery_unit != unit:
            return "UNIT MISMATCH", ("the name declares %s, the config "
                                     "says %r" % (orrery_unit, unit))
        if orrery_value == value:
            return "MATCH", ""
        return "DRIFT", ("orrery %.12g, config %.12g -- %s"
                         % (orrery_value, value,
                            _depth_note(orrery_value, value)))

    if unit not in to_au:
        return "NO UNIT", "config unit %r has no factor in the store" % unit

    if orrery_unit == unit:
        if orrery_value == value:
            return "MATCH", ""
        return "DRIFT", ("orrery %.12g, config %.12g -- %s"
                         % (orrery_value, value,
                            _depth_note(orrery_value, value)))

    # Units differ, so a conversion stands between the two numbers and
    # exact equality would fail on float arithmetic alone. The tolerance
    # is the width of that arithmetic and nothing more: it is far tighter
    # than any rounding a person would do by hand.
    converted = orrery_value * to_au[orrery_unit] / to_au[unit]
    if abs(converted - value) <= abs(value) * 1e-12:
        return "MATCH", ""
    return "DRIFT", ("orrery %.12g %s, config %.12g %s -- %s"
                     % (converted, unit, value, unit,
                        _depth_note(converted, value)))


def _depth_note(left, right):
    depth = agreement_depth(left, right)
    if depth is None:
        return "identical"
    if depth == 0:
        return "they do not agree to one significant figure"
    return ("they agree to %d significant figure%s"
            % (depth, "" if depth == 1 else "s"))


CONSTANTS_EXPORT = os.path.join("data", "constants_export.json")
CONSTANTS_SHA = os.path.join("data", "constants_export.sha")


def export_rows(root):
    """The names the pulled export serves, or an empty set."""
    path = os.path.join(root, CONSTANTS_EXPORT)
    if not os.path.exists(path):
        return set()
    try:
        with open(path, "r", encoding="utf-8") as handle:
            return set(json.load(handle).get("rows", {}))
    except (ValueError, OSError):
        return set()


def check_export_freshness(root):
    """The gallery's copy of the export is the orrery's, at a named SHA.

    L-322. The pull records the SHA it fetched at; this fetches the same
    bytes again and compares. It cannot print a pass without the SHA
    resolving, so a green line here names an orrery state that exists.
    """
    print("")
    sha_path = os.path.join(root, CONSTANTS_SHA)
    export_path = os.path.join(root, CONSTANTS_EXPORT)
    if not os.path.exists(sha_path) or not os.path.exists(export_path):
        return ("FAIL", "no pulled export to check: run the maintenance "
                        "run's Constants export pull first")
    with open(sha_path, "r", encoding="utf-8") as handle:
        sha = handle.read().strip()
    if not sha:
        return ("FAIL", "%s is empty, so nothing records which orrery "
                        "state these numbers came from"
                % CONSTANTS_SHA.replace(os.sep, "/"))
    with open(export_path, "rb") as handle:
        local = handle.read()

    print("  orrery export pinned at %s" % sha[:8])
    status, body, error = fetch(
        "https://raw.githubusercontent.com/%s/%s/%s"
        % (ORRERY_REPO, sha, CONSTANTS_EXPORT.replace(os.sep, "/")))
    if status != 200:
        return ("N-A", "could not fetch the export at %s (%s)"
                % (sha[:8], error or "HTTP %s" % status))
    if same_content(local, body):
        return ("PASS", "the served export is the orrery's at %s, byte for "
                        "byte" % sha[:8])
    return ("FAIL", "the served export differs from the orrery's at %s -- "
                    "it was edited here, or written by something other "
                    "than the pull" % sha[:8])


def check_store_drift(root):
    """Follow objects_config.json's pointers into the orrery's store."""
    print("")
    status, body, error = fetch(
        "https://api.github.com/repos/%s/commits/%s"
        % (ORRERY_REPO, ORRERY_BRANCH))
    if status != 200:
        return ("N-A", "could not read the orrery HEAD SHA (%s)"
                % (error or "HTTP %s" % status))
    try:
        sha = json.loads(body.decode("utf-8"))["sha"]
    except (ValueError, KeyError) as exc:
        return ("N-A", "unreadable answer from the commits API: %s" % exc)

    print("  orrery HEAD %s" % sha[:8])

    status, body, error = fetch(
        "https://raw.githubusercontent.com/%s/%s/constants_new.py"
        % (ORRERY_REPO, sha))
    if status != 200:
        return ("N-A", "could not fetch constants_new.py at %s (%s)"
                % (sha[:8], error or "HTTP %s" % status))

    try:
        constants = parse_constants(body.decode("utf-8"))
    except SyntaxError as exc:
        return ("N-A", "constants_new.py did not parse: %s" % exc)

    to_au = store_conversions(constants)
    if to_au is None:
        return ("N-A", "the store no longer carries KM_PER_AU and "
                       "SOLAR_RADIUS_AU, so nothing here can convert "
                       "units without typing a factor in. It will not.")

    with open(os.path.join(root, PROBE), "rb") as handle:
        config = json.loads(handle.read().decode("utf-8"))

    pointers = collect_pointers(config)

    # L-322, order C: this check is not switched off while 48 of 70
    # links still have nothing in the export to join to -- that would be
    # 48 checks going dark while the run stays green, which is the shape
    # ruling 3 forbids. Instead its DENOMINATOR shrinks. Every link the
    # export serves belongs to the Config mirror check and the Pointer
    # join; every link it cannot serve yet stays here. When the walk
    # empties this set, the check has nothing left to judge and the
    # patch that removes it, the suffix reader, SCALAR_UNITS,
    # store_conversions and judge is owed.
    served_by_export = export_rows(root)
    total_links = len(pointers)
    pointers = [(path, entry) for path, entry in pointers
                if entry["orrery_constant"].split("::")[-1]
                not in served_by_export]
    print("  examining %d of %d links; the other %d are served from the "
          "export" % (len(pointers), total_links,
                      total_links - len(pointers)))
    if not pointers:
        return ("PASS", "nothing left to examine: every link is served "
                        "from the export. Retire this check, the suffix "
                        "reader, SCALAR_UNITS, store_conversions and "
                        "judge.")

    tally = {"MATCH": 0, "DRIFT": 0, "UNIT MISMATCH": 0, "NO UNIT": 0,
             "NO VALUE": 0, "NOT IN STORE": 0}
    notable = []

    for path, entry in pointers:
        name = entry["orrery_constant"].split("::")[-1]
        value, unit = config_value(entry)
        if name not in constants:
            tally["NOT IN STORE"] += 1
            notable.append(("NOT IN STORE", name,
                            "not a top-level constant in the store", path))
            continue
        orrery_value, expression = constants[name]
        verdict, detail = judge(name, expression, orrery_value, value, unit,
                                to_au)
        tally[verdict] += 1
        if verdict != "MATCH":
            notable.append((verdict, name, detail, path))

    for verdict, name, detail, path in notable:
        print("    %-13s %-32s %s" % (verdict, name, detail))
        print("                  %s" % path)

    unexamined = tally["NO UNIT"] + tally["NO VALUE"] + tally["NOT IN STORE"]
    # A unit mismatch is a wrong answer, not an unexamined one, so it is
    # counted with DRIFT and is red (L-305).
    wrong = tally["DRIFT"] + tally["UNIT MISMATCH"]
    print("  %d pointers: %d match, %d DRIFT, %d UNIT MISMATCH, %d could "
          "not be examined."
          % (len(pointers), tally["MATCH"], tally["DRIFT"],
             tally["UNIT MISMATCH"], unexamined))

    # Report-only, so this state never gates. It still says FAIL when a
    # value has drifted, because the summary prints report-only rows with
    # their state and a drift should be red on the page even though the
    # run stays green.
    return ("FAIL" if wrong else "PASS",
            "%d pointers against orrery %s -- %d match, %d DRIFT, "
            "%d UNIT MISMATCH, %d could not be examined."
            % (len(pointers), sha[:8], tally["MATCH"], tally["DRIFT"],
               tally["UNIT MISMATCH"], unexamined))


LIVE_CHECKERS = [
    ("Served reachability", check_served, False),
    ("Export freshness", check_export_freshness, False),
    ("Store drift", check_store_drift, True),
]


# ============================================================
# MAIN
# ============================================================

def run_generators(root, results, only=None, skip=None):
    """Run GENERATORS in order, or only the labels in `only`, in
    GENERATORS' order. A mirror whose pull failed is not run (FED_BY).
    A label in `skip` (label -> reason) is not run, and is printed as
    SKIP with its reason (L-485, the night); it adds no result row."""
    print("GENERATORS -- rewritten every time; a no-op when nothing moved")
    states = {}
    for label, argv_tail, cwd, outputs in GENERATORS:
        if only is not None and label not in only:
            continue
        if skip and label in skip:
            print_row("SKIP", label, 0.0, "not run tonight: " + skip[label])
            continue
        feeder = FED_BY.get(label)
        if feeder and states.get(feeder, "PASS") != "PASS":
            note = ("not run: %s failed, and this would write from the "
                    "old export" % feeder)
            output = ("%s was not run because %s failed. It reads what "
                      "that pull writes, so after a failed pull it would "
                      "write data/objects_config.json from the export "
                      "already on disk (L-388). Nothing was written."
                      % (label, feeder))
            states[label] = "FAIL"
            print_row("FAIL", label, 0.0, note)
            results.append(("FAIL", label, 0.0, note, output, False,
                            False))
            continue
        before = dict((name, snapshot(os.path.join(root, name)))
                      for name in outputs)
        state, seconds, output = run_tool(root, "python", argv_tail, cwd)
        after = dict((name, snapshot(os.path.join(root, name)))
                     for name in outputs)
        changed = [name for name in outputs if before[name] != after[name]]
        if state == "PASS":
            note = ("rewrote " + ", ".join(changed)) if changed \
                else "no change to " + ", ".join(outputs)
        else:
            note = last_meaningful_line(output)
        states[label] = state
        print_row(state, label, seconds, note)
        results.append((state, label, seconds, note, output, False,
                        False))
    print("")


def failed_generators(results):
    """The labels of generator rows that did not pass, in run order."""
    return [row[1] for row in results if not row[6] and row[0] != "PASS"]


def summarize_pulls(results):
    """--pull's summary. Its last line starts "=== PULLS:" and names
    every row that failed; daily_run.py quotes it."""
    failed = failed_generators(results)
    print("=" * 70)
    # L-554: a note the Objects mirror removed is printed as the mirror
    # wrote its line, unwrapped, for daily_run.py's run_pulls to read.
    tools = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tools")
    if tools not in sys.path:
        sys.path.insert(0, tools)
    from mirror_objects import NOTES_REMOVED_WORDS
    for row in results:
        if row[0] == "PASS" and row[4]:
            for line in row[4].splitlines():
                if line.startswith(NOTES_REMOVED_WORDS + " ("):
                    print(line)
    for row in results:
        if row[0] != "FAIL" or not row[4]:
            continue
        print("")
        print("-" * 70)
        print("%s -- %s" % (row[1], row[3]))
        print("-" * 70)
        print(row[4].rstrip())
    print("")
    if failed:
        print("=== PULLS: %d of %d FAILED -- %s"
              % (len(failed), len(results), ", ".join(failed)))
        return 1
    print("=== PULLS: all %d passed -- %s"
          % (len(results), ", ".join(row[1] for row in results)))
    return 0


def run_checkers(root, checkers, results):
    print("CHECKERS -- the verdict informs the push call")
    for label, runner, argv_tail, cwd, hint, report_only in checkers:
        state, seconds, output = run_tool(root, runner, argv_tail, cwd)
        if state == "N-A" and runner != "walk":
            note = output
        elif hint:
            note = line_containing(output, hint)
        else:
            note = last_meaningful_line(output)
        print_row(state, label, seconds, note)
        results.append((state, label, seconds, note, output, report_only,
                        True))
    print("")


def run_live(root, results):
    print("LIVE -- what the deployed site actually serves")
    for label, function, report_only in LIVE_CHECKERS:
        started = time.time()
        try:
            state, note = function(root)
        except Exception as exc:                  # a checker must not crash
            state, note = "N-A", "the check itself raised: %s" % exc
        seconds = time.time() - started
        print("")
        print_row(state, label, seconds, note)
        results.append((state, label, seconds, note, "", report_only,
                        True))
    print("")


def swap_log_note(root):
    """L-216: the most recent cache swap, in one line, on the screen Tony
    already reads.

    A retry that worked looks exactly like a run with no problem, so the log
    is the only evidence there is. A line with more than one attempt and the
    outcome ok is a failure this build absorbed."""
    path = os.path.join(root, "data", "cache_swap_log.jsonl")
    if not os.path.isfile(path):
        return ("no swap log yet -- data/cache_swap_log.jsonl appears the "
                "first time the cache builder reaches its swap")
    try:
        with open(path, "r", encoding="utf-8") as handle:
            rows = [row for row in handle.read().splitlines() if row.strip()]
        if not rows:
            return "the swap log is empty"
        record = json.loads(rows[-1])
    except (OSError, ValueError) as exc:
        return "the swap log could not be read (%s)" % exc

    attempts = record.get("attempts") or {}
    tried = attempts.get("staging_to_live") or 0
    outcome = record.get("outcome", "unknown")
    when = record.get("time", "unknown time")
    # EVERY rename, not only the last (L-216, 2026-09-21). The swap makes up
    # to three, and the lock has been measured catching the .prev cleanup
    # far more often than staging -> live; reading only the last one would
    # print "succeeded first time" over a refusal the retry absorbed.
    retried = [(name, count) for name, count in attempts.items()
               if isinstance(count, int) and count > 1]
    if outcome == "ok" and retried:
        tail = ("succeeded after a refused rename -- %s -- a refusal this "
                "build absorbed"
                % ", ".join("%s took %d attempts" % (name, count)
                            for name, count in retried))
    elif outcome == "ok":
        tail = "succeeded first time"
    elif outcome == "started":
        tail = ("reached the swap and never reported back -- the run was "
                "interrupted")
    elif outcome == "rolled_back":
        tail = ("refused %d times; the previous cache was put back and "
                "nothing was lost" % tried)
    elif outcome == "failed":
        tail = "refused %d times and could NOT be undone -- read the run's "\
               "own output before committing anything" % tried
    else:
        tail = "outcome %r" % outcome
    return "last swap %s: %s" % (when, tail)


def summarize(results, root=None):
    checkers = [row for row in results if row[6]]
    report_only = [row for row in checkers if row[5]]
    gating = [row for row in checkers if not row[5]]
    # A report-only row NEVER gates, whatever it exits with. Two of them
    # exit non-zero today for reasons that are recorded rather than
    # broken, and letting those turn the whole run red is how a reader
    # learns to wave the run off.
    failed = [row for row in gating if row[0] == "FAIL"]
    unreachable = [row for row in checkers if row[0] == "N-A"]
    not_run = [row for row in checkers if row[0] == NOT_RUN]
    gating_ran = [row for row in gating if row[0] not in ("N-A", NOT_RUN)]

    print("=" * 70)
    # L-388: a generator that failed fails the run, by name. Generators
    # are not counted with the checkers, so without this line a failed
    # pull printed a FAIL row above a green "N of N passed".
    generators_failed = failed_generators(results)
    if generators_failed:
        print("  %d generator(s) FAILED: %s"
              % (len(generators_failed), ", ".join(generators_failed)))
    if failed:
        print("  %d of %d gating checkers FAILED"
              % (len(failed), len(gating_ran)))
        print("  " + ", ".join(row[1] for row in failed))
    elif not gating_ran:
        print("  NO gating checker was able to run.")
    else:
        passed = [row for row in gating_ran if row[0] == "PASS"]
        print("  %d of %d gating checkers passed"
              % (len(passed), len(gating_ran)))

    # Printed in BOTH branches, and never folded into the count above.
    # A check that did not run is not a check that passed, and hiding
    # that behind a green summary is the failure this block exists to
    # prevent.
    if unreachable:
        print("  %d UNREACHABLE -- did not run, so they neither passed nor "
              "failed:" % len(unreachable))
        for row in unreachable:
            print("    %-22s %s" % (row[1], wrapped(row[3], 40)[0]))
    # L-545, Tony's ruling B: only at night, and never a pass.
    if not_run:
        print("  %d NOT RUN TONIGHT -- the walks' library did not install, so "
              "they did not run; reported, not red (L-485's R4):" % len(not_run))
        for row in not_run:
            print("    %-22s %s" % (row[1], wrapped(row[3], 40)[0]))

    # Anything already named above is not repeated here. A row that is
    # both report-only and unreachable is one fact, not two.
    report_only = [row for row in report_only if row not in unreachable]
    if report_only:
        print("  %d report-only -- these do not gate, whatever they "
              "exit with:" % len(report_only))
        for row in report_only:
            print("    %-4s %-22s %s"
                  % (row[0], row[1], wrapped(row[3], 40)[0]))
    # L-216. Not a checker and never a gate: one line saying how the most
    # recent cache swap went, because the swap happens in a different program
    # and its only lasting record is a file nobody would think to open.
    if root is not None:
        print("  %s" % swap_log_note(root))
    print("=" * 70)

    for row in results:
        if row[0] != "FAIL" or not row[4]:
            continue
        print("")
        print("-" * 70)
        print("%s -- %s" % (row[1], row[3]))
        print("-" * 70)
        print(row[4].rstrip())

    return 1 if (failed or generators_failed) else 0


def night_checkers():
    """OFFLINE_CHECKERS as the night runs them: each row's arguments with
    NIGHT_ARGS added (L-538)."""
    return [(label, runner, list(tail) + NIGHT_ARGS.get(label, []), cwd,
             hint, report_only)
            for label, runner, tail, cwd, hint, report_only
            in OFFLINE_CHECKERS]


def night_pass(root):
    """L-485: the offline pass for the night. (exit code, results,
    skipped): the Module atlas skipped by name (NIGHT_SKIPS), every
    checker run, and an UNREACHABLE row counted red."""
    results = []
    run_generators(root, results, skip=NIGHT_SKIPS)
    run_checkers(root, night_checkers(), results)
    code = summarize(results, root)
    unreachable = [row[1] for row in results if row[6] and row[0] == "N-A"]
    if unreachable:
        print("  NIGHT: %d UNREACHABLE row(s) are red tonight -- a check "
              "that could not run on this computer is a setup fault, not a "
              "pass: %s" % (len(unreachable), ", ".join(unreachable)))
        code = 1
    not_run = [row[1] for row in results if row[6] and row[0] == NOT_RUN]
    if not_run:
        print("  NIGHT: REPORTED, not red -- %s did not run: the walks' "
              "library did not install tonight (Tony's ruling B, L-545); "
              "the night's commit title says so" % ", ".join(not_run))
    print("  NIGHT: skipped by name -- %s"
          % "; ".join("%s (%s)" % kv for kv in sorted(NIGHT_SKIPS.items())))
    return code, results, sorted(NIGHT_SKIPS.items())


def main():
    args = sys.argv[1:]
    live = "--live" in args
    pull = "--pull" in args
    night = "--night" in args
    unknown = [arg for arg in args
               if arg not in ("--live", "--pull", "--night")]
    if unknown or (live + pull + night) > 1:
        print("gallery_maintenance_run.py takes one optional flag, "
              "--live, --pull or --night.")
        print("Not understood: %s" % " ".join(args))
        return 2

    root, where = find_repo_root()
    if root is None:
        print("REFUSED: could not find %s." % PROBE)
        print("         Run this from the GALLERY repo root")
        print("         (tonyquintanilla.github.io), not the orrery.")
        return 2

    print("=" * 70)
    print("  gallery maintenance run -- %s"
          % ("LIVE (after a push)" if live else
             "PULLS (before the cache builder)" if pull else
             "NIGHT (offline, the Module atlas skipped)" if night else
             "OFFLINE (before a commit)"))
    print("  root: %s   (found %s)" % (root, where))
    print("=" * 70)
    print("")

    results = []
    if pull:
        missing = [label for label in PULL_ROWS
                   if label not in [row[0] for row in GENERATORS]]
        if missing:
            print("=== PULLS: REFUSED -- PULL_ROWS names %s, which "
                  "GENERATORS does not carry" % ", ".join(missing))
            return 2
        run_generators(root, results, only=PULL_ROWS)
        return summarize_pulls(results)
    if night:
        return night_pass(root)[0]
    if live:
        run_live(root, results)
    else:
        run_generators(root, results)
        run_checkers(root, OFFLINE_CHECKERS, results)

    code = summarize(results, root)

    print("")
    if live:
        print("  Offline pass: python gallery_maintenance_run.py")
    else:
        print("  After you push: python gallery_maintenance_run.py --live")
    return code


if __name__ == "__main__":
    sys.exit(main())
