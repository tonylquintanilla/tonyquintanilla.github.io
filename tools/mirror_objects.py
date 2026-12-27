"""
mirror_objects.py -- write each served object's identity, description and
NASA link into data/objects_config.json from the orrery's objects export,
and name every difference it finds.

WHAT THIS IS

    The orrery's object list (celestial_objects.py) is the one definition
    of each object. The website keeps COPIES of the facts it needs in
    data/objects_config.json, because that is the file the page and the
    cache builder read, and this tool writes them -- never a hand (Tony's
    rulings, 2026-10-01, L-395, option B, the pattern of
    tools/mirror_constants.py).

    An object is linked when the export carries a key spelled exactly as
    the object's "slug". The key is a field on the orrery entry, never
    shown, so renaming a display name cannot break the link.

WHAT IT WRITES, PER LINKED OBJECT

    name          the orrery entry's name
    horizons_id   the orrery entry's id. The cache builder queries
                  Horizons with this, so a change here reaches the served
                  cache only when the cache builder runs (the Cache in
                  step check fails until it has)
    id_type       the orrery entry's id_type, but ONLY where the entry
                  states one. A blank in the orrery is not a value: the
                  planets leave it blank there and say "majorbody" here,
                  and the website keeps its own where the list is silent
    description   the orrery entry's description, without its opening
                  "Horizons: ..." sentence (the room prints the id on its
                  own source line). Inserted after id_type if absent
    info_url      the orrery entry's NASA link. Inserted likewise
    period        the body's orbital period as the orrery serves it
                  (L-431, build 3): its kind (fetched from JPL, typed,
                  or none), the centre it is taken around and that
                  centre's words, the years and days each with its value,
                  figure count and printed text, the date JPL was asked,
                  and the words a typed or missing period carries. The
                  export's "record" -- the full days, the errors, the
                  elements -- is the orrery's and is not copied: the
                  website prints the period and draws around its centre,
                  and needs nothing else. The room reads this from the
                  config, so a period reaches a visitor on the push; the
                  ORBIT drawn around its centre follows only when the
                  cache builder runs, since the builder fetches the
                  elements around that centre. The Sun's period is null in
                  the export and nothing is written for it, nor for a
                  spacecraft's (L-443 build B). Inserted likewise, as one
                  line
    path          a spacecraft's path plan, the orrery's (L-443 build B,
                  path_plan.py): the day it was made, its span (JPL's own,
                  launch to where JPL's data ends), the backbone's step and
                  thinning, and each event's body, kind, moment, distance,
                  window and step (PATH_FIELDS, EVENT_FIELDS). The cache builder
                  fetches the path by it, whole again whenever the plan is
                  a new one, so a new plan reaches a visitor only when the
                  builder runs. Null for a body that is not a spacecraft,
                  and nothing is written then. Inserted likewise, as one
                  line. Since slice 2's comets, a comet on an open path's
                  plan too
    open_path     true for a comet the orrery marks as drawn as a path,
                  by its plan (L-443, slice 2's comets): the cache builder
                  fetches it as it fetches a spacecraft. Absent from the
                  export for every other body, and nothing is written then.
                  Inserted likewise
    mission_end   an ended mission's end day, 'YYYY-MM-DD', the day the
                  agency's own page says it ended (L-507, more voyages):
                  the room's text box prints it. Absent from the export
                  for every other body, and nothing is written then.
                  Inserted likewise
    end_note      an ended mission's sentence on what became of the craft
                  (the Pioneers still fly), which the text box prints after
                  its opening (L-507). Absent likewise; inserted likewise
    cutoff_note   where the orrery cuts a path short of JPL's data
                  (Akatsuki: cut on 2024-04-26, the last day JPL's
                  solution is fitted to tracking), the words after the
                  box's end day saying where the path is drawn to and why
                  (L-507). Absent likewise; inserted likewise.
                  L-554 (2026-11-25): also a craft still flying whose path
                  the orrery cuts (BepiColombo's was the first, at JPL's
                  fit date of 17 November 2026, no mission_end, taken
                  off at JPL's refit, December 2026): its cutoff_note
                  opens the box past its path's last day, and its
                  end_note follows. Copied as before; only the page reads
                  them differently. On a spacecraft's entry these two
                  are REMOVED when the export stops carrying them (WHAT
                  IT REMOVES, below)
    measured_note a sentence of what we measure, for a body with no surface
                  whose box is in three parts (L-596: the Pluto system,
                  the days Pluto and Charon take to go once around). The
                  page prints it in the Measured view and the i panel.
                  Absent likewise; inserted likewise. A body that loses it
                  is refused, as a description is
    inferred_note the sentence of what we infer, for the Everything view
                  (L-596). As measured_note in every way
    check         the check other astronomers made of JPL's place for a
                  body, where the orrery stores one (L-558: Morgado et al.
                  2022 for Io, Europa and Ganymede): the paper, its full
                  address, and each night's year and kilometres. The i
                  panel names it, and sentence 8's last clause prints only
                  where it is held

    A SHELL'S WORDS, FROM room_words (L-529, December 26, 2026). The export
    also carries, by body and shell, the words of a shell whose box and i
    panel the orrery writes whole (Mercury's sodium tail and Hill sphere):
    a title, a short box and a panel, each in three parts, one string to a
    bullet, and the panel's sources. Where the config serves a shell of
    that key under that body's features, this writes, on the shell:
    name          the title after "<body>: "
    words         {"box": {see, measure, infer}, "panel": the same}
    source_items  [{"text", "url"}], in the export's order; which bullet
                  each source speaks for is the orrery's and is not copied
    A shell the website does not draw yet is named, not refused. A shell
    here whose words the export no longer carries is refused: a person
    decides. The numbers beside them are tools/mirror_constants.py's.

    Every change is printed, field by field, with the old and the new
    value, so a fix is reported and not only made (Tony's ruling,
    2026-10-01: simple errors are fixed and reported).

WHEN A BODY CHANGES SIDE (L-510)

    The orrery draws a small body as a path when the e of its orbit
    solution in JPL's small-body database is at or above 1, and as an
    orbit below it (path_or_orbit.py), and the website follows the same
    rule (Tony, 2026-11-04, 23:47 Chicago: "the website should follow the
    same rule as the orrery, based on eccentricity"). When JPL's new
    solution moves a body across 1, the export's open_path tells this
    tool, which follows by itself:

    to an orbit   the config holds open_path true and the export serves
                  none. path and open_path are removed; availability
                  "path" -> "analytic", canonical_frame "arc-natural" ->
                  "heliocentric", trace_policy "full-arc" -> "none"; the
                  period the export now serves is inserted.
    to a path     the export serves open_path true and the config holds
                  an orbit's entry (availability "analytic"). The period
                  is removed; the three fields the other way; the path
                  plan and open_path inserted.

    Either way the entry's notes say what happened and when (a note that
    only described the old side is replaced; any other is kept after the
    new one), and every change is printed. Its drawer row is NOT moved:
    the drawer groups by JPL's class, which the export does not carry, so
    the change line names the row's group for a person to check. The
    builder then serves the body on its new side; the comet that first
    did this, piece C of C/2025 K1, stopped three nights at this tool
    while it refused, before this rule (L-510's note of 2026-11-05).

WHAT IT REFUSES (named, and the run exits 1)

    - the export or the config is missing or unreadable
    - a drawer row of the Solar System room whose slug has no key in the
      export: the room would show a body with no description or link
    - a field the export serves as null while the config holds one: the
      tool does not delete a person's words, so a person decides. Two
      exceptions: a side change, below, and a spacecraft's end_note and
      cutoff_note (WHAT IT REMOVES)
    - a side change whose entry does not hold the old side's
      availability, frame and trace: it was set by hand, so a person
      decides
    - an export older than schema 2, which carries no periods: the
      website's rooms print a period from this copy, so the orrery's
      export must be pulled again after the orrery has pushed (L-431)
    - a fetched period with no centre: it cannot be printed or drawn
      honestly, so it is refused rather than copied

WHAT IT REMOVES (L-554; Tony, 2026-12-10: "Yes to the mirror rule, with
these limits")

    On an entry whose category is "spacecraft", and on no other, an
    end_note or cutoff_note the config holds and the export no longer
    serves is removed. Those words come from the orrery's list and
    nowhere else (no other tool writes them), so taking them off there is
    the person deciding. Every other field the export stops serving is
    refused, as above, a description among them. Each removal is printed
    as a change, "<slug>.<field>: removed, the orrery's export no longer
    carries it (was ...)", and, when written, one line,

        NOTES REMOVED (2): bepicolombo.end_note, bepicolombo.cutoff_note

    (notes_removed_line, NOTES_REMOVED_WORDS), which the Daily Run reads
    from the pulls, writes into the night's record as "notes_removed" and
    on its pulls step, and puts in the night's commit title. The case:
    BepiColombo's cut, taken off in the orrery at JPL's refit; the mirror
    refused it on a throwaway night of 2026-12-10, red.

WHAT IT NAMES AND DOES NOT REFUSE (L-558; Tony, 2026-12-01, 20:26: "yes")

    A key in the export with no object of that slug in the config: a body
    the orrery lists that the website does not hold yet. Until December 1,
    2026 it was refused, and the night stopped red at this tool when the
    orrery keyed seven of Jupiter's moons before the website held them.
    Now every such key is named, every run while it is true, in the
    export's order (not_yet_held), and the run goes on:

        NOT YET ON THE WEBSITE (7): metis, adrastea, amalthea, thebe,
        europa, ganymede, callisto
        The orrery lists these bodies, but the website does not have
        them yet. ...

    The night's commit title carries the same line, after any WALKS NOT
    RUN and HELD words (daily_run.py --held-title), and the commit's lines
    the sentence (--held-lines). It goes away by itself when the website's
    list holds the bodies; no list of expected names is typed anywhere.
    What still catches a misspelled key: for a body with a drawer row,
    the drawer-row refusal above (red); for a body in the list with no
    drawer row, only this line.

RUN COMMAND

    python tools/mirror_objects.py           check: prints what would
                                             change; exits 1 if anything
                                             would, so a hand edit fails
    python tools/mirror_objects.py --write   writes the config

    gallery_maintenance_run.py runs --write as a generator, after the
    pull, and the check among the offline checkers.

IT EDITS IN PLACE

    It reads the config with mirror_constants.py's scanner, which records
    where each value sits, and replaces or inserts only those characters,
    so the hand formatting of the file survives and the diff shows only
    what moved.

Role: devtool
Domain: gallery

Module created: October 1, 2026 with Anthropic's Claude Opus 5.5
(L-395, the first build: the Solar System room's eleven bodies).
Module updated: October 14, 2026 with Anthropic's Claude Opus 5.5 (L-431,
build 3: each linked object's period is copied, without the orrery's
record; an export older than schema 2, and a fetched period with no
centre, are refused.)
Module updated: October 25, 2026 with Anthropic's Claude Opus 5.5 (L-443,
build B: a spacecraft's path plan is copied, without the orrery's
bookkeeping, for the cache builder to fetch the path by.)
Module updated: October 26, 2026 with Anthropic's Claude Opus 5.5 (L-443,
build B part 2: a comet's open_path mark is copied, and its path plan as a
spacecraft's is.)
Module updated: October 26, 2026, evening, with Anthropic's Claude Opus
5.5 (L-493: JPL's name for each body, the export's horizons_name, which
the Horizons check confirms, is copied, for the Solar System room's
search box to look in.)
Module updated: November 5, 2026 with Anthropic's Claude Opus 5.5 (L-510:
a body the orrery moves across e = 1 follows by itself, both ways; see
WHEN A BODY CHANGES SIDE. patch_L510_3_mirror_follows_e_rule.py.)
Module updated: November 5, 2026 with Anthropic's Claude Opus 5.5 (L-507,
more voyages: an ended mission's mission_end, end_note and cutoff_note
are copied.)
Module updated: November 18, 2026 with Anthropic's Claude Opus 5.5 (L-533,
ESCAPADE's path: a loiter's launch, JPL's first position, is copied with
its event, for the box's "From its launch on".)
Module updated: November 25, 2026 with Anthropic's Claude Opus 5.5 (L-554:
the docstring says a cutoff_note and end_note may come on a craft still
flying whose path the orrery cuts; the code is unchanged.)
Module updated: December 1, 2026 with Anthropic's Claude Opus 5.5 (L-558,
the folds after Mars: a key in the export with no object of that slug in
the config is named, NOT YET ON THE WEBSITE, and no longer refused, by
Tony's ruling of 20:26; not_yet_held, not_yet_line and not_yet_lines are
the line's one home, for the night's commit title too.)
Module updated: December 2, 2026 with Anthropic's Claude Opus 5.5 (L-558,
Jupiter's website half, Part 2, item 9: the export's check block -- the
check other astronomers made of JPL's place, Morgado et al. 2022 for Io,
Europa and Ganymede -- is copied to the entry as "check", for the i panel
and sentence 8's last clause.)
Module updated: December 4, 2026 with Anthropic's Claude Opus 5.5 (L-558,
Saturn's fold, Part 4: the export's prediction block -- for Pan,
Prometheus and Pandora, which JPL serves as a prediction past their data:
the sentence, without its four-figures half, and its sources -- is copied
to the entry as "prediction", for the box's line after its drawn-within
number and for the i panel.)
Module updated: December 10, 2026 with Anthropic's Claude Opus 5.5 (L-554,
BepiColombo's refit: on a spacecraft's entry an end_note or cutoff_note
the export no longer carries is removed and named, NOTES REMOVED, where
it was refused; every other field still is. Tony's ruling of Dec 10.)
Module updated: December 22, 2026 with Anthropic's Claude Opus 5.6 (L-596,
the Pluto system's three views: measured_note and inferred_note are
copied.)
Module updated: December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529:
the words of a shell the orrery writes whole, from room_words.)
"""

