"""test_store_writer.py -- the in-place writer does what it says, and
refuses what it must. L-334 piece 5, the writer's half.

RUN:  open this file in VS Code and click Run.
      Or:  python tools/test_store_writer.py     (from the gallery root)
It is also wired into gallery_maintenance_run.py as "Store writer suite",
so it runs before every push whether anyone remembers it or not.

WHAT IT CHECKS, and what would make each one fail. The list follows the
editor manifest's section 6.

  BUILT-IN FIXTURES RUN FIRST, every run, on a small config written
  here. A refusal that is never exercised is a refusal nobody has seen
  work, so these run even when the real file is missing.

  1. Reading and writing with no edit gives back the same characters.
     Fails if the writer touches anything it was not asked to.
  2. Changing one description changes that string and nothing else.
     Fails on any other changed line.
  3. Six field names refuse: value, unit, figures, orrery_constant,
     _declared, _comment. Fails if any write lands.
  4. A batch holding one refusal writes NOTHING. Fails if the good
     change in that batch reaches the file.
  5. Awkward text survives: a double quote, a backslash, an accented
     letter, a very long line. Fails if what reads back differs from
     what was typed, or the file stops being ASCII.
  6. The arrival block's list and its true-or-false both write, and a
     number offered to the true-or-false slot refuses. Fails if a 1
     lands where true belongs.
  7. A path that does not exist refuses and NAMES the step that failed.
     Fails on a bare "not found".
  8. The shell list matches the rule the cache check counts by, so the
     editor's list, that check's count and what a visitor can tick all
     mean one thing.
  9. A room kept in the "rooms" section (L-404) is a room: room_ids()
     lists it beside the body rooms, its `drawn` and `highlight` write,
     each naming a drawer row other than the Sun, and nothing else in
     the section is writable. Fails if the section's room is missing
     from the list -- the bug of 2026-10-01, when the editor offered
     only the Sun and Earth -- or if a row's slug, the Sun or an unknown
     row gets through.
 11. An object's parent is its fetched centre (L-515, Tony's ruling 6
     of 2026-11-07). `parent` is on the allow list for an object that
     has one, the root's null is not, and the only value that writes is
     the object's own center_slug. Fails if another value lands or the
     refusal does not say why.
 10. A LINKED shell's citation is the orrery's (L-421 part 3, Tony's
     option A of 2026-10-16). On a shell carrying an orrery_constant,
     `source` is not in the allow list and a write to it refuses, saying
     to change it in constants_new.py and to put the website's own words
     in source_note; `source_note` is offered and is added like any
     word. A shell with no link keeps `source` as an ordinary word.
     Fails if the linked shell's source can be written, or if the
     refusal does not say where the words go.
 13. A room's three views, the pilot (L-578). add_views() adds a views
     block after the arrival block and nothing else; each step's label,
     drawn, guides, moon, grid and box are then on the allow list and
     write. Fails if a step naming a shell the room does not draw, a
     guide key that is not a row's key, a box that is not one of the
     three, an empty label, a second block, a body with no arrival block,
     a step missing a member or two steps with one key gets through.
 14. A views block's record restated (L-578, Dec 11, 2026). restate_views()
     replaces the block's `_declared` and nothing else, and it reads back.
     Fails if a room with no views block, an empty or non-string record
     or an unknown room gets through, if a non-ASCII record puts a
     non-ASCII byte in the file, or if anything else in the file moves.
 15. A planet's three views (L-558 and L-593, Build 3, Dec 18, 2026). A
     step may carry `children`, the moons by slug, written after `moon`
     and on the allow list; it may name the planet's rings and radiation
     belts by the keys the renderers stamp; its box may be see, measure
     or infer. Fails if a child that does not circle the planet, a ring
     the planet does not serve, an unknown member or a box outside the
     six gets through, by add_views() or by edit().
 16. A view on a body with no surface (L-596, Dec 22, 2026): a step may
     draw no shell. drop_arrival_children() takes `children` off an
     opening and restates its `_declared`, and nothing else. Fails if it
     writes while the first view names other bodies or there is no view,
     on an opening with no children, or for an unknown body.

  THE REAL CONFIG is then read, if it is there, and checks 1, 2 and 5
  run against it as well, and 13 and 14 for the Sun's views and Earth's
  record (L-578, Dec 11, 2026); every linked shell's `source` is tried and
  must refuse with check 10's sentence. If it is missing, that is REPORTED and the
  run fails rather than passing quietly on the fixtures alone.

Written September 2026 with Anthropic's Claude Opus 5.
Updated October 1, 2026 with Anthropic's Claude Opus 5.5 (L-404: check
9, and the real config's rooms-section rooms).
Updated October 16, 2026 with Anthropic's Claude Opus 5.5 (L-421 part 3:
check 10, a linked shell's citation is the orrery's; source_note is a
word; the real-config sweep expects each linked shell's source refused.)
Updated October 17, 2026 with Anthropic's Claude Opus 5.5 (L-452: a served
number's source_note is on the allow list, is added after its link, and a
source_note is removed, comma and all, giving back the file byte for byte;
removing any other word, or a note not served, is refused.)
Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515 step 1:
check 11, an object's parent written only as its fetched centre; the
real config's "nothing outside a room" sweep sets the tree field aside.)
Updated December 9, 2026 with Anthropic's Claude Opus 5.5 (L-578: check
13, a room's views block for the pilot of its three views.)
Updated December 18, 2026 with Anthropic's Claude Opus 5.5 (L-558 and
L-593, Build 3: check 15, a planet's three views, `children`, its rings
and belts, and the box depths see, measure and infer.)
Updated December 22, 2026 with Anthropic's Claude Opus 5.6 (L-596: check
16, the Pluto system's views and drop_arrival_children().)
"""

import difflib
import json
import os
import shutil
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import store_writer as W   # noqa: E402

FAILURES = []
CHECKS = [0]


def check(name, ok, detail=""):
    CHECKS[0] += 1
    if not ok:
        FAILURES.append(name + (": " + detail if detail else ""))


def refuses(name, call, expect_in=None):
    """The call must raise WriteRefused, and may have to say something."""
    CHECKS[0] += 1
    try:
        call()
    except W.WriteRefused as err:
        if expect_in and expect_in not in str(err):
            FAILURES.append("%s: refused, but the message does not mention "
                            "%r -- %s" % (name, expect_in, err))
        return
    except Exception as err:          # noqa: BLE001 -- any other error is a failure
        FAILURES.append("%s: raised %s instead of refusing -- %s"
                        % (name, type(err).__name__, err))
        return
    FAILURES.append("%s: the change was ACCEPTED and should not have been"
                    % name)


