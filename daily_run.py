#!/usr/bin/env python3
"""
daily_run.py -- the gallery's Daily Run (L-281, Tony's design of 2026-09-27).

WHAT IT DOES
    The things the gallery needs once a day, in order, in one window:

    1. GUEST BOOK UPDATER (tools/guestbook_updater.py). Shows each new
       message from the guest book form and asks you to approve,
       decline, or decide later; then lets you write an entry, reply,
       or remove one. First, because it needs your answers, and
       because what you approve is saved at once -- a later step that
       fails cannot lose it.
    2. PULLS FROM THE ORRERY (gallery_maintenance_run.py --pull). The
       orrery's constants export, objects export and stored drawings,
       each at the orrery's HEAD, and the two mirrors that copy the
       exports into data/objects_config.json. They run BEFORE the
       builder so that one Daily Run carries what the orrery exported
       straight into the build (L-446; Tony, 2026-10-15: "Yes").
       Everything they bring was already checked against JPL, in the
       orrery's maintenance run, before the export (L-431 build 3).
       Until 2026-10-15 the pulls ran only in the maintenance run, after the
       build, so each build read the previous run's pull and the
       cache's stamp named the export one step behind (L-380).
    3. CACHE BUILDER (tools/gallery_cache_builder.py), no flags. No
       OneDrive pause since 2026-10-10 (L-216, Tony: "the retry is
       sufficient"). To skip a build, run the guest book updater alone
       from the dashboard. The builder fetches from Horizons, swaps in
       the new cache, and prints its own [SWAP] line and next steps.
    4. GALLERY MAINTENANCE RUN, offline (gallery_maintenance_run.py). The
       checks the builder's own next steps ask for before a commit. Its
       pull rows run a second time and print "no change", which is the
       proof step 2 did the work.

    IF A PULL FAILS, THE DAILY RUN STOPS (Tony's option A, 2026-10-15,
    L-446). A pull that cannot reach the orrery fails by name (L-388),
    and the Daily Run then stops before the builder: nothing is built on
    yesterday's export. The summary names the pull that failed. What you
    approved in the guest book is already saved; run the Daily Run again
    once the orrery can be reached. The builder needs the network for
    Horizons anyway, so a day with no network builds nothing either way.

    The Horizons check was step 2 from 2026-10-10 to 2026-10-14. It moved
    into the orrery's maintenance run beside the objects export (L-395,
    Tony, 2026-10-12: "the orrery stores and serves the data not the other
    way around"); the maintenance run's "Horizons confirmations" row still
    reads the dates JPL confirmed each object, from the pulled export, and
    goes red on the day one turns 30 days old.

    Then one summary: what each step did, and what is left for you --
    look at GitHub Desktop's change list, commit and push, and run the
    maintenance run's live pass.

    IF THE ORRERY PULLED IS NOT THE ONE IN YOUR ORRERY FOLDER, THE DAILY
    RUN STOPS (L-461; Tony, 2026-10-25: "stop. confirmed."). After the
    pulls, each pull's recorded orrery commit (data/constants_export.sha,
    data/objects_export.sha, data/drawings/pulled_at.sha) is compared
    with the newest commit in your orrery folder, the folder
    palomas_orrery_for_github beside this one, read from its .git
    folder. When they differ the run stops before the cache builder,
    naming both commits and the two likely causes: the orrery's work is
    not pushed, or GitHub has not finished serving a push. No retry, no
    wait: the one time it happened (2026-10-21) the cause was an unpushed
    orrery, which waiting cannot fix. If the folder or its commit cannot
    be read, the run stops too and says where it looked, because a check
    that cannot look is not passing.

    IF A RUN RECORD IS LOST, THE DAILY RUN STOPS (L-449; Tony,
    2026-10-17: stop and name). Between steps 3 and 4 it compares the
    records in the new cache, data/solar-system/raw/runs, with those in
    the cache the build replaced, data/solar-system.prev/raw/runs. On
    success it says what it compared ("carried 85 of 85, plus
    tonight's"). A record in the old and not the new stops the Daily Run
    before the maintenance run, naming each lost record and where its
    copy is; you copy them back, then run the maintenance run. The
    copies stay in .prev only until the next build. Records were lost
    on 2026-10-15 and 10-16, cause unknown; the builder's two [RUNS]
    lines are what the next loss is read from. If a folder is missing
    the check says it could not compare, and the run goes on.

    Apart from the pulls and the records, a step that reports a problem
    does not stop the next one: the guest book's problems still do not
    stop the build.
    The summary says which step it was. Nothing here commits or pushes.

    It opens by saying when the last cache build was, from
    data/cache_swap_log.jsonl, so a missed day shows.

    Each step is also its own button on the dashboard, so the guest
    book updater can be run alone as often as you like.

THE NIGHT FORM (L-485, the website's nightly run; python daily_run.py
--night, run by .github/workflows/nightly.yml at 08:17 UTC)
    The same steps without a keyboard, ending in one gate (Tony's R1 of
    2026-10-25: the checkers are the gate). What changes at night:
    - The guest book is SKIPPED, by name: it needs Tony's answers, and
      it stays his morning's (his ruling of Oct 31, 2026, 10:20). Nothing
      is read from Google; no address, secret or sign-in is on the
      runner. R5's "lists new messages" is not built, by that ruling.
    - The pulls run as by day; on GitHub's computers they ask GitHub's
      interface with the run's own token (tools/pull_constants_export.py).
    - Pull matches push, the runner form (L-461): there is no orrery
      folder beside the website there, so the three pulled commits must
      agree with each other AND with the orrery's GitHub copy, read live
      with git ls-remote. A difference stops the night before the
      builder: no retry, no wait; tomorrow reads the new commit.
    - The builder runs with no flags, NEVER --commit, under the
      maintenance run's 900-second limit; its swap must be read back off
      the swap log as tonight's run, outcome ok.
    - The run records check runs; a loss, or "could not compare", is red.
    - The maintenance run's night pass (gallery_maintenance_run.py
      --night): every checker, the Module atlas skipped by name, and an
      UNREACHABLE row red.
    - The gate, exit 0 only when ALL hold, each reason named in the last
      line, "NIGHT RUN: RED -- ..." otherwise: the pulls passed and match
      the orrery's GitHub copy, and nothing pulled changed after the
      build (WHAT WAS PULLED, below); the builder exited 0 and tonight's swap is ok; the run
      records were carried; the night pass passed with nothing
      UNREACHABLE; git sees nothing changed or new outside the allow-list
      (night_allow_list); every changed file is ASCII; and the change
      under data/solar-system/ is not deletions only -- the guard
      gallery-cache-builder recorded as designed and not built (the
      Aug 10 commit of a half-swapped cache), built here, in the gate.
    - A clean night writes data/nightly_run_record.json (UTC stamps, the
      run's log address, each step's seconds, each row's verdict, the
      rows skipped and why, the pulled orrery commit, the one the build
      read, the swap log's line). A red night writes nothing: its record is the run's log.
    Nothing in the Daily Run commits or pushes, by day or by night; the
    workflow does, after the gate.

WHAT WAS PULLED IS COMPARED, NOT THE COMMIT'S NAME (L-485; Tony,
2026-12-28, 21:38: "Yes")
    The maintenance run's pull rows pull again after the build. When the
    orrery was pushed to in between, they read a newer commit, and until
    December 28, 2026 that alone made the night red. That night's build had
    passed all its checks and was thrown away for a push of Tony's run
    record, which the website does not read. Now the constants export, the
    objects export and every drawing are kept as the build read them
    (pulled_bytes) and compared with what the last pull left (pulled_held):
    all the same byte for byte, the night is clean, says that the orrery
    moved and that nothing the website serves changed, and records the
    newer commit beside the one the build read; any different, added or
    gone, the night is red, naming the file. --check runs it on nine
    made-up nights and three planted faults, one of which lets a changed
    file through. A push DURING the pulls, before the build, still stops
    the night there (pull_matches_remote).

A HELD BODY IS NAMED, NOT RED (L-525; Tony, 2026-11-11, 11:22: "Hold the
bad data and report, then continue.")
    The cache builder holds a Sun-centred body whose accuracy test fails,
    or one JPL does not answer, at its last good build, and records it in
    the served index's `holds` block. A hold does not turn a run red. It is
    said where Tony reads without being asked to: both summaries print
    one HELD line a body, every run while the hold lasts, and a "HOLD
    ENDED" line the run it ends; and the night's commit title starts with
    the names ("HELD Halley -- Nightly run ..."), from --held-title. The
    words have one home: held_title here, each body's line in the
    builder. --check runs the title on six made-up nights and two planted
    faults, and reads the served index's holds, as the commit step will.

THE WALKS NOT RUN ARE NAMED, NOT RED (L-545; Tony's ruling B, Nov 26)
    The night's workflow installs the walks' library (jsdom, pinned by
    tools/headless/walks_library/package-lock.json) before the night's
    step. When that install fails -- npm cannot be reached, say -- the
    two walk rows print NOT RUN TONIGHT and are reported, not red, and
    the night's record carries their verdict "NOT RUN". The commit
    title then starts "WALKS NOT RUN: library did not install", read
    from that record by --held-title, ahead of any HELD words: "WALKS
    NOT RUN: library did not install; HELD Halley -- Nightly run ...".
    The workflow knows that the step failed, not why, so the words say
    no more. --check runs the title on two more made-up nights and a
    planted fault that leaves the walks out.

A BODY THE WEBSITE DOES NOT HOLD YET IS NAMED, NOT RED (L-558; Tony,
2026-12-01, 20:26: "yes")
    When the orrery's export keys a body that data/objects_config.json
    does not hold yet -- seven of Jupiter's moons, on December 1 -- the
    Objects mirror names it and goes on, where it used to refuse and stop
    the night red at the pulls. The commit title then ends with the
    mirror's own line, after any WALKS NOT RUN and HELD words: "NOT YET
    ON THE WEBSITE (7): metis, adrastea, amalthea, thebe, europa,
    ganymede, callisto -- Nightly run ..."; the commit's lines and both
    summaries add the sentence under it. The words have one home, the
    mirror (not_yet_line, NOT_YET_SENTENCE); the line goes away by itself
    when the list holds the bodies. --check runs the mirror whole on two
    planted faults: a key the list does not hold must be named in the
    title with the night going on, and a drawer row with no key in the
    export must still be red.

A BODY STILL OFF AT AN ORBIT AN HOUR IS NAMED, NOT RED (L-567; Tony,
2026-12-02, 10:27 and 10:28)
    The cache builder gives a body that slips more than 2.4 degrees from
    JPL's place in two days several orbits a day, the widest spacing that
    keeps it inside 2.4 degrees. One hour is the ceiling: a body still
    over the limit there is served at one hour and listed in the served
    index's `orbit_ceiling`. The commit title then names it, after any
    HELD and HOLD ENDED words and before NOT YET: "OVER 2.4 DEGREES AT AN
    ORBIT AN HOUR: Metis -- Nightly run ...". The words have one home,
    CEILING_WORDS. --check runs the title on two more made-up nights and
    a planted fault that leaves the body out.

A NOTE THE ORRERY TOOK OFF IS NAMED WHERE TONY READS (L-554; Tony,
2026-12-10)
    When the orrery takes a spacecraft's end_note or cutoff_note off its
    list (BepiColombo's cut, at JPL's refit), the Objects mirror removes
    it from the config and prints one line, "NOTES REMOVED (2):
    bepicolombo.end_note, bepicolombo.cutoff_note". The night reads that
    line from the pulls (run_pulls), writes it on the pulls step's result,
    on the Objects mirror's row and as "notes_removed" in the night's
    record, and the commit title
    ends with it, after NOT YET (notes_removed_tonight). It is there on
    the night of the removal only: the next clean night's record has
    none. The words have one home, the mirror (notes_removed_line).

HOW TO RUN IT
    From the dashboard: Daily Run, at the top of the Daily Run group.
    From VS Code: open this file and press Run. Answer questions in the
    panel that opens.

    python daily_run.py --night   the night form, on GitHub's computers
                                  (THE NIGHT FORM, below); by hand it
                                  goes red on any uncommitted edit.
    python daily_run.py --allow-list   what the night may commit, for the
                                  workflow's commit step.
    python daily_run.py --held-title   the words the night's commit title
                                  starts with ("HELD Halley -- "), empty
                                  when nothing is held (L-525); "WALKS NOT
                                  RUN: library did not install" first
                                  when the night's record says so (L-545);
                                  "OVER 2.4 DEGREES AT AN ORBIT AN HOUR:
                                  ..." for a body the builder could not
                                  keep inside the limit (L-567);
                                  "NOT YET ON THE WEBSITE (n): ..."
                                  while the website lacks a body the
                                  orrery lists (L-558); "NOTES REMOVED
                                  (n): ..." last, on the night the
                                  mirror removed a craft's note (L-554).
    python daily_run.py --held-lines   the HELD lines, one a body, for the
                                  commit's second paragraph (L-525); then
                                  the NOT YET line and its sentence (L-558).
    python daily_run.py --check   lists the four steps and fails if a
                                  script is missing. The gallery
                                  maintenance run runs this, so a rename
                                  that would break the Daily Run is
                                  caught on the day it happens. Since
                                  L-461 it also runs the pull-match
                                  check on five made-up cases, two of
                                  them planted faults it must catch.

Role: devtool
Domain: dev_tools

Module created: September 27, 2026 with Anthropic's Claude Opus 5.5 (L-281).
Module updated: October 10, 2026 with Anthropic's Claude Opus 5.5 (L-216:
the OneDrive pause and its resume line are gone, by Tony's ruling of
2026-10-10, "the retry is sufficient").
Module updated: October 10, 2026 with Anthropic's Claude Opus 5.5 (L-395:
the Horizons check is step 2, after the guest book and before the cache
builder, Tony's placement of 2026-10-07).
Module updated: October 14, 2026 with Anthropic's Claude Opus 5.5 (L-431
build 3, with L-395's move: the Horizons check leaves the Daily Run for
the orrery's maintenance run, by Tony's ruling of 2026-10-12; three steps.)
Module updated: October 15, 2026 with Anthropic's Claude Opus 5.5 (L-446,
with L-380 and L-388: four steps; the pulls run before the builder, and a
failed pull stops the Daily Run there, Tony's option A of 2026-10-15.)
Module updated: October 17, 2026 with Anthropic's Claude Opus 5.5 (L-449:
after the builder, the run records check compares the new cache's records
with the replaced cache's and stops before the maintenance run on a loss,
naming each lost record and where its copy is; Tony, 2026-10-17: stop and
name. It is not a step of its own and has no button: it runs no script,
and it means something only straight after a build.)
Module updated: October 25, 2026 with Anthropic's Claude Opus 5.5 (L-461,
built with L-443's build B: after the pulls, each pulled orrery commit is
compared with the newest commit in Tony's orrery folder, and a difference
STOPS the Daily Run before the cache builder, by Tony's ruling of
2026-10-25, "stop. confirmed."; --check runs the comparison's fixtures.)
Module updated: October 31, 2026 with Anthropic's Claude Opus 5.5 (L-485,
the gallery half: --night, the night form for GitHub's computers, and its
gate; the runner form of pull matches push; --allow-list; --check runs
the night's fixtures with their planted faults.)
Module updated: November 11, 2026 with Anthropic's Claude Opus 5.5 (L-525,
hold the bad data: the HELD lines in both summaries and the night's
record, --held-title and --held-lines for the workflow's commit title,
and --check's held-title fixtures with two planted faults.)
Module updated: November 26, 2026 with Anthropic's Claude Opus 5.5 (L-545,
the walks in the website's maintenance run, Tony's ruling B: a walk the
night could not install is NOT RUN, reported and not red; --held-title
starts "WALKS NOT RUN: library did not install" when the night's record
carries one, read by walks_not_run(); the CLEAN line names them; --check
has two more title fixtures and a planted fault.)
Module updated: December 1, 2026 with Anthropic's Claude Opus 5.5 (L-558,
the folds after Mars: a body the orrery lists that the website does not
hold yet is named, not red. --held-title ends with the Objects mirror's
"NOT YET ON THE WEBSITE (n): ..." line, after any WALKS NOT RUN and HELD
words; --held-lines and both summaries carry its sentence; --check runs
two more title fixtures, the mirror whole on two planted faults, and the
real list and export read as the commit step reads them: 40 checks.)
Module updated: December 2, 2026 with Anthropic's Claude Opus 5.5 (L-567,
several orbits a day for fast moons: --held-title names a body still over
2.4 degrees at one orbit an hour, read from the served index's
orbit_ceiling by served_ceiling(); --check runs two more title fixtures, a
planted fault, and the served index's list as the commit step reads it.)
Module updated: December 10, 2026 with Anthropic's Claude Opus 5.5 (L-554,
BepiColombo's refit, Tony's ruling of Dec 10: the Objects mirror removes a
spacecraft's end_note and cutoff_note when the export stops carrying them;
the night reads its NOTES REMOVED line from the pulls, writes it on the
pulls step and as "notes_removed" in the night's record, and --held-title
ends with it, read by notes_removed_tonight(); --check runs two more title
fixtures and a planted fault.)
Module updated: December 12, 2026 with Anthropic's Claude Opus 5.5 (L-525,
hold the bad data; Tony, Dec 12, 20:22: "this was intended as a general
rule when single bodies failed for some reason is not cause to make the
entire night fail"): a red night pass whose every red row is one that may
name a body (gallery_maintenance_run.HOLDABLE_ROWS), each with its BODY
FAULT lines, holds those bodies at the cache the swap replaced
(hold_and_again, the builder's hold_after_checks) and runs the pass again;
green, the night goes on and its title names each body with its check,
"HELD Phoebe (View centre)"; anything else is red as before. --check runs
seven made-up passes and a planted fault (hold_after_fixtures).)
Module updated: December 28, 2026 with Anthropic's Claude Opus 5.6 (L-485,
part F of COORD_L615_repairs_brief_20261228.md, Tony's "Yes" of 21:38: a
night is not lost to a push that changed none of its files; pulled_bytes,
pulled_held and pulled_held_fixtures.)
"""