import json
import os
import sys
from datetime import datetime, timezone

from mirror_constants import (anchor_separator, member_separator,
                              parse_with_spans, render)

CONFIG = os.path.join("data", "objects_config.json")
EXPORT = os.path.join("data", "objects_export.json")
ROOM = "solar-system"
REPLACED = ("name", "horizons_id", "id_type")
INSERTED = ("description", "info_url", "period", "path", "open_path",
            "horizons_name", "mission_end", "end_note", "cutoff_note",
            "measured_note", "inferred_note",   # L-596: a body with no
                                                # surface, its box's parts
            "check",   # L-558: the check on record, where the orrery
                       # stores one
            "prediction")   # L-558, Saturn's fold: JPL's prediction past
                            # its data, the sentence and its sources
MIN_SCHEMA = 2
# L-554 (Tony, 2026-12-10): the two fields removed from a spacecraft's
# entry when the export stops carrying them; every other is refused.
CRAFT_NOTES = ("end_note", "cutoff_note")
NOTES_REMOVED_WORDS = "NOTES REMOVED"
REMOVED_MARK = ": removed, the orrery's export no longer carries it"

# L-443 build B: what the config holds of a spacecraft's path plan -- what
# the cache builder fetches by and the room names -- and of each event,
# what the builder fetches around it and thins it by (its distance), and a
# room may name it by. The rest of the export's plan (the bodies searched,
# each event's speed and Hill sphere) is the orrery's and is not copied.
PATH_FIELDS = ("made", "span", "backbone", "events")
EVENT_FIELDS = ("body", "kind", "stays", "closest", "dist_km", "window",
                "step", "launch")   # L-533: a loiter's launch, JPL's
                                    # first position, where it has one


