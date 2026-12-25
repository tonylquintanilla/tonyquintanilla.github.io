"""surface_words.py -- carry the planets', Earth's and the Sun's surfaces'
words from the orrery to the website, and keep the record the website's check reads (L-558,
the folds after Mars: the second pass's first build, seven planets'
surfaces).

RUN COMMAND, from the website's folder, with the orrery's folder beside
it (..\\palomas_orrery_for_github, or --orrery PATH):

    python tools/surface_words.py            compare: the orrery's words
                                             against the record; writes
                                             nothing
    python tools/surface_words.py --record   write the record,
                                             documentation/fixture_surface_words_L558.json
    python tools/surface_words.py --write    add each planet's surface to
                                             data/objects_config.json
                                             where it is missing, and
                                             write its words

Open it in VS Code and click Run for the comparison. Tony never needs
the other two by hand: a build session runs them, and then the mirror
(tools/mirror_constants.py --write) and the cache builder.

WHAT IT CARRIES. The orrery writes each planet's surface words once, in
three parts -- what we see, what we measure, what we infer -- through
surface_box() in its planet_visualization_utilities.py, every figure
printed from a row of constants_new.py (row_text, and give_or_take for
the row's stated uncertainty). This tool runs those modules in a child
process with both functions swapped for markers, so it learns which
row each figure is and how the orrery prints it, and it never reads a
figure out of prose. No export carries these words yet (L-511, the
export carries the words, is deferred), so this tool is the
transmitter, run on Tony's computer where both folders sit side by
side. "A tool reading and writing is not creating a second store, it
is just transmitting." (Tony, 2026-09-17.)

WHAT IT WRITES INTO THE CONFIG (--write), per planet, as the brief
COORD_L558_surfaces_build_brief_20261213.md (Half 2, the schema) sets
it:
  - one group, "interior", on the planet's own object: the surface,
    under the orrery's key ("crust", or "one_bar_level" on the four
    giants), and "planet_radius", the same row as the surface's radius;
  - on the surface: its name, its radius in km linked to the planet's
    radius row, one member for every other figure its words print,
    each linked to its row ({"value", "unit", "orrery_constant"}; the
    mirror then writes figures, uncertainty, "in" and the citation),
    the orrery's colour and opacity, Earth's crust's point count and
    marker size, and a _declared naming those as drawing choices;
  - its words through tools/store_writer.py: "description" (what we
    see), "measure" (what we measure) and "about" (what we infer), and
    its link, "info_url", the research report's.
  The words name their figures in braces, the page filling each from
  its served row: {key} prints as the page prints every number, with a
  comma from 1,000; {key_plain} without the comma, where the orrery's
  sentence prints it so: under 1,000, or with exactly three decimals,
  Mars's three equator radii (L-600, Dec 24, 2026; the rule is in the
  orrery's surface_box); {key_unc} the row's stated
  uncertainty, the orrery's "give or take". An existing group is not
  rebuilt: its words are rewritten where they changed, and a word that
  names a member the group does not hold is refused, by name.
  EARTH'S CRUST AND THE SUN'S PHOTOSPHERE (L-588) keep the groups and the
  drawing they were served with; see HELD, and the note of December 23.
  Pluto's surface is left out (L-587, a feature of a body drawn at
  another's place); the record carries its words and the check names
  it as waiting.

THE RECORD (--record) is what the website's check reads, at night too,
where the orrery is not beside it: each planet's three parts as the
orrery prints them, sentence by sentence, the headings, and the
orrery's commit. It refuses to record from an orrery whose files it
reads are not committed, since the record names a commit.

Role: devtool
Domain: gallery

Module created: December 16, 2026 with Anthropic's Claude Opus 5.5
(L-558, the website's half of seven planets' surfaces).
Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597, after
Tony's phone look; his rulings of Dec 19, "Yes the Small phone" (20:59)
and "A" (21:27)): the orrery's surface_box() takes `short`, the
sentence numbers of each part that the short box keeps, so every box
fits the small phone; this tool carries them across with the words: the
record holds each planet's "short", the comparison names a difference
in it, and --write gives the surface its `box_short` through
tools/store_writer.py, keyed by the view's box depth (see, measure,
infer: the same three names). The words themselves are never copied
twice: the page picks the sentences by number.
Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-594, Mars's
crust cross): a surface's info_border, the outline of its info cross,
is carried across where the orrery sets one (Mars's crust, white, the only
one of the seven), and the comparison holds the served borders to the
orrery's. The record is unchanged: it holds words.
Updated December 23, 2026 with Anthropic's Claude Opus 5.6 (L-588): two
surfaces more, Earth's crust and the Sun's photosphere, where the config
already served them (HELD: their own groups, their own radius). For those
two --write also adds each new linked figure, takes away the members and
notes their old words used, and carries the box's list of sources
(`source_items`, the orrery's box_sources(), text and address) and the
surface's color; and it gives the chromosphere its color, its cross's
border and its color's source (COLORED). The record holds the two lists
and the two colors, and the comparison holds the served config to the
orrery's in all of it. What a planet's surface carries is unchanged.
Updated December 24, 2026 with Anthropic's Claude Opus 5.6 (L-610): every
planet's surface carries its box's list of sources too, so its i panel
gives one for every sentence; the record holds all ten lists, Pluto's as
waiting, and each surface's color.
Updated December 24, 2026 with Anthropic's Claude Opus 5.6 (L-600): no code; every
figure from 1,000 up is now {key}, so {key_plain} is left to the smaller
and to Mars's three equator radii.
"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

import mirror_constants  # noqa: E402  (the shared scanner)
import store_writer  # noqa: E402

CONFIG = os.path.join("data", "objects_config.json")
EXPORT = os.path.join("data", "constants_export.json")
RECORD = os.path.join("documentation", "fixture_surface_words_L558.json")
DEFAULT_ORRERY = os.path.join("..", "palomas_orrery_for_github")
GROUP = "interior"
STORE = "constants_new.py::"

# The seven served, in the orrery's order; Pluto waits (L-587).
SERVED = ("mercury", "venus", "mars", "jupiter", "saturn", "uranus",
          "neptune")
# L-588: the two surfaces the config served before this tool, each in its
# room's own group: (group, key). Their `radius` stays the member the ball is
# drawn at, in the Earth's and the Sun's radii; the kilometres their words
# print are a figure of their own, under RADIUS_KEY. (Not "radius_km", which
# the renderer reads as a shell's served primary.)
HELD = {"earth": ("earth_interior", "crust"),
        "sun": ("sun_structures", "photosphere")}
RADIUS_KEY = {"earth": "mean_radius_km", "sun": "nominal_radius_km"}
ALL_SERVED = SERVED + tuple(HELD)
# What only these two surfaces' old words used, besides their figures.
OLD_WORDS = ("radius_note", "note")
# L-588: a shell that is no surface, whose measured color, its source and its
# cross's border are the orrery's: (object, group, key).
COLORED = (("sun", "solar_atmosphere", "chromosphere"),)
WAITING = {"pluto": "L-587 (a feature of a body drawn at another's place)"}
GIANTS = ("jupiter", "saturn", "uranus", "neptune")

# The row each surface is drawn at: the first figure of its first "what
# we measure" sentence, the radius sentence (row 3a of the words file).
# Named here so the tool can refuse a sentence that names another one
# first; the planet's radius row, as the brief's schema step 2 says.
RADIUS_ROW = {
    "mercury": "MERCURY_RADIUS_KM", "venus": "VENUS_RADIUS_KM",
    "mars": "MARS_MEAN_RADIUS_KM",
    "jupiter": "JUPITER_EQUATORIAL_RADIUS_KM",
    "saturn": "SATURN_RADIUS_KM", "uranus": "URANUS_RADIUS_KM",
    "neptune": "NEPTUNE_RADIUS_KM", "pluto": "PLUTO_RADIUS_KM",
    "earth": "EARTH_MEAN_RADIUS_KM", "sun": "SUN_RADIUS_KM",
}

# The "Read more" link, the research report's
# (documentation/REPORT_L558_surfaces_research_20261213.md in the
# orrery, its table of links; Tony's approval of the giants' four, Dec
# 16, 11:12; the rocky planets' geology pages, the giants' atmosphere
# pages).
INFO_URL = {
    "mercury": "https://en.wikipedia.org/wiki/Geology_of_Mercury",
    "venus": "https://en.wikipedia.org/wiki/Geology_of_Venus",
    "mars": "https://en.wikipedia.org/wiki/Geology_of_Mars",
    "jupiter": "https://en.wikipedia.org/wiki/Atmosphere_of_Jupiter",
    "saturn": "https://en.wikipedia.org/wiki/Atmosphere_of_Saturn",
    "uranus": "https://en.wikipedia.org/wiki/Atmosphere_of_Uranus",
    "neptune": "https://en.wikipedia.org/wiki/Atmosphere_of_Neptune",
}

# As Earth's crust is drawn (data/objects_config.json, earth_interior).
N_POINTS = 40
MARKER_SIZE = 3.0
DECLARED = ("Drawing choices, not measurements: color and opacity are the "
            "orrery's for this surface (shell_configs.py), n_points and "
            "marker_size how many dots draw the ball and how large, as "
            "Earth's crust is drawn. Where the ball is drawn is radius, the "
            "row orrery_constant names.")

# The child process: the orrery's modules, run in its own folder, with
# row_text and give_or_take swapped for markers and surface_box for a
# recorder. It prints one JSON object and nothing else that matters.
_CAPTURE = r'''
import inspect, json, os, sys
sys.path.insert(0, os.getcwd())
import constants_rows as cr
import planet_visualization_utilities as pvu
real_row_text, real_unc = cr.row_text, pvu.give_or_take
MARK = "\x01%s|%s\x02"
def row_text(name, unit=None, grouping=False, project_dir=None):
    if unit is not None or project_dir is not None:
        return MARK % (name, "unsupported")
    return MARK % (name, "grouped" if grouping else "plain")
def give_or_take(name):
    return MARK % (name, "unc")
cr.row_text = row_text
pvu.give_or_take = give_or_take
calls, sources = {}, {}
def recorder(see, measure, infer, **kw):
    mod = inspect.stack()[1].frame.f_globals.get("__name__")
    short = kw.get("short")
    sources[mod] = kw.get("sources")
    calls[mod] = [list(see), list(measure), list(infer),
                  None if short is None else
                  {k: list(v) for k, v in short.items()}]
    return ""
pvu.surface_box = recorder
import shell_configs as sc
out = {"headings": list(pvu.SURFACE_BOX_HEADINGS), "planets": {}}
def plain(text):
    parts = text.split("\x01")
    done = parts[0]
    for piece in parts[1:]:
        mark, rest = piece.split("\x02", 1)
        name, mode = mark.split("|")
        if mode == "unc":
            done += real_unc(name)
        else:
            done += real_row_text(name, grouping=(mode == "grouped"))
        done += rest
    return done
for p in __PLANETS__:
    key = "one_bar_level" if p in __GIANTS__ else "crust"
    key = __HELD__.get(p, (None, key))[1]
    mod = {"sun": "solar"}.get(p, p) + "_visualization_shells"
    words = calls.get(mod)
    shell = ((sc.SHELL_CONFIGS.get(p) or sc.SHELL_CONFIGS.get(p.capitalize())
              or {}).get(key)) or {}
    out["planets"][p] = {
        "key": key, "name": shell.get("name"),
        "color": shell.get("color"), "opacity": shell.get("opacity"),
        "info_border": shell.get("info_border"),
        "parts": None if words is None else [
            [{"template": s, "text": plain(s)} for s in part]
            for part in words[:3]],
        "short": None if words is None else words[3],
        "sources": None if not sources.get(mod) else [
            {"text": s["text"], "url": s["url"], "color": bool(s.get("color"))}
            for s in pvu.box_sources(sources[mod])],
    }
from orrery_colors import MEASURED_COLORS
out["colored"] = {}
for body, group, key in __COLORED__:
    shell = sc.SHELL_CONFIGS[body.capitalize()][key]
    out["colored"][key] = {
        "color": shell["color"], "info_border": shell.get("info_border"),
        "text": MEASURED_COLORS[key]["source"],
        "url": MEASURED_COLORS[key]["url"]}
print("\x00" + json.dumps(out))
'''


def orrery_dir(argv):
    if "--orrery" in argv:
        return os.path.abspath(argv[argv.index("--orrery") + 1])
    return os.path.abspath(os.path.join(ROOT, DEFAULT_ORRERY))


def git(orrery, *args):
    # L-597: only the end is trimmed. A status line opens with a space
    # (" M file"), and trimming both ends cut the first file's first
    # letter from the dirty list ("upiter_visualization_shells.py").
    return subprocess.run(["git", "-C", orrery] + list(args),
                          capture_output=True, text=True).stdout.rstrip()


def capture(orrery):
    """The orrery's words, read by running its own modules. None, with
    the reason, where the orrery cannot be read."""
    if not os.path.isfile(os.path.join(orrery, "shell_configs.py")):
        return None, "the orrery is not at %s" % orrery
    planets = list(ALL_SERVED) + sorted(WAITING)
    code = (_CAPTURE.replace("__PLANETS__", repr(planets))
            .replace("__HELD__", repr(HELD))
            .replace("__COLORED__", repr(COLORED))
            .replace("__GIANTS__", repr(GIANTS)))
    run = subprocess.run([sys.executable, "-c", code], cwd=orrery,
                         capture_output=True, text=True)
    if run.returncode != 0 or "\x00" not in run.stdout:
        return None, ("the orrery's modules did not run (exit %s): %s"
                      % (run.returncode, run.stderr.strip()[-600:]))
    got = json.loads(run.stdout.split("\x00", 1)[1])
    got["sha"] = git(orrery, "rev-parse", "HEAD")
    files = ["shell_configs.py", "constants_new.py", "constants_rows.py",
             "planet_visualization_utilities.py", "orrery_colors.py"] + [
        "%s_visualization_shells.py" % {"sun": "solar"}.get(p, p)
        for p in planets]
    got["dirty"] = [line[3:] for line in git(
        orrery, "status", "--porcelain", "--", *files).splitlines()]
    return got, None


def record_of(got):
    """What the website's check reads: the three parts' sentences as the
    orrery prints them, by planet, with the headings and the commit."""
    planets = {}
    for p, entry in got["planets"].items():
        parts = entry["parts"]
        planets[p] = {
            "key": entry["key"], "name": entry["name"],
            "see": [s["text"] for s in parts[0]] if parts else None,
            "measure": [s["text"] for s in parts[1]] if parts else None,
            "infer": [s["text"] for s in parts[2]] if parts else None,
            # L-597: the short box's sentence numbers, by part.
            "short": entry.get("short"),
        }
        if p in WAITING:
            planets[p]["waiting"] = WAITING[p]
        # L-588, and L-610 for the planets: its list of sources, its color.
        planets[p]["sources"] = entry["sources"]
        planets[p]["color"] = entry["color"]
        if p in HELD:    # L-588: and where it is served
            planets[p]["group"] = HELD[p][0]
    return {
        "_comment": ("Written by tools/surface_words.py --record from the "
                     "orrery's own modules (L-558). The sentences of each "
                     "planet's surface as the orrery prints them; the "
                     "website's check, tools/headless/walk_surface_sentences.js, "
                     "holds the page's bullets to them, to the letter and "
                     "in number. Do not edit by hand: record again."),
        "orrery_sha": got["sha"], "headings": got["headings"],
        "planets": planets, "colored": got["colored"],
    }


def compare(got, record):
    """[difference] between the orrery's words now and the record."""
    now = record_of(got)
    out = []
    if now["headings"] != record.get("headings"):
        out.append("headings: the orrery's %r, the record's %r"
                   % (now["headings"], record.get("headings")))
    for p in sorted(set(now["planets"]) | set(record.get("planets", {}))):
        a = now["planets"].get(p)
        b = record.get("planets", {}).get(p)
        if a is None or b is None:
            out.append("%s: in %s only" % (p, "the record" if a is None
                                            else "the orrery"))
            continue
        for part in ("see", "measure", "infer"):
            x, y = a.get(part) or [], b.get(part) or []
            if len(x) != len(y):
                out.append("%s, %s: %d sentences in the orrery, %d in the "
                           "record" % (p, part, len(x), len(y)))
            for i, (s, t) in enumerate(zip(x, y)):
                if s != t:
                    out.append("%s, %s, sentence %d: the orrery's %r, the "
                               "record's %r" % (p, part, i + 1, s, t))
        for i, (s, t) in enumerate(zip(a.get("sources") or [],
                                       b.get("sources") or [])):
            if s != t:
                out.append("%s, source %d: the orrery's %r, the record's %r"
                           % (p, i + 1, s, t))
        if len(a.get("sources") or []) != len(b.get("sources") or []):
            out.append("%s: %d sources in the orrery, %d in the record"
                       % (p, len(a.get("sources") or []),
                          len(b.get("sources") or [])))
        for f in ("key", "name", "short", "group", "color"):
            if a.get(f) != b.get(f):
                out.append("%s: %s %r in the orrery, %r in the record"
                           % (p, f, a.get(f), b.get(f)))
    if now["colored"] != record.get("colored"):
        out.append("the colored shells: the orrery's %r, the record's %r"
                   % (now["colored"], record.get("colored")))
    return out


