#!/usr/bin/env python3
"""
run_walk.py -- run one of the nine walks of the real page as a check of
the website's maintenance run, or install the library they need.

    python tools/headless/run_walk.py drawer     the drawer walk
    python tools/headless/run_walk.py clock      the clock walk
    python tools/headless/run_walk.py reset      the shell Reset walk
    python tools/headless/run_walk.py held       the held-body walk
    python tools/headless/run_walk.py encounter  the encounter walk
    python tools/headless/run_walk.py story      BepiColombo's arrival
    python tools/headless/run_walk.py scene      the front page's line scenes
    python tools/headless/run_walk.py surface    the planets' surfaces' words
    python tools/headless/run_walk.py fit        every box fits the small phone
    python tools/headless/run_walk.py fit --night  the same, as the night runs it
    python tools/headless/run_walk.py --install  the library, once

The gallery run's rows "Drawer walk" and "Clock walk" run this, at night
on GitHub and on Tony's computer, and so do the dashboard's Drawer Walk
and Clock Walk buttons (L-545; Tony, 2026-11-26: "Option 3 and add it to
the dashboard"). Since Dec 12, 2026 the rows "Reset walk", "Held walk"
and "Encounter walk" run it too (L-578 part H, Tony's "Agree." of Dec 11,
16:14: on Dec 11 push 1 broke Earth's Reset under a green night, and only
a hand run of the shell Reset walk caught it); their dashboard buttons
are owed in the orrery (L-550). Since push 4 of L-578 (Dec 12, 2026) the
row "Scene walk" runs it too, its dashboard button owed the same way. A
walk opens the real interactive.html under jsdom, a
library that stands in for a browser, uses the page as a visitor would,
and holds what it shows to values the walk works out itself. On Nov 21
the drawer walk caught three boxes printing a path's day one day early
after 53 rows of the run had passed.

WHAT ONE RUN DOES
    1. Finds Node and the library. The library is jsdom 24.1.3 and the 62
       packages it needs, every version pinned by
       tools/headless/walks_library/package-lock.json, and it lives in ONE
       place, WALKS_LIBRARY below: the folder palomas_orrery_walks in the
       home folder. On Tony's computer that is outside OneDrive and both
       repositories; on GitHub it is outside the checkout, which the
       night's commit step refuses to find anything new in. Every package
       the lock names is read from that folder and its version compared;
       one missing, one at another version, or one the lock does not name
       makes the run UNREACHABLE, by name.
    2. Makes the scenes fresh with run_room_driver.py, in a temporary
       folder outside the repository, at the run's own minute (UTC); the
       clock walk also at the served window's last whole minute, read from
       data/solar-system/coverage_index.json, in both rooms it walks
       (solar-system and earth), by the page's own rule (last_minute_of:
       0.6 s back from the end, then the whole minute). No saved scene
       (L-551).
    3. Walks the real page. It must pass.
    4. Walks a planted copy of the page, one line changed, which must
       fail on the check named. A fault that cannot be planted (its line
       is not found exactly once) is a FAIL, never "caught". The planted
       faults:
         drawer: an ended mission's last day one day early
                 (solarSystemMissionEndDay), section 42b;
         clock:  the freeze that never answers (?freeze=1 read as "0"),
                 in the solar-system room, the frozen step;
         reset:  Reset that leaves the visitor's ticks (roomViewReset
                 unticks nothing), walked in the earth room;
         held:   a held body's box without its held sentence
                 (SolarSystemFigures.heldLine handed no hold);
         encounter: "Back to Earth" that has lost its room's address;
         scene:  Nereid added to Neptune's served scene, planted in a copy
                 of data/objects_config.json (not the page), which the
                 walk serves to the page in place of the real one;
         surface: a surface's i panel printing "What we infer" under
                 "What we measure" (L-558);
         fit:    the page showing the whole box where a short box is
                 served, so Jupiter's 1 Bar Level runs past the small
                 phone's band (L-597).
       The surface walk first holds the orrery's words now to the record
       the walk reads (tools/surface_words.py), where the orrery is beside
       the website, as on Tony's computer; where it is not, as at night,
       its line says the record stands unchecked against the orrery.
       The reset, held and encounter walks use one scene, the Solar
       System room's at the run's minute (SOLAR_SYSTEM_DRIVER), as their
       hand runs did.
    5. Prints one last line, the row's: "DRAWER WALK: PASS -- ..." or
       "CLOCK WALK: ...", with what was walked, how many checks, the
       scene's minute, and the planted fault caught; "RESET WALK: ...",
       "HELD-BODY WALK: ..." and "ENCOUNTER WALK: ..." the same way.

WHILE IT WORKS (L-607; Tony, Dec 22: "What confused me in the walk was
that nothing was being written.")
    A walk's output is kept until it ends, so before each pass one line
    says what is walked and about how long it takes, and a line follows
    every half minute with the time so far. Two passes at once share one
    line. No such line may hold a walk's title and colon ("SCENE
    WALK:"): the gallery run takes the first line that does as the row's
    verdict (line_containing).

EXIT CODES
    0  PASS.
    1  FAIL: the walk failed on the real page, or the planted page did
       not fail on its check.
    3  UNREACHABLE: Node or the library is missing, or the library is not
       the lock's. The gallery run shows the row UNREACHABLE (its "walk"
       kind): neither pass nor fail by day, red at night. The sentence
       names the library, the folder looked in, what differs, and the
       command that installs it.
    4  NOT RUN TONIGHT (L-545, Tony's ruling B of 2026-11-26): only at
       night on GitHub, when the workflow's install step failed
       (PO_WALKS_INSTALL=failure, set by .github/workflows/nightly.yml).
       The workflow knows that the step failed, not why, so the line says
       what is known and carries npm's first error line (its last line
       only points at npm's log file). The run reports it
       and is not red (L-485's R4: an outside failure is reported, never
       halting the night); the night's commit title starts "WALKS NOT
       RUN: library did not install" (daily_run.py).

THE INSTALL (--install)
    Copies package.json and package-lock.json from
    tools/headless/walks_library/ into WALKS_LIBRARY and runs `npm ci`
    there, which installs exactly the lock's 63 versions and never writes
    a lock file; the website's own copy is never touched. Then it reads
    the folder back against the lock. npm's first error line (on success,
    its last line) is kept in WALKS_LIBRARY/last_install.txt, outside the
    repository, so a night whose install failed can say it. Tony runs it once, in PowerShell,
    and again only if a walk row says the library is not the lock's.

Run from anywhere: the website folder is found from this file's place.

Role: devtool
Domain: gallery

Written November 26, 2026 with Anthropic's Claude Opus 5.5 (L-545, the
walks in the website's maintenance run).
Updated December 8, 2026 with Anthropic's Claude Opus 5.5 (L-485, the
nightly run: the window's last minute by the page's rule; the night of
Dec 8, 17:50 UTC, was red when the page froze at 17:08 and this built
its scene at 17:09).
Updated December 12, 2026 with Anthropic's Claude Opus 5.5 (L-578 part
H): three more walks, reset, held and encounter, each with its planted
fault (WALKS, _walk_cases).
Updated December 12, 2026, evening, with Anthropic's Claude Opus 5.5
(L-578 push 4): the scene walk, walk_line_scenes.js, whose planted fault
is in the served config, not the page ("plant_file").
Updated December 16, 2026 with Anthropic's Claude Opus 5.5 (L-558, the
website's half of seven planets' surfaces): the surface walk,
walk_surface_sentences.js, each planet's surface's i panel held to the
orrery's sentences through documentation/fixture_surface_words_L558.json;
before it, where the orrery is beside the website, tools/surface_words.py
holds the orrery's words now to that record ("orrery_words").
Updated December 18, 2026 with Anthropic's Claude Opus 5.5 (L-558 and
L-593, Build 3): the scene walk's planted Nereid is in Neptune's World
moons, a planet's line drawing its World view since.
Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597, after
Tony's phone look): the box fit walk, walk_box_fit.js, every text box of
the nine lines, in every view, held to the small phone's band; planted,
the page showing the whole box where a short box is served.
Updated December 20, 2026 with Anthropic's Claude Opus 5.5 (L-597, Tony's
"Yes" of 18:11 to the plan's first part): fit --night, which the gallery
run's night pass hands it (NIGHT_ARGS). On the real page a box of the nine
lines over the band is named, not failed, so a night that holds a body
(whose box gains the held sentence) is not failed by it (L-525, his ruling
of Dec 12, 20:22); the planted page is walked by the day's rule and must
still fail. By day the walk is unchanged.
Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-596): the
Pluto line joins the nine in the box fit walk, ten lines, and the scene
walk holds the list button's two ovals on every line; its real and
planted passes run at the same time ("together").
Updated December 20, 2026, later, with Anthropic's Claude Opus 5.5 (L-597
Part B, Tony's "Then build."): fit walks a second case, the served window's
last minute (<end>, made like the clock walk's) with ?hold=all, so every
box is measured on a warning day too; the walk holds every box at 19.
Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-607): a
walk says that it is working (working, ABOUT_SECONDS).
Updated December 23, 2026 with Anthropic's Claude Opus 5.6 (L-588): the
surface walk holds Earth's crust and the Sun's photosphere too, their
sources, colors and boxes by view; a pass's limit is 800 seconds.
Updated December 24, 2026 with Anthropic's Claude Opus 5.6 (L-610): the
surface walk holds every planet's sources, and its line's box and i panel.
Updated December 29, 2026 with Anthropic's Claude Opus 5.6 (L-529): the
story walk's two passes run at the same time (together).
"""