def path_copy(path):
    """What the config holds of an exported path. None stays None (a
    spacecraft not yet planned, and every body that is not one)."""
    if not isinstance(path, dict):
        return path
    out = dict((k, path.get(k)) for k in PATH_FIELDS)
    out["events"] = [dict((f, e.get(f)) for f in EVENT_FIELDS if f in e)
                     for e in (path.get("events") or [])]
    return out


def period_copy(period):
    """What the config holds of an exported period: everything but the
    orrery's "record". None stays None (the Sun)."""
    if not isinstance(period, dict):
        return period
    return {k: v for k, v in period.items() if k != "record"}


def wanted(want, field):
    """The value the config should hold for one inserted field."""
    if field == "period":
        return period_copy(want.get("period"))
    if field == "path":
        return path_copy(want.get("path"))
    return want.get(field)


class Edit(object):
    __slots__ = ("start", "end", "text")

    def __init__(self, start, end, text):
        self.start = start
        self.end = end
        self.text = text


# L-510: the two sides a small body is drawn on, by the e of its orbit
# solution in JPL's small-body database (the orrery's path_or_orbit.py;
# the website follows the same rule, Tony's ruling of 2026-11-04, 23:47
# Chicago). What an entry of each side holds here, as Hale-Bopp's and the
# comets on open paths' entries hold it.
ORBIT_SIDE = (("availability", "analytic"),
              ("canonical_frame", "heliocentric"),
              ("trace_policy", "none"))