import datetime
import hashlib
import json
import os
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.abspath(__file__))

# The order is the point (L-446). The guest book first, because it needs
# your answers and saves them at once. The pulls before the builder, so
# the build reads what the orrery exported today, not the last run's
# pull (L-380). The checks last, because the builder's next steps ask
# for them before a commit.
STEPS = [
    ("Guest book updater", os.path.join("tools", "guestbook_updater.py"), []),
    ("Pulls from the orrery", "gallery_maintenance_run.py", ["--pull"]),
    ("Cache builder", os.path.join("tools", "gallery_cache_builder.py"), []),
    ("Gallery maintenance run, offline", "gallery_maintenance_run.py", []),
]
PULLS_STEP = 1          # index in STEPS; a failure here stops the run
PULLS_LINE = "=== PULLS:"

SWAP_LOG = os.path.join("data", "cache_swap_log.jsonl")

# L-449: the run records, compared after the builder. The new cache's,
# and the replaced cache's, which the swap keeps in .prev until the next
# build clears it.
LIVE_RUNS = os.path.join("data", "solar-system", "raw", "runs")
PREV_RUNS = os.path.join("data", "solar-system.prev", "raw", "runs")
LINE = "=" * 70

# L-525: the served index, where the builder records each held body.
SERVED_INDEX = os.path.join("data", "solar-system", "coverage_index.json")

# L-461: Tony's orrery folder, beside this one, and the files in which
# each pull records the orrery commit it fetched.
ORRERY_FOLDER = os.path.join(os.path.dirname(ROOT), "palomas_orrery_for_github")
PULLED_SHAS = (os.path.join("data", "constants_export.sha"),
               os.path.join("data", "objects_export.sha"),
               os.path.join("data", "drawings", "pulled_at.sha"))
# L-485 (Dec 28, 2026): the files those pulls bring, beside every .json in
# the drawings folder. In the order they are pulled, as PULLED_SHAS is.
PULLED_EXPORTS = (os.path.join("data", "constants_export.json"),
                  os.path.join("data", "objects_export.json"))
PULLED_DRAWINGS = os.path.join("data", "drawings")


def last_build():
    """(time, outcome) of the last real cache swap, or (None, reason)."""
    path = os.path.join(ROOT, SWAP_LOG)
    if not os.path.exists(path):
        return None, "no swap log yet"
    last = None
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                entry = json.loads(line)
            except ValueError:
                continue
            if entry.get("mode") != "dry-run" and entry.get("time"):
                last = entry
    if not last:
        return None, "no build recorded in the swap log"
    try:
        when = datetime.datetime.fromisoformat(last["time"])
    except ValueError:
        return None, "the last swap log time is unreadable"
    return when, last.get("outcome", "?")


def local_head(folder):
    """(sha, None) for the newest commit in a git folder, read from its
    .git directory -- HEAD, then the branch's loose ref or packed-refs --
    so no git command is needed; or (None, why) when it cannot be read."""
    git = os.path.join(folder, ".git")
    try:
        with open(os.path.join(git, "HEAD"), "r", encoding="utf-8") as f:
            head = f.read().strip()
    except OSError as exc:
        return None, "its .git/HEAD could not be read (%s)" % exc
    if not head.startswith("ref:"):
        return (head, None) if len(head) == 40 else (
            None, "its .git/HEAD is not a commit: %r" % head[:60])
    ref = head[4:].strip()
    loose = os.path.join(git, *ref.split("/"))
    if os.path.exists(loose):
        with open(loose, "r", encoding="utf-8") as f:
            sha = f.read().strip()
        return (sha, None) if len(sha) == 40 else (
            None, "its %s is not a commit" % ref)
    packed = os.path.join(git, "packed-refs")
    if os.path.exists(packed):
        with open(packed, "r", encoding="utf-8") as f:
            for line in f:
                bits = line.strip().split()
                if len(bits) == 2 and bits[1] == ref and len(bits[0]) == 40:
                    return bits[0], None
    return None, "its branch %s was found in neither refs nor packed-refs" % ref


def pulled_shas(root):
    """{file: sha or None} for each pull's recorded orrery commit."""
    out = {}
    for rel in PULLED_SHAS:
        try:
            with open(os.path.join(root, rel), "r", encoding="utf-8") as f:
                out[rel] = f.read().strip() or None
        except OSError:
            out[rel] = None
    return out


def pull_matches_push(root, orrery_folder):
    """L-461. {"status": "ok" | "differ" | "cannot", "local", "pulled",
    "lines"}: whether every pull fetched the orrery commit that is newest
    in the orrery folder. "lines" say what was compared, or why not."""
    local, why = local_head(orrery_folder)
    pulled = pulled_shas(root)
    if local is None:
        return {"status": "cannot", "local": None, "pulled": pulled,
                "lines": ["Pull matches push: could not read the newest "
                          "commit in your orrery folder,",
                          "  %s: %s." % (orrery_folder, why)]}
    missing = [rel for rel, sha in pulled.items() if not sha]
    if missing:
        return {"status": "cannot", "local": local, "pulled": pulled,
                "lines": ["Pull matches push: no pulled commit recorded in "
                          + ", ".join(missing) + "."]}
    differ = sorted(set(sha for sha in pulled.values() if sha != local))
    if not differ:
        return {"status": "ok", "local": local, "pulled": pulled,
                "lines": ["Pull matches push: the orrery pulled is %s, the "
                          "newest commit in your orrery folder." % local[:8]]}
    return {"status": "differ", "local": local, "pulled": pulled,
            "lines": ["Pull matches push: NO. The pulls fetched the orrery at "
                      + ", ".join(s[:8] for s in differ) + ";",
                      "  your orrery folder's newest commit is %s." % local[:8]]}


def _fixture_git(root, sha, packed=False):
    git = os.path.join(root, ".git")
    os.makedirs(os.path.join(git, "refs", "heads"))
    with open(os.path.join(git, "HEAD"), "w") as f:
        f.write("ref: refs/heads/main\n")
    if packed:
        with open(os.path.join(git, "packed-refs"), "w") as f:
            f.write("# pack-refs with: peeled fully-peeled sorted\n"
                    "%s refs/heads/main\n" % sha)
    else:
        with open(os.path.join(git, "refs", "heads", "main"), "w") as f:
            f.write(sha + "\n")