import contextlib
import datetime
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

# The library's one place, on every computer (L-545).
WALKS_LIBRARY = os.path.join(os.path.expanduser("~"), "palomas_orrery_walks")
LOCK_DIR = os.path.join(HERE, "walks_library")
LOCK_FILES = ("package.json", "package-lock.json")
LAST_INSTALL = "last_install.txt"

EXIT_UNREACHABLE = 3
EXIT_NOT_RUN = 4
# L-588 (Dec 23, 2026): 800, from 600. The scene walk, the longest, took 470
# s alone and 544 in company on Tony's computer and 443 at night: 800 is
# about one and a half times the slowest, and under the 900 that
# gallery_maintenance_run.py gives a whole row (TOOL_TIMEOUT_SECONDS), so a
# walk that hangs is still named here first.
WALK_TIMEOUT_SECONDS = 800
WORKING_SECONDS = 30   # between two lines that say a pass is still running
# About how long one pass takes, in seconds: the real page's, the planted
# page's. Measured on Tony's computer on Dec 22, 2026, each walk alone.
ABOUT_SECONDS = {
    "clock": (5, 5),
    "reset": (30, 30),
    "held": (8, 8),
    "encounter": (10, 10),
    "story": (90, 90),     # Dec 29, 2026, with the names on two screens (L-529)
    "scene": (470, 470),
    "surface": (45, 40),   # Dec 25, 2026, with the lines (L-610)
    "fit": (20, 20),
    "drawer": (320, 14),
}
UNIX_JD = 2440587.5
# The page's step back from the window's end, in minutes, before it takes
# the whole minute (gallery/scene_moment.js, END_MARGIN_MIN, 0.6 s). The
# Scene moment check holds last_minute_of to the page's lastMinuteMs for
# ends across and around a minute (L-485, Dec 8, 2026).
END_MARGIN_MIN = 0.01