PATH_SIDE = (("availability", "path"),
             ("canonical_frame", "arc-natural"),
             ("trace_policy", "full-arc"))
# What a side change removes when the export stops serving it: a path's
# plan and mark (to an orbit), an orbit's period (to a path). Any other
# field the export serves as null is still refused for a person.
SIDE_FIELDS = ("path", "open_path", "period")
# A note that only describes the old side is replaced; any other note is
# a person's words and is kept after the new one.
SIDE_NOTE_STARTS = ("A comet on an open path (L-443",
                    "A comet drawn as an orbit, by the e",
                    "A small body drawn as an orbit, by the e",
                    "A small body on an open path, by the e")
ORBIT_NOTE = (
    "A small body drawn as an orbit, by the e of its orbit solution in "
    "JPL's small-body database, which is below 1 (L-510; the website "
    "follows the orrery's rule, Tony's ruling of 2026-11-04). Its name, "
    "horizons_id, id_type, description, link and period come from the "
    "orrery's list (celestial_objects.py) through the objects mirror. "
    "Until %s it was drawn as a path; that day the objects mirror removed "
    "its path plan and open_path mark, which the orrery's export no longer "
    "served, and set its availability, frame and trace as an orbit's. No "
    "date is typed here.")
PATH_NOTE = (
    "A small body on an open path, by the e of its orbit solution in JPL's "
    "small-body database, which is at or above 1 (L-510; the website "
    "follows the orrery's rule, Tony's ruling of 2026-11-04). Its name, "
    "horizons_id, id_type, description, link, open_path mark and path plan "
    "come from the orrery's list (celestial_objects.py) through the objects "
    "mirror: the plan the orrery's path_plan.py makes from JPL's own "
    "positions. The cache builder fetches the path by that plan, as it "
    "fetches a spacecraft's, and the room draws it solid to the minute "
    "shown and dashed after. Until %s it was drawn as an orbit; that day "
    "the objects mirror removed its period, which the orrery's export no "
    "longer served, and set its availability, frame and trace as a path's. "
    "No date is typed here.")