# ------------------------------------------------------------------
# --write: the group, then the words
# ------------------------------------------------------------------

def member_key(planet, row):
    if row == RADIUS_ROW[planet]:
        return RADIUS_KEY.get(planet, "radius")
    prefix = planet.upper() + "_"
    name = row[len(prefix):] if row.startswith(prefix) else row
    return name.lower()


def braces(planet, template):
    """A template's markers as the page's braces, and the rows named."""
    parts = template.split("\x01")
    text, rows = parts[0], []
    for piece in parts[1:]:
        mark, rest = piece.split("\x02", 1)
        row, mode = mark.split("|")
        if mode not in ("plain", "grouped", "unc"):
            raise SystemExit("REFUSED: %s's words print %s in a way the "
                             "page cannot (%s)" % (planet, row, mode))
        key = member_key(planet, row)
        text += "{%s%s}%s" % (key, {"plain": "_plain", "grouped": "",
                                    "unc": "_unc"}[mode], rest)
        if row not in rows:
            rows.append(row)
    return text, rows


def words_of(planet, entry):
    """{field: words} and the rows they name, in the order named."""
    rows, fields = [], {}
    for field, part in zip(("description", "measure", "about"),
                           entry["parts"]):
        said = []
        for s in part:
            text, named = braces(planet, s["template"])
            said.append(text)
            rows.extend(r for r in named if r not in rows)
        fields[field] = " ".join(said)
    first = entry["parts"][1][0]["template"]
    if ("\x01%s|" % RADIUS_ROW[planet]) not in first.split("\x02")[0]:
        raise SystemExit("REFUSED: %s's first measured sentence does not "
                         "name %s first, the row the ball is drawn at"
                         % (planet, RADIUS_ROW[planet]))
    return fields, rows