# ----------------------------------------------------------------------
# A small config, written here so the refusal paths run every time.
# ----------------------------------------------------------------------

FIXTURE = """{
  "objects": [
    {
      "slug": "testbody",
      "arrival": {
        "_declared": "Why this block exists.",
        "drawn": [
          "crust"
        ],
        "moon": false
      },
      "features": {
        "interior": {
          "planet_radius": {
            "value": 6378.1366,
            "unit": "km",
            "figures": 8,
            "orrery_constant": "constants_new.py::TEST_RADIUS"
          },
          "crust": {
            "name": "Crust",
            "description": "The thin outer skin.",
            "about": "A paragraph for the panel.",
            "note": "A caveat.",
            "source": "Someone 2020",
            "info_url": "https://example.org/crust",
            "radius": {
              "value": 1.0,
              "unit": "r_earth",
              "figures": 4,
              "orrery_constant": "constants_new.py::TEST_CRUST"
            }
          },
          "mantle": {
            "_comment": "Not offered by the form.",
            "name": "Mantle",
            "description": "Below the crust."
          }
        },
        "belts": {
          "names": ["Inner Belt", "Outer Belt"],
          "descriptions": ["The inner one.", "The outer one."],
          "colors": ["red", "blue"],
          "planet_radius": {
            "value": 6378.1366,
            "unit": "km",
            "figures": 8,
            "orrery_constant": "constants_new.py::TEST_RADIUS"
          }
        }
      }
    },
    {
      "slug": "farbody",
      "name": "Far Body"
    }
  ],
  "rooms": {
    "_comment": "Not a room.",
    "testroom": {
      "arrival": {
        "_declared": "Why this block exists.",
        "drawn": ["testbody"],
        "highlight": "testbody"
      },
      "drawer": {
        "rows": [
          {"slug": "sun"},
          {"slug": "testbody", "label": "Test Body"},
          {"slug": "farbody", "see_more": true}
        ]
      }
    }
  }
}
"""

CRUST = "/objects/0/features/interior/crust"
DRAWN = "/objects/0/arrival/drawn"
MOON = "/objects/0/arrival/moon"
ROOM_DRAWN = "/rooms/testroom/arrival/drawn"
ROOM_HIGHLIGHT = "/rooms/testroom/arrival/highlight"


def one_line(before, after, adding):
    """Did this change touch one line and nothing else?

    Replacing a value: one line out, one line in.
    ADDING a member: one line in -- and, when the member it lands after
    was the object's LAST, that line gains a trailing comma. A comma is
    not a second change, so it is allowed and then CHECKED: the line must
    differ from its old self by exactly that comma.
    """
    removed, added = delta(before, after)
    if not adding:
        return (removed, added) == (1, 1), "%d out, %d in" % (removed, added)
    if added - removed != 1 or removed > 1:
        return False, "%d out, %d in" % (removed, added)
    if removed == 0:
        return True, "1 line added"
    # The anchor was its object's last member, so difflib sees its line
    # replaced by two: the same line with a comma, then the new member.
    match = difflib.SequenceMatcher(None, before.split("\n"), after.split("\n"))
    for tag, i1, i2, j1, j2 in match.get_opcodes():
        if tag == "replace":
            was = before.split("\n")[i1:i2]
            now = after.split("\n")[j1:j2]
            if len(was) == 1 and len(now) == 2 and now[0] == was[0] + ",":
                return True, "1 line added, and a comma on the line above"
            return False, "the line above changed by more than a comma"
    return False, "%d out, %d in" % (removed, added)


def delta(before, after):
    """(lines removed, lines added). A real diff, because an INSERT
    shifts every line below it and an index-by-index comparison would
    report the whole tail as changed."""
    match = difflib.SequenceMatcher(None, before.split("\n"),
                                    after.split("\n"))
    removed = added = 0
    for tag, i1, i2, j1, j2 in match.get_opcodes():
        if tag in ("replace", "delete"):
            removed += i2 - i1
        if tag in ("replace", "insert"):
            added += j2 - j1
    return removed, added


def short_checks(text):
    """L-597: a short box's numbers, added beside the words they count
    in one line, replaced in one line, and refused when they are not
    sentence numbers or not in step with a belt group's names."""
    short = {"whole": [1, 3]}
    out = W.edit(text, [(CRUST + "/box_short", short)])
    ok, how = one_line(text, out, adding=True)
    check("L-597: a shell's short box is added in one line", ok, how)
    crust = json.loads(out)["objects"][0]["features"]["interior"]["crust"]
    check("L-597: it sits beside the shell's words, after its last word",
          list(crust.keys()).index("box_short")
          == list(crust.keys()).index("info_url") + 1,
          "members: %s" % list(crust.keys()))
    again = W.edit(out, [(CRUST + "/box_short", {"whole": [1, 2]})])
    ok, how = one_line(out, again, adding=False)
    check("L-597: a short box already served is replaced in one line", ok, how)
    belts = "/objects/0/features/belts/box_shorts"
    out = W.edit(text, [(belts, [None, {"figures": [1, 4]}])])
    ok, how = one_line(text, out, adding=True)
    check("L-597: a belt group's short boxes are added in one line", ok, how)
    for bad, what in (({"whole": [2, 1]}, "falling numbers"),
                      ({"whole": [1, 1]}, "a number twice"),
                      ({"whole": [0, 2]}, "a number below 1"),
                      ({"whole": [True]}, "true for a number"),
                      ({"whole": []}, "no numbers"),
                      ({"wholly": [1]}, "a depth that is no box"),
                      ({}, "an empty map"),
                      ([1, 2], "a list, not a map")):
        try:
            W.edit(text, [(CRUST + "/box_short", bad)])
            FAILURES.append("L-597: a short box with %s was written" % what)
        except W.WriteRefused:
            pass
        CHECKS[0] += 1
    for bad, what in (([{"whole": [1]}], "one entry for two names"),
                      ([None, None], "no short box at all")):
        try:
            W.edit(text, [(belts, bad)])
            FAILURES.append("L-597: box_shorts with %s was written" % what)
        except W.WriteRefused:
            pass
        CHECKS[0] += 1
    try:
        W.edit(text, [("/objects/0/features/interior/planet_radius/box_short",
                       short)])
        FAILURES.append("L-597: a short box was written on a number")
    except W.WriteRefused:
        pass
    CHECKS[0] += 1