def side_change(members, want):
    """L-510: "orbit" or "path" when the orrery's export moves this entry
    to the other side, else None.

    To an orbit: the config holds open_path true and the export serves
    none. To a path: the export serves open_path true and the config
    holds an orbit's entry (availability "analytic"); an entry with no
    availability yet is a body being keyed, and its mark is inserted as
    before (L-443).
    """
    held = members.get("open_path")
    held_path = held is not None and held[0].value is True
    served_path = want.get("open_path") is True
    if held_path and not served_path:
        return "orbit"
    if served_path and not held_path:
        avail = members.get("availability")
        if avail is not None and avail[0].value == "analytic":
            return "path"
    return None


def removal(text, members, field):
    """An Edit removing one member and the comma before it, or None when
    the member is its object's first (none is, in this config)."""
    child, key_start = members[field]
    i = key_start - 1
    while i >= 0 and text[i] in " \t\r\n":
        i -= 1
    if i < 0 or text[i] != ",":
        return None
    return Edit(i, child.end, "")


def short(value):
    """A value as a change line prints it: a path plan by its span, a
    period by its kind, anything else in full."""
    if isinstance(value, dict) and "span" in value:
        return "a path plan, span %s" % render(value.get("span"))
    if isinstance(value, dict) and "kind" in value:
        return "a %s period" % value.get("kind")
    return render(value)


def is_spacecraft(members):
    """L-554: True for an entry whose category is "spacecraft"."""
    cat = members.get("category")
    return cat is not None and cat[0].value == "spacecraft"


def notes_removed(changes):
    """L-554: "slug.field" for each note a plan's changes remove, in
    order."""
    return [c.split(REMOVED_MARK, 1)[0] for c in changes if REMOVED_MARK in c]


def notes_removed_line(names):
    """L-554: "NOTES REMOVED (2): bepicolombo.end_note, ...", the count
    first and every name after; empty when there are none."""
    if not names:
        return ""
    return "%s (%d): %s" % (NOTES_REMOVED_WORDS, len(names), ", ".join(names))


def drawer_group(root, slug):
    rooms = root.value.get("rooms") or {}
    rows = ((rooms.get(ROOM) or {}).get("drawer") or {}).get("rows") or []
    for row in rows:
        if isinstance(row, dict) and row.get("slug") == slug:
            return row.get("in")
    return None


# L-558 (Tony, 2026-12-01, 20:26: "yes"; and, the same evening, the line's
# words with commas between the names, as the HELD names have). One
# home, here: the night's commit title takes not_yet_line() from this
# module (daily_run.py's held_title, after any WALKS NOT RUN and HELD
# words), and the summaries and the commit's lines take not_yet_lines().
NOT_YET_WORDS = "NOT YET ON THE WEBSITE"
NOT_YET_SENTENCE = ("The orrery lists these bodies, but the website does "
                    "not have them yet. They are expected until a website "
                    "session adds them. A name here that nobody expects may "
                    "be a misspelling in the orrery.")


def not_yet_held(config_text, export):
    """L-558: every key of the export with no object of that slug in the
    config, in the export's order -- a body the orrery lists that the
    website does not hold yet. Named, not refused; the list empties by
    itself when a website session adds the bodies, so no list of
    expected names is typed anywhere."""
    config = json.loads(config_text)
    held = set(o.get("slug") for o in (config.get("objects") or [])
               if isinstance(o, dict))
    return [key for key in (export.get("objects") or {}) if key not in held]