# What each walk is, its planted fault, and what must catch it.
WALKS = {
    "drawer": {
        "title": "DRAWER WALK",
        "script": "walk_solar_system_drawer.js",
        "fault": "an ended mission's last day one day early",
        "old": "return solarSystemDay(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])));",
        "new": "return solarSystemDay(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] - 1)));",
        "caught": "an ended mission's, is not as it was",
    },
    "clock": {
        "title": "CLOCK WALK",
        "script": "walk_scene_moment.js",
        "rooms": [("solar-system", "SOLAR_SYSTEM_DRIVER"), ("earth", "EARTH_DRIVER")],
        "fault": "the freeze that never answers",
        "old": '.get("freeze") === "1";',
        "new": '.get("freeze") === "0";',
        "caught": "frozen: ",
    },
    # L-578 part H (Dec 12, 2026). Each case is the walk's own arguments
    # after the website folder; "<scene>" is the Solar System room's scene
    # made at the run's minute. The planted page is walked as the case
    # named by "planted_case", the planted page's path added last, and
    # must fail with a red line holding "caught".
    "reset": {
        "title": "RESET WALK",
        "script": "walk_shell_reset.js",
        "cases": [["sun", "<scene>"], ["earth", "<scene>"]],
        "planted_case": ["earth", "<scene>"],
        "fault": "Reset that leaves the visitor's ticks",
        "old": "if (g.key !== centre && SSD.tickable(g.key) && g.shown) {",
        "new": "if (false && g.key !== centre && SSD.tickable(g.key) && g.shown) {",
        "caught": "FAIL Reset ",
    },
    "held": {
        "title": "HELD-BODY WALK",
        "script": "walk_held_body.js",
        "cases": [["<scene>"]],
        "planted_case": ["<scene>"],
        "fault": "a held body's box without its held sentence",
        "old": "const held = SolarSystemFigures.heldLine(hold, b.trust, label);",
        "new": "const held = SolarSystemFigures.heldLine(null, b.trust, label);",
        "caught": "FAIL",
    },
    "encounter": {
        "title": "ENCOUNTER WALK",
        "script": "walk_encounter.js",
        "cases": [["<scene>"]],
        "planted_case": ["<scene>"],
        "fault": "Back to Earth without its room's address",
        "old": 'a.href = "interactive.html?exhibit=" + encodeURIComponent(centre.slug);',
        "new": 'a.href = "interactive.html";',
        "caught": "Back to Earth",
    },
    # L-529 (Dec 26, 2026): an encounter that is a story, BepiColombo's
    # arrival: its row under Mercury, its card, what its 3D view draws at
    # every picture held to the package and the orrery's rows, its player
    # and its boxes. Planted in the story's own script: the tail drawn
    # toward the Sun.
    "story": {
        "title": "STORY WALK",
        "script": "walk_encounter_story.js",
        # L-529 (Dec 29, 2026): with the two names on two screens a pass
        # takes about three times as long, so the two run at the same time.
        "together": True,
        "cases": [["<scene>"]],
        "planted_case": ["<scene>"],
        "plant_file": "gallery/encounter_story.js",
        "fault": "the sodium tail drawn toward the Sun",
        "old": "var w = norm([-sun[0], -sun[1], -sun[2]]), a = norm(cross([0, 0, 1], w)), b = cross(w, a);",
        "new": "var w = norm([sun[0], sun[1], sun[2]]), a = norm(cross([0, 0, 1], w)), b = cross(w, a);",
        "caught": "the tail points away from the Sun",
    },
    # L-578 push 4 (Dec 12, 2026; Tony's change 2 of that evening): each
    # front-page line's scene, drawn on arrival and after Reset, by name
    # against the brief's R2 and R4; planted, a moon added to a served
    # list. The fault is planted in the config ("plant_file"), which the
    # walk serves to the page in place of the real one.
    "scene": {
        "title": "SCENE WALK",
        "script": "walk_line_scenes.js",
        # L-596 (Dec 22, 2026): the walk's two passes, the real page's and
        # the planted one's, run at the same time. One after the other they
        # took 854 s of the 900 a checker is given.
        "together": True,
        "cases": [["<scene>"]],
        "planted_case": ["<scene>"],
        "plant_file": "data/objects_config.json",
        # Build 3 (Dec 18, 2026): a planet's line draws its World view, the
        # one store, so Nereid is planted in Neptune's World moons.
        "fault": "Nereid added to Neptune's World",
        "old": '"children": ["despina", "galatea", "larissa", "proteus", "triton"], "grid": true, "box": "see"',
        "new": '"children": ["despina", "galatea", "larissa", "proteus", "triton", "nereid"], "grid": true, "box": "see"',
        "caught": "FAIL neptune",
    },
    # L-558 (Dec 16, 2026; the brief's Part 2, the sentences check): each
    # planet's surface's i panel, its three headings and every sentence
    # under them, held to the record of the orrery's words, to the letter
    # and in number; Pluto's named as waiting on L-587. Planted: the panel
    # printing "What we infer" under "What we measure". The walk plants a
    # changed word in the scene itself as well. "orrery_words": the record
    # is held to the orrery's words first, where the orrery is beside.
    # L-588: Earth's crust and the Sun's photosphere too, with their sources,
    # colors and boxes by view, and two more plants inside the walk.
    # L-610: every planet's sources; the seven lines and Earth's room, the
    # box and the panel before and after each press, two pages planted.
    "surface": {
        "title": "SURFACE WALK",
        "script": "walk_surface_sentences.js",
        "cases": [["<scene>"]],
        "planted_case": ["<scene>"],
        "fault": "What we infer printed under What we measure",
        "old": "const words = grp[part[0]];",
        "new": 'const words = grp[part[0] === "measure" ? "about" : part[0]];',
        "caught": "FAIL mercury",
        "orrery_words": True,
    },
    # L-597 (Dec 19, 2026; Tony's "Yes the Small phone", 20:59, and "A",
    # 21:27): every box of the ten lines (the Pluto line since L-596, Dec
    # 22, 2026), in every view, fits the small
    # phone's band. Planted: the page's short box undone, so Jupiter's 1
    # Bar Level, Measured, runs past the band.
    "fit": {
        "title": "BOX FIT WALK",
        "script": "walk_box_fit.js",
        # L-597 Part B (Tony's plan of Dec 20, item 2): the walk measures
        # each box on today's scene, and on the served window's last
        # minute with every body held (?hold=all): a warning day, held and
        # past what the night checked, both sentences at once.
        "cases": [["<scene>"], ["<end>", "--hold=all"]],
        "planted_case": ["<scene>"],
        "fault": "the whole box shown where a short box is served",
        "old": "return RV.shorten(words, RV.shortOf(m.meta, roomViewBoxDepth(m), m.text[0], shown));",
        "new": "return words;",
        "caught": "FAIL jupiter",
        # L-597, Tony's "Yes" of Dec 20, 18:11: at night (the gallery
        # run's NIGHT_ARGS hands --night) the real page's boxes over the
        # band are named, not failed; the planted page is walked by the
        # day's rule every night, so the band's check is shown live.
        "night": True,
    },
}


