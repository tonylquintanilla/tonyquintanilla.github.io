"""
check_as_built_names.py -- every code name the as-built pages give in
backticks is found in the code it belongs to: INTERACTIVE_AS_BUILT.md and
CACHE_BUILDER_AS_BUILT.md (PAGES).

WHY THIS EXISTS

    L-522 (document caps), step 2, 2026-11-11. What interactive.html does
    moved out of the interactive-exhibit skill into INTERACTIVE_AS_BUILT.md
    at this repository's root, and a build that changes the page changes
    that page in the same commit. A sentence that names a function, a file
    or an object's member which the code no longer has is a claim the
    code has quietly stopped making. Nothing read the old skill's names
    against the code; this does, every run. On 2026-11-24 the
    gallery-cache-builder skill was split the same way, into
    CACHE_BUILDER_AS_BUILT.md, and this check reads both pages, each with
    its own counts, its own self-test and its own ORRERY_NAMES.

RUN COMMAND

    python tools/check_as_built_names.py

    Open it in VS Code and click Run. gallery_maintenance_run.py runs it
    among the offline checkers, as "As-built names".

WHAT IT READS

    Each backticked thing on each page, sorted into one of two piles. A
    backticked thing may wrap one line; its line break and indent are
    read as one space.
    NAMES, each looked for in the code:
      - a file or folder (a path with "/", or a name ending .js .py .json
        .html .md .css .bat .yml): a path is found from this repository's
        root or the orrery's; a bare file name is found anywhere in either
      - an identifier, dotted or not (`GalleryArrival.applyArrival`): each
        part found as a word in the code
      - a call (`sunGridDtick(span)`): the name before the bracket
      - a key and its value (`hovermode: false`): the key
      - a quoted key (`"rooms"`): the key without its quotes
      - a CSS class or id (`.bfold`, `#ss-outside`, `body.sun-exhibit`),
        or a hyphenated name (`sun-chrome`): found as a word
      - a family (`sunHud*`): some word in the code begins with it
      - a name's ending (`_Y`, beside `SUN_LABEL_PHONE_X`): some word ends
        with it
      - a command (`gallery_maintenance_run.py --live`): its file
    NOT NAMES, set aside and counted by kind: words or a snippet with
    spaces, an object's shape (`{group, label}`), a page address or
    parameter (`?exhibit=`), a pattern with a placeholder
    (`positions/<slug>.json`), an HTML entity, a date, a folder in a
    computer's home (`~/.astropy/...`), which no repository holds.
    THE CODE: this repository's .py .js .html .css .yml files (not
    documentation/patch_* or the fixtures, which are not code), its
    data/*.json and gallery/gallery_metadata.json, but not this file,
    which names the page's examples and its own planted faults (its
    first self-test run went red on exactly that); and the orrery's .py
    files outside its documentation/, in the sibling folder
    ..\\palomas_orrery_for_github.
    NOT THE CODE: the served cache, data/solar-system/, and the folders
    the cache builder leaves beside it (data/.staging_*,
    data/solar-system.prev, data/solar-system.quarantine_*), which a
    clean checkout never has and a workspace has once a build has run
    in it: Tony's folder, and GitHub's night after its build's swap. A
    bare file name is not looked for there, so the check reads on Tony's
    computer what it reads on GitHub's night; the page gives a served
    file by its path (`data/solar-system/feature_configs.json`), and a
    path is found where it is.
    A PATH UNDER ONE OF THE BUILDER'S LEFTOVER FOLDERS
    (`data/solar-system.prev/raw/runs/`) is never looked for on disk,
    since whether that folder is there depends on whether a build ran
    (L-522, Nov 24: such a path was green in Tony's folder and red on a
    clean checkout). It is held to the code instead: the folder's mark
    as the builder makes it (".prev", ".staging_", ".quarantine_") is in
    the code's text, and the path beneath the folder is in the live
    cache, which the leftover folder copies whole. Each is printed by
    name, as held so.

    Two named lists, printed every run:
      - PLOTLY_NAMES: names the page gives from plotly.js 2.35.2, which
        is fetched from its CDN and is in neither repository. Set aside.
      - ORRERY_NAMES, page by page: the names found only in the
        orrery. On GitHub's
        nightly run the orrery is not checked out, so these are printed
        as not examined that night and every other name is checked; on
        Tony's computer each is looked for in the orrery, and the list
        must equal the names found only there.

    A MARK: a sentence whose name the code does not have, and whose right
    name is not plain from the code, keeps its sentence and is marked by
    the words  [not in the code, L-522]  right after the closing
    backtick. A marked name is printed every run and not red; a marked
    name the code does have is red, so the mark is dropped.

WHAT MAKES IT FAIL

    - a name found in neither code, each one named (unless marked)
    - a backticked thing that begins or ends with a space: the backticks
      are paired wrongly there, and the names beside it are not read
    - a marked name the code has
    - on Tony's computer, ORRERY_NAMES not equal to the names found only
      in the orrery, each difference named
    - a page not found, or the self-test below not going red

    Before reading each real page it plants, on a throwaway copy of that
    page, a name
    no code has, a file no repository has, a mark on a name the code
    does have, a call wrapped across a line, a name after it on the same
    closing line, a backticked thing beginning with a space, and a path
    under a leftover folder that the live cache does not have, and each
    must be reported. It also plants, in a throwaway folder, a file in
    the served cache, one in each of the three folders the builder
    leaves behind, and one outside them: the first four must not be
    read, the fifth must be, and with nothing left out all five must be
    read, which shows the test can fail. And in that folder a path only
    in a leftover folder must not be found, and one whose path beneath
    is in the live cache must be: the leftover folder is never looked
    at.

HOW TO FIX A FAILURE

    A name gone from the code: correct the sentence to the name the code
    now uses, in the commit that changed the code. Where the right name
    is not plain, leave the sentence, add the mark, and list it on the
    ledger for Tony. A new name only the orrery has: add it to
    ORRERY_NAMES below.

Written November 11, 2026 with Anthropic's Claude Opus 5.5 (L-522,
document caps, step 2).
Module updated: November 21, 2026 with Anthropic's Claude Fable 5.2
(L-529, guided encounters): data/.staging_* left out, and the self-test
for it. The page named `feature_configs.json` with no folder; nine
folders a build of Nov 19 left on Tony's computer each held one, so the
check was green there and red on GitHub, and two nights went red.
Module updated: November 24, 2026 with Anthropic's Claude Opus 5.5
(L-522, gallery-cache-builder's split): reads both as-built pages by a
list (PAGES), each with its own counts, self-test and ORRERY_NAMES; a
folder in a computer's home is set aside by kind. The same day, after
the coordinating session's review: a path under one of the builder's
leftover folders is held to the code by the folder's mark and the live
cache beneath it, never looked for on disk (red on a clean checkout,
green in Tony's folder, before).
Module updated: December 2, 2026 with Anthropic's Claude Opus 5.5
(L-567, several orbits a day): the brief the builder's page names, in its
ORRERY_NAMES.
Module updated: December 16, 2026 with Anthropic's Claude Opus 5.5
(L-558, seven planets' surfaces): the brief and the two orrery modules the
interactive page's new section names, in its ORRERY_NAMES.
Module updated: December 18, 2026 with Anthropic's Claude Opus 5.5
(L-558, a planet's three views, Build 3): the brief the interactive page's
new section names, in its ORRERY_NAMES.
"""