def not_yet_line(names):
    """L-558: "NOT YET ON THE WEBSITE (7): metis, adrastea, ...", the count
    first and every name after; empty when there are none."""
    if not names:
        return ""
    return "%s (%d): %s" % (NOT_YET_WORDS, len(names), ", ".join(names))


def not_yet_lines(names):
    """L-558: the line and the plain sentence under it, for a summary and
    the night's commit; none when the website holds every body."""
    return [not_yet_line(names), NOT_YET_SENTENCE] if names else []


def plan(config_text, export, today=None):
    """(edits, changes, failures, linked) for this config and export.

    changes are printed lines naming each field that would move; failures
    are refusals, each named. today (YYYY-MM-DD, UTC) dates the note a side
    change writes; the run passes none and today's UTC date is used.
    """
    if today is None:
        today = datetime.now(timezone.utc).date().isoformat()
    root = parse_with_spans(config_text)
    edits, changes, failures, linked = [], [], [], []
    served = export.get("objects") or {}
    objects_node = root.members.get("objects")
    if objects_node is None:
        return edits, changes, ["the config has no objects list"], linked
    by_slug = {}
    for node in objects_node[0].items:
        slug = node.value.get("slug") if isinstance(node.value, dict) else None
        if slug:
            by_slug[slug] = node

    if not isinstance(export.get("schema"), int) or export["schema"] < MIN_SCHEMA:
        failures.append("the pulled export is schema %r; this mirror needs "
                        "%d or later, which carries each object's period. "
                        "Run tools/pull_objects_export.py after the orrery "
                        "has pushed its export" % (export.get("schema"),
                                                   MIN_SCHEMA))
        return edits, changes, failures, linked
    rooms = root.value.get("rooms") or {}
    rows = ((rooms.get(ROOM) or {}).get("drawer") or {}).get("rows") or []
    for row in rows:
        slug = row.get("slug") if isinstance(row, dict) else None
        if slug and slug not in served:
            failures.append("%s: a row of the %s room, with no key in the "
                            "orrery's export (no description or link)"
                            % (slug, ROOM))
    # L-558 (Tony, 2026-12-01, 20:26: "yes"): a key in the export with no
    # object of that slug in the config is no longer refused. The body is
    # not yet on the website; not_yet_held() names it, and the run goes on.

    for slug, node in by_slug.items():
        if slug not in served:
            continue
        linked.append(slug)
        want = served[slug]
        members = node.members
        for field in REPLACED:
            new = want.get(field)
            if field == "id_type" and new is None:
                continue
            if field not in members:
                failures.append("%s: the config has no %s to write" %
                                (slug, field))
                continue
            child, _ = members[field]
            if child.value != new:
                changes.append("%s.%s: %s -> %s" % (slug, field,
                               render(child.value), render(new)))
                edits.append(Edit(child.start, child.end, render(new)))
        inserts = []
        period = want.get("period")
        if (isinstance(period, dict) and period.get("kind") == "fetched"
                and not period.get("center")):
            failures.append("%s.period: fetched from JPL with no centre; "
                            "refused rather than copied" % slug)
            continue
        # L-510: a body the orrery now draws on the other side of e = 1.
        side = side_change(members, want)
        if side is not None:
            old_side, new_side = ((PATH_SIDE, ORBIT_SIDE) if side == "orbit"
                                  else (ORBIT_SIDE, PATH_SIDE))
            held = dict((f, members[f][0].value if f in members else None)
                        for f, _v in old_side)
            if held != dict(old_side):
                failures.append(
                    "%s: the orrery's export draws it as %s, but the config's "
                    "%s are not a %s's (%s); a person decides"
                    % (slug, "an orbit" if side == "orbit" else "a path",
                       "availability, frame and trace",
                       "path" if side == "orbit" else "orbit",
                       ", ".join("%s %s" % (f, render(v))
                                 for f, v in sorted(held.items()))))
                continue
            group = drawer_group(root, slug)
            changes.append(
                "%s: drawn as %s now, as the orrery draws it (the e of its "
                "orbit solution in JPL's small-body database is %s 1, "
                "L-510)%s" % (
                    slug, "an orbit" if side == "orbit" else "a path",
                    "below" if side == "orbit" else "at or above",
                    "" if group is None else
                    "; its drawer row stays in %s, since JPL's class is not "
                    "in the export: a person checks it" % group))
            for (field, old), (_f, new) in zip(old_side, new_side):
                child, _ = members[field]
                changes.append("%s.%s: %s -> %s" % (slug, field, render(old),
                                                    render(new)))
                edits.append(Edit(child.start, child.end, render(new)))
            note = (ORBIT_NOTE if side == "orbit" else PATH_NOTE) % today
            if "notes" in members:
                child, _ = members["notes"]
                old_note = child.value or ""
                if old_note and not old_note.startswith(SIDE_NOTE_STARTS):
                    note += " Earlier note: " + old_note
                changes.append("%s.notes: rewritten for its new side" % slug)
                edits.append(Edit(child.start, child.end, render(note)))
            else:
                last, _ = max(members.values(), key=lambda m: m[0].end)
                changes.append("%s.notes: added for its new side" % slug)
                edits.append(Edit(last.end, last.end, '%s"notes": %s' % (
                    anchor_separator(config_text, last.end), render(note))))
        for field in INSERTED:
            new = wanted(want, field)
            if field in members:
                child, _ = members[field]
                if new is None and side is not None and field in SIDE_FIELDS:
                    gone = removal(config_text, members, field)
                    if gone is None:
                        failures.append("%s.%s: the first member of its "
                                        "entry, so it cannot be removed; a "
                                        "person decides" % (slug, field))
                        continue
                    changes.append("%s.%s: removed (%s)" % (
                        slug, field, short(child.value)))
                    edits.append(gone)
                elif (new is None and field in CRAFT_NOTES
                      and is_spacecraft(members)):
                    # L-554: the orrery took the note off; so does this.
                    gone = removal(config_text, members, field)
                    if gone is None:
                        failures.append("%s.%s: the first member of its "
                                        "entry, so it cannot be removed; a "
                                        "person decides" % (slug, field))
                        continue
                    changes.append("%s.%s%s (was %s)" % (
                        slug, field, REMOVED_MARK, render(child.value)))
                    edits.append(gone)
                elif new is None:
                    failures.append("%s.%s: the export serves none and the "
                                    "config holds %s; a person decides"
                                    % (slug, field, render(child.value)))
                elif child.value != new:
                    changes.append("%s.%s: %s -> %s" % (slug, field,
                                   render(child.value), render(new)))
                    edits.append(Edit(child.start, child.end, render(new)))
            elif new is not None:
                changes.append("%s.%s: added %s" % (slug, field, render(new)))
                inserts.append((field, new))
        if inserts:
            anchor, _ = members.get("id_type") or members.get("horizons_id")
            sep = member_separator(config_text, anchor.end)
            piece = "".join('%s"%s": %s' % (sep, f, render(v))
                            for f, v in inserts)
            edits.append(Edit(anchor.end, anchor.end, piece))
    return edits, changes, failures, linked