def fixture_checks():
    text = FIXTURE

    # 1. No edit, no change.
    check("no-edit round trip", W.edit(text, []) == text)

    # 2. One description, one line.
    out = W.edit(text, [(CRUST + "/description", "A different sentence.")])
    check("one description changes one line", delta(text, out) == (1, 1),
          "%d removed, %d added" % delta(text, out))
    check("the description reads back",
          json.loads(out)["objects"][0]["features"]["interior"]["crust"]
          ["description"] == "A different sentence.")

    # 3. THE ALLOW LIST. What may be written is a map built from the
    #    config, not a list of exceptions, so anything not in it is
    #    refused whatever it is. Claude Fable 5.1's review of
    #    2026-09-18 found the previous design would change a room's
    #    slug and a shell's colour, either of which breaks a room.
    cfg0 = json.loads(text)
    allowed = W.editable_paths(cfg0)
    # L-452: plus the source_note of each served number carrying an
    # orrery_constant that is not a shell -- the crust's radius and the
    # two planet radii here. L-597: plus a short box's numbers on each
    # of the two shells and on the belt group.
    check("the allow list holds the shell words and nothing else",
          len(allowed) == 2 * len(W.WORD_FIELDS) + 2 * 2 + 2 + 2 + 3 + 3,
          "%d path(s): %s" % (len(allowed), sorted(allowed)[:3]))
    short_checks(text)
    check("L-452: a served number's source_note is on the allow list",
          CRUST + "/radius/source_note" in allowed and
          "/objects/0/features/belts/planet_radius/source_note" in allowed)

    # L-452: a number's note is added after its link, changed in place,
    # and removed, comma and all, leaving the file as it was.
    out = W.edit(text, [(CRUST + "/radius/source_note", "drawn as chosen")])
    back = json.loads(out)["objects"][0]["features"]["interior"]["crust"]
    check("L-452: a number's source_note is added, one line",
          back["radius"]["source_note"] == "drawn as chosen" and
          delta(text, out) == (1, 2), "%d removed, %d added" % delta(text, out))
    gone = W.edit(out, [(CRUST + "/radius/source_note", None)])
    check("L-452: removing it gives back the file byte for byte",
          gone == text)
    out2 = W.edit(text, [(CRUST + "/source", "Someone 2020, p. 3")])
    out2 = W.edit(out2, [(CRUST + "/source_note", "A note.")])
    check("L-452: a shell's source_note removed, comma and all",
          W.edit(out2, [(CRUST + "/source_note", None)]) ==
          W.edit(text, [(CRUST + "/source", "Someone 2020, p. 3")]))
    refuses("L-452: removing a word that is not a source_note",
            lambda: W.edit(text, [(CRUST + "/note", None)]),
            expect_in="cannot be removed")
    refuses("L-452: removing a source_note that is not served",
            lambda: W.edit(text, [(CRUST + "/source_note", None)]),
            expect_in="nothing to remove")

    #    The six that get their OWN sentence, because "not editable" is
    #    less use than "change it in constants_new.py". The message must
    #    say "is not editable here" -- not merely mention the field. A
    #    locked number is refused by the type check too, and a test that
    #    only looked for the word would pass with the refusal emptied:
    #    the word is in the path. That hole was found by emptying it.
    for field, where in (("value", CRUST + "/radius/value"),
                         ("unit", CRUST + "/radius/unit"),
                         ("figures", CRUST + "/radius/figures"),
                         ("orrery_constant", CRUST + "/radius/orrery_constant"),
                         ("_declared", "/objects/0/arrival/_declared"),
                         ("_comment",
                          "/objects/0/features/interior/mantle/_comment")):
        refuses("refuse " + field,
                lambda w=where: W.edit(text, [(w, "anything")]),
                expect_in="is not editable here")

    #    And the ones a refusal list would have let through.
    for name, where, value in (
            ("a room's slug", "/objects/0/slug", "testbodyx"),
            ("a shell's colour", CRUST + "/color", "zzz"),
            ("a belt's colour", "/objects/0/features/belts/colors/0", "zzz"),
            ("a key nobody serves", CRUST + "/whatever", "x"),
            ("the objects list itself", "/objects", "x")):
        refuses("refuse " + name,
                lambda w=where, v=value: W.edit(text, [(w, v)]),
                expect_in="not something this editor changes")

    # 4. A batch with one refusal writes nothing.
    refuses("a batch with one refusal writes nothing",
            lambda: W.edit(text, [(CRUST + "/note", "fine"),
                                  (CRUST + "/radius/value", 2.0)]))

    # 5. Awkward text.
    awkward = ('He said "yes" \\ then left. Cafe\u0301 au lait. '
               + "A very long line " * 20)
    out = W.edit(text, [(CRUST + "/description", awkward)])
    back = json.loads(out)["objects"][0]["features"]["interior"]["crust"]
    check("awkward text reads back exactly", back["description"] == awkward)
    check("the file stays ASCII", all(ord(c) < 128 for c in out))

    # 5b. A word the shell does not carry is ADDED, one line, nothing else.
    #     The fixture's mantle has no note, source or link -- as the Sun's
    #     core has no note in the real file.
    out = W.edit(text, [("/objects/0/features/interior/mantle/note",
                         "A caveat that was not there before.")])
    ok, how = one_line(text, out, adding=True)
    check("a missing word is added as one line", ok, how)
    check("the added word reads back",
          json.loads(out)["objects"][0]["features"]["interior"]["mantle"]
          ["note"] == "A caveat that was not there before.")
    refuses("a field that is not one of the six is not added",
            lambda: W.edit(text, [(CRUST + "/colour", "blue")]),
            expect_in="colour")
    refuses("a word is not added to something that is not a shell",
            lambda: W.edit(text, [("/objects/0/arrival/note", "x")]),
            expect_in="not something this editor changes")

    # 5c. Empty words. An ADDED one is noise and is refused; an existing
    #     one may be emptied, because the page reads an empty string as
    #     no word at all and this writer cannot remove a member. A name
    #     may never be emptied: the shell list is keyed off it.
    refuses("an empty word is not ADDED",
            lambda: W.edit(text, [
                ("/objects/0/features/interior/mantle/note", "   ")]),
            expect_in="not worth adding")
    out = W.edit(text, [(CRUST + "/note", "")])
    check("an existing word may be emptied",
          json.loads(out)["objects"][0]["features"]["interior"]["crust"]
          ["note"] == "")
    refuses("a name may not be emptied",
            lambda: W.edit(text, [(CRUST + "/name", "")]),
            expect_in="cannot be emptied")

    # 5d. A belt's words are reachable by index; its drawing choices
    #     are not. Whether the WINDOW offers them is a separate choice.
    out = W.edit(text, [("/objects/0/features/belts/descriptions/1",
                         "A different outer belt.")])
    check("a belt's description writes by index",
          json.loads(out)["objects"][0]["features"]["belts"]
          ["descriptions"][1] == "A different outer belt.")
    refuses("a belt index past the end refuses",
            lambda: W.edit(text, [("/objects/0/features/belts/names/9", "x")]),
            expect_in="not something this editor changes")

    # 6. The arrival block.
    out = W.edit(text, [(DRAWN, ["crust", "mantle"]), (MOON, True)])
    arr = json.loads(out)["objects"][0]["arrival"]
    check("drawn writes a list of strings", arr["drawn"] == ["crust", "mantle"])
    check("moon writes true", arr["moon"] is True)
    refuses("a number offered to moon refuses",
            lambda: W.edit(text, [(MOON, 1)]), expect_in="true or false")
    refuses("a list holding a number refuses",
            lambda: W.edit(text, [(DRAWN, ["crust", 7])]))
    refuses("a string offered to drawn refuses",
            lambda: W.edit(text, [(DRAWN, "crust")]))
    refuses("drawn naming a shell the room does not draw refuses",
            lambda: W.edit(text, [(DRAWN, ["crust", "nosuch"])]),
            expect_in="does not draw")
    out = W.edit(text, [(DRAWN, ["crust", "belts"])])
    check("drawn may name a group served as parallel lists",
          json.loads(out)["objects"][0]["arrival"]["drawn"] == ["crust", "belts"])
    refuses("a list offered to a string field refuses",
            lambda: W.edit(text, [(CRUST + "/name", ["Crust"])]))

    # 7. A path that does not exist, and other path errors.
    refuses("a missing key names the step",
            lambda: W.edit(text, [(CRUST + "/nosuch", "x")]),
            expect_in="nosuch")
    refuses("a missing room names the step",
            lambda: W.edit(text, [("/objects/9/slug", "x")]),
            expect_in="9")
    refuses("a path must start with a slash",
            lambda: W.edit(text, [("objects/0/slug", "x")]), expect_in="/")
    refuses("the same path twice in one save refuses",
            lambda: W.edit(text, [(CRUST + "/note", "a"),
                                  (CRUST + "/note", "b")]),
            expect_in="twice")

    # 8. The shell list and the arrival choices.
    cfg = json.loads(text)
    shells = W.shell_fields(cfg, "testbody")
    keys = sorted(k for k, _g, _p, _l in shells)
    check("the shell list is the members carrying a name",
          keys == ["crust", "mantle"], repr(keys))
    rows = W.arrival_choices(cfg, "testbody")
    covered = sum(c for _k, _l, c in rows)
    check("the arrival choices cover every drawn shell",
          covered == 4 and len(rows) == 3,
          "%d row(s) covering %d shell(s)" % (len(rows), covered))
    belts = [r for r in rows if r[2] > 1]
    check("a group served as a names list is one row covering several",
          len(belts) == 1 and belts[0][0] == "belts", repr(belts))

    # 9. A room kept in the "rooms" section (L-404).
    check("room_ids lists the body room and the section's room",
          W.room_ids(cfg) == ["testbody", "testroom"], repr(W.room_ids(cfg)))
    check("the section's _comment is not a room",
          "_comment" not in W.room_ids(cfg))
    choices = W.arrival_choices(cfg, "testroom")
    check("a section room ticks its rows, the Sun aside, labelled as served",
          choices == [("testbody", "Test Body", 1),
                      ("farbody", "Far Body (a See more row)", 1)],
          repr(choices))
    check("a section room's arrival paths are drawn and highlight",
          W.arrival_paths(cfg, "testroom") == {"drawn": ROOM_DRAWN,
                                               "highlight": ROOM_HIGHLIGHT})
    check("a section room has no shells",
          W.shell_fields(cfg, "testroom") == [])
    out = W.edit(text, [(ROOM_DRAWN, ["testbody", "farbody"])])
    check("a section room's drawn writes as one line",
          delta(text, out) == (1, 1), "%d removed, %d added" % delta(text, out))
    check("and reads back",
          json.loads(out)["rooms"]["testroom"]["arrival"]["drawn"]
          == ["testbody", "farbody"])
    out = W.edit(text, [(ROOM_HIGHLIGHT, "farbody")])
    check("a section room's highlight writes as one line",
          delta(text, out) == (1, 1), "%d removed, %d added" % delta(text, out))
    check("and reads back",
          json.loads(out)["rooms"]["testroom"]["arrival"]["highlight"]
          == "farbody")
    refuses("drawn naming the Sun refuses, saying it is always drawn",
            lambda: W.edit(text, [(ROOM_DRAWN, ["sun"])]),
            expect_in="always drawn")
    refuses("drawn naming no row refuses",
            lambda: W.edit(text, [(ROOM_DRAWN, ["testbody", "nosuch"])]),
            expect_in="nosuch")
    refuses("the highlight naming the Sun refuses",
            lambda: W.edit(text, [(ROOM_HIGHLIGHT, "sun")]),
            expect_in="highlight")
    refuses("the highlight naming no row refuses",
            lambda: W.edit(text, [(ROOM_HIGHLIGHT, "nosuch")]),
            expect_in="nosuch")
    refuses("the highlight may not be emptied",
            lambda: W.edit(text, [(ROOM_HIGHLIGHT, "")]))
    refuses("a list offered to the highlight refuses",
            lambda: W.edit(text, [(ROOM_HIGHLIGHT, ["farbody"])]))
    for name, where in (
            ("a drawer row's slug", "/rooms/testroom/drawer/rows/1/slug"),
            ("a drawer row's label", "/rooms/testroom/drawer/rows/1/label"),
            ("a row's See more flag", "/rooms/testroom/drawer/rows/2/see_more"),
            ("a room key nobody serves", "/rooms/nosuch/arrival/drawn")):
        refuses("refuse " + name,
                lambda w=where: W.edit(text, [(w, "x")]),
                expect_in="not something this editor changes")
    refuses("refuse the section room's _declared",
            lambda: W.edit(text, [("/rooms/testroom/arrival/_declared", "x")]),
            expect_in="is not editable here")
    refuses("refuse the section's _comment",
            lambda: W.edit(text, [("/rooms/_comment", "x")]),
            expect_in="is not editable here")
    out = W.edit(text, [(ROOM_DRAWN, ["farbody"]), (DRAWN, ["mantle"])])
    back = json.loads(out)
    check("one save may change a body room and a section room together",
          back["rooms"]["testroom"]["arrival"]["drawn"] == ["farbody"]
          and back["objects"][0]["arrival"]["drawn"] == ["mantle"])

    # 10. A linked shell's citation is the orrery's (L-421 part 3).
    linked_cfg = json.loads(FIXTURE)
    linked_cfg["objects"][0]["features"]["interior"]["crust"][
        "orrery_constant"] = "constants_new.py::TEST_CRUST_LINK"
    linked = json.dumps(linked_cfg, indent=2)
    linked_allowed = W.editable_paths(linked_cfg)
    check("10: a linked shell's source is not in the allow list",
          CRUST + "/source" not in linked_allowed)
    check("10: a linked shell's source_note is in the allow list",
          CRUST + "/source_note" in linked_allowed)
    check("10: an unlinked shell's source is still a word",
          CRUST + "/source" in allowed)
    refuses("10: writing a linked shell's source refuses, naming where "
            "the words go",
            lambda: W.edit(linked, [(CRUST + "/source", "My wording")]),
            expect_in="go in source_note")
    out = W.edit(linked, [(CRUST + "/source_note", "What the number is for.")])
    check("10: a linked shell's source_note is added and reads back",
          json.loads(out)["objects"][0]["features"]["interior"]["crust"]
          .get("source_note") == "What the number is for.")

    # 11. An object's parent is its fetched centre (L-515, ruling 6).
    tree_cfg = json.loads(FIXTURE)
    tree_cfg["objects"][0]["parent"] = "farbody"
    tree_cfg["objects"][0]["center_slug"] = "farbody"
    tree_cfg["objects"][1]["parent"] = None
    tree_cfg["objects"][1]["center_slug"] = "farbody"
    tree = json.dumps(tree_cfg, indent=2)
    tree_allowed = W.editable_paths(tree_cfg)
    check("11: an object's parent is in the allow list",
          "/objects/0/parent" in tree_allowed)
    check("11: the root's null parent is not offered",
          "/objects/1/parent" not in tree_allowed)
    tree_cfg["objects"][0]["center_slug"] = "testbody_centre"
    moved = json.dumps(tree_cfg, indent=2)
    out = W.edit(moved, [("/objects/0/parent", "testbody_centre")])
    check("11: the fetched centre is accepted as the parent, and reads back",
          json.loads(out)["objects"][0]["parent"] == "testbody_centre")
    refuses("11: any parent but the fetched centre refuses, saying so",
            lambda: W.edit(tree, [("/objects/0/parent", "sun")]),
            expect_in="the fetched centre rules the tree")
    refuses("11: the root's parent refuses",
            lambda: W.edit(tree, [("/objects/1/parent", "farbody")]))

    # 12. A centre gets its opening (L-515 step 2b, part 2; ruling 16).
    centre_cfg = {"objects": [
        {"slug": "giant", "trace_policy": "none", "features": {}},
        {"slug": "littlemoon", "center_slug": "giant", "trace_policy": "none"},
        {"slug": "rock", "center_slug": "sun", "trace_policy": "none"}]}
    ctext = json.dumps(centre_cfg, indent=2) + "\n"
    out = W.add_arrival(ctext, "giant", [], False)
    got = json.loads(out)["objects"][0].get("arrival")
    check("12: a centre with none is given its opening, and it reads back",
          got == {"_declared": W.CENTRE_ARRIVAL_DECLARED, "drawn": [], "moon": False},
          repr(got))
    check("12: only the block is added, after trace_policy",
          out.replace(out[out.index('"trace_policy": "none",\n      "arrival"') + 23:
                          out.index("},", out.index('"arrival"')) + 2], "") == ctext,
          "something else moved")
    check("12: the added block's drawn and moon are then on the allow list",
          "/objects/0/arrival/drawn" in W.editable_paths(json.loads(out)) and
          "/objects/0/arrival/moon" in W.editable_paths(json.loads(out)))
    refuses("12: a body that is no centre is refused, saying so",
            lambda: W.add_arrival(ctext, "rock", [], False), expect_in="no centre")
    refuses("12: a centre that has a block is refused",
            lambda: W.add_arrival(out, "giant", [], False), expect_in="already has")
    refuses("12: an opening naming a shell the centre does not draw is refused",
            lambda: W.add_arrival(ctext, "giant", ["rings"], False),
            expect_in="does not draw")
    refuses("12: a moon flag that is not true or false is refused",
            lambda: W.add_arrival(ctext, "giant", [], 0))
    # L-558, Pluto's fold, Part 4 (Tony's ruling 2, Dec 7, and his "Yes"
    # of Dec 8): an opening that names some of the centre's children.
    two = W.add_arrival(ctext, "giant", [], False, children=["littlemoon"])
    got2 = json.loads(two)["objects"][0].get("arrival")
    check("12: an opening naming a child writes children, and it reads back",
          got2 == {"_declared": W.CENTRE_ARRIVAL_DECLARED, "drawn": [],
                   "moon": False, "children": ["littlemoon"]}, repr(got2))
    check("12: with children left out, no children member is written",
          "children" not in (got or {}))
    refuses("12: children naming a body not folded under the centre is refused",
            lambda: W.add_arrival(ctext, "giant", [], False, children=["rock"]),
            expect_in="not one of its children")
    refuses("12: children that is not a list of names is refused",
            lambda: W.add_arrival(ctext, "giant", [], False, children="littlemoon"))

    # 13. A room's three views, the pilot (L-578, Tony's rulings of Dec 9).
    steps = [
        {"key": "world", "label": "World", "drawn": ["crust"],
         "guides": ["testbody-terminator"], "moon": True, "grid": False,
         "box": "description"},
        {"key": "everything", "label": "Everything",
         "drawn": ["crust", "mantle", "belts"], "guides": [],
         "moon": True, "grid": True, "box": "whole"}]
    vout = W.add_views(text, "testbody", steps)
    vgot = json.loads(vout)["objects"][0].get(W.VIEWS)
    check("13: a room is given its views, and they read back",
          vgot == {"_declared": W.VIEWS_DECLARED, "steps": steps}, repr(vgot))
    vbefore = json.loads(text)
    vafter = json.loads(vout)
    del vafter["objects"][0][W.VIEWS]
    check("13: only the views block is added", vafter == vbefore)
    check("13: the block sits right after the arrival block",
          vout.index('"%s"' % W.VIEWS) > vout.index('"arrival"') and
          vout.index('"%s"' % W.VIEWS) < vout.index('"features"'))
    vallowed = W.editable_paths(json.loads(vout))
    check("13: each step's members are then on the allow list",
          all("/objects/0/views/steps/%d/%s" % (i, f) in vallowed
              for i in (0, 1)
              for f in ("label", "drawn", "guides", "moon", "grid", "box")))
    check("13: a step's key is not on the allow list",
          "/objects/0/views/steps/0/key" not in vallowed)
    moved = W.edit(vout, [("/objects/0/views/steps/0/drawn", ["crust", "belts"]),
                          ("/objects/0/views/steps/0/box", "figures")])
    check("13: a step's drawn and box write, and read back",
          json.loads(moved)["objects"][0]["views"]["steps"][0]["drawn"] ==
          ["crust", "belts"] and
          json.loads(moved)["objects"][0]["views"]["steps"][0]["box"] == "figures")
    refuses("13: a step naming a shell the room does not draw is refused",
            lambda: W.edit(vout, [("/objects/0/views/steps/0/drawn", ["rings"])]),
            expect_in="does not draw")
    refuses("13: a guide key that is not a row's key is refused",
            lambda: W.edit(vout, [("/objects/0/views/steps/0/guides",
                                   ["Earth: Terminator"])]),
            expect_in="not a guide's key")
    refuses("13: a box that is not one of the three is refused",
            lambda: W.edit(vout, [("/objects/0/views/steps/0/box", "half")]),
            expect_in="must be one of")
    refuses("13: an empty label is refused",
            lambda: W.edit(vout, [("/objects/0/views/steps/0/label", " ")]))
    refuses("13: a room that has views is refused a second block",
            lambda: W.add_views(vout, "testbody", steps), expect_in="already has")
    refuses("13: a body with no arrival block is refused",
            lambda: W.add_views(text, "farbody", steps), expect_in="no arrival")
    refuses("13: a step missing a member is refused",
            lambda: W.add_views(text, "testbody", [dict(
                (k, v) for k, v in steps[0].items() if k != "grid")]),
            expect_in="exactly")
    refuses("13: two steps with one key are refused",
            lambda: W.add_views(text, "testbody", [steps[0], steps[0]]))
    refuses("13: a step's drawn naming a shell the room does not draw is "
            "refused on adding",
            lambda: W.add_views(text, "testbody", [dict(steps[0], drawn=["rings"])]),
            expect_in="does not draw")

    # 14. A views block's record restated (L-578, Dec 11, 2026).
    rout = W.restate_views(vout, "testbody", "A new record.")
    rgot = json.loads(rout)["objects"][0][W.VIEWS]
    check("14: a views block's _declared is restated, and it reads back",
          rgot == {"_declared": "A new record.", "steps": steps}, repr(rgot))
    rbefore = json.loads(vout)
    rafter = json.loads(rout)
    rafter["objects"][0][W.VIEWS]["_declared"] = W.VIEWS_DECLARED
    check("14: only the _declared changes", rafter == rbefore)
    check("14: the rest of the text is byte for byte the same",
          rout.replace('"A new record."', W.render(W.VIEWS_DECLARED)) == vout)
    refuses("14: a room with no views block is refused",
            lambda: W.restate_views(text, "testbody", "x"), expect_in="no views block")
    refuses("14: an unknown room is refused",
            lambda: W.restate_views(vout, "nosuch", "x"), expect_in="no object")
    refuses("14: an empty record is refused",
            lambda: W.restate_views(vout, "testbody", "  "), expect_in="emptied")
    refuses("14: a record that is not a string is refused",
            lambda: W.restate_views(vout, "testbody", ["x"]))
    eout = W.restate_views(vout, "testbody", "caf\u00e9")
    check("14: a non-ASCII record is written escaped, the file ASCII",
          all(ord(c) < 128 for c in eout) and
          json.loads(eout)["objects"][0][W.VIEWS]["_declared"] == "caf\u00e9")
    refuses("14: edit() still refuses a _declared",
            lambda: W.edit(vout, [("/objects/0/views/_declared", "x")]))

    # 15. A planet's three views (L-558 and L-593, Build 3, Dec 18, 2026).
    pcfg = json.loads(ctext)
    pcfg["objects"][0]["features"] = {
        "interior": {"crust": {"name": "Crust", "radius": {"value": 1, "unit": "km"}}},
        "ring_system": {"main_ring": {"inner_radius_km": 1, "outer_radius_km": 2}},
        "radiation_belts": {"belt_distances": [2, 3]}}
    ptext = W.add_arrival(json.dumps(pcfg, indent=2) + "\n", "giant", [], False)
    psteps = [
        {"key": "world", "label": "World", "drawn": ["crust", "main_ring"],
         "guides": [], "moon": False, "children": ["littlemoon"], "grid": True,
         "box": "see"},
        {"key": "measured", "label": "Measured",
         "drawn": ["crust", "main_ring", "radiation_belts"], "guides": [],
         "moon": False, "children": ["littlemoon"], "grid": True, "box": "measure"},
        {"key": "everything", "label": "Everything",
         "drawn": ["crust", "main_ring", "radiation_belts"], "guides": [],
         "moon": False, "children": [], "grid": True, "box": "infer"}]
    pout = W.add_views(ptext, "giant", psteps, W.PLANET_VIEWS_DECLARED)
    pgot = json.loads(pout)["objects"][0].get(W.VIEWS)
    check("15: a planet is given its views, children, rings and belts "
          "included, and they read back",
          pgot == {"_declared": W.PLANET_VIEWS_DECLARED, "steps": psteps}, repr(pgot))
    check("15: children is written after moon",
          pout.index('"moon": false, "children": ["littlemoon"], "grid"') > 0)
    pallowed = W.editable_paths(json.loads(pout))
    check("15: a step's children is on the allow list",
          "/objects/0/views/steps/0/children" in pallowed)
    pmoved = W.edit(pout, [("/objects/0/views/steps/2/children", ["littlemoon"])])
    check("15: a step's children writes, and reads back",
          json.loads(pmoved)["objects"][0]["views"]["steps"][2]["children"] ==
          ["littlemoon"])
    refuses("15: children naming a body that does not circle the planet is "
            "refused by edit()",
            lambda: W.edit(pout, [("/objects/0/views/steps/0/children", ["rock"])]),
            expect_in="does not circle")
    refuses("15: children naming a body that does not circle the planet is "
            "refused on adding",
            lambda: W.add_views(ptext, "giant", [dict(psteps[0], children=["rock"])]),
            expect_in="does not circle")
    refuses("15: a ring the planet does not serve is refused",
            lambda: W.add_views(ptext, "giant", [dict(psteps[0], drawn=["halo_ring"])]),
            expect_in="does not draw")
    refuses("15: an arrival block still may not name a ring (its own rule)",
            lambda: W.edit(pout, [("/objects/0/arrival/drawn", ["main_ring"])]),
            expect_in="does not draw")
    refuses("15: a member no step may carry is refused",
            lambda: W.add_views(ptext, "giant", [dict(psteps[0], rings=["main_ring"])]),
            expect_in="exactly")
    # 16. A body with no surface (L-596): the Pluto system's shape.
    btext = W.add_arrival(ctext, "giant", [], False, children=["littlemoon"])
    refuses("16: an opening's children stay while no view names them",
            lambda: W.drop_arrival_children(btext, "giant"),
            expect_in="would be lost")
    bsteps = [{"key": k, "label": k.title(), "drawn": [], "guides": [],
               "moon": False, "children": ["littlemoon"], "grid": True,
               "box": b} for k, b in (("world", "see"), ("measured", "measure"),
                                      ("everything", "infer"))]
    bviews = W.add_views(btext, "giant", bsteps, W.PLUTO_VIEWS_DECLARED)
    bout = W.drop_arrival_children(bviews, "giant")
    bgot = json.loads(bout)["objects"][0]
    check("16: a body with no surface is given views that draw no shell",
          bgot["views"] == {"_declared": W.PLUTO_VIEWS_DECLARED, "steps": bsteps})
    check("16: children leaves the opening, its record restated",
          bgot["arrival"] == {"_declared": W.WORLD_ARRIVAL_DECLARED,
                              "drawn": [], "moon": False}, repr(bgot["arrival"]))
    bback = json.loads(bout)
    bback["objects"][0]["arrival"] = json.loads(bviews)["objects"][0]["arrival"]
    check("16: nothing else in the file moves",
          bback == json.loads(bviews) and
          len(bviews.split("\n")) == len(bout.split("\n")) + 1)
    refuses("16: an opening with no children is refused",
            lambda: W.drop_arrival_children(bout, "giant"),
            expect_in="no children to take off")
    refuses("16: an unknown body is refused",
            lambda: W.drop_arrival_children(bviews, "nosuch"),
            expect_in="no object")
    refuses("16: a first view naming other bodies is refused",
            lambda: W.drop_arrival_children(
                W.add_views(btext, "giant", [dict(bsteps[0], children=[])]),
                "giant"), expect_in="would be lost")
    refuses("15: a box outside the six is refused",
            lambda: W.edit(pout, [("/objects/0/views/steps/0/box", "surface")]),
            expect_in="must be one of")
    check("15: see, measure and infer are boxes a step may take",
          all(b in W.VIEW_BOXES for b in ("see", "measure", "infer")))

    # Nothing above touched the fixture text itself.
    check("the fixture text is unchanged by all of that", text == FIXTURE)