import os
import re
import shutil
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
ORRERY = os.path.join(os.path.dirname(ROOT), "palomas_orrery_for_github")
# The as-built pages, each read and counted on its own (L-522: the
# interactive-exhibit skill's split, Nov 11; gallery-cache-builder's, Nov
# 24). A new page is added here, with its ORRERY_NAMES below.
PAGES = ("INTERACTIVE_AS_BUILT.md", "CACHE_BUILDER_AS_BUILT.md")

MARK = " [not in the code, L-522]"
FILE_EXT = (".js", ".py", ".json", ".html", ".md", ".css", ".bat", ".yml")
CODE_EXT = (".py", ".js", ".html", ".css", ".yml", ".bat")

# Names the page gives from plotly.js 2.35.2 (served from its CDN; in
# neither repository). Set aside by name, never looked for.
PLOTLY_NAMES = {"Fx.loneHover", "annotation-text-g", "clipToBounds",
                "src/plots/gl3d/scene.js"}

# The names found only in the orrery's code, page by page. Checked against
# the orrery on Tony's computer; not examined on GitHub's night, which has
# no orrery.
ORRERY_NAMES = {
    "INTERACTIVE_AS_BUILT.md": {
        "celestial_objects.py", "constants_new.py", "export_drawings.py",
        "galactic_tide_sampler.py", "main_belt_sampler.py",
        "outer_oort_sampler.py", "skills/interactive-exhibit/SKILL.md",
        "van_allen_belt_sampler.py",
        # L-560 (a digit is earned), Part B, 2026-11-29: the orrery's
        # brief and the module whose count the page writes again.
        "documentation/COORD_L560_digit_is_earned_build_brief_20261128.md",
        "position_accuracy.py",
        # L-558 (Jupiter's website half, Part 2), 2026-12-02: its brief.
        "documentation/COORD_L558_jupiter_website_build_brief_20261202.md",
        # L-558 (Saturn's fold, Part 4), 2026-12-04: its design record and
        # the orrery's count of a period's printed figures.
        "documentation/DESIGN_L558_saturn_fold_20261203.md",
        "VISITOR_PERIOD_FIGURES",
        # L-558 (Uranus's fold, Part 4), 2026-12-05: its design record.
        "documentation/DESIGN_L558_uranus_fold_20261205.md",
        # L-558 (Neptune's fold, Part 4), 2026-12-07: its design record.
        "documentation/DESIGN_L558_neptune_fold_20261206.md",
        # L-558 (Pluto's fold, Part 4), 2026-12-08: its design record.
        "documentation/DESIGN_L558_pluto_fold_20261207.md",
        # L-578 (the Sun's three views), 2026-12-11: its survey and plan.
        "documentation/SURVEY_L578_sun_views_20261211.md",
        # L-578 (push 4, the front page's scenes), 2026-12-12: its brief.
        "documentation/BRIEF_L578_push4_scenes_and_comets_20261212.md",
        # L-558 (seven planets' surfaces), 2026-12-16: its brief, and the
        # orrery's modules tools/surface_words.py reads the words from.
        "documentation/COORD_L558_surfaces_build_brief_20261213.md",
        "planet_visualization_utilities.py", "shell_configs.py",
        # L-558 (a planet's three views), 2026-12-18: Build 3's brief.
        "documentation/COORD_L558_build3_planet_views_brief_20261218.md",
        # L-596 (Dec 22, 2026): the Pluto system's views' brief.
        "documentation/COORD_L596_pluto_views_build_brief_20261222.md",
    },
    "CACHE_BUILDER_AS_BUILT.md": {
        "documentation/DESIGN_L443_slice2_rulings_20261023.md",
        "path_plan.py", "skills/gallery-cache-builder/SKILL.md",
        # L-567 (several orbits a day), 2026-12-02: the build's brief.
        "documentation/COORD_L558_jupiter_website_build_brief_20261202.md",
    },
}