# L-529 (Dec 26, 2026): the words a shell's box and i panel are made of.
WORD_FORMS = ("box", "panel")
WORD_PARTS = ("see", "measure", "infer")
ROOM_WORDS_NOT_DRAWN = "ROOM WORDS WITH NO SHELL HERE YET"


def shell_words(told):
    """What the config holds of one shell's exported words, by field, or
    None when they are not whole: a title, both forms in three parts, each
    a list of strings, and sources with an address."""
    try:
        name = told["title"].split(": ", 1)[1]
        words = dict((form, dict((part, list(told[form][part]))
                                 for part in WORD_PARTS))
                     for form in WORD_FORMS)
        sources = [{"text": s["text"], "url": s["url"]}
                   for s in told["sources"]]
    except (KeyError, IndexError, TypeError, AttributeError):
        return None
    said = [s for form in words.values() for part in form.values()
            for s in part]
    if (not name or not sources or not all(
            isinstance(s, str) and s for s in said)
            or not all(words[f][p] for f in WORD_FORMS for p in WORD_PARTS)):
        return None
    return {"name": name, "words": words, "source_items": sources}


def shells_of(node):
    """{shell key: its node} for every shell of one object's features."""
    out = {}
    feats = node.members.get("features")
    if feats is None or not isinstance(feats[0].value, dict):
        return out
    for group, _k in feats[0].members.values():
        if not isinstance(group.value, dict):
            continue
        for key, (child, _s) in group.members.items():
            if isinstance(child.value, dict) and "name" in child.value:
                out[key] = child
    return out