def orrery_words(root):
    """(ok, line): tools/surface_words.py's comparison of the orrery's
    words now with the record. ok is False only when they differ or the
    record is missing; an orrery not beside the website is said, and ok."""
    try:
        done = subprocess.run([sys.executable, os.path.join("tools", "surface_words.py")],
                              cwd=root, stdout=subprocess.PIPE,
                              stderr=subprocess.STDOUT, timeout=WALK_TIMEOUT_SECONDS)
    except subprocess.TimeoutExpired:
        return False, "the orrery's words could not be read in time"
    text = done.stdout.decode("utf-8", "replace")
    for line in text.rstrip().splitlines():
        print("    " + line.encode("ascii", "backslashreplace").decode("ascii"))
    last = [l.strip() for l in text.splitlines() if l.strip()]
    last = last[-1] if last else "(no output)"
    if done.returncode == 3:
        return True, ("the orrery is not beside the website, so the record "
                      "stands unchecked against its words now")
    if done.returncode != 0:
        return False, last
    return True, "the orrery's words match the record"


def install_command():
    """The one command, as Tony types it in PowerShell (or a shell)."""
    return 'python "%s" --install' % os.path.abspath(__file__)


def library_problems(library=None):
    """(problems, count): what differs between the library folder and the
    website's lock, by name; count is the packages the lock names."""
    library = library or WALKS_LIBRARY
    with open(os.path.join(LOCK_DIR, "package-lock.json"), encoding="utf-8") as f:
        lock = json.load(f)
    wanted = {k: v for k, v in (lock.get("packages") or {}).items() if k}
    problems = []
    for key in sorted(wanted):
        meta = os.path.join(library, *key.split("/")) + os.sep + "package.json"
        try:
            with open(meta, encoding="utf-8") as f:
                have = json.load(f).get("version")
        except (OSError, ValueError):
            if not wanted[key].get("optional"):
                problems.append("%s missing" % key[len("node_modules/"):])
            continue
        if have != wanted[key].get("version"):
            problems.append("%s is %s, the lock has %s"
                            % (key[len("node_modules/"):], have,
                               wanted[key].get("version")))
    record = os.path.join(library, "node_modules", ".package-lock.json")
    if os.path.isdir(os.path.join(library, "node_modules")):
        try:
            with open(record, encoding="utf-8") as f:
                installed = [k for k in (json.load(f).get("packages") or {}) if k]
            extra = sorted(set(installed) - set(wanted))
            problems += ["%s is not in the lock" % k[len("node_modules/"):]
                         for k in extra]
        except (OSError, ValueError):
            problems.append("npm's own list of what it installed "
                            "(node_modules/.package-lock.json) cannot be read")
    return problems, len(wanted)