# The builder's leftover folders beside the served cache, each by the
# mark the code makes its name with (gallery_cache_builder.py: live.name
# + '.prev', '.staging_%s_%s', '%s.quarantine_%s'); the folder each
# copies whole is the live cache, data/solar-system.
LIVE = "data/solar-system"
LEFTOVER_MARKS = ((lambda d: d == "solar-system.prev", ".prev"),
                  (lambda d: d.startswith(".staging_"), ".staging_"),
                  (lambda d: d.startswith("solar-system.quarantine_"),
                   ".quarantine_"))


def leftover(what):
    """(mark, path beneath) for a path under a leftover folder, or
    None."""
    parts = what.strip("/").split("/")
    if len(parts) < 2 or parts[0] != "data":
        return None
    for test, mark in LEFTOVER_MARKS:
        if test(parts[1]):
            return mark, "/".join(parts[2:])
    return None


IDENT = re.compile(r"[A-Za-z_$][A-Za-z0-9_$]*")
HYPH = re.compile(r"[A-Za-z_][A-Za-z0-9_-]*")
# A span may wrap ONE line; its line break and indent read as one space.
# (Until 2026-11-11, evening, a span stopped at a line end, so the four
# that wrap threw the pairing off for the rest of their closing line and
# the names there went unexamined; found by the coordinating session.)
SPAN = re.compile(r"`([^`\n]+(?:\n[^`\n]+)?)`")
WRAP = re.compile(r"[ \t]*\n[ \t]*")