def pull_match_fixtures():
    """(passed, total, lines): the comparison on made-up folders. Five
    cases -- a match by loose ref, a match by packed-refs, a difference, an
    unreadable folder, a pull with no recorded commit -- then two planted
    faults (a comparison that always matches; one that ignores the
    drawings' pull) that must fail a case."""
    import shutil
    import tempfile
    a, b = "a" * 40, "b" * 40

    def case(local, pulls, packed=False, broken=False, fn=None):
        tmp = tempfile.mkdtemp(prefix="pull_match_")
        try:
            orrery = os.path.join(tmp, "orrery")
            gal = os.path.join(tmp, "gallery")
            os.makedirs(os.path.join(gal, "data", "drawings"))
            if not broken:
                _fixture_git(orrery, local, packed)
            for rel, sha in zip(PULLED_SHAS, pulls):
                if sha:
                    with open(os.path.join(gal, rel), "w") as f:
                        f.write(sha + "\n")
            return (fn or pull_matches_push)(gal, orrery)["status"]
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def run(fn=None):
        got = [case(a, [a, a, a], fn=fn) == "ok",
               case(a, [a, a, a], packed=True, fn=fn) == "ok",
               case(a, [a, a, b], fn=fn) == "differ",
               case(a, [a, a, a], broken=True, fn=fn) == "cannot",
               case(a, [a, None, a], fn=fn) == "cannot"]
        return got

    got = run()
    always = lambda root, folder: {"status": "ok"}

    def no_drawings(root, folder):
        saved = globals()["PULLED_SHAS"]
        globals()["PULLED_SHAS"] = saved[:2]
        try:
            return pull_matches_push(root, folder)
        finally:
            globals()["PULLED_SHAS"] = saved
    caught = [not all(run(always)), not all(run(no_drawings))]
    lines = ["  pull-match fixtures: %d of %d cases right; planted faults "
             "caught %d of 2" % (sum(got), len(got), sum(caught))]
    return sum(got) + sum(caught), len(got) + 2, lines


def served_holds(root):
    """L-525 (hold the bad data): the holds recorded by the builder that
    made the served cache, from the served index's `holds` block, as
    (held, ended, None); each a list of {"slug", "name", "line", ...}. A
    cache built before L-525 has no block, and holds nothing. An index
    that cannot be read is (None, None, why): never "nothing held"."""
    path = os.path.join(root, SERVED_INDEX)
    try:
        with open(path, encoding="utf-8") as f:
            index = json.load(f)
    except (OSError, ValueError) as exc:
        return None, None, "could not read %s (%s)" % (_slash(SERVED_INDEX), exc)
    holds = index.get("holds") or {}
    return list(holds.get("held") or []), list(holds.get("ended") or []), None


WALKS_NOT_RUN_WORDS = "WALKS NOT RUN: library did not install"
CEILING_WORDS = "OVER 2.4 DEGREES AT AN ORBIT AN HOUR"


def served_ceiling(root):
    """L-567: (bodies, None), the served index's `orbit_ceiling` -- each
    body the builder served at one orbit an hour and still could not keep
    inside 2.4 degrees, {"slug", "name", "worst_deg"}; a cache built before
    L-567 has none. (None, why) when the index cannot be read, never "none
    over"."""
    path = os.path.join(root, SERVED_INDEX)
    try:
        with open(path, encoding="utf-8") as f:
            index = json.load(f)
    except (OSError, ValueError) as exc:
        return None, "could not read %s (%s)" % (_slash(SERVED_INDEX), exc)
    return list(index.get("orbit_ceiling") or []), None


def walks_not_run(root):
    """L-545: (rows, None), the night's walk rows that did not run because
    their library did not install (verdict "NOT RUN" in the night's record,
    which a clean night has just written); (None, why) when the record
    cannot be read, never "they ran"."""
    path = os.path.join(root, NIGHT_RECORD)
    try:
        with open(path, encoding="utf-8") as f:
            record = json.load(f)
    except (OSError, ValueError) as exc:
        return None, "could not read %s (%s)" % (_slash(NIGHT_RECORD), exc)
    return [r.get("row") for r in (record.get("rows") or [])
            if r.get("verdict") == "NOT RUN"], None


def notes_removed_tonight(root):
    """L-554: (names, None), the notes the Objects mirror removed on the
    night whose record a clean night has just written ("notes_removed");
    (None, why) when the record cannot be read, never "none removed"."""
    path = os.path.join(root, NIGHT_RECORD)
    try:
        with open(path, encoding="utf-8") as f:
            record = json.load(f)
    except (OSError, ValueError) as exc:
        return None, "could not read %s (%s)" % (_slash(NIGHT_RECORD), exc)
    return list(record.get("notes_removed") or []), None


def _mirror():
    """L-558: the Objects mirror (tools/mirror_objects.py), the one home of
    the NOT YET ON THE WEBSITE line and its sentence."""
    tools = os.path.join(ROOT, "tools")
    if tools not in sys.path:
        sys.path.insert(0, tools)
    import mirror_objects
    return mirror_objects


def not_yet_on_website(root):
    """L-558: (names, None), the export's keys with no object of that slug
    in the website's list, in the export's order -- bodies the orrery lists
    that the website does not hold yet; (None, why) when the list or the
    export cannot be read, never "every body held"."""
    mo = _mirror()
    try:
        with open(os.path.join(root, mo.CONFIG), "r", encoding="utf-8",
                  newline="") as f:
            text = f.read()
        with open(os.path.join(root, mo.EXPORT), "r", encoding="utf-8") as f:
            export = json.load(f)
        return mo.not_yet_held(text, export), None
    except (OSError, ValueError) as exc:
        return None, "could not read %s or %s (%s)" % (
            _slash(mo.CONFIG), _slash(mo.EXPORT), exc)


def held_title(held, ended, walks=False, not_yet=None, ceiling=None,
               removed=None):
    """L-525: the words the night's commit title starts with, empty when
    nothing is held and no hold ended. A hold is not red; it is announced
    where Tony reads without being asked to, the title of the night's
    commit (his words, Nov 11, 15:43: "I do look at pull titles"). HELD
    comes first, so a title cut short on screen still shows it, and every
    held body is named; past three, the count comes first too.
    L-545: walks true (a walk NOT RUN tonight) puts WALKS_NOT_RUN_WORDS
    ahead of them all, as Tony's ruling B has the title start.
    L-558: not_yet, the bodies the website does not hold yet, comes after
    them all, the count first and every name after, the Objects mirror's
    own line (Tony, Dec 1, 2026: after HELD and WALKS NOT RUN).
    L-567: ceiling, the bodies still over 2.4 degrees at one orbit an hour,
    after the holds and before not_yet, every one named.
    L-554: removed, the notes the Objects mirror removed tonight, last,
    the mirror's own line. L-525 (Dec 12): a body held after the night's
    checks is named with the check, "HELD Phoebe (View centre)"."""
    parts = [WALKS_NOT_RUN_WORDS] if walks else []
    if held:
        # L-525: a body held after the night's checks carries the check's
        # name, "HELD Phoebe (View centre)".
        names = ", ".join(h["name"] + (" (%s)" % h["check"] if h.get("check")
                                       else "") for h in held)
        parts.append("HELD %d bodies: %s" % (len(held), names)
                     if len(held) > 3 else "HELD %s" % names)
    if ended:
        parts.append("HOLD ENDED %s" % ", ".join(h["name"] for h in ended))
    if ceiling:
        parts.append("%s: %s" % (CEILING_WORDS,
                                 ", ".join(c["name"] for c in ceiling)))
    if not_yet:
        parts.append(_mirror().not_yet_line(not_yet))
    if removed:
        parts.append(_mirror().notes_removed_line(removed))
    return ("; ".join(parts) + " -- ") if parts else ""


def held_lines(held, ended):
    """L-525: one line a body, the builder's own words: every HELD body,
    then every hold that ended in this build. The night's commit carries
    them below its title; both summaries print them."""
    return [h["line"] for h in (held or [])] + [h["line"] for h in (ended or [])]


def print_held():
    """L-525: the HELD lines in a summary, every run while a hold lasts;
    a hold is not a problem and does not change the run's exit.
    L-558: and the bodies not yet on the website, with the sentence under
    them; not a problem either."""
    held, ended, err = served_holds(ROOT)
    lines = ["could not say what is held: %s" % err] if err else held_lines(held, ended)
    not_yet, nerr = not_yet_on_website(ROOT)
    lines += (["could not say what is not yet on the website: %s" % nerr]
              if nerr else _mirror().not_yet_lines(not_yet))
    for line in lines:
        print("  %s" % line)


def held_fixtures():
    """L-525: the commit title's words on made-up holds -- none, one,
    three, four (the count first), an ended hold, and one of each -- and
    two planted faults that must fail: a title that leaves the held bodies
    out, and one that forgets a hold that ended. L-545: two nights with
    the walks not run, and a fault that leaves them out. L-558: two
    nights with bodies not yet on the website, alone and after the rest."""
    def h(name):
        return {"name": name, "line": "HELD %s since 2026-11-11: ..." % name}

    def e(name):
        return {"name": name, "line": "HOLD ENDED %s: ..." % name}
    cases = [
        ([], [], "", False, None),
        ([h("Halley")], [], "HELD Halley -- ", False, None),
        ([h("Halley"), h("Encke"), h("Apophis")], [],
         "HELD Halley, Encke, Apophis -- ", False, None),
        ([h("Halley"), h("Encke"), h("Apophis"), h("Ceres")], [],
         "HELD 4 bodies: Halley, Encke, Apophis, Ceres -- ", False, None),
        ([], [e("Halley")], "HOLD ENDED Halley -- ", False, None),
        ([h("Encke")], [e("Halley")], "HELD Encke; HOLD ENDED Halley -- ",
         False, None),
        # L-545: the walks not run, alone and ahead of a hold.
        ([], [], "WALKS NOT RUN: library did not install -- ", True, None),
        ([h("Halley")], [],
         "WALKS NOT RUN: library did not install; HELD Halley -- ", True, None),
        # L-558: bodies not yet on the website, alone and after the rest.
        ([], [], "NOT YET ON THE WEBSITE (2): metis, adrastea -- ", False,
         ["metis", "adrastea"]),
        ([h("Halley")], [], "WALKS NOT RUN: library did not install; HELD "
         "Halley; NOT YET ON THE WEBSITE (1): metis -- ", True, ["metis"]),
        # L-525 (Dec 12): a body held after the night's checks, by its check.
        ([dict(h("Phoebe"), check="View centre"), h("Halley")], [],
         "HELD Phoebe (View centre), Halley -- ", False, None),
    ]

    def wrong(fn):
        return [c for c in cases if fn(c[0], c[1], c[3], c[4]) != c[2]]
    lines = []
    passed = total = 0
    real = wrong(held_title)
    total += 1
    if not real:
        passed += 1
    lines.append("  held title: %d of %d made-up nights read as they should%s"
                 % (len(cases) - len(real), len(cases),
                    "" if not real else " -- WRONG: %r"
                    % [held_title(c[0], c[1], c[3], c[4]) for c in real]))
    for label, fault in (("leaves the held bodies out",
                          lambda held, ended, walks, not_yet:
                          held_title([], [], walks, not_yet)),
                         ("forgets an ended hold",
                          lambda held, ended, walks, not_yet:
                          held_title(held, [], walks, not_yet)),
                         ("leaves the walks not run out",
                          lambda held, ended, walks, not_yet:
                          held_title(held, ended, not_yet=not_yet))):
        caught = wrong(fault)
        total += 1
        if caught:
            passed += 1
        lines.append("  held title, planted fault (%s): %s"
                     % (label, "caught on %d of %d nights" % (len(caught), len(cases))
                        if caught else "NOT CAUGHT"))
    # L-567: a body still over the limit at one orbit an hour, alone and
    # between the holds and the bodies not yet on the website; and a
    # planted fault that leaves it out.
    def c(name):
        return {"name": name, "slug": name.lower(), "worst_deg": 3.1}
    ceiling_cases = [
        ([], [], "OVER 2.4 DEGREES AT AN ORBIT AN HOUR: Metis -- ", False,
         None, [c("Metis")]),
        ([h("Halley")], [], "HELD Halley; OVER 2.4 DEGREES AT AN ORBIT AN "
         "HOUR: Metis, Adrastea; NOT YET ON THE WEBSITE (1): thebe -- ",
         False, ["thebe"], [c("Metis"), c("Adrastea")]),
    ]
    got = [held_title(k[0], k[1], k[3], k[4], k[5]) for k in ceiling_cases]
    ok = got == [k[2] for k in ceiling_cases]
    total += 1
    passed += ok
    lines.append("  held title, a body over the limit at one hour: %s"
                 % ("2 of 2 made-up nights read as they should" if ok
                    else "WRONG: %r" % got))
    left_out = [held_title(k[0], k[1], k[3], k[4]) for k in ceiling_cases]
    caught = sum(1 for g, k in zip(left_out, ceiling_cases) if g != k[2])
    total += 1
    passed += caught == len(ceiling_cases)
    lines.append("  held title, planted fault (leaves the body over the "
                 "limit out): %s" % ("caught on %d of %d nights"
                                     % (caught, len(ceiling_cases))
                                     if caught else "NOT CAUGHT"))
    # L-554: the notes the mirror removed, alone and last after the rest,
    # read back from the mirror's own line as the pulls read it; and a
    # planted fault that leaves them out.
    gone = ["bepicolombo.end_note", "bepicolombo.cutoff_note"]
    said = _mirror().notes_removed_line(gone)
    removed_cases = [
        ([], [], "NOTES REMOVED (2): bepicolombo.end_note, "
         "bepicolombo.cutoff_note -- ", False, None, None, gone),
        ([h("Halley")], [], "HELD Halley; NOT YET ON THE WEBSITE (1): "
         "thebe; NOTES REMOVED (2): bepicolombo.end_note, "
         "bepicolombo.cutoff_note -- ", False, ["thebe"], None, gone),
    ]
    got = [held_title(*k[:2], walks=k[3], not_yet=k[4], ceiling=k[5],
                      removed=k[6]) for k in removed_cases]
    ok = (got == [k[2] for k in removed_cases]
          and notes_removed_of(said) == gone
          and notes_removed_of("  " + said) is None
          and notes_removed_of("NOT YET ON THE WEBSITE (1): metis") is None)
    total += 1
    passed += ok
    lines.append("  held title, notes the mirror removed: %s"
                 % ("2 of 2 made-up nights read as they should, the "
                    "mirror's line read back" if ok
                    else "WRONG: %r" % got))
    left_out = [held_title(*k[:2], walks=k[3], not_yet=k[4], ceiling=k[5])
                for k in removed_cases]
    caught = sum(1 for g, k in zip(left_out, removed_cases) if g != k[2])
    total += 1
    passed += caught == len(removed_cases)
    lines.append("  held title, planted fault (leaves the removed notes "
                 "out): %s" % ("caught on %d of %d nights"
                              % (caught, len(removed_cases))
                              if caught else "NOT CAUGHT"))
    p, t, more = hold_after_fixtures()
    return passed + p, total + t, lines + more