def number(row, rows):
    r = rows[row]
    return {"value": r["value"], "unit": r["unit"]}


def group_text(planet, entry, rows_named, export_rows, indent):
    """The new group as JSON text, laid out at `indent`, words left out
    (store_writer writes those)."""
    surface = {"name": entry["name"]}
    surface["radius"] = number(RADIUS_ROW[planet], export_rows)
    for row in rows_named:
        if row == RADIUS_ROW[planet]:
            continue
        member = number(row, export_rows)
        member["orrery_constant"] = STORE + row
        surface[member_key(planet, row)] = member
    surface.update({"color": entry["color"], "opacity": entry["opacity"],
                    **({"info_border": entry["info_border"]}
                       if entry.get("info_border") else {}),
                    "n_points": N_POINTS, "marker_size": MARKER_SIZE,
                    "_declared": DECLARED,
                    "orrery_constant": STORE + RADIUS_ROW[planet]})
    radius = number(RADIUS_ROW[planet], export_rows)
    radius["orrery_constant"] = STORE + RADIUS_ROW[planet]
    group = {entry["key"]: surface, "planet_radius": radius}
    body = json.dumps(group, indent=2)
    return body.replace("\n", "\n" + indent)


def add_group(text, planet, entry, rows_named, export_rows):
    node = mirror_constants.parse_with_spans(text)
    objs = node.members["objects"][0]
    index = store_writer.object_index(node.value, planet)
    obj = objs.items[index]
    feats = obj.members["features"][0]
    indent = "      "
    body = group_text(planet, entry, rows_named, export_rows,
                      indent + "  ")
    if not feats.value:
        piece = "{\n%s  \"%s\": %s\n%s}" % (indent, GROUP, body, indent)
        out = text[:feats.start] + piece + text[feats.end:]
    else:
        last = max(child.end for child, _k in feats.members.values())
        piece = ",\n%s  \"%s\": %s" % (indent, GROUP, body)
        out = text[:last] + piece + text[last:]
    before, after = json.loads(text), json.loads(out)
    before["objects"][index]["features"][GROUP] = \
        after["objects"][index]["features"][GROUP]
    if before != after:
        raise SystemExit("REFUSED: adding %s's group moved something else"
                         % planet)
    return out