def classify(s):
    """(kind, what) -- kind is a NAME kind, with the thing to look for,
    or a set-aside kind, with what None."""
    if s in PLOTLY_NAMES:
        return ("plotly", None)
    m = re.fullmatch(r"([\w./-]+\.(?:py|js)) .+", s)
    if m:
        return ("file", m.group(1))
    if s in ("http://", "https://") or re.search(r"\.html\?", s):
        return ("a page address or parameter", None)
    if "<" in s or ">" in s:
        return ("a pattern with a placeholder", None)
    if s.startswith("&#"):
        return ("an HTML entity", None)
    if s.startswith("~/"):
        # a folder in a person's home on their own computer (astroquery's
        # saved answers): in neither repository by its nature (L-522, Nov 24)
        return ("a folder in a computer's home, not a repository's", None)
    if s[0] in "?&" or s.endswith("="):
        return ("a page address or parameter", None)
    if re.fullmatch(r"\d{4}-\d\d-\d\d(T[\d:]+Z)?", s):
        return ("a date", None)
    if s[0] in "{[":
        return ("an object's shape", None)
    m = re.fullmatch(r"([\w$.]+)\((.*)\)", s)
    if m:
        return ("call", m.group(1))
    m = re.fullmatch(r'"?([\w$.]+)"?: .+', s)
    if m:
        return ("key", m.group(1))
    if re.search(r"\s", s):
        return ("words or a snippet", None)
    m = re.fullmatch(r"""["']([\w$.]+)["']""", s)
    if m:
        return ("ident", m.group(1))
    if "/" in s or s.endswith(FILE_EXT):
        return ("file", s.split("::")[0].rstrip("/") or s)
    if s.endswith("*"):
        return ("family", s[:-1])
    if re.fullmatch(r"_[A-Z][A-Z0-9_]*", s):
        return ("ending", s)
    m = re.fullmatch(r"(?:[a-z]+)?[.#]([A-Za-z][\w-]*)", s)
    if m:
        return ("css", m.group(1))
    if re.fullmatch(r"[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*(\(\))?", s):
        return ("ident", s.rstrip("()"))
    if re.fullmatch(r"[A-Za-z_][\w-]*", s):
        return ("css", s)
    if re.fullmatch(r"[\w$]+::[\w$]+", s):
        return ("ident", s.replace("::", "."))
    return ("words or a snippet", None)


def walk(top, skip):
    for dirpath, dirnames, filenames in os.walk(top):
        rel = os.path.relpath(dirpath, top).replace("\\", "/")
        dirnames[:] = [d for d in dirnames
                       if not skip(("" if rel == "." else rel + "/") + d)]
        for name in filenames:
            yield ((rel + "/" if rel != "." else "") + name,
                   os.path.join(dirpath, name))


def gallery_skip(rel):
    # data/solar-system is the served cache; the prefix also leaves out
    # its .prev and .quarantine_ siblings. data/.staging_ is a build's
    # throwaway folder. The last three are on Tony's computer only
    # (.gitignore), so a name found only there is green at his desk and
    # red on GitHub's night (L-529, 2026-11-21).
    return (rel.split("/")[-1] in (".git", "__pycache__", "node_modules")
            or rel.startswith(("data/solar-system", "data/.staging_")))


def orrery_skip(rel):
    return rel.split("/")[0] in (".git", "__pycache__", "documentation",
                                 "data", "star_data", "images", "papers",
                                 "reports", "test_output", "docs")