def last_install_line(library=None):
    path = os.path.join(library or WALKS_LIBRARY, LAST_INSTALL)
    try:
        with open(path, encoding="utf-8") as f:
            return f.read().strip() or "(npm printed nothing)"
    except OSError:
        return "(no line from npm was kept)"


def unreachable(title, why, library=None, fix=None):
    """Exit 3, or 4 at night when the workflow's install step failed."""
    if os.environ.get("PO_WALKS_INSTALL") == "failure":
        print("%s: NOT RUN TONIGHT -- the walks' library did not install "
              "(the workflow's install step failed); npm's first error line: "
              "%s. Reported, not red (L-485's R4); the night's commit title "
              "starts \"WALKS NOT RUN: library did not install\"."
              % (title, last_install_line(library)))
        return EXIT_NOT_RUN
    print("%s: UNREACHABLE -- %s It did not run, so it neither passed nor "
          "failed. %s" % (title, why, fix or
                          "Install the library once with: %s" % install_command()))
    return EXIT_UNREACHABLE


def minute_now():
    now = datetime.datetime.now(datetime.timezone.utc)
    return now.strftime("%Y-%m-%dT%H:%M:00Z")


def last_minute_of(end_jd, margin_min=END_MARGIN_MIN):
    """The minute the page freezes at for a window ending at end_jd: the
    last whole minute at least 0.6 s before the end, worked out in the
    page's own steps (scene_moment.js, lastMinuteMs), so the two agree to
    the bit. Before Dec 8 this floored with no step back, and an end in a
    minute's first 0.6 s named the minute after the page's."""
    minutes = math.floor((end_jd - UNIX_JD) * 86400000.0 / 60000.0 - margin_min)
    when = datetime.datetime(1970, 1, 1, tzinfo=datetime.timezone.utc) + \
        datetime.timedelta(minutes=minutes)
    return when.strftime("%Y-%m-%dT%H:%M:00Z")


def last_minute(root):
    """The served window's last whole minute, as the page freezes at it,
    which the clock walk wants for its frozen step."""
    with open(os.path.join(root, "data", "solar-system", "coverage_index.json"),
              encoding="utf-8") as f:
        end_jd = json.load(f)["served_window"]["end_jd"]
    return last_minute_of(end_jd)


def shown(iso):
    return iso.replace("T", " ")[:16] + " UTC"