# ----------------------------------------------------------------------
# The real config.
# ----------------------------------------------------------------------

def real_config_checks():
    path = os.path.join(ROOT, W.CONFIG)
    if not os.path.exists(path):
        FAILURES.append(
            "the real config is not at %s, so checks 1, 2 and 5 ran only on "
            "the fixture -- this run examined less than it looks like"
            % W.CONFIG)
        return
    raw = open(path, "rb").read()
    text = raw.decode("utf-8").replace("\r\n", "\n")

    check("real config: no edit, no change", W.edit(text, []) == text)

    # 13 and 14 on the real file (L-578, Dec 11, 2026): the Sun's views
    # block is exactly what add_views writes from its own steps on the file
    # without it, a Sun step naming Earth's crust is refused, and Earth's
    # record is the restated one.
    node = W.parse_with_spans(text)
    sun_i = W.object_index(node.value, "sun")
    sun = node.value["objects"][sun_i] if sun_i is not None else {}
    if not isinstance(sun.get(W.VIEWS), dict):
        FAILURES.append("real config: the Sun serves no views block (L-578)")
    else:
        obj = node.members["objects"][0].items[sun_i]
        cut_from = obj.members["arrival"][0].end
        cut_to = obj.members[W.VIEWS][0].end
        without = text[:cut_from] + text[cut_to:]
        sun_steps = sun[W.VIEWS]["steps"]
        check("real config: add_views writes the Sun's block byte for byte "
              "from its own steps",
              W.add_views(without, "sun", sun_steps,
                          sun[W.VIEWS]["_declared"]) == text)
        check("real config: the Sun's record is SUN_VIEWS_DECLARED",
              sun[W.VIEWS]["_declared"] == W.SUN_VIEWS_DECLARED)
        refuses("real config: a Sun step naming Earth's crust is refused",
                lambda: W.add_views(without, "sun", [dict(sun_steps[0],
                                                          drawn=["crust"])]),
                expect_in="does not draw")
    earth_i = W.object_index(node.value, "earth")
    earth_views = (node.value["objects"][earth_i].get(W.VIEWS)
                   if earth_i is not None else None) or {}
    check("real config: Earth's views record is the restated one, not the "
          "pilot's", earth_views.get("_declared") == W.EARTH_VIEWS_DECLARED,
          repr(earth_views.get("_declared"))[:120])

    cfg = json.loads(text)
    # A ROOM is an object with an arrival block: the exhibits the editor
    # serves. Jupiter and Saturn carry feature blocks and no room, and
    # their members carry no served `name` (L-231), so they have nothing
    # for this editor to edit. That is reported, not counted as a
    # failure, and not passed over in silence either.
    rooms = [o["slug"] for o in cfg["objects"] if isinstance(o.get("arrival"), dict)]
    others = [o["slug"] for o in cfg["objects"]
              if isinstance(o.get("features"), dict) and o["features"]
              and not isinstance(o.get("arrival"), dict)]
    check("real config: at least one room has an arrival block", bool(rooms),
          "none found")
    if others:
        print("    not rooms, so not editable here: %s" % ", ".join(others))
    if not rooms:
        return

    # 9 on the real file. Every key of the "rooms" section that holds an
    # arrival block must be in the room list -- worked out here from the
    # raw JSON rather than by asking room_ids(), so the check does not
    # agree with the code by construction. On 2026-10-01 the Solar
    # System room was missing from it.
    section = cfg.get(W.ROOMS) if isinstance(cfg.get(W.ROOMS), dict) else {}
    expected = [k for k, v in section.items()
                if not k.startswith("_") and isinstance(v, dict)
                and isinstance(v.get("arrival"), dict)]
    listed = W.room_ids(cfg)
    for key in expected:
        check("real config: the room list holds %s" % key, key in listed,
              "listed: %s" % ", ".join(listed))
    collided = sorted(set(expected) & set(rooms))
    check("real config: no rooms-section key is also a body room's slug",
          not collided, ", ".join(collided))
    for key in expected:
        if key not in listed:
            continue
        paths = W.arrival_paths(cfg, key)
        choices = W.arrival_choices(cfg, key)
        keys = [k for k, _l, _c in choices]
        labels = [l for _k, l, _c in choices]
        check("real config: %s has rows to tick" % key, bool(keys))
        check("real config: %s's tick labels are all different" % key,
              len(set(labels)) == len(labels), repr(labels))
        check("real config: %s does not offer the Sun as a tick" % key,
              W.CENTRE_ROW not in keys)
        writes = 0
        if "drawn" in paths:
            out = W.edit(text, [(paths["drawn"], keys)])
            ok, how = one_line(text, out, adding=False)
            check("real config: %s's drawn, every row ticked, is one line"
                  % key, ok, how)
            check("real config: %s's drawn stays ASCII" % key,
                  all(ord(c) < 128 for c in out))
            writes += 1
        if "highlight" in paths:
            for choice in keys:
                out = W.edit(text, [(paths["highlight"], choice)])
                if out == text:
                    continue        # the row already highlighted
                ok, how = one_line(text, out, adding=False)
                check("real config: %s highlight %s is one line"
                      % (key, choice), ok, how)
                writes += 1
        print("    %s: %d tick(s) (%s); %d opening-view write(s) tried, "
              "each one line" % (key, len(keys), ", ".join(keys), writes))

    for slug in rooms:
        shells = W.shell_fields(cfg, slug)
        # L-515 step 2b: a centre whose opening is its symbol alone (Jupiter,
        # Saturn) has a block and, until its shells carry served names, none
        # to edit; that is expected, and printed.
        arr = cfg["objects"][W.object_index(cfg, slug)].get("arrival") or {}
        if not shells and arr.get("drawn") == [] and W.is_centre(cfg, slug):
            print("    %s: a centre opening on its symbol alone, no named "
                  "shells to edit yet" % slug)
            continue
        check("real config: %s has shells to edit" % slug, bool(shells))
        if not shells:
            continue
        # EVERY shell and EVERY word field, replaced or added. A sample
        # of one would pass while a shell shaped differently failed.
        replaced = added = mirror_owned = 0
        for _key, group, where, _label in shells:
            member = cfg["objects"][W.object_index(cfg, slug)]["features"][group]
            held = member[where.rsplit("/", 1)[1]]
            for field in W.WORD_FIELDS:
                if ("orrery_constant" in held
                        and field in W.LINKED_ONLY_MIRROR):
                    # Check 10 on the real file: the orrery's citation.
                    refuses("real config: %s %s/%s refuses"
                            % (slug, where.rsplit("/", 1)[1], field),
                            lambda w=where, f=field: W.edit(
                                text, [(w + "/" + f, "My wording")]),
                            expect_in="go in source_note")
                    mirror_owned += 1
                    continue
                missing = field not in held
                try:
                    out = W.edit(text, [(where + "/" + field,
                                         'A "quoted" test \\ with cafe\u0301.')])
                except W.WriteRefused as err:
                    FAILURES.append("real config: %s/%s/%s refused -- %s"
                                    % (slug, group, field, err))
                    CHECKS[0] += 1
                    continue
                ok, how = one_line(text, out, adding=missing)
                check("real config: %s %s/%s is one line"
                      % (slug, where.rsplit("/", 1)[1], field), ok, how)
                if not all(ord(c) < 128 for c in out):
                    FAILURES.append("real config: %s/%s stopped being ASCII"
                                    % (slug, field))
                    CHECKS[0] += 1
                try:
                    json.loads(out)
                except ValueError as err:
                    FAILURES.append("real config: %s/%s would not parse -- %s"
                                    % (slug, field, err))
                    CHECKS[0] += 1
                if missing:
                    added += 1
                else:
                    replaced += 1
        print("    %s: %d word(s) replaced and %d added, across %d shell(s); "
              "%d linked shell citation(s) refused, the orrery's"
              % (slug, replaced, added, len(shells), mirror_owned))
    real_allowed = W.editable_paths(cfg)
    print("    the allow list holds %d path(s) across %d room(s) (%s); "
          "every other path in the file is refused"
          % (len(real_allowed), len(W.room_ids(cfg)),
             ", ".join(W.room_ids(cfg))))
    check("real config: nothing outside a room is editable",
          not any(p.startswith("/objects/%d/" % W.object_index(cfg, other))
                  and not p.endswith("/" + W.TREE_FIELD)
                  and p != "/objects/%d/%s" % (W.object_index(cfg, other),
                                               W.SHORT_FIELD)
                  for other in others for p in real_allowed),
          "a non-room path is in the allow list")

    # save() on a copy: the good half of a refused batch must not land.
    work = tempfile.mkdtemp(prefix="store_writer_")
    try:
        os.makedirs(os.path.join(work, "data"))
        copy = os.path.join(work, W.CONFIG)
        shutil.copyfile(path, copy)
        before = open(copy, "rb").read()
        shells = W.shell_fields(cfg, rooms[0])
        where = shells[0][2]
        field = "description"
        try:
            W.save(work, [(where + "/" + field, "this should not land"),
                          (where + "/radius/value", 1.0)])
            FAILURES.append("save(): a batch holding a refusal was written")
            CHECKS[0] += 1
        except W.WriteRefused:
            CHECKS[0] += 1
        check("save(): the file on disk is untouched after a refusal",
              open(copy, "rb").read() == before)

        count = W.save(work, [(where + "/" + field,
                               "a sentence the editor wrote")])
        check("save(): an accepted change is written", count == 1)
        after = open(copy, "rb").read()
        moved, how = one_line(before.decode("utf-8").replace("\r\n", "\n"),
                              after.decode("utf-8").replace("\r\n", "\n"),
                              adding=False)
        check("save(): only that one line moved", moved, how)
        check("save(): no edit writes nothing and says so",
              W.save(work, []) == 0)
    finally:
        shutil.rmtree(work, ignore_errors=True)


def main():
    print("=" * 70)
    print("  STORE WRITER -- the words change, nothing else does (L-334)")
    print("=" * 70)
    print("")
    fixture_checks()
    print("  fixtures: %d check(s) run on a config written into this file"
          % CHECKS[0])
    before = CHECKS[0]
    real_config_checks()
    print("  real config: %d more check(s) against %s"
          % (CHECKS[0] - before, W.CONFIG))
    print("")
    if FAILURES:
        print("FAILURES (%d of %d checks):" % (len(FAILURES), CHECKS[0]))
        for line in FAILURES:
            print("  " + line)
        return 1
    print("All %d store-writer checks passed: an allow list that lets "
          "through only a shell's words, a belt's words and the arrival "
          "settings, the rooms section's included; a no-edit round trip; one line per change; empty "
          "words handled; a refused batch writing nothing; awkward text; "
          "and the shell list matching the cache check's rule."
          % CHECKS[0])
    return 0


if __name__ == "__main__":
    sys.exit(main())