class Code:
    """The words and files of one repository's code."""

    def __init__(self, top, skip, is_code):
        self.top = top
        self.idents, self.hyph, self.basenames = set(), set(), set()
        self.paths, self.dirs = set(), set()
        self.marks = set()
        self.files = 0
        for rel, full in walk(top, skip):
            self.paths.add(rel)
            parts = rel.split("/")
            self.basenames.add(parts[-1])
            for i in range(1, len(parts)):
                self.dirs.add("/".join(parts[:i]))
            if not is_code(rel):
                continue
            try:
                with open(full, "rb") as handle:
                    text = handle.read().decode("utf-8", "replace")
            except OSError:
                continue
            self.files += 1
            self.marks.update(m for _t, m in LEFTOVER_MARKS if m in text)
            self.idents.update(IDENT.findall(text))
            self.hyph.update(HYPH.findall(text))
        self.prefixes = sorted(self.idents | self.hyph)

    def has(self, kind, what):
        if kind == "file":
            left = leftover(what) if "/" in what else None
            if left:
                # never on disk: the mark in the code, the rest in the
                # live cache (LEFTOVER_MARKS)
                mark, beneath = left
                return mark in self.marks and (
                    not beneath or os.path.exists(
                        os.path.join(self.top, LIVE, beneath)))
            if "/" in what:
                return any(os.path.exists(os.path.join(self.top, base, what))
                           for base in ("", "gallery"))
            return what in self.basenames or what in self.dirs
        if kind == "family":
            return any(p.startswith(what) and p != what for p in
                       self.prefixes[self._lo(what):self._lo(what) + 50])
        if kind == "ending":
            return any(p.endswith(what) and p != what for p in self.idents)
        if kind == "css":
            return what in self.hyph
        return all(part in self.idents for part in what.split(".") if part)

    def _lo(self, what):
        import bisect
        return bisect.bisect_left(self.prefixes, what)


def gallery_is_code(rel):
    name = rel.split("/")[-1]
    if rel == "tools/check_as_built_names.py":
        # This file names the page's examples and its planted faults; read
        # as code, it would find them all (its own first self-test run).
        return False
    if rel.startswith("documentation/"):
        return name.endswith(".js") and not name.startswith(
            ("patch_", "fixture_"))
    if rel.startswith("data/"):
        return rel.count("/") == 1 and name.endswith(".json")
    if rel == "gallery/gallery_metadata.json":
        return True
    return name.endswith(CODE_EXT)


def orrery_is_code(rel):
    return rel.endswith(".py")


def read_page(path):
    with open(path, "rb") as handle:
        text = handle.read().decode("ascii")
    found = []
    for m in SPAN.finditer(text):
        marked = text.startswith(MARK, m.end())
        found.append((WRAP.sub(" ", m.group(1)), marked))
    return found