def hold_after_fixtures():
    """L-525 (Dec 12, 2026): the hold after the night's checks on made-up
    passes, the builder's hold and the second pass stood in for. Each must
    come out as it should: (1) one body a View centre line names is held
    and the second pass is green -- the night goes on; (2) the second pass
    still red -- red, said so; (3) the hold refused -- red, said so;
    (4) a red row no hold can mend (Kepler solver, with a BODY FAULT line)
    -- no hold, red as before; (5) a holdable row with no BODY FAULT line
    (its self-test) -- no hold; (6) a body fault beside an UNREACHABLE row
    -- no hold; (7) a failed generator -- no hold. And a planted fault: a
    reader that takes every failed row as holdable must be caught by (4)."""
    import contextlib
    import io
    import gallery_maintenance_run as gmr

    def row(state, label, output="", checker=True, only=False):
        return (state, label, 0.0, "", output, only, checker)
    phoebe = ("  BODY FAULT phoebe: with saturn at the middle its 32-bit "
              "error is 0.5496 km, not under 0.5 km")
    cases = [
        ("one body held, the second pass green",
         [row("FAIL", "View centre", phoebe), row("PASS", "Curve error")],
         0, "PASS", None),
        ("one body held, the second pass still red",
         [row("FAIL", "View centre", phoebe)], 1, "PASS", "still red"),
        ("the hold refused",
         [row("FAIL", "View centre", phoebe)], 0, "REFUSE", "refused"),
        ("a row no hold can mend",
         [row("FAIL", "Kepler solver", "  BODY FAULT halley: e"),
          row("FAIL", "View centre", phoebe)], 0, "PASS", "no hold"),
        ("a holdable row's own self-test",
         [row("FAIL", "View centre", "  - SELF-TEST: stayed green")],
         0, "PASS", "no hold"),
        ("beside an UNREACHABLE row",
         [row("FAIL", "View centre", phoebe), row("N-A", "Scene walk")],
         0, "PASS", "no hold"),
        ("a failed generator",
         [row("FAIL", "View centre", phoebe),
          row("FAIL", "Objects mirror", checker=False)], 0, "PASS", "no hold"),
    ]

    def run(case, reader=None):
        _label, rows, code2, hold_says, _want = case
        calls = []

        def hold(wanted):
            calls.append(wanted)
            if hold_says == "REFUSE":
                return [], ["phoebe: the cache the swap replaced does not serve it"]
            return [{"name": w[0].title(), "check": w[1]} for w in wanted], []

        real = gmr.body_faults
        if reader is not None:
            gmr.body_faults = reader
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                code, _r, _s, why = hold_and_again(
                    gmr, rows, [], [], hold=hold,
                    again=lambda: (code2, rows, []))
        finally:
            gmr.body_faults = real
        return code, why, calls

    def right(case, got):
        code, why, calls = got
        want = case[4]
        if want is None:
            return code == 0 and why is None and len(calls) == 1 \
                and calls[0][0][:2] == ("phoebe", "View centre")
        if want == "no hold":
            return code == 1 and why is None and not calls
        return code == 1 and why is not None and want in why
    wrong = [c[0] for c in cases if not right(c, run(c))]
    lines = ["  hold after the checks: %d of %d made-up passes come out as "
             "they should%s" % (len(cases) - len(wrong), len(cases),
                                "" if not wrong else " -- WRONG: %s"
                                % "; ".join(wrong))]

    def every_row(results):
        wanted = []
        for r in results:
            if r[0] == "FAIL":
                for t in (r[4] or "").splitlines():
                    if gmr.BODY_FAULT in t:
                        slug, _s, why = t.strip()[len(gmr.BODY_FAULT):].partition(": ")
                        wanted.append((slug, r[1], why))
        return wanted, []
    caught = not right(cases[3], run(cases[3], reader=every_row))
    lines.append("  hold after the checks, planted fault (every failed row "
                 "taken as holdable): %s" % ("caught" if caught else "NOT CAUGHT"))
    return (not wrong) + caught, 2, lines


# L-558: a made-up website list for not_yet_fixtures: the Sun and Io,
# each with a drawer row.
NOT_YET_LIST = """{
  "objects": [
    { "slug": "sun", "name": "Sun", "horizons_id": "10", "id_type": "majorbody" },
    { "slug": "io", "name": "Io", "horizons_id": "501", "id_type": "majorbody" }
  ],
  "rooms": {"solar-system": {"drawer": {"rows": [{"slug": "sun"}, {"slug": "io"}]}}}
}
"""


def not_yet_fixtures():
    """L-558: the Objects mirror run whole, as the night runs it (--write),
    on a made-up list and export, with two planted faults. A key the list
    does not hold (metis) must be named in the title and let the night go
    on (exit 0); a drawer row whose slug has no key in the export (Io's,
    with Io taken out of the export) must still be refused, red, as
    before (exit 1)."""
    import contextlib
    import io
    import tempfile
    mo = _mirror()

    def body(name, hid):
        return {"name": name, "horizons_id": hid, "id_type": "majorbody",
                "description": None, "info_url": None}

    def run_mirror(objects):
        export = {"schema": 2, "objects": objects}
        with tempfile.TemporaryDirectory() as tmp:
            os.makedirs(os.path.join(tmp, "data"))
            with open(os.path.join(tmp, mo.CONFIG), "w", encoding="utf-8",
                      newline="") as f:
                f.write(NOT_YET_LIST)
            with open(os.path.join(tmp, mo.EXPORT), "w", encoding="utf-8") as f:
                json.dump(export, f)
            out = io.StringIO()
            with contextlib.redirect_stdout(out):
                code = mo.run(tmp, True)
            names, err = not_yet_on_website(tmp)
        return code, out.getvalue(), names, err

    lines = []
    passed = total = 0
    sun, io_ = body("Sun", "10"), body("Io", "501")
    # Planted fault 1: a key the list does not hold.
    code, out, names, err = run_mirror({"sun": sun, "io": io_,
                                        "metis": body("Metis", "516")})
    title = held_title([], [], False, names)
    want = "NOT YET ON THE WEBSITE (1): metis -- "
    ok = (code == 0 and not err and names == ["metis"] and title == want
          and "NOT YET ON THE WEBSITE (1): metis" in out
          and mo.NOT_YET_SENTENCE in out and "REFUSED" not in out)
    total += 1
    passed += ok
    lines.append("  not yet on the website, planted fault (a key the list "
                 "does not hold): %s"
                 % ("named in the title, %r, and the night goes on (mirror "
                    "exit 0)" % title if ok else
                    "NOT RIGHT -- mirror exit %r, names %r, title %r, %s"
                    % (code, names, title, err or "read")))
    # Planted fault 2: a drawer row whose slug has no key in the export.
    code, out, names, err = run_mirror({"sun": sun})
    ok = (code == 1 and "io: a row of the %s room" % mo.ROOM in out
          and "OBJECTS MIRROR: FAIL" in out)
    total += 1
    passed += ok
    lines.append("  not yet on the website, planted fault (a drawer row with "
                 "no key in the export): %s"
                 % ("refused, red as before (mirror exit 1)" if ok else
                    "NOT CAUGHT -- mirror exit %r" % code))
    return passed, total, lines


def check():
    print("Daily Run steps, from %s:" % ROOT)
    missing = 0
    for n, (label, script, _args) in enumerate(STEPS, 1):
        found = os.path.exists(os.path.join(ROOT, script))
        print("  %d. %-34s %s  %s" % (n, label, script, "found" if found else "MISSING"))
        if not found:
            missing += 1
    passed, total, lines = pull_match_fixtures()
    for line in lines:
        print(line)
    # L-485: the night form's runner-side pull match and its gate, each
    # on made-up cases with planted faults; and its allow-list readable.
    night_passed, night_total = 0, 0
    for fixtures in (remote_match_fixtures, pulled_held_fixtures,
                     night_gate_fixtures, held_fixtures,
                     not_yet_fixtures):
        p_, t_, lines = fixtures()
        night_passed += p_
        night_total += t_
        for line in lines:
            print(line)
    try:
        files, folders = night_allow_list(ROOT)
        print("  night allow-list: %d files and %s"
              % (len(files), ", ".join(f + " (whole)" for f in folders)))
    except Exception as exc:          # a check must say it could not look
        print("  night allow-list: could not be read (%s)" % exc)
        night_total += 1
    # L-525: the served cache's holds, read as the commit step reads them.
    # An index that cannot be read fails, never "nothing held".
    held, ended, err = served_holds(ROOT)
    night_total += 1
    if err:
        print("  served holds: %s" % err)
    else:
        night_passed += 1
        print("  served holds: %s" % ("; ".join(held_lines(held, ended))
                                      or "none held"))
    # L-567: the bodies over the limit at one orbit an hour, read from the
    # served index as the commit step reads them.
    ceiling, cerr = served_ceiling(ROOT)
    night_total += 1
    if cerr:
        print("  over the limit at an orbit an hour: %s" % cerr)
    else:
        night_passed += 1
        print("  over the limit at an orbit an hour: %s"
              % (", ".join(x["name"] for x in ceiling) or "none"))
    # L-558: the bodies not yet on the website, read from the list and the
    # export as the commit step reads them. A file that cannot be read
    # fails, never "every body held".
    not_yet, nerr = not_yet_on_website(ROOT)
    night_total += 1
    if nerr:
        print("  not yet on the website: %s" % nerr)
    else:
        night_passed += 1
        print("  not yet on the website: %s"
              % (_mirror().not_yet_line(not_yet) or "none; the list holds "
                 "every body the export names"))
    passed += night_passed
    total += night_total
    if missing:
        print("=== DAILY RUN: %d of %d step scripts MISSING" % (missing, len(STEPS)))
        return 1
    if passed != total:
        print("=== DAILY RUN: all %d step scripts found, but the pull-match "
              "and night checks FAILED %d of %d fixture checks (L-461, L-485, "
              "L-525, L-558)" % (len(STEPS), total - passed, total))
        return 1
    print("=== DAILY RUN: all %d step scripts found; the pull-match and night "
          "checks passed %d of %d fixture checks (L-461, L-485, L-525, L-558)"
          % (len(STEPS), passed, total))
    return 0