def plan_words(config_text, export):
    """(edits, changes, failures, not_drawn) for the shells' words."""
    edits, changes, failures, not_drawn = [], [], [], []
    root = parse_with_spans(config_text)
    told = export.get("room_words") or {}
    objects_node = root.members.get("objects")
    by_slug = dict((n.value.get("slug"), n) for n in objects_node[0].items
                   if isinstance(n.value, dict)) if objects_node else {}
    for slug, shells in told.items():
        held = shells_of(by_slug[slug]) if slug in by_slug else {}
        for key, its in shells.items():
            where = "%s.%s" % (slug, key)
            if key not in held:
                not_drawn.append(where)
                continue
            want = shell_words(its)
            if want is None:
                failures.append("%s: the export's words are not whole (a "
                                "title, a box and a panel in three parts, "
                                "and sources)" % where)
                continue
            members = held[key].members
            for field, new in want.items():
                if field in members:
                    child, _ = members[field]
                    if child.value != new:
                        changes.append("%s.%s: %s -> %s" % (
                            where, field, render(child.value), render(new)))
                        edits.append(Edit(child.start, child.end, render(new)))
                    continue
                anchor, _ = members["name"]
                changes.append("%s.%s: added %s" % (where, field, render(new)))
                edits.append(Edit(anchor.end, anchor.end, '%s"%s": %s' % (
                    anchor_separator(config_text, anchor.end), field,
                    render(new))))
    for slug, node in by_slug.items():
        for key, shell in shells_of(node).items():
            if "words" in shell.value and key not in (told.get(slug) or {}):
                failures.append("%s.%s: serves the orrery's words, and the "
                                "export carries none for it; a person "
                                "decides" % (slug, key))
    return edits, changes, failures, not_drawn


def apply(text, edits):
    # L-510: a removed member and a member inserted at the same anchor can
    # share a start (the period removed from just after id_type, the path
    # inserted there). Sorted by (start, end), last first, the removal is
    # applied before the insertion, so it never removes what was inserted.
    for edit in sorted(edits, key=lambda e: (e.start, e.end), reverse=True):
        text = text[:edit.start] + edit.text + text[edit.end:]
    return text


def run(root, write):
    config_path = os.path.join(root, CONFIG)
    export_path = os.path.join(root, EXPORT)
    for path in (config_path, export_path):
        if not os.path.exists(path):
            print("FAIL: %s is missing. Run tools/pull_objects_export.py "
                  "after the orrery has pushed its export."
                  % os.path.relpath(path, root).replace(os.sep, "/"))
            return 1
    with open(config_path, "r", encoding="utf-8", newline="") as handle:
        text = handle.read()
    with open(export_path, "r", encoding="utf-8") as handle:
        try:
            export = json.load(handle)
        except ValueError as exc:
            print("FAIL: %s is not JSON: %s" % (EXPORT, exc))
            return 1
    try:
        edits, changes, failures, linked = plan(text, export)
        # L-529: the shells' words, by the same run.
        more = plan_words(text, export)
        edits, changes = edits + more[0], changes + more[1]
        failures = failures + more[2]
    except ValueError as exc:
        print("FAIL: %s could not be read: %s" % (CONFIG, exc))
        return 1

    print("Linked %d objects to the orrery's list: %s."
          % (len(linked), ", ".join(linked)))
    if changes:
        print("%s %d field(s):" % ("Wrote" if write else "Would change",
                                   len(changes)))
        for line in changes:
            print("  " + line)
    else:
        print("Every linked field already matches the orrery's export.")
    if write and edits:
        new_text = apply(text, edits)
        try:
            json.loads(new_text)
        except ValueError as exc:
            print("FAIL: the edited config would not be JSON (%s). Nothing "
                  "written." % exc)
            return 1
        with open(config_path, "w", encoding="utf-8", newline="") as handle:
            handle.write(new_text)
    # L-554: each note removed, on one line the Daily Run reads.
    if write and edits and notes_removed(changes):
        print(notes_removed_line(notes_removed(changes)))
    # L-558: the keys the website's list does not hold yet, named every
    # run while it is true, and not a refusal.
    for line in not_yet_lines(not_yet_held(text, export)):
        print(line)
    if more[3]:
        print("%s (%d): %s" % (ROOM_WORDS_NOT_DRAWN, len(more[3]),
                               ", ".join(more[3])))
    if failures:
        print("REFUSED (%d):" % len(failures))
        for line in failures:
            print("  - " + line)
    ok = not failures and (write or not changes)
    print("OBJECTS MIRROR: %s" % ("pass" if ok else "FAIL"))
    return 0 if ok else 1


def main(argv):
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    return run(root, "--write" in argv)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