def shell_at(text, place):
    """(object index, the scanner's node) of the served shell at `place`,
    (object, group, key)."""
    slug, group, key = place
    node = mirror_constants.parse_with_spans(text)
    index = store_writer.object_index(node.value, slug)
    obj = node.members["objects"][0].items[index]
    return index, (obj.members["features"][0].members[group][0]
                   .members[key][0])


def moved_only(text, out, place, index, change):
    """`out`, once it is `text` with `change` made to that one shell and
    nothing else moved."""
    slug, group, key = place
    before, now = json.loads(text), json.loads(out)
    change(before["objects"][index]["features"][group][key])
    if before != now:
        raise SystemExit("REFUSED: an edit of %s's %s moved something else"
                         % (slug, key))
    return out


def set_member(text, place, name, value, after, body=None):
    """The config text with one member of a served shell written: changed
    where it stands, or added after the member `after`. `body` is its JSON
    text where json.dumps's one line would not do."""
    index, shell = shell_at(text, place)
    body = json.dumps(value) if body is None else body
    if name in shell.members:
        child = shell.members[name][0]
        out = text[:child.start] + body + text[child.end:]
    else:
        end = shell.members[after][0].end
        out = (text[:end] + mirror_constants.anchor_separator(text, end)
               + json.dumps(name) + ": " + body + text[end:])
    return moved_only(text, out, place, index,
                      lambda member: member.__setitem__(name, value))