def check(path, gallery, orrery, quiet=False, orrery_names=None):
    """Return (failures, report lines). orrery_names: the page's own list
    of the names found only in the orrery."""
    if orrery_names is None:
        orrery_names = ORRERY_NAMES.get(os.path.basename(path), set())
    lines, failures = [], []
    spans = read_page(path)
    kinds, set_aside, plotly = {}, {}, set()
    seen = {}
    edges = sorted({t for t, _ in spans if t != t.strip()})
    for text in edges:
        failures.append("%r: a backticked thing that begins or ends with a "
                        "space -- the backticks are paired wrongly here, so "
                        "names nearby go unexamined" % text)
    for text, marked in spans:
        if text != text.strip():
            continue
        kind, what = classify(text)
        if what is None:
            if kind == "plotly":
                plotly.add(text)
            else:
                set_aside.setdefault(kind, set()).add(text)
            continue
        prev = seen.get(text)
        seen[text] = (kind, what, marked or (prev[2] if prev else False))
    in_gallery = in_orrery = 0
    missing, marked_ok, only_orrery, not_tonight = [], [], set(), []
    by_mark = sorted(t for t, (k, w, _m) in seen.items()
                     if k == "file" and "/" in w and leftover(w))
    for text in sorted(seen):
        kind, what, marked = seen[text]
        g = gallery.has(kind, what)
        o = orrery.has(kind, what) if orrery else None
        if orrery is None and not g and text in orrery_names:
            not_tonight.append(text)
            continue
        found = g or bool(o)
        if g:
            in_gallery += 1
        elif o:
            in_orrery += 1
            only_orrery.add(text)
        if marked and found:
            failures.append("%s: marked as not in the code, but the code "
                            "has it -- drop the mark" % text)
        elif marked:
            marked_ok.append(text)
        elif not found:
            missing.append(text)
            failures.append("%s: not found in the code (%s)" % (text, kind))
    if orrery is not None:
        for name in sorted(only_orrery - orrery_names):
            failures.append("%s: found only in the orrery; add it to "
                            "ORRERY_NAMES" % name)
        for name in sorted(orrery_names - only_orrery):
            failures.append("%s: on ORRERY_NAMES but not found only in the "
                            "orrery; take it off" % name)
    n_aside = sum(len(v) for v in set_aside.values())
    lines.append("  read %s: %d backticked, %d different"
                 % (os.path.basename(path), len(spans),
                    len({t for t, _ in spans})))
    lines.append("  code: the gallery's %d files%s" % (
        gallery.files, "; the orrery's %d files" % orrery.files
        if orrery else "; the orrery folder is not here (GitHub's night)"))
    lines.append("  examined %d names: %d found in the gallery's code, %d "
                 "only in the orrery's, %d marked, %d not found%s"
                 % (len(seen), in_gallery, in_orrery, len(marked_ok),
                    len(missing), ", %d not examined tonight" %
                    len(not_tonight) if not_tonight else ""))
    lines.append("  set aside %d as not names:" % n_aside)
    for kind in sorted(set_aside):
        items = sorted(set_aside[kind])
        lines.append("    %s (%d): %s" % (kind, len(items),
                                         ", ".join(items)))
    lines.append("  set aside %d as plotly.js's own (PLOTLY_NAMES): %s"
                 % (len(plotly), ", ".join(sorted(plotly))))
    if not_tonight:
        lines.append("  not examined tonight, the orrery's (ORRERY_NAMES): "
                     + ", ".join(not_tonight))
    elif orrery is not None:
        lines.append("  found only in the orrery (ORRERY_NAMES, %d): %s"
                     % (len(only_orrery), ", ".join(sorted(only_orrery))))
    if by_mark:
        lines.append("  held by the builder's folder marks and the live "
                     "cache, never looked for on disk (%d): %s"
                     % (len(by_mark), ", ".join(by_mark)))
    for text in marked_ok:
        lines.append("  marked, not in the code: %s" % text)
    return failures, lines


def self_test(page, gallery, orrery):
    """Plant seven faults on a throwaway copy of one page; each must be
    reported."""
    with open(page, "rb") as handle:
        text = handle.read().decode("ascii")
    planted = text + (
        "\nPlanted: `zzPlantedNameL522`, `gallery/zz_planted_l522.js`,"
        " and `EXHIBITS`%s, and `data/solar-system.prev/zz_planted_l522/`.\n"
        "A wrapped one, `zzWrappedL522(a,\n  b)` and `zzAfterWrapL522`;"
        " and ` zzEdgeL522`.\n" % MARK)
    folder = tempfile.mkdtemp(prefix="as_built_selftest_")
    copy = os.path.join(folder, os.path.basename(page))
    with open(copy, "wb") as handle:
        handle.write(planted.encode("ascii"))
    try:
        failures, _ = check(copy, gallery, orrery, quiet=True)
    finally:
        os.remove(copy)
        os.rmdir(folder)
    wanted = ["zzPlantedNameL522:", "gallery/zz_planted_l522.js:",
              "data/solar-system.prev/zz_planted_l522/:",
              "EXHIBITS: marked", "zzWrappedL522(a, b):",
              "zzAfterWrapL522:", "' zzEdgeL522':"]
    return [w for w in wanted if not any(f.startswith(w) for f in failures)]


LEFT_OUT = ("data/solar-system/zz_served_l529.json",
            "data/solar-system.prev/zz_prev_l529.json",
            "data/solar-system.quarantine_zz/zz_quarantine_l529.json",
            "data/.staging_solar-system_zz/zz_staging_l529.json")