def make_scene(root, driver, minute, out):
    done = subprocess.run([sys.executable, os.path.join("tools", "headless", "run_room_driver.py"),
                           driver, minute, out], cwd=root,
                          stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    text = done.stdout.decode("utf-8", "replace").strip()
    print("  scene: %s" % (text.splitlines()[-1] if text else "(no output)"))
    return done.returncode == 0, text


def spoken(seconds):
    """A time in words: "45 seconds", "2 minutes 30 seconds"."""
    minutes, rest = divmod(int(round(seconds)), 60)
    said = ["%d minute%s" % (minutes, "" if minutes == 1 else "s")] if minutes else []
    if rest or not minutes:
        said.append("%d second%s" % (rest, "" if rest == 1 else "s"))
    return " ".join(said)


@contextlib.contextmanager
def working(what, since=None):
    """While the block runs, a line every WORKING_SECONDS saying that
    `what` is still being walked and for how long."""
    since = time.time() if since is None else since
    over = threading.Event()

    def beat():
        while not over.wait(WORKING_SECONDS):
            print("  still working: %s, %s so far"
                  % (what, spoken(time.time() - since)), flush=True)
    line = threading.Thread(target=beat, daemon=True)
    line.start()
    try:
        yield
    finally:
        over.set()
        line.join()


def node_walk(root, node, script, args, library=None, quiet=False,
              what=None, about=0):
    """(exit code, output) of one walk, its output printed as it is, or
    with quiet left to the caller to print (say). With `what`, the pass
    says before it starts about how long it takes, in seconds, and that
    it is still working while it runs (L-607)."""
    env = dict(os.environ, NODE_PATH=os.path.join(library or WALKS_LIBRARY, "node_modules"))
    if what:
        print("  started: %s, about %s" % (what, spoken(about)), flush=True)
    try:
        with working(what) if what else contextlib.nullcontext():
            done = subprocess.run([node, os.path.join("tools", "headless", script)] + args,
                                  cwd=root, env=env, stdout=subprocess.PIPE,
                                  stderr=subprocess.STDOUT, timeout=WALK_TIMEOUT_SECONDS)
    except subprocess.TimeoutExpired:
        return 1, "timed out after %d seconds" % WALK_TIMEOUT_SECONDS
    text = done.stdout.decode("utf-8", "replace")
    if not quiet:
        say(text)
    return done.returncode, text


def say(text):
    """A walk's output, printed as it is."""
    for line in text.rstrip().splitlines():
        # A walk may print a mark outside ASCII (the encounter walk's
        # triangle); a Windows console or pipe in cp1252 cannot take it,
        # so it is printed as its escape (L-578 part H, Dec 12).
        print("    " + line.encode("ascii", "backslashreplace").decode("ascii"))


def plant(root, walk, folder):
    """A planted copy of interactive.html (or of the walk's "plant_file"),
    or (None, why)."""
    rel = walk.get("plant_file", "interactive.html")
    with open(os.path.join(root, *rel.split("/")), "rb") as f:
        page = f.read()
    old, new = walk["old"].encode("ascii"), walk["new"].encode("ascii")
    n = page.count(old)
    if n != 1:
        return None, ("the planted fault (%s) could not be planted: its line "
                      "is in %s %d times, not once" % (walk["fault"], rel, n))
    path = os.path.join(folder, "planted_" + os.path.basename(rel))
    with open(path, "wb") as f:
        f.write(page.replace(old, new))
    return path, None


def count_drawer(text):
    for line in text.splitlines():
        if line.startswith("PASS: ") and " checks" in line:
            return line.split()[1]
        if line.startswith("FAIL ") and " of " in line:
            parts = line.split()
            return "%s of %s" % (parts[1], parts[3].rstrip(":"))
    return "?"


def count_clock(text, room):
    """(passed, total) from the walk's "<room>: N of M checks passed"."""
    for line in text.splitlines():
        if line.startswith(room + ": ") and "checks passed" in line:
            parts = line[len(room) + 2:].split()
            return int(parts[0]), int(parts[2])
    return None, None


def fail_lines(text):
    """The clock walk's red checks: the lines under its "FAIL:" line."""
    lines = text.splitlines()
    if "FAIL:" not in [l.strip() for l in lines]:
        return []
    at = [l.strip() for l in lines].index("FAIL:")
    return [l.strip() for l in lines[at + 1:] if l.strip()]


def run(name, library=None, night=False):
    walk = WALKS[name]
    title = walk["title"]
    started = time.time()
    node = shutil.which("node") or shutil.which("nodejs")
    if node is None:
        return unreachable(title, "Node is not on this computer's PATH, so the "
                           "walk cannot start.", library,
                           "Install Node (nodejs.org), which brings npm, then "
                           "the library with: %s" % install_command())
    library = library or WALKS_LIBRARY
    problems, count = library_problems(library)
    if problems:
        shown_problems = "; ".join(problems[:5]) + (
            "; and %d more" % (len(problems) - 5) if len(problems) > 5 else "")
        return unreachable(title, "the walks' library, jsdom 24.1.3 and the other "
                           "%d packages tools/headless/walks_library/package-lock.json "
                           "pins, is not as the lock has it in %s: %d of the %d differ (%s)."
                           % (count - 1, library, len(problems), count, shown_problems),
                           library)
    print("  library: %d packages as tools/headless/walks_library/package-lock.json "
          "has them, in %s" % (count, library))
    folder = tempfile.mkdtemp(prefix="po_walks_")
    try:
        return _walk(name, walk, title, node, library, folder, started, night)
    finally:
        shutil.rmtree(folder, ignore_errors=True)


def _walk(name, walk, title, node, library, folder, started, night=False):
    root = ROOT
    now = minute_now()
    about, about_planted = ABOUT_SECONDS[name]
    planted, why = plant(root, walk, folder)
    if planted is None:
        print("%s: FAIL -- %s" % (title, why))
        return 1
    if "cases" in walk:
        return _walk_cases(walk, title, node, library, folder, started, root, now, planted,
                           night, about, about_planted)
    if name == "drawer":
        scene = os.path.join(folder, "scene_solar_system_now.json")
        ok, text = make_scene(root, "SOLAR_SYSTEM_DRIVER", now, scene)
        if not ok:
            print("%s: FAIL -- the scene could not be made at %s: %s"
                  % (title, shown(now), text.splitlines()[-1] if text else "no output"))
            return 1
        print("  the real page:")
        code, text = node_walk(root, node, walk["script"], [".", scene], library,
                               what="the real page", about=about)
        real = count_drawer(text)
        if code != 0:
            print("%s: FAIL -- %s red on the real page, the scene at %s"
                  % (title, real, shown(now)))
            return 1
        print("  the planted page (%s):" % walk["fault"])
        pcode, ptext = node_walk(root, node, walk["script"], [".", scene, planted], library,
                                 what="the planted page", about=about_planted)
        red = [l for l in ptext.splitlines() if walk["caught"] in l]
        if pcode == 0 or not red:
            print("%s: FAIL -- the planted fault (%s) was not caught: the walk "
                  "exited %d with %d line(s) naming it, so this walk cannot be "
                  "shown to fail" % (title, walk["fault"], pcode, len(red)))
            return 1
        print("%s: PASS -- %s checks on the real page, the scene at %s; planted "
              "fault (%s) caught, %s red (%.0f s)"
              % (title, real, shown(now), walk["fault"], count_drawer(ptext),
                 time.time() - started))
        return 0

    end = last_minute(root)
    said = []
    for room, driver in walk["rooms"]:
        p_now = os.path.join(folder, "scene_%s_now.json" % room)
        p_end = os.path.join(folder, "scene_%s_end.json" % room)
        for minute, out in ((now, p_now), (end, p_end)):
            ok, text = make_scene(root, driver, minute, out)
            if not ok:
                print("%s: FAIL -- the %s scene could not be made at %s: %s"
                      % (title, room, shown(minute), text.splitlines()[-1] if text else "no output"))
                return 1
        print("  the real page, %s:" % room)
        code, text = node_walk(root, node, walk["script"], [".", room, p_now, p_end], library,
                               what="the real page, %s" % room, about=about)
        passed, total = count_clock(text, room)
        if code != 0 or total is None:
            print("%s: FAIL -- %s: %s of %s checks passed on the real page, at %s "
                  "and the window's last minute %s"
                  % (title, room, passed, total, shown(now), shown(end)))
            return 1
        said.append("%s %d of %d" % (room, passed, total))
        if room == "solar-system":
            print("  the planted page, %s (%s):" % (room, walk["fault"]))
            pcode, ptext = node_walk(root, node, walk["script"],
                                     [".", room, p_now, p_end, planted], library,
                                     what="the planted page, %s" % room, about=about_planted)
            red = [l for l in fail_lines(ptext) if l.startswith(walk["caught"])]
            p_passed, p_total = count_clock(ptext, room)
            if pcode == 0 or not red:
                print("%s: FAIL -- the planted fault (%s) was not caught: the walk "
                      "exited %d with %d frozen-step check(s) red, so this walk "
                      "cannot be shown to fail" % (title, walk["fault"], pcode, len(red)))
                return 1
            caught = "%s of %s red, all in the frozen step" % (
                (p_total - p_passed) if p_total is not None else "?", p_total)                 if len(red) == len(fail_lines(ptext)) else                 "%d red, %d in the frozen step" % (len(fail_lines(ptext)), len(red))
    print("%s: PASS -- %s checks on the real page, at %s and the window's last "
          "minute %s; planted fault (%s) caught in solar-system, %s (%.0f s)"
          % (title, ", ".join(said), shown(now), shown(end), walk["fault"],
             caught, time.time() - started))
    return 0


def _walk_cases(walk, title, node, library, folder, started, root, now, planted,
                night=False, about=0, about_planted=0):
    """The reset, held and encounter walks (L-578 part H): each case on the
    real page must pass; the planted case on the planted page must fail
    with a red line holding walk["caught"]. At night a walk that takes it
    (walk["night"]) is handed --night on the real page only (L-597)."""
    scene = os.path.join(folder, "scene_solar_system_now.json")
    ok, text = make_scene(root, "SOLAR_SYSTEM_DRIVER", now, scene)
    if not ok:
        print("%s: FAIL -- the scene could not be made at %s: %s"
              % (title, shown(now), text.splitlines()[-1] if text else "no output"))
        return 1

    # L-597: a case may ask for the served window's last minute, <end>.
    end_scene = None
    if any("<end>" in case for case in walk["cases"]):
        end = last_minute(root)
        end_scene = os.path.join(folder, "scene_solar_system_end.json")
        ok, text = make_scene(root, "SOLAR_SYSTEM_DRIVER", end, end_scene)
        if not ok:
            print("%s: FAIL -- the scene could not be made at the window's last "
                  "minute %s: %s" % (title, shown(end), text.splitlines()[-1] if text else "no output"))
            return 1

    def args(case):
        return ["."] + [scene if a == "<scene>" else end_scene if a == "<end>" else a
                        for a in case]

    said = []
    if walk.get("orrery_words"):
        print("  the orrery's words against the record:")
        good, line = orrery_words(root)
        if not good:
            print("%s: FAIL -- the orrery's words differ from the record the "
                  "walk reads: %s" % (title, line))
            return 1
        said.append(line)
    # "together" (L-596): the planted pass runs beside the real one. It is
    # waited for before anything returns, so no walk outlives its folder;
    # a pass that never answered reads as (1, "") and is not "caught".
    planted_args = args(walk["planted_case"]) + [planted]
    beside, got = None, [(1, "")]
    if walk.get("together"):
        def pass_beside():
            got[0] = node_walk(root, node, walk["script"], planted_args, library, True)
        beside = threading.Thread(target=pass_beside)
        beside_since = time.time()
        beside.start()
    for case in walk["cases"]:
        named = " ".join(("the window's last minute" if a == "<end>" else a)
                         for a in case if a != "<scene>")
        print("  the real page%s:" % ((", " + named) if named else ""))
        code, out = node_walk(root, node, walk["script"],
                              args(case) + (["--night"] if night else []), library,
                              what="the real page" + ((", " + named) if named else "")
                              + (" and the planted page, side by side" if beside else ""),
                              about=about)
        last = [l.strip() for l in out.splitlines() if l.strip()]
        last = last[-1] if last else "(no output)"
        # The Reset walk's last line carries every tick as a digit; the
        # row's line keeps its count and frame.
        last = re.sub(r"opening ticks [01]+, ", "", last)
        if code != 0:
            if beside:
                with working("the planted page", beside_since):
                    beside.join()
            print("%s: FAIL -- red on the real page, the scene at %s: %s"
                  % (title, shown(now), last))
            return 1
        said.append(last)
    print("  the planted page (%s):" % walk["fault"])
    if beside:
        with working("the planted page", beside_since):
            beside.join()
        pcode, ptext = got[0]
        say(ptext)
    else:
        pcode, ptext = node_walk(root, node, walk["script"], planted_args, library,
                                 what="the planted page", about=about_planted)
    red = [l.strip() for l in ptext.splitlines()
           if walk["caught"] in l and "FAIL" in l]
    if pcode == 0 or not red:
        print("%s: FAIL -- the planted fault (%s) was not caught: the walk "
              "exited %d with %d red line(s) naming it, so this walk cannot be "
              "shown to fail" % (title, walk["fault"], pcode, len(red)))
        return 1
    print("%s: PASS -- %s, the scene at %s; planted fault (%s) caught, %d red "
          "line(s), the first: %s (%.0f s)"
          % (title, "; ".join(said), shown(now), walk["fault"], len(red),
             red[0][:160], time.time() - started))
    return 0


def install(library=None):
    """Copy the lock in, npm ci, read back. Exit 0 only when the folder is
    the lock's."""
    library = library or WALKS_LIBRARY
    npm = shutil.which("npm")
    os.makedirs(library, exist_ok=True)
    keep = os.path.join(library, LAST_INSTALL)
    if npm is None:
        line = "npm is not on this computer's PATH (it comes with Node)"
        with open(keep, "w", encoding="utf-8") as f:
            f.write(line + "\n")
        print("WALKS LIBRARY: NOT INSTALLED -- %s." % line)
        return 1
    for name in LOCK_FILES:
        shutil.copyfile(os.path.join(LOCK_DIR, name), os.path.join(library, name))
    print("Installing the walks' library into %s, exactly as" % library)
    print("tools/headless/walks_library/package-lock.json has it (npm ci) ...")
    sys.stdout.flush()
    done = subprocess.run([npm, "ci", "--no-audit", "--no-fund"], cwd=library,
                          stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    text = done.stdout.decode("utf-8", "replace")
    print(text.rstrip())
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    # npm's last line on a failure only points at its log file, so the
    # line kept for the night is its first error line, which names why.
    errors = [l for l in lines if l.startswith("npm error")
              and not l.startswith("npm error A complete log")]
    said = errors[0] if (done.returncode != 0 and errors) else (
        lines[-1] if lines else "(npm printed nothing)")
    with open(keep, "w", encoding="utf-8") as f:
        f.write(said + "\n")
    if done.returncode != 0:
        print("WALKS LIBRARY: NOT INSTALLED -- npm ci exited %d; its first error "
              "line: %s" % (done.returncode, said))
        return 1
    problems, count = library_problems(library)
    if problems:
        print("WALKS LIBRARY: NOT AS THE LOCK HAS IT -- %d of %d packages differ: %s"
              % (len(problems), count, "; ".join(problems[:5])))
        return 1
    print("WALKS LIBRARY: installed -- %d packages as the lock has them, in %s"
          % (count, library))
    return 0


def main(argv):
    if argv[1:] == ["--install"]:
        return install()
    if len(argv) == 2 and argv[1] in WALKS:
        return run(argv[1])
    if len(argv) == 3 and argv[2] == "--night" and WALKS.get(argv[1], {}).get("night"):
        return run(argv[1], night=True)
    print("usage: run_walk.py drawer | clock | reset | held | encounter | story | scene | surface "
          "| fit [--night] | --install")
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