def drop_member(text, place, name):
    """The config text with one member of a served shell taken away, and
    the comma that joined it to its neighbour (never the first member,
    which is the shell's name)."""
    index, shell = shell_at(text, place)
    order = sorted(shell.members.items(), key=lambda kv: kv[1][1])
    at = [k for k, _v in order].index(name)
    out = text[:order[at - 1][1][0].end] + text[order[at][1][0].end:]
    return moved_only(text, out, place, index,
                      lambda member: member.pop(name))


def place_of(planet, entry):
    """(object, group, key): where a surface is served."""
    return (planet,) + HELD.get(planet, (GROUP, entry["key"]))


def items_of(sources):
    """A box's list as the config serves it: text and address, and the
    label "Color" on the source of the ball's color."""
    return [dict(({"label": "Color"} if s["color"] else {}),
                 text=s["text"], url=s["url"]) for s in sources]


def drawn_like(got):
    """[(place, {member: the orrery's value})]: what the served config
    must hold of each surface's drawing, and of its list of sources."""
    out = []
    for planet in ALL_SERVED:
        entry = got["planets"][planet]
        want = {"color": entry["color"], "info_border": entry["info_border"],
                "source_items": items_of(entry["sources"] or [])}
        out.append((place_of(planet, entry), want))
    for place in COLORED:
        c = got["colored"][place[2]]
        out.append((place, {"color": c["color"],
                            "info_border": c["info_border"],
                            "color_source": {"text": c["text"],
                                             "url": c["url"]}}))
    return out