KEPT = "tools/zz_kept_l529.py"
# L-522, Nov 24: a path under a leftover folder is held by the live cache
# beneath it, never by the leftover folder on disk.
PREV_ONLY = ("data/solar-system.prev/zz_prev_only_l522",)
BOTH = ("data/solar-system/zz_both_l522",
        "data/solar-system.prev/zz_both_l522")


def leftover_test():
    """A file only in the served cache, or in a folder the builder leaves
    behind, is not read; one outside them is. Returns what went wrong."""
    top = tempfile.mkdtemp(prefix="as_built_leftover_")
    wrong = []
    try:
        for rel in LEFT_OUT + (KEPT,):
            full = os.path.join(top, *rel.split("/"))
            os.makedirs(os.path.dirname(full))
            with open(full, "wb") as handle:
                handle.write(b"x = '.prev'\n" if rel == KEPT else b"{}\n")
        for rel in PREV_ONLY + BOTH:
            full = os.path.join(top, *rel.split("/"))
            os.makedirs(full)
        code = Code(top, gallery_skip, gallery_is_code)
        if code.has("file", PREV_ONLY[0]):
            wrong.append("%s, only in a leftover folder on disk, was found: "
                         "the leftover folder was looked at" % PREV_ONLY[0])
        if not code.has("file", BOTH[1]):
            wrong.append("%s, whose path beneath is in the live cache, was "
                         "not found" % BOTH[1])
        for rel in LEFT_OUT:
            if code.has("file", rel.split("/")[-1]):
                wrong.append("%s was read, and GitHub's night would not "
                             "have it" % rel)
        if not code.has("file", KEPT.split("/")[-1]):
            wrong.append("%s, outside those folders, was not read" % KEPT)
        loose = Code(top, lambda rel: False, gallery_is_code)
        for rel in LEFT_OUT:
            if not loose.has("file", rel.split("/")[-1]):
                wrong.append("with nothing left out, %s was still not "
                             "read: this test cannot fail" % rel)
    finally:
        shutil.rmtree(top, ignore_errors=True)
    return wrong


def main():
    print("AS-BUILT NAMES -- every code name the as-built pages give in "
          "backticks is in the code (%s)" % ", ".join(PAGES))
    gallery = Code(ROOT, gallery_skip, gallery_is_code)
    orrery = (Code(ORRERY, orrery_skip, orrery_is_code)
              if os.path.isdir(ORRERY) else None)
    wrong = leftover_test()
    if wrong:
        for line in wrong:
            print("  self-test: " + line)
        print("AS-BUILT NAMES: FAIL -- the check does not read here what "
              "GitHub's night reads")
        return 1
    print("  self-test: 4 files planted in the served cache and the "
          "builder's leftover folders, none read; 1 outside them, read; "
          "with nothing left out, all 4 read; a path only in a leftover "
          "folder on disk, not found; one whose path beneath is in the "
          "live cache, found")
    findings, missing_pages = 0, []
    for name in PAGES:
        page = os.path.join(ROOT, name)
        print("%s:" % name)
        if not os.path.isfile(page):
            print("  NOT FOUND: the page itself, %s" % page)
            missing_pages.append(name)
            continue
        unreported = self_test(page, gallery, orrery)
        if unreported:
            for what in unreported:
                print("  self-test: the planted fault was NOT reported: %s"
                      % what)
            print("AS-BUILT NAMES: FAIL -- the check could not show it can "
                  "fail on %s" % name)
            return 1
        print("  self-test: 7 planted faults on a throwaway copy of this "
              "page, each reported")
        failures, lines = check(page, gallery, orrery)
        for line in lines:
            print(line)
        for failure in failures:
            print("  NOT FOUND: " + failure if "not found in the code" in
                  failure else "  " + failure)
        findings += len(failures)
    if findings or missing_pages:
        print("AS-BUILT NAMES: FAIL -- %d finding(s)%s" % (
            findings, ("; page(s) not found: " + ", ".join(missing_pages))
            if missing_pages else ""))
        return 1
    print("AS-BUILT NAMES: ok -- every name examined on the %d pages is in "
          "the code" % len(PAGES))
    return 0


if __name__ == "__main__":
    sys.exit(main())