def run_step(n, label, script, args):
    print("")
    print(LINE)
    print("  DAILY RUN step %d of %d: %s" % (n, len(STEPS), label))
    print(LINE)
    try:
        code = subprocess.call([sys.executable, script] + list(args), cwd=ROOT)
    except OSError as exc:
        print("Could not start %s: %s" % (script, exc))
        return "could not start"
    return "ok" if code == 0 else "reported a problem (exit %d)" % code


def notes_removed_of(line):
    """L-554: the names in the mirror's NOTES REMOVED line, or None when
    the line is not that line."""
    words = _mirror().NOTES_REMOVED_WORDS + " ("
    if not line.startswith(words) or ": " not in line:
        return None
    return [s.strip() for s in line.split(": ", 1)[1].split(",") if s.strip()]


def run_pulls(n, label, script, args):
    """Step 2, the pulls. Its output is shown as it arrives and also
    read, so the summary can quote the line naming any pull that
    failed. Returns (result, that line or None, removed): removed, the
    notes the Objects mirror removed (L-554), a list, empty for none."""
    print("")
    print(LINE)
    print("  DAILY RUN step %d of %d: %s" % (n, len(STEPS), label))
    print(LINE)
    sys.stdout.flush()
    named = None
    removed = []
    try:
        process = subprocess.Popen(
            [sys.executable, "-u", script] + list(args), cwd=ROOT,
            stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        for raw in process.stdout:
            line = raw.decode("utf-8", "replace").rstrip("\r\n")
            print(line)
            if line.startswith(PULLS_LINE):
                named = line[len(PULLS_LINE):].strip()
            # L-554: --pull's summary prints the Objects mirror's own line
            # as the mirror wrote it (gallery_maintenance_run's
            # summarize_pulls).
            got = notes_removed_of(line.strip())
            if got:
                removed.extend(got)
        code = process.wait()
    except OSError as exc:
        print("Could not start %s: %s" % (script, exc))
        return "could not start", None, removed
    if code == 0:
        return "ok", named, removed
    return "reported a problem (exit %d)" % code, named, removed


def _run_record_names(folder):
    """The run records (*.json) in a folder, sorted, or None if the
    folder is not there."""
    if not os.path.isdir(folder):
        return None
    return sorted(name for name in os.listdir(folder)
                  if name.endswith(".json"))


def compare_run_records(new_dir, old_dir):
    """L-449: compare the new cache's run records (new_dir) with the
    replaced cache's (old_dir, in data/solar-system.prev).

    Returns a dict. "status" is "ok", "lost" or "cannot". "lost" names
    each record in the old folder and not the new; "added" each in the
    new and not the old (tonight's). A missing folder, or an old folder
    holding no records, is "cannot", with the reason: the check says it
    could not look, and never passes on nothing."""
    old = _run_record_names(old_dir)
    new = _run_record_names(new_dir)
    result = {"status": "cannot", "lost": [], "added": [],
              "old_count": len(old) if old is not None else None,
              "new_count": len(new) if new is not None else None,
              "old_dir": old_dir, "new_dir": new_dir, "reason": None}
    if old is None:
        result["reason"] = ("the replaced cache's records folder is not "
                            "there: %s" % old_dir)
    elif not old:
        result["reason"] = ("the replaced cache's records folder holds no "
                            "records: %s" % old_dir)
    elif new is None:
        result["reason"] = ("the new cache's records folder is not there: "
                            "%s" % new_dir)
    else:
        result["lost"] = sorted(set(old) - set(new))
        result["added"] = sorted(set(new) - set(old))
        result["status"] = "lost" if result["lost"] else "ok"
    return result


def report_run_records(r):
    """The lines the Daily Run prints for the records check: what it
    compared, and on a loss each lost record with its copy's path."""
    if r["status"] == "cannot":
        return ["Run records: could not compare -- %s." % r["reason"]]
    carried = r["old_count"] - len(r["lost"])
    if r["added"]:
        new_part = "plus tonight's: %s" % ", ".join(r["added"])
    else:
        new_part = "and no new record"
    head = ("Run records: carried %d of %d, %s."
            % (carried, r["old_count"], new_part))
    lines = [head,
             "  compared %s" % r["new_dir"],
             "  with     %s" % r["old_dir"]]
    if r["status"] == "lost":
        lines.append("  LOST %d record%s, in the replaced cache and not the "
                     "new one:" % (len(r["lost"]),
                                   "" if len(r["lost"]) == 1 else "s"))
        for name in r["lost"]:
            lines.append("    %s" % os.path.join(r["old_dir"], name))
    return lines


def records_result(r):
    """(the summary's words, whether the Daily Run stops) for a
    comparison. Only a loss stops it. "Could not compare" is reported as
    a problem but does not stop: it is what a failed or rolled-back
    build leaves, and the builder's own report says why."""
    if r["status"] == "lost":
        return ("LOST %d of %d: stopped" % (len(r["lost"]), r["old_count"]),
                True)
    if r["status"] == "cannot":
        return ("could not compare (scroll up)", False)
    return ("ok: carried %d of %d, plus %d new"
            % (r["old_count"], r["old_count"], len(r["added"])), False)


# ============================================================
# THE NIGHT (L-485, the website's nightly run, on GitHub's computers)
# ============================================================
# The same Daily Run, without a keyboard, ending in one gate. Run by
# .github/workflows/nightly.yml as "python daily_run.py --night"; the
# workflow commits, after the gate, and only then (R1). Nothing here
# commits or pushes.

NIGHT_RECORD = os.path.join("data", "nightly_run_record.json")
SERVED_DIR = "data/solar-system/"
ORRERY_REMOTE = "https://github.com/tonylquintanilla/palomas_orrery"
GUEST_BOOK_SKIP = ("needs Tony's answers; his morning's (Tony's ruling of "
                   "Oct 31, 2026, 10:20)")
NIGHT_LINE = "NIGHT RUN:"


def _slash(path):
    return path.replace(os.sep, "/")


def utc_stamp(when):
    """The builder's run-id form, 20261031T140937Z, for comparing."""
    return when.strftime("%Y%m%dT%H%M%SZ")


def remote_head(url=ORRERY_REMOTE):
    """(sha, None) for the orrery's newest commit on GitHub, read live
    with git ls-remote, the read the coordinating session makes; or
    (None, why)."""
    try:
        done = subprocess.run(["git", "ls-remote", url, "HEAD"],
                              stdout=subprocess.PIPE,
                              stderr=subprocess.STDOUT, timeout=60)
    except (OSError, subprocess.TimeoutExpired) as exc:
        return None, "git ls-remote %s HEAD could not run (%s)" % (url, exc)
    text = done.stdout.decode("utf-8", "replace").strip()
    bits = text.split()
    if done.returncode != 0 or not bits or len(bits[0]) != 40:
        return None, "git ls-remote %s HEAD answered %r" % (url, text[:120])
    return bits[0], None


def pull_matches_remote(root, head=remote_head):
    """L-461, the runner form (L-485). On GitHub's computer there is no
    orrery folder beside the website, so the same question is asked of
    the only copy a runner can see: the three pulled commits must agree
    with each other AND with the orrery's GitHub copy, read live.
    {"status": "ok" | "differ" | "cannot", "remote", "pulled", "lines"}."""
    pulled = pulled_shas(root)
    missing = [_slash(rel) for rel, sha in pulled.items() if not sha]
    if missing:
        return {"status": "cannot", "remote": None, "pulled": pulled,
                "lines": ["Pull matches push (runner form): no pulled commit "
                          "recorded in " + ", ".join(missing) + "."]}
    remote, why = head()
    if remote is None:
        return {"status": "cannot", "remote": None, "pulled": pulled,
                "lines": ["Pull matches push (runner form): could not read "
                          "the orrery's GitHub copy: %s." % why]}
    if sorted(set(pulled.values())) == [remote]:
        return {"status": "ok", "remote": remote, "pulled": pulled,
                "lines": ["Pull matches push (runner form): the three pulls "
                          "fetched the orrery at %s, its GitHub copy's newest "
                          "commit, read live." % remote[:8]]}
    return {"status": "differ", "remote": remote, "pulled": pulled,
            "lines": ["Pull matches push (runner form): NO. The pulls "
                      "fetched " + ", ".join(
                          "%s %s" % (_slash(rel), sha[:8])
                          for rel, sha in sorted(pulled.items())) + ";",
                      "  the orrery's GitHub copy is at %s. It was pushed "
                      "during the pulls; the night stops, and tomorrow's "
                      "run reads the new commit." % remote[:8]]}


def remote_match_fixtures():
    """(passed, total, lines): the runner form on made-up pulls. Five
    cases -- all three agree with GitHub, the pulls disagree among
    themselves, they agree and GitHub is newer, GitHub cannot be read, a
    pull with no recorded commit -- then two planted faults (a
    comparison that always matches; one that never asks GitHub) that
    must fail a case."""
    import shutil
    import tempfile
    a, b = "a" * 40, "b" * 40

    def case(remote, pulls, fn=None):
        tmp = tempfile.mkdtemp(prefix="remote_match_")
        try:
            os.makedirs(os.path.join(tmp, "data", "drawings"))
            for rel, sha in zip(PULLED_SHAS, pulls):
                if sha:
                    with open(os.path.join(tmp, rel), "w") as f:
                        f.write(sha + "\n")
            head = (lambda: (remote, None)) if remote else \
                (lambda: (None, "planted: no answer"))
            return (fn or pull_matches_remote)(tmp, head)["status"]
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def run(fn=None):
        return [case(a, [a, a, a], fn) == "ok",
                case(a, [a, b, a], fn) == "differ",
                case(b, [a, a, a], fn) == "differ",
                case(None, [a, a, a], fn) == "cannot",
                case(a, [a, a, None], fn) == "cannot"]

    got = run()
    always = lambda root, head: {"status": "ok"}

    def never_asks(root, head):
        pulled = pulled_shas(root)
        if not all(pulled.values()):
            return {"status": "cannot"}
        return {"status": "ok" if len(set(pulled.values())) == 1
                else "differ"}
    caught = [not all(run(always)), not all(run(never_asks))]
    lines = ["  runner-form pull-match fixtures: %d of %d cases right; "
             "planted faults caught %d of 2" % (sum(got), len(got), sum(caught))]
    return sum(got) + sum(caught), len(got) + 2, lines


def pulled_bytes(root):
    """{file: its SHA-256, or None where it cannot be read}: the two
    exports and every drawing, as they stand. Taken before the builder
    runs, so it is what the build read."""
    names = [_slash(rel) for rel in PULLED_EXPORTS]
    try:
        names += ["%s/%s" % (_slash(PULLED_DRAWINGS), name) for name in
                  sorted(os.listdir(os.path.join(root, PULLED_DRAWINGS)))
                  if name.endswith(".json")]
    except OSError:
        names.append(_slash(PULLED_DRAWINGS))
    out = {}
    for name in names:
        try:
            with open(os.path.join(root, name), "rb") as f:
                out[name] = hashlib.sha256(f.read()).hexdigest()
        except OSError:
            out[name] = None
    return out


def pulled_held(root, built, built_sha):
    """L-485 (Tony, 2026-12-28): whether what was pulled is still what the
    build read, by its bytes and not by the commit's name. built:
    pulled_bytes() from before the builder; built_sha: the commit those
    pulls read. {"held": bool, "sha": the commit the last pull read,
    "moved": bool, "line": what to print, "why": the reason when not held}."""
    shas = pulled_shas(root)
    after = pulled_bytes(root)
    changed = []
    for name in sorted(set(built) | set(after)):
        a, b = built.get(name), after.get(name)
        if a is None or b is None:
            changed.append("%s (%s)" % (name, "new" if name not in built else
                                        "gone" if name not in after else
                                        "could not be read"))
        elif a != b:
            changed.append(name)
    missing = [_slash(rel) for rel, sha in shas.items() if not sha]
    sha = shas[PULLED_SHAS[-1]]         # the last to run, so the newest
    moved = any(s != built_sha for s in shas.values())
    out = {"held": False, "sha": sha, "moved": moved, "line": "", "why": None}
    if missing:
        out["why"] = ("no pulled orrery commit is recorded after the build in "
                      + ", ".join(missing))
    elif changed:
        out["why"] = ("%s, and the build read an older copy of: %s"
                      % ("the pulled orrery commit moved after the build "
                         "(%s to %s)" % (built_sha[:8], sha[:8]) if moved else
                         "what was pulled changed after the build",
                         ", ".join(changed)))
    else:
        out["held"] = True
    out["line"] = ("After the build: NO, " + out["why"] + "." if out["why"] else
                   "After the build: the orrery moved from %s to %s, and "
                   "nothing the website serves changed: %d pulled files are "
                   "byte for byte what the build read."
                   % (built_sha[:8], sha[:8], len(after)) if moved else
                   "After the build: the orrery is still at %s, and the %d "
                   "pulled files are what the build read."
                   % (built_sha[:8], len(after)))
    return out


def pulled_held_fixtures():
    """(passed, total, lines): made-up nights, each its pulled files before
    and after the build, judged through pulled_held and the night's gate:
    three that must be clean, six that must be red naming the file. Then
    three planted faults, each of which must fail a case: the bytes not
    compared, which lets a changed file through; the drawings left out;
    the commit's name alone, as until December 28, 2026."""
    import shutil
    import tempfile
    a, b, c = "a" * 40, "b" * 40, "c" * 40
    con, obj = (_slash(rel) for rel in PULLED_EXPORTS)
    draw = "data/drawings/main_belt.json"
    other = "data/drawings/hills_cloud.json"
    cases = [
        # what, the commits after, the files changed after, moved, the red
        ("nothing moved", [a, a, a], {}, False, None),
        ("a push that changed no file", [b, b, b], {}, True, None),
        ("two pushes, no file", [b, b, c], {}, True, None),
        ("the constants export", [b, b, b], {con: b"new"}, True, con),
        ("the objects export", [b, b, b], {obj: b"new"}, True, obj),
        ("a drawing", [b, b, b], {draw: b"new"}, True, draw),
        ("a drawing gone", [b, b, b], {draw: None}, True, draw + " (gone)"),
        ("a drawing added", [b, b, b], {other: b"x"}, True, other + " (new)"),
        ("no commit recorded", [b, None, b], {}, True, "objects_export.sha"),
    ]

    def put(tmp, name, data):
        path = os.path.join(tmp, name)
        if data is None:
            os.remove(path)
            return
        with open(path, "wb") as f:
            f.write(data)

    def right(case, judge):
        _what, shas, after, moved, red = case
        tmp = tempfile.mkdtemp(prefix="pulled_held_")
        try:
            os.makedirs(os.path.join(tmp, "data", "drawings"))
            for name in (con, obj, draw):
                put(tmp, name, b"as built")
            built = pulled_bytes(tmp)
            for name, data in after.items():
                put(tmp, name, data)
            for rel, sha in zip(PULLED_SHAS, shas):
                if sha:
                    put(tmp, rel, sha.encode("ascii"))
            got = judge(tmp, built, a)
            reasons = night_gate(
                {"pulls_ok": True, "match": "ok", "held": got["held"],
                 "held_why": got["why"], "builder_exit": 0, "swap_ok": True,
                 "records": "ok", "checks_code": 0, "unreachable": []},
                [], ([], []), None)
            if red is not None:
                return len(reasons) == 1 and red in reasons[0]
            return (not reasons and got["moved"] is moved
                    and got["sha"] == shas[-1]
                    and ("nothing the website serves changed"
                         in got["line"]) is moved)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    def blind(root, built, sha):
        return pulled_held(root, pulled_bytes(root), sha)

    def no_drawings(root, built, sha):
        now = pulled_bytes(root)
        return pulled_held(root, {k: v for k, v in list(built.items())
                                  + list(now.items())
                                  if k in now and (k not in built
                                                   or k in (con, obj)
                                                   or now[k] == v)}, sha)

    def by_name(root, built, sha):
        got = pulled_held(root, built, sha)
        return dict(got, held=got["held"] and not got["moved"])

    got = [right(case, pulled_held) for case in cases]
    faults = [("the bytes not compared", blind),
              ("the drawings left out", no_drawings),
              ("the commit's name alone", by_name)]
    caught = [not all(right(case, fault) for case in cases)
              for _what, fault in faults]
    lines = ["  what was pulled, after the build: %d of %d made-up nights "
             "judged right%s; planted faults caught %d of %d (%s)"
             % (sum(got), len(got),
                "" if all(got) else " (WRONG: %s)" % ", ".join(
                    case[0] for case, ok in zip(cases, got) if not ok),
                sum(caught), len(faults),
                "; ".join(what for what, _f in faults))]
    return sum(got) + sum(caught), len(got) + len(faults), lines


def swap_log_rows(root):
    """Every readable line of the swap log, oldest first."""
    rows = []
    path = os.path.join(root, SWAP_LOG)
    if not os.path.exists(path):
        return rows
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except ValueError:
                continue
    return rows


def this_runs_swap(before_ids, started, rows):
    """(ok, last line, why). Read back off the disk: the swap log's last
    line must be a run that was not there before tonight's build, begun
    after the night started, with outcome ok. A build that did not reach
    the swap is not a build."""
    if not rows:
        return False, None, "the swap log holds no line"
    last = rows[-1]
    rid = str(last.get("run_id") or "")
    if not rid or rid in before_ids or rid < started:
        return False, last, ("the swap log's last line is run %s, not "
                             "tonight's: the build did not reach its swap"
                             % (rid or "with no id"))
    if last.get("outcome") != "ok":
        return False, last, ("tonight's swap, run %s, ended %r, not ok"
                             % (rid, last.get("outcome")))
    return True, last, None


def git_changes(root):
    """([(kind, path)], None) for what git sees changed or new, kind
    "added", "modified" or "deleted", paths with forward slashes; or
    (None, why)."""
    try:
        done = subprocess.run(
            ["git", "status", "--porcelain=v1", "-z", "--untracked-files=all"],
            cwd=root, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            timeout=120)
    except (OSError, subprocess.TimeoutExpired) as exc:
        return None, "git status could not run (%s)" % exc
    if done.returncode != 0:
        return None, "git status failed: %s" % done.stderr.decode(
            "utf-8", "replace").strip()[:200]
    parts = done.stdout.decode("utf-8", "replace").split("\0")
    out, i = [], 0
    while i < len(parts):
        entry = parts[i]
        i += 1
        if len(entry) < 4:
            continue
        xy, path = entry[:2], entry[3:]
        if "R" in xy or "C" in xy:
            orig = parts[i] if i < len(parts) else ""
            i += 1
            if "R" in xy and orig:
                out.append(("deleted", orig))
            out.append(("added", path))
        elif xy == "??":
            out.append(("added", path))
        elif "D" in xy:
            out.append(("deleted", path))
        else:
            out.append(("modified", path))
    return out, None


def night_allow_list(root):
    """(files, folders): what the night's commit may touch, read from the
    tools' declared outputs (one home). The five pull-and-mirror rows'
    outputs from the maintenance run's GENERATORS; the drawings the
    drawings pull itself would fetch (its own list, named_drawings, read
    from the config: the row's declared list names only three); the
    swap log; the night's record; and the whole served cache, deletions
    included, under the deletions-only guard of the gate. Never
    data/guestbook.json, never a page, a script, a card or MODULE_ATLAS.md."""
    import gallery_maintenance_run as gmr
    tools = os.path.join(root, "tools")
    if tools not in sys.path:
        sys.path.insert(0, tools)
    import pull_drawings
    files = set()
    for label, _argv, _cwd, outputs in gmr.GENERATORS:
        if label in gmr.PULL_ROWS:
            files.update(outputs)
    with open(os.path.join(root, pull_drawings.CONFIG), "r",
              encoding="utf-8") as f:
        names = pull_drawings.named_drawings(json.load(f))
    files.update("data/drawings/%s.json" % name for name in names)
    files.add(_slash(pull_drawings.SHA_FILE))
    files.update([_slash(SWAP_LOG), _slash(NIGHT_RECORD)])
    return sorted(files), [SERVED_DIR]


def _allowed(path, allow):
    files, folders = allow
    return path in files or any(path.startswith(f) for f in folders)


def _is_ascii(data):
    return data is not None and all(byte < 128 for byte in data)


def night_gate(facts, changes, allow, read):
    """The night's gate (R1). Returns the reasons the night is red, each
    named; an empty list is a clean night. facts: pulls_ok, match (the
    runner form's status), held and held_why (pulled_held: what was pulled
    is what the build read), builder_exit, swap_ok and swap_why, records ("ok", "lost",
    "cannot"), checks_code (the night pass's exit), unreachable (labels),
    git_why. changes: git_changes()'s list, or None. allow:
    night_allow_list()'s pair. read(path) -> bytes or None."""
    reasons = []
    if not facts.get("pulls_ok"):
        reasons.append("a pull from the orrery failed")
    elif facts.get("match") != "ok":
        reasons.append("the pull does not match the orrery's GitHub copy "
                       "(%s)" % facts.get("match"))
    elif facts.get("held") is not True:
        reasons.append(facts.get("held_why")
                       or "it is not known whether what was pulled moved "
                          "after the build")
    if facts.get("builder_exit") != 0:
        reasons.append("the cache builder exited %s"
                       % facts.get("builder_exit"))
    if not facts.get("swap_ok"):
        reasons.append(facts.get("swap_why")
                       or "tonight's swap is not in the swap log")
    if facts.get("records") != "ok":
        reasons.append("the run records were not carried (%s)"
                       % facts.get("records"))
    if facts.get("checks_code") != 0:
        reasons.append("the maintenance run's night pass failed (a gating "
                       "checker or a generator; scroll up)")
    if facts.get("unreachable"):
        reasons.append("UNREACHABLE on this computer, a setup fault: "
                       + ", ".join(facts["unreachable"]))
    if changes is None:
        reasons.append("git could not list the changes (%s)"
                       % facts.get("git_why"))
        return reasons
    outside = sorted(p for _k, p in changes if not _allowed(p, allow))
    if outside:
        reasons.append("changed outside the allow-list: " + ", ".join(outside))
    bad = sorted(p for k, p in changes
                 if k != "deleted" and _allowed(p, allow)
                 and not _is_ascii(read(p)))
    if bad:
        reasons.append("a non-ASCII byte (or an unreadable file) in: "
                       + ", ".join(bad))
    served = [k for k, p in changes if p.startswith(SERVED_DIR)]
    if served and all(k == "deleted" for k in served):
        reasons.append("the change under %s is deletions only (%d files): a "
                       "half-swapped cache, the Aug 10 commit, never "
                       "committed" % (SERVED_DIR, len(served)))
    return reasons


def night_gate_fixtures():
    """(passed, total, lines): the gate on made-up nights. A clean night
    and fifteen red ones, each of which must name its reason; then three
    planted faults (an allow-list that admits every path, deletions
    unseen, UNREACHABLE dropped), each of which must fail a case."""
    allow = (["data/objects_config.json", "data/cache_swap_log.jsonl",
              "data/nightly_run_record.json"], [SERVED_DIR])
    clean = {"pulls_ok": True, "match": "ok", "held": True,
             "builder_exit": 0, "swap_ok": True, "records": "ok",
             "checks_code": 0, "unreachable": []}
    base = [("modified", "data/solar-system/coverage_index.json"),
            ("deleted", "data/solar-system/positions/old.json"),
            ("modified", "data/objects_config.json")]

    def read(path):
        return b"\xc3\xa9" if path.endswith("accent.json") else b"plain"
    cases = [
        ("a clean night", clean, base, None),
        ("a pull failed", dict(clean, pulls_ok=False), base, "pull from"),
        ("the pull differs", dict(clean, match="differ"), base, "does not match"),
        ("a pulled file moved", dict(clean, held=False, held_why="moved after "
                                     "the build: planted.json"),
         base, "planted.json"),
        ("held not known", dict(clean, held=None), base, "not known whether"),
        ("the builder failed", dict(clean, builder_exit=1), base, "builder exited"),
        ("no swap tonight", dict(clean, swap_ok=False, swap_why="not tonight's"),
         base, "not tonight's"),
        ("records lost", dict(clean, records="lost"), base, "run records"),
        ("records not compared", dict(clean, records="cannot"), base, "run records"),
        ("a checker failed", dict(clean, checks_code=1), base, "night pass failed"),
        ("node missing", dict(clean, unreachable=["Typed facts"]), base, "UNREACHABLE"),
        ("a page changed", clean, base + [("modified", "index.html")], "outside the allow-list"),
        ("the guest book changed", clean, base + [("modified", "data/guestbook.json")],
         "outside the allow-list"),
        ("a non-ASCII file", clean, base + [("added", "data/solar-system/accent.json")],
         "non-ASCII"),
        ("deletions only", clean, [("deleted", "data/solar-system/a.json"),
                                   ("deleted", "data/solar-system/b.json")], "deletions only"),
        ("git unreadable", dict(clean, git_why="planted"), None, "git could not"),
    ]

    def run(gate):
        right = []
        for _label, facts, changes, want in cases:
            reasons = gate(facts, changes, allow, read)
            right.append(not reasons if want is None
                         else any(want in r for r in reasons))
        return right

    got = run(night_gate)
    faults = [
        lambda f, c, a, r: night_gate(f, c, ([], [""]), r),
        lambda f, c, a, r: night_gate(
            f, None if c is None else [x for x in c if x[0] != "deleted"], a, r),
        lambda f, c, a, r: night_gate(dict(f, unreachable=[]), c, a, r),
    ]
    caught = [not all(run(fault)) for fault in faults]
    lines = ["  night gate fixtures: %d of %d nights judged right; planted "
             "faults caught %d of %d" % (sum(got), len(got), sum(caught),
                                         len(faults))]
    return sum(got) + sum(caught), len(got) + len(faults), lines


def write_night_record(root, body):
    """The last clean night, ASCII and LF (json's ensure_ascii)."""
    if os.environ.get("GITHUB_RUN_ID"):
        body["run_log"] = "%s/%s/actions/runs/%s" % (
            os.environ.get("GITHUB_SERVER_URL", "https://github.com"),
            os.environ.get("GITHUB_REPOSITORY", ""),
            os.environ["GITHUB_RUN_ID"])
    else:
        body["run_log"] = None
    text = json.dumps(body, indent=2, ensure_ascii=True) + "\n"
    with open(os.path.join(root, NIGHT_RECORD), "w", encoding="ascii",
              newline="") as f:
        f.write(text)


def night_red(reasons, steps, started):
    print("")
    print(LINE)
    print("  THE NIGHT -- summary")
    print(LINE)
    for label, said, seconds in steps:
        print("  %-30s %-36s %7.1fs" % (label, said, seconds))
    print("")
    print("  Nothing is to be committed: the site keeps serving the previous")
    print("  cache, and tomorrow's run tries again. This log is the record.")
    print(LINE)
    total = (datetime.datetime.now(datetime.timezone.utc) - started).total_seconds()
    print("%s RED -- %s (%.0f seconds)" % (NIGHT_LINE, "; ".join(reasons), total))
    return 1


def _builder():
    """L-525: the cache builder (tools/gallery_cache_builder.py), the one
    home of a hold, for the hold after the checks."""
    tools = os.path.join(ROOT, "tools")
    if tools not in sys.path:
        sys.path.insert(0, tools)
    import gallery_cache_builder
    return gallery_cache_builder


def hold_and_again(gmr, mrows, skipped, steps, hold=None, again=None):
    """L-525: after a red night pass, (code, rows, skipped, why). When every
    red row is one gmr.HOLDABLE_ROWS names and each printed its bodies on
    BODY FAULT lines, those bodies are held at the cache the swap replaced
    (the builder's hold_after_checks) and the whole pass runs again: its
    result is returned, why None when it is green. Anything else is
    returned as it came, why None, for the gate to turn red as before;
    why says what went wrong when the hold was refused or the pass is
    still red after it. hold and again stand in for the builder's hold and
    the pass in the fixtures (hold_fixtures)."""
    wanted, red = gmr.body_faults(mrows)
    print("")
    print(LINE)
    print("  DAILY RUN step 4b: a hold after the checks (L-525)")
    print(LINE)
    if red or not wanted:
        print("  No hold: %s." % ("; ".join(red) if red else
                                 "no red row named a body"))
        print("  The night is red, as before.")
        return 1, mrows, skipped, None
    for slug, row, line in wanted:
        print("  BODY FAULT in %s -- %s: %s" % (row, slug, line))
    if hold is None:
        hold = lambda w: _builder().hold_after_checks(
            os.path.join(ROOT, "data", "solar-system"),
            os.path.join(ROOT, "data", "solar-system.prev"), w)
    if again is None:
        again = lambda: gmr.night_pass(ROOT)
    held, refused = hold(wanted)
    names = ", ".join("%s (%s)" % (h["name"], h.get("check")) for h in held)
    steps.append(("Hold after the checks",
                  ("held %s" % names) if held else "refused", 0.0))
    if refused:
        for line in refused:
            print("  NOT HELD: %s" % line)
        return 1, mrows, skipped, ("a check failed on %s, and the hold was "
                                   "refused: %s" % (
                                       ", ".join(sorted(set(w[0] for w in wanted))),
                                       "; ".join(refused)))
    print("  Held: %s. The night pass runs again." % names)
    t0 = time.time()
    code, rows, skipped = again()
    steps.append(("Night pass, after the hold", "exit %s" % code,
                  time.time() - t0))
    if code != 0:
        return code, rows, skipped, ("the night pass is still red after "
                                     "holding %s" % names)
    return code, rows, skipped, None


def night_main():
    started = datetime.datetime.now(datetime.timezone.utc)
    stamp = utc_stamp(started)
    print(LINE)
    print("  DAILY RUN, THE NIGHT FORM -- %s UTC" % started.strftime("%Y-%m-%d %H:%M"))
    print("  root: %s" % ROOT)
    print("  where: %s" % ("GitHub Actions" if os.environ.get("GITHUB_ACTIONS")
                           else "a local run"))
    print(LINE)
    if check() != 0:
        return night_red(["the Daily Run's own check failed"], [], started)
    steps = []
    asked = ("with the run's GITHUB_TOKEN" if os.environ.get("GITHUB_TOKEN")
             else "without signing in")

    # 1. The guest book: skipped, by name (Tony's ruling of Oct 31, 2026,
    # 10:20). Nothing is read from Google, so no address, secret or
    # sign-in exists on the runner.
    print("")
    print("  SKIP  step 1, Guest book updater: %s." % GUEST_BOOK_SKIP)
    steps.append(("Guest book updater", "skipped: his morning's", 0.0))

    # 2. The pulls, as by day, then the runner form of pull matches push.
    print("")
    print("The pulls ask GitHub's interface %s." % asked)
    t0 = time.time()
    pulled, named, removed = run_pulls(2, *STEPS[PULLS_STEP])
    steps.append(("Pulls from the orrery", pulled + (
        "; " + _mirror().notes_removed_line(removed) if removed else ""),
        time.time() - t0))
    if pulled != "ok":
        return night_red(["a pull from the orrery failed: %s"
                          % (named or "scroll up")], steps, started)
    match = pull_matches_remote(ROOT)
    print("")
    for line in match["lines"]:
        print(line)
    steps.append(("Pull matches push (runner)", match["status"], 0.0))
    if match["status"] != "ok":
        return night_red(["the pull does not match the orrery's GitHub copy "
                          "(%s); stopped before the builder (Tony, Oct 25: "
                          "\"stop. confirmed.\")" % match["status"]],
                         steps, started)
    built_sha = match["remote"]
    built = pulled_bytes(ROOT)          # what the build is about to read

    # 3. The builder, no flags: never --commit, which commits and pushes
    # before the checks run. The maintenance run's own per-tool limit.
    import gallery_maintenance_run as gmr
    before = set(str(r.get("run_id")) for r in swap_log_rows(ROOT))
    print("")
    print(LINE)
    print("  DAILY RUN step 3 of %d: %s (up to %d seconds)"
          % (len(STEPS), STEPS[2][0], gmr.TOOL_TIMEOUT_SECONDS))
    print(LINE)
    sys.stdout.flush()
    t0 = time.time()
    try:
        builder_exit = subprocess.call([sys.executable, STEPS[2][1]], cwd=ROOT,
                                       timeout=gmr.TOOL_TIMEOUT_SECONDS)
    except subprocess.TimeoutExpired:
        builder_exit = "timed out after %d seconds" % gmr.TOOL_TIMEOUT_SECONDS
    except OSError as exc:
        builder_exit = "could not start (%s)" % exc
    steps.append(("Cache builder", "exit %s" % builder_exit, time.time() - t0))
    swap_ok, swap_line, swap_why = this_runs_swap(before, stamp, swap_log_rows(ROOT))
    print("")
    print("Swap log, read back: %s" % (json.dumps(swap_line, sort_keys=True)
                                       if swap_line else "no line"))
    if builder_exit != 0 or not swap_ok:
        return night_red([r for r in [
            "the cache builder exited %s" % builder_exit if builder_exit != 0 else None,
            swap_why] if r], steps, started)

    # The run records (L-449). A loss, or no comparison, is red at night:
    # "could not compare" means the builder itself failed.
    records = compare_run_records(os.path.join(ROOT, LIVE_RUNS),
                                  os.path.join(ROOT, PREV_RUNS))
    print("")
    report = report_run_records(records)
    for line in report:
        print(line)
    steps.append(("Run records", records["status"], 0.0))
    if records["status"] != "ok":
        return night_red(["the run records were not carried (%s)"
                          % records["status"]], steps, started)

    # 4. The maintenance run's night pass, whole, minus the Module atlas.
    print("")
    print(LINE)
    print("  DAILY RUN step 4 of %d: the maintenance run's night pass" % len(STEPS))
    print(LINE)
    t0 = time.time()
    checks_code, mrows, skipped = gmr.night_pass(ROOT)
    steps.append(("Maintenance run, night pass", "exit %s" % checks_code,
                  time.time() - t0))
    # L-525 (hold the bad data; Tony, Dec 12, 2026, 20:22: "this was
    # intended as a general rule when single bodies failed for some reason
    # is not cause to make the entire night fail"). A pass red only on
    # bodies a check names (gmr.body_faults) holds them at the cache the
    # swap replaced, and runs again; anything else stays red, as before.
    if checks_code != 0:
        checks_code, mrows, skipped, why = hold_and_again(
            gmr, mrows, skipped, steps)
        if why:
            return night_red([why], steps, started)
    held = pulled_held(ROOT, built, built_sha)
    print("")
    print(held["line"])
    steps.append(("What was pulled, after", "as built" if held["held"] else
                  "NOT as built", 0.0))

    # The gate (R1).
    changes, git_why = git_changes(ROOT)
    allow = night_allow_list(ROOT)

    def read(path):
        try:
            with open(os.path.join(ROOT, path), "rb") as f:
                return f.read()
        except OSError:
            return None
    facts = {"pulls_ok": True, "match": "ok",
             "held": held["held"], "held_why": held["why"],
             "builder_exit": builder_exit, "swap_ok": swap_ok,
             "swap_why": swap_why, "records": records["status"],
             "checks_code": checks_code,
             "unreachable": [row[1] for row in mrows if row[6] and row[0] == "N-A"],
             "git_why": git_why}
    reasons = night_gate(facts, changes, allow, read)
    if reasons:
        return night_red(reasons, steps, started)

    finished = datetime.datetime.now(datetime.timezone.utc)
    served = [p for _k, p in (changes or []) if p.startswith(SERVED_DIR)]
    write_night_record(ROOT, {
        "_comment": ("Written by daily_run.py --night on a clean night only "
                     "(L-485), so this is the website's last clean run. A red "
                     "night writes nothing: its record is the run's log on "
                     "GitHub."),
        "schema": 1,
        "clean_run_utc": finished.isoformat(),
        "started_utc": started.isoformat(),
        "where": ("GitHub Actions" if os.environ.get("GITHUB_ACTIONS")
                  else "a local run"),
        # L-485 (Dec 28, 2026): the commit the last pull read, and the one
        # the build read; what was pulled is the same bytes at both.
        "orrery_pulled": held["sha"],
        "orrery_built_from": built_sha,
        "orrery_moved": held["line"] if held["moved"] else None,
        "pulls_asked": asked,
        "swap_log_line": swap_line,
        "run_records": report[0],
        "served_files_changed": len(served),
        "holds": held_lines(*served_holds(ROOT)[:2]),
        # L-554: the notes the Objects mirror removed tonight, by name;
        # --held-title ends with them.
        "notes_removed": removed,
        "steps": [{"step": label, "result": said, "seconds": round(sec, 1)}
                  for label, said, sec in steps],
        # L-554: the Objects mirror's row says what it removed at the
        # pulls, since its run in the night pass finds nothing left to do.
        "rows": [{"row": row[1], "kind": "checker" if row[6] else "generator",
                  "verdict": row[0], "note": row[3] + (
                      "; at the pulls tonight: %s"
                      % _mirror().notes_removed_line(removed)
                      if removed and row[1] == "Objects mirror" else ""),
                  "seconds": round(row[2], 1)} for row in mrows],
        "skipped": ([{"row": "Guest book updater", "why": GUEST_BOOK_SKIP}]
                    + [{"row": label, "why": why} for label, why in skipped]),
    })
    print("")
    print(LINE)
    print("  THE NIGHT -- summary")
    print(LINE)
    for label, said, seconds in steps:
        print("  %-30s %-36s %7.1fs" % (label, said, seconds))
    print_held()
    print("  Wrote %s. The workflow commits the allow-list, and only it."
          % _slash(NIGHT_RECORD))
    print(LINE)
    gated = [row for row in mrows if row[6] and not row[5]]
    not_run = [row[1] for row in gated if row[0] == gmr.NOT_RUN]
    print("%s CLEAN -- orrery %s pulled and matched%s, swap %s ok, run records "
          "%s, %d of %d gating checkers passed, %d served files changed, "
          "skipped by name: Guest book updater, %s (%.0f seconds)"
          % (NIGHT_LINE, built_sha[:8],
             (" (it moved to %s after the build, and nothing the website "
              "serves changed)" % held["sha"][:8]) if held["moved"] else "",
             swap_line.get("run_id"),
             report[0].replace("Run records: ", "", 1).rstrip("."),
             sum(1 for row in gated if row[0] == "PASS"), len(gated),
             len(served), ", ".join(label for label, _w in skipped)
             + ("; NOT RUN, the walks' library did not install: %s"
                % ", ".join(not_run) if not_run else ""),
             (finished - started).total_seconds()))
    return 0


def main():
    print(LINE)
    print("  DAILY RUN -- %s" % datetime.datetime.now().strftime("%A %B %d, %Y  %H:%M"))
    print("  root: %s" % ROOT)
    print(LINE)
    if check() != 0:
        print("Fix the missing script before running the Daily Run.")
        return 1

    when, outcome = last_build()
    if when is None:
        print("Last cache build: unknown (%s)." % outcome)
    else:
        now = datetime.datetime.now(datetime.timezone.utc)
        days = (now - when).days
        print("Last cache build: %s UTC, %s, %d day%s ago."
              % (when.strftime("%Y-%m-%d %H:%M"), outcome, days, "" if days == 1 else "s"))
        if days >= 2:
            print("  More than a day has been missed.")

    results = []

    # 1. The guest book.
    results.append(("Guest book updater", run_step(1, *STEPS[0])))

    # 2. The pulls, before the builder (L-446). A failed pull STOPS the
    # Daily Run here, Tony's option A of 2026-10-15: nothing is built on
    # yesterday's export. (The Horizons check was step 2 until
    # 2026-10-14, L-431 build 3; it runs in the orrery now, before the
    # export these pulls bring.)
    pulled, named, _removed = run_pulls(2, *STEPS[PULLS_STEP])
    results.append(("Pulls from the orrery", pulled))
    stopped = pulled != "ok"
    # L-461 (Tony, 2026-10-25: "stop. confirmed."): the orrery the pulls
    # brought must be the newest commit in the orrery folder, or the run
    # STOPS here, before the cache builder. No retry, no wait.
    match = None
    if not stopped:
        match = pull_matches_push(ROOT, ORRERY_FOLDER)
        print("")
        for line in match["lines"]:
            print(line)
        results.append(("Pull matches push",
                        "ok" if match["status"] == "ok" else
                        ("DIFFERS: stopped" if match["status"] == "differ"
                         else "could not compare: stopped")))
        stopped = match["status"] != "ok"

    records = None
    if stopped:
        why = ("the pulls failed" if pulled != "ok"
               else "the pull does not match the push")
        results.append(("Cache builder", "not run: " + why))
        results.append(("Maintenance run, offline", "not run: " + why))
    else:
        # 3. The cache build. No OneDrive pause since 2026-10-10 (L-216):
        # Tony, "the retry is sufficient" -- the builder retries a refused
        # rename and the swap log records any retry.
        results.append(("Cache builder", run_step(3, *STEPS[2])))

        # The run records (L-449), between the builder and the checks:
        # a record the replaced cache held and the new one does not STOPS
        # the Daily Run here, by name (Tony, 2026-10-17: stop and name).
        records = compare_run_records(os.path.join(ROOT, LIVE_RUNS),
                                      os.path.join(ROOT, PREV_RUNS))
        print("")
        for line in report_run_records(records):
            print(line)
        said, records_stop = records_result(records)
        results.append(("Run records", said))
        if records_stop:
            results.append(("Maintenance run, offline",
                            "not run: run records lost"))
        else:
            print("")
            print("The builder's next steps start with the maintenance run.")
            print("The Daily Run runs it now.")

            # 4. The offline checks. Their pull rows print "no change".
            results.append(("Maintenance run, offline",
                            run_step(4, *STEPS[3])))

    # Summary.
    print("")
    print(LINE)
    print("  DAILY RUN -- summary")
    print(LINE)
    for label, result in results:
        print("  %-28s %s" % (label, result))
    print_held()
    problems = [label for label, result in results
                if result != "skipped today"
                and not result.startswith("ok")
                and not result.startswith("not run:")]
    print("")
    if stopped and match is not None and match["status"] != "ok":
        print("  STOPPED after the pulls, before the cache builder (L-461).")
        for line in match["lines"]:
            print("  " + line)
        if match["status"] == "differ":
            print("  The two likely causes:")
            print("    - the orrery's work is committed but not pushed, or")
            print("    - you pushed a moment ago and GitHub has not finished")
            print("      serving it.")
            print("  NEXT:")
            print("    1. In GitHub Desktop, open the orrery and push it (or, if")
            print("       it shows the push just went, wait a minute).")
            print("    2. Run the Daily Run again.")
        else:
            print("  NEXT:")
            print("    1. Check that your orrery folder is at")
            print("       %s and is a GitHub Desktop repository." % ORRERY_FOLDER)
            print("    2. Run the Daily Run again.")
        print("  Nothing was built. What you approved in the guest book is")
        print("  already saved.")
        print(LINE)
        return 1
    if stopped:
        print("  STOPPED after the pulls, before the cache builder (L-446).")
        if named:
            print("  The pulls said: %s" % named)
        else:
            print("  The pulls printed no %s line; scroll up to step 2."
                  % PULLS_LINE)
        print("  Nothing was built on yesterday's export. What you approved")
        print("  in the guest book is already saved.")
        print("  NEXT:")
        print("    1. Run the Daily Run again once the orrery can be reached.")
        print("    2. Do not commit a cache from this run: none was built.")
        print(LINE)
        return 1
    if records is not None and records["status"] == "lost":
        lost = records["lost"]
        print("  STOPPED after the cache builder, before the maintenance run")
        print("  (L-449). The new cache is missing %d run record%s that the"
              % (len(lost), "" if len(lost) == 1 else "s"))
        print("  replaced cache held. %s:"
              % ("Its copy is here" if len(lost) == 1 else
                 "Their copies are here"))
        for name in lost:
            print("    %s" % os.path.join(records["old_dir"], name))
        print("  They stay there only until the next cache build clears that")
        print("  folder.")
        print("  NEXT:")
        print("    1. Do not commit yet.")
        print("    2. In File Explorer, copy the files above into")
        print("       %s" % records["new_dir"])
        print("    3. Run the dashboard's Gallery Maintenance Run, then look at")
        print("       GitHub Desktop's change list, commit and push.")
        print("    4. Note in L-449 what the cache builder's two [RUNS] lines")
        print("       said (scroll up to step 3): that is the cause's evidence.")
        print(LINE)
        return 1
    if problems:
        print("  Look at: %s -- scroll up to its own report." % ", ".join(problems))
    print("  NEXT:")
    print("    1. GitHub Desktop: look at the change list, then commit and push.")
    print("    2. Then the dashboard's Gallery Maintenance Run -- live, AFTER a push.")
    print(LINE)
    return 1 if problems else 0


if __name__ == "__main__":
    if "--check" in sys.argv[1:]:
        sys.exit(check())
    if "--allow-list" in sys.argv[1:]:
        # For the workflow's commit step: one path a line, a folder
        # ending in "/" (L-485).
        _files, _folders = night_allow_list(ROOT)
        print("\n".join(_files + _folders))
        sys.exit(0)
    if "--held-title" in sys.argv[1:] or "--held-lines" in sys.argv[1:]:
        # For the workflow's commit step (L-525): the words the night's
        # commit title starts with, or its HELD lines, one a line. A
        # served index that cannot be read exits 1, naming it, so the
        # commit step stops rather than commit a title that hides a hold.
        _held, _ended, _err = served_holds(ROOT)
        if _err:
            print("HELD LINE: %s" % _err, file=sys.stderr)
            sys.exit(1)
        # L-558: and the bodies the orrery lists that the website does not
        # hold yet. A list or export that cannot be read stops the commit
        # step, as above, rather than commit a title that leaves them out.
        _not_yet, _nerr = not_yet_on_website(ROOT)
        if _nerr:
            print("HELD LINE: %s" % _nerr, file=sys.stderr)
            sys.exit(1)
        if "--held-title" in sys.argv[1:]:
            # L-545: and the walks the night's record says did not run. A
            # record that cannot be read stops the commit step, as above.
            _walks, _werr = walks_not_run(ROOT)
            if _werr:
                print("HELD LINE: %s" % _werr, file=sys.stderr)
                sys.exit(1)
            # L-567: and the bodies over the limit at one orbit an hour.
            _ceiling, _cerr = served_ceiling(ROOT)
            if _cerr:
                print("HELD LINE: %s" % _cerr, file=sys.stderr)
                sys.exit(1)
            # L-554: and the notes the Objects mirror removed tonight.
            _removed, _rerr = notes_removed_tonight(ROOT)
            if _rerr:
                print("HELD LINE: %s" % _rerr, file=sys.stderr)
                sys.exit(1)
            sys.stdout.write(held_title(_held, _ended, bool(_walks), _not_yet,
                                        _ceiling, _removed))
        else:
            print("\n".join(held_lines(_held, _ended)
                            + _mirror().not_yet_lines(_not_yet)))
        sys.exit(0)
    if "--night" in sys.argv[1:]:
        sys.exit(night_main())
    sys.exit(main())