def served_diffs(got, root):
    """[difference] between the served config and the orrery, in each
    shell's color, its info cross's border (L-594), and, L-588, its list of
    sources and its color's source."""
    with open(os.path.join(root, CONFIG), encoding="utf-8") as handle:
        value = json.load(handle)
    out = []
    for (slug, group, key), want in drawn_like(got):
        index = store_writer.object_index(value, slug)
        held = ((value["objects"][index].get("features") or {})
                .get(group) or {}).get(key) or {}
        for name, wanted in want.items():
            served = held.get(name)
            if served == wanted:
                continue
            if name == "source_items" and isinstance(served, list):
                gone = [s["text"] for s in wanted if s not in served]
                more = [s.get("text") for s in served if s not in wanted]
                out.append("%s, %s: its list of sources, %d in the orrery, "
                           "%d in the served config; not served: %r; not the "
                           "orrery's: %r%s" % (
                               slug, key, len(wanted), len(served), gone,
                               more, "" if gone or more
                               else "; the order differs"))
                continue
            out.append("%s, %s: %s %r in the orrery, %r in the served config "
                       "(--write carries it)" % (slug, key, name, wanted,
                                                 served))
    return out


def items_text(items, indent):
    """A list of sources as JSON text, one source to a line."""
    pad = "\n" + indent + "  "
    return ("[" + pad + ("," + pad).join(json.dumps(i) for i in items)
            + "\n" + indent + "]")


def write_held(text, planet, entry, rows_named, export_rows, said):
    """The first half of --write for a surface the config already served
    (L-588): a linked member for each figure its new words name. The words
    follow, then clear_held takes away what only the old ones used."""
    place = place_of(planet, entry)
    after = "radius"
    for row in rows_named:
        key = member_key(planet, row)
        _index, shell = shell_at(text, place)
        if key not in shell.members:
            member = number(row, export_rows)
            member["orrery_constant"] = STORE + row
            text = set_member(text, place, key, member, after)
            said.append("%s: %s added, linked to %s" % (planet, key, row))
        after = key
    return text


def clear_held(text, planet, entry, rows_named, said):
    """What only the old words used leaves: each linked figure the new
    words do not name, and OLD_WORDS."""
    place = place_of(planet, entry)
    keep = set(member_key(planet, r) for r in rows_named)
    keep |= {"radius", "drawn_radius"}
    _index, shell = shell_at(text, place)
    for key, value in shell.value.items():
        old = (isinstance(value, dict) and "orrery_constant" in value
               and key not in keep)
        if old or key in OLD_WORDS:
            text = drop_member(text, place, key)
            said.append("%s: %s taken away%s" % (
                planet, key, ", which was " + value["orrery_constant"]
                if old else ""))
    return text


def write_drawn(text, got, said):
    """Each shell's color, border, list of sources and color's source."""
    after = {"color": "name", "info_border": "opacity",
             "source_items": "source", "color_source": "source"}
    for place, want in drawn_like(got):
        for name, wanted in want.items():
            _index, shell = shell_at(text, place)
            served = shell.value.get(name)
            if served == wanted:
                continue
            if wanted is None:
                raise SystemExit("REFUSED: %s's %s serves %s, which the "
                                 "orrery no longer sets; this tool does not "
                                 "remove it" % (place[0], place[2], name))
            body = (items_text(wanted, "            ")
                    if name == "source_items" else None)
            text = set_member(text, place, name, wanted, after[name], body)
            said.append("%s, %s: %s written (%s)" % (
                place[0], place[2], name, "%d sources" % len(wanted)
                if name == "source_items" else
                wanted["url"] if name == "color_source" else wanted))
    return text


def write(got, root):
    path = os.path.join(root, CONFIG)
    with open(path, "rb") as handle:
        raw = handle.read()
    if b"\r\n" in raw:
        raise SystemExit("REFUSED: the config is not LF")
    text = raw.decode("utf-8")
    with open(os.path.join(root, EXPORT), encoding="utf-8") as handle:
        export_rows = json.load(handle)["rows"]
    said = []
    for planet in ALL_SERVED:
        entry = got["planets"][planet]
        group = place_of(planet, entry)[1]
        if not entry["parts"] or not entry["name"]:
            raise SystemExit("REFUSED: the orrery serves no words or shell "
                             "for %s" % planet)
        fields, rows_named = words_of(planet, entry)
        missing = [r for r in rows_named + [RADIUS_ROW[planet]]
                   if r not in export_rows]
        if missing:
            raise SystemExit("REFUSED: the export does not serve %s"
                             % ", ".join(missing))
        value = json.loads(text)
        index = store_writer.object_index(value, planet)
        features = value["objects"][index].get("features")
        if not isinstance(features, dict):
            raise SystemExit("REFUSED: %s has no features block" % planet)
        if planet in HELD:
            text = write_held(text, planet, entry, rows_named, export_rows,
                              said)
            value = json.loads(text)
        elif GROUP not in features:
            text = add_group(text, planet, entry, rows_named, export_rows)
            said.append("%s: the group added, %d linked figures"
                        % (planet, len(rows_named)))
            value = json.loads(text)
        member = value["objects"][index]["features"][group][entry["key"]]
        absent = [member_key(planet, r) for r in rows_named
                  if member_key(planet, r) not in member]
        if absent:
            raise SystemExit("REFUSED: %s's words name %s, which its surface "
                             "does not hold; a new figure is a build's"
                             % (planet, ", ".join(absent)))
        # The arrival block first: the writer writes a shell's words only
        # on a room, an object with one.
        if not isinstance(value["objects"][index].get("arrival"), dict):
            text = store_writer.add_arrival(text, planet, [], False)
            said.append("%s: its arrival block added (drawn none, moon "
                        "false), as Mars's" % planet)
        base = "/objects/%d/features/%s/%s/" % (index, group, entry["key"])
        wanted = list(fields.items()) + (
            [("info_url", INFO_URL[planet])] if planet in INFO_URL else [])
        for field, words in wanted:
            if member.get(field) != words:
                text = store_writer.edit(text, [(base + field, words)])
                said.append("%s: %s written" % (planet, field))
        # L-597: the short box's numbers, the orrery's, beside the words.
        short = entry.get("short")
        if short is None and "box_short" in member:
            raise SystemExit("REFUSED: %s's surface serves a short box the "
                             "orrery no longer gives; this tool does not "
                             "remove it" % planet)
        if short is not None and member.get("box_short") != short:
            text = store_writer.edit(text, [(base + "box_short", short)])
            said.append("%s: box_short written (%s)" % (planet, ", ".join(
                "%s %s" % (k, v) for k, v in sorted(short.items()))))
        if planet in HELD:
            text = clear_held(text, planet, entry, rows_named, said)
    text = write_drawn(text, got, said)
    with open(path, "wb") as handle:
        handle.write(text.encode("ascii"))
    return said


def main(argv):
    os.chdir(ROOT)
    orrery = orrery_dir(argv)
    got, why = capture(orrery)
    if got is None:
        print("SURFACE WORDS: NOT READ -- %s" % why)
        # 3: the orrery is not beside the website (at night it never is);
        # 1: it is, and its modules did not run, which is a failure.
        return 3 if why.startswith("the orrery is not at") else 1
    print("  the orrery at %s, commit %s%s" % (
        orrery, got["sha"][:8],
        ("; uncommitted: " + ", ".join(got["dirty"])) if got["dirty"]
        else ", its files committed"))
    if "--record" in argv:
        if got["dirty"]:
            print("SURFACE WORDS: NOT RECORDED -- the record names a "
                  "commit, and these files differ from it: %s"
                  % ", ".join(got["dirty"]))
            return 1
        rec = record_of(got)
        data = json.dumps(rec, indent=1, ensure_ascii=True) + "\n"
        with open(RECORD, "wb") as handle:
            handle.write(data.encode("ascii"))
        n = sum(len(rec["planets"][p][k]) for p in rec["planets"]
                for k in ("see", "measure", "infer"))
        print("SURFACE WORDS: RECORDED -- %s, %d sentences of %s, at the "
              "orrery's %s" % (RECORD, n, ", ".join(sorted(rec["planets"])),
                               got["sha"][:8]))
        return 0
    if "--write" in argv:
        for line in write(got, ROOT):
            print("  " + line)
        print("SURFACE WORDS: WRITTEN -- now run tools/mirror_constants.py "
              "--write, then the cache builder")
        return 0
    if not os.path.isfile(RECORD):
        print("SURFACE WORDS: NO RECORD -- %s is missing" % RECORD)
        return 1
    with open(RECORD, encoding="utf-8") as handle:
        record = json.load(handle)
    diffs = compare(got, record)
    for line in diffs:
        print("  DIFFERS " + line)
    # L-594, L-588: what the config serves of each surface besides its words.
    served = served_diffs(got, ROOT)
    for line in served:
        print("  DIFFERS " + line)
    if served and not diffs:
        print("SURFACE WORDS: %d served thing(s) differ from the orrery's: %s"
              % (len(served), "; ".join(served)))
        return 1
    if diffs:
        print("SURFACE WORDS: %d differences from the record of the "
              "orrery's %s -- record again (--record) after the orrery's "
              "words are pushed" % (len(diffs), record.get("orrery_sha",
                                                          "?")[:8]))
        return 1
    print("SURFACE WORDS: the orrery's words at %s match the record of %s"
          % (got["sha"][:8], record.get("orrery_sha", "?")[:8]))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
