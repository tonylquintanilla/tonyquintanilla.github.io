"""store_writer.py -- change the WORDS in data/objects_config.json without
disturbing anything else. L-334 piece 2.

RUN THE CHECKS:  open tools/test_store_writer.py in VS Code and click Run.
This module has no Run button of its own; it is a library the editor
window (tools/exhibit_store_editor.py) and its suite call.

WHY IT EXISTS. data/objects_config.json is hand-formatted and a person
reads its diffs. Saving it through json.dump would reformat all 929
lines and bury one changed sentence in a diff nobody can read. Tony
ruled that out for tools/mirror_constants.py on 2026-09-17 and the same
reason applies here (L-334, question 2).

SO THIS WRITES IN PLACE, and it shares the mirror's own scanner to do
it: parse_with_spans() records where every value sits in the text, and a
change replaces exactly those characters. One reader, shared, so the two
tools cannot come to disagree about the file's layout.

WHAT IT WILL CHANGE. Three kinds of value, each replacing one that is
already there:
    a string              a name, a description, an about, a note,
                          a source, a link; a room's "highlight"
    a list of strings     an arrival block's "drawn"
    true or false         an arrival block's "moon"

WHAT IT WILL TOUCH IS A LIST, NOT AN EXCEPTION LIST. editable_paths()
reads the config and returns every path this writer may write, with the
kind of value each one holds. Anything not in that map is refused,
whatever it is.

That is the second design. The first refused six named fields -- value,
unit, figures, orrery_constant, _declared, _comment -- and accepted
every other piece of text in the file, which meant it would happily
change a room's `slug` from "earth" to "earthx", or a shell's `color` to
"zzz". Either breaks a room. Claude Fable 5.1 found both by trying them
during its review on 2026-09-18, and named the cause: a refusal list can
never be complete, because it has to anticipate every way of being
wrong. An allow list only has to know what is right. (L-334; the
weakness came from the manifest asking for a refusal list.)

So the editable surface is exactly:
    a served shell's words            name, description, about, note,
                                      source, source_note, info_url,
                                      hover -- on any member of a feature
                                      group that carries a display `name`;
                                      but NOT `source` on a shell that
                                      carries an `orrery_constant`, whose
                                      citation is the orrery's (below)
    a served number's source_note     on any served number that carries
                                      an `orrery_constant`, inside any
                                      feature group, orientation included
                                      (L-452, 2026-10-17): the website's
                                      own words about that row's citation
    a belt's parallel words           names, descriptions, abouts,
                                      notes, info_urls, flux_peak_of,
                                      the hovers_ lists and details --
                                      by index, for a group served as
                                      parallel lists
    the arrival block                 drawn, moon
    a room in the "rooms" section     its arrival block's drawn and
                                      highlight
    an object's place in the tree     its `parent`, and only to the
                                      centre it is served around, its
                                      own `center_slug` (L-515, below)
Numbers, their units, their figure counts, their `orrery_constant`
links, `_declared`, `_comment`, slugs, colours, opacities, point counts
and everything else are outside it, and a refusal says so.

A LINKED SHELL'S CITATION IS THE ORRERY'S (L-421 part 3, Tony's option A
of 2026-10-16). Where a shell carries an `orrery_constant`, its `source`
is the citation of that row, written by tools/mirror_constants.py from
the orrery's export, like its number, and the Config mirror check fails
on a hand edit. So this writer refuses it, and says where the words go
instead: the citation changes in constants_new.py; the website's own
words about it are the shell's `source_note`, which this writer writes.
A shell with no link keeps its `source` as an ordinary word.

AN OBJECT'S PARENT IS ITS FETCHED CENTRE (L-515, one nested tree;
Tony's ruling 6 of 2026-11-07: "What is the fetched center should
rule."). The website's rooms are one tree, and a thing sits under the
body JPL is asked around for it. So `parent` is on the allow list for
every object that has one, and the one value this writer will put
there is that object's own `center_slug`; anything else is refused,
saying so. The root (the Sun, served around itself) has a null parent
and is not offered. tools/check_tree_parents.py holds the whole config
to the rule. A changed parent reaches the coverage index only when the
cache builder runs, so Cache in step is red until it has.

A SOURCE NOTE MAY BE REMOVED (L-452, Tony's rulings of 2026-10-17). A
`source_note` holds only a drawing choice beside a citation; wording
that bears on the citation lives in the orrery's store. Giving None for
an existing `source_note` path removes the member, comma and all, and
nothing else; giving None anywhere else is refused. It is the only
member this writer removes.

IT ALSO REFUSES: a path that does not exist; a change that would alter a
value's TYPE; a list that is not all strings; an ADDED word that is
empty, because a field that says nothing is noise (an existing word MAY
be emptied -- the page reads an empty string as no word at all, and
apart from a source_note, above, this writer removes no member); an
empty `name`, because the
shell list is keyed off it; a `drawn` entry that names no shell in that
room, which would leave the Arrival check red; and any result that does
not parse or that would put a non-ASCII byte in the file.

NOTHING IS WRITTEN UNLESS EVERY CHANGE IN THE BATCH IS ACCEPTED. The
refusals above raise WriteRefused before any text is built, and the
finished text is parsed and compared against the intended values before
it is returned. A refused batch leaves the file exactly as it was.

TWO KINDS OF ROOM (L-404). A room that is one body -- the Sun, Earth --
keeps its arrival block on its own entry in `objects`, and is named by
its slug. A room that is NOT one body -- the Solar System room -- keeps
its settings in the config's top-level "rooms" section, keyed by its
?exhibit= key (Tony's ruling of 2026-09-30, L-392). Its arrival block
holds `drawn`, the bodies ticked when it opens, by slug, and
`highlight`, the one row highlighted and named on the closed drawer's
handle. Every drawer row except the Sun may be named in either; the Sun
is the fixed centre and is always drawn. room_ids() lists both kinds,
so a room added to either place reaches the editor's room list without
anyone remembering to add it. Until 2026-10-01 this writer read only
`objects`, and the Solar System room, built on 2026-09-30, could not be
chosen in the editor at all.

Written September 2026 with Anthropic's Claude Opus 5.
Updated October 1, 2026 with Anthropic's Claude Opus 5.5 (L-404: the
rooms section's drawn and highlight are editable, and room_ids() lists
every room in either place).
Updated October 6, 2026 with Anthropic's Claude Opus 5.5 (L-349: a
belt's flux_peak_of, what its measured flux peak is a peak of, is one
of its words).
Updated October 6, 2026 with Anthropic's Claude Opus 5.5 (L-421: a
shell's `hover` and a belt's hovers_band, hovers_rings and hovers_plane
are words, so the facts a hover states are served, not typed).
Updated October 16, 2026 with Anthropic's Claude Opus 5.5 (L-421 part 3:
`source_note` is a word, the website's note on a citation; a linked
shell's `source` is the orrery's and is refused here. Part 2:
SERVED_WORDS_PATCHED and SERVED_SETTINGS, so this file is the one home of
the served-string vocabulary the Typed facts check reads).
Updated October 20, 2026 with Anthropic's Claude Opus 5.5 (L-410:
`drawn_with` is a served setting: the streamer belt names the corona it is
drawn with, one feature in the drawer).
Updated October 17, 2026 with Anthropic's Claude Opus 5.5 (L-452, L-330,
L-451: a `source_note` beside ANY served number that carries an
`orrery_constant` is a word this writer edits, and a `source_note` may be
REMOVED, by giving None; the belts' hovers_rings is hovers_shape, for
dots rather than rings, and their `details` carry the field lines'
citation to the i panel; `hover_line`, a number's own sentence, is a
served word a patch writes; `panel_words`, sentences moved from a
hover to its i panel for the 17-line ceiling, is a shell's word).
Updated October 22, 2026 with Anthropic's Claude Opus 5.5 (L-454: `dash`,
a line's dash style in a drawing block, is a served setting, never a
word: the Alfven surface's usual range is drawn as dashed circles).
Updated November 7, 2026 with Anthropic's Claude Opus 5.5 (L-515 step 1:
an object's `parent` is on the allow list, and may be written only as
that object's `center_slug`, the centre it is fetched around).

A CENTRE GETS ITS OPENING (L-515 step 2b, part 2; Tony's ruling 16 of
2026-11-09: Centre on opens a body's OWN served opening, and Jupiter's
and Saturn's follow L-514 ruling 1's pattern, the symbol alone).
add_arrival() gives an object that is a centre in the tree -- something
is fetched around it, or it serves features of its own -- and carries no
arrival block one: `_declared` (the words below), `drawn` and `moon`,
inserted after its `trace_policy` with the file's own separator and
indent. It refuses an object that is no centre, one that already has a
block (edit that through plan() instead), a `drawn` naming anything the
centre does not draw, and anything plan()'s finished-text checks would
refuse. Once added, the block's drawn and moon are on the allow list
like any other, so the exhibit store editor edits them. Updated November
10, 2026 with Anthropic's Claude Opus 5.5.

A CENTRE'S OPENING MAY NAME SOME OF ITS CHILDREN (L-558, Pluto's fold,
Part 4; Tony's ruling 2 of Dec 7, 2026, "the system's view opens on the
barycentre's mark with Pluto and Charon ticked; the four small moons
unticked", and his "Yes" of Dec 8 to a separate setting for it).
add_arrival() takes `children`, a list of the slugs folded under the
centre that Centre on ticks; `moon` true still ticks them all. It is
written after `moon` only when given, and refused when it names anything
that is not one of the centre's children. It is not on the allow list:
the exhibit store editor does not show it, and a change to it is a
targeted edit. Updated December 8, 2026 with Anthropic's Claude Opus 5.5.

A ROOM'S THREE VIEWS, A PILOT (L-578; Tony's rulings of Dec 9, 2026: the
brief BRIEF_L578_earth_views_pilot_20261209.md, its survey approved with
option A for the Measured box, and the Sun line drawn in all three views).
add_views() gives a room that has an arrival block a `views` block, after
that block: `_declared` and `steps`, each step a `key`, the `label` a
visitor reads on the control, the shells it draws (`drawn`, by key, as an
arrival block names them), the guides the page builds that it draws
(`guides`, by the key a shared link gives their rows: the row's name in
lower case with dashes, "earth-terminator-day-night-line"), whether the
Moon is drawn (`moon`), whether the grid and the frame's arrows and chip
are shown (`grid`), and how far a tapped feature's box goes (`box`: one
of VIEW_BOXES). The page read it only behind ?views=pilot until Dec 11,
2026; since then on every ?exhibit=earth, and the Sun's on every
?exhibit=sun (restate_views, below). Once added,
each step's label, drawn, guides, moon, grid and box are on the allow
list; a `drawn` naming a shell the room does not draw, a guide key that
is not such a key, or a box that is not one of VIEW_BOXES is refused.
Which guides the room draws is not in this file (the page builds them),
so the Arrival check (documentation/smoke_arrival.js) holds each guide
key to the room's real rows. Updated December 9, 2026 with Anthropic's
Claude Opus 5.5.
Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
lobby build's second push, the Sun's three views): restate_views() writes
a views block's `_declared` and nothing else, the one `_declared` this
writer changes; EARTH_VIEWS_DECLARED and SUN_VIEWS_DECLARED are the two
rooms' records.

A SURFACE'S THREE PARTS (L-558, the website's half of seven planets'
surfaces; the brief COORD_L558_surfaces_build_brief_20261213.md, Half 2,
as rewritten Dec 16, 2026). `measure` joins the word fields: on a
planet's surface, what we measure, its radius sentence first, between
`description` (what we see) and `about` (what we infer). The i panel
prints the three under their headings. tools/surface_words.py writes
the seven planets' through this writer; the exhibit store editor offers
it on any served shell, as it offers the others. Updated December 16,
2026 with Anthropic's Claude Opus 5.5.

THE GRID IN WORLD (L-593, Build 2; Tony, Dec 17, 2026: "the World view
should have the grid. This is the most glaring change."): both rooms'
World steps serve grid true, written through edit() on the allow list,
and each room's record gains the sentence GRID_IN_WORLD, restated with
restate_views(). Updated December 17, 2026 with Anthropic's Claude Opus
5.5.

A PLANET'S THREE VIEWS (L-558 and L-593, Build 3; the orrery's brief
COORD_L558_build3_planet_views_brief_20261218.md and Tony's rulings of
Dec 18 on its Part 1). add_views() gives the seven planets their blocks.
A step may carry `children`, the moons it draws by slug, each one of the
planet's own (child_slugs), written after `moon`; it is on the allow
list, held to the same rule. A planet's step may name, beside the
shells arrival_choices() lists, its rings by their own keys and its
radiation belts by "radiation_belts", the keys the renderers stamp
(view_keys). VIEW_BOXES gains see, measure and infer, a surface's three
parts: the box as built, the name and what we measure, the name and what
we infer. PLANET_VIEWS_DECLARED is the seven planets' record. The World
step is the one store of what a planet opens on (Tony's ruling 5): the
Arrival check fails a planet's scene or opening that names rows. Updated
December 18, 2026 with Anthropic's Claude Opus 5.5.

A SHORT BOX, AS SENTENCE NUMBERS (L-597, after Tony's phone look; his
rulings of Dec 19, 2026: "Yes the Small phone" (20:59), every box fits
the small phone, 375 x 667; "A" (21:27), a short box is chosen
sentences, stored as sentence numbers beside the words, never a second
copy; and the coordinating session's reading of his 18:10 and that
ruling, that the numbers sit beside their words in this file and this
writer learns to write them). `box_short` is a map from a view's box
depth (one of VIEW_BOXES) to the numbers of the box's sentences that
the short box keeps, counted from 1 as the page's box shows them,
rising, none twice: {"whole": [1, 5, 6, 7]}. The page shows those
sentences in the text box; the i panel keeps every word. It may sit
on a served shell that carries a name, on the orientation group, on an
object that serves its own description (a moon), and, as `box_shorts`,
a list in step with `names` (null for a belt whose box is short
enough), on a group served as parallel lists. Each is on the allow list
as the kind "short" or "short_list", added beside the row's words when
absent (after the last of its words), replaced when present, and a
value that is not such a map is refused. A surface's numbers are the
orrery's (surface_box(short=)), written here by tools/surface_words.py.
Updated December 19, 2026 with Anthropic's Claude Opus 5.5.

THE PLUTO SYSTEM'S THREE VIEWS (L-596; the orrery's brief
COORD_L596_pluto_views_build_brief_20261222.md). add_views() gives the
barycentre its block: no shell, since it has none, Pluto and Charon as
`children` in all three steps, and the boxes see, measure and infer,
which here are the parts of the body's OWN box. PLUTO_VIEWS_DECLARED is
its record. World is then the one store of what it opens on, so
drop_arrival_children() takes `children` off its opening and restates
that block's `_declared`; it refuses unless the World step names the
same bodies, so no opening is lost. Updated December 22, 2026 with
Anthropic's Claude Opus 5.6.
"""

import json
import os
import sys

_HERE = os.path.dirname(os.path.abspath(__file__))
if _HERE not in sys.path:
    sys.path.insert(0, _HERE)

from mirror_constants import (anchor_separator,   # noqa: E402
                              parse_with_spans, render)

CONFIG = os.path.join("data", "objects_config.json")

# The config's section for rooms that are not one body, keyed by the
# room's ?exhibit= key (L-392). Its `_comment` is not a room.
ROOMS = "rooms"

# The drawer row that is the room's fixed centre. It is always drawn,
# so it is never a tick and never the highlight -- the page skips it in
# the same way (interactive.html, the Solar System room's compose).
CENTRE_ROW = "sun"

# The last step of a path that this writer will never touch.
# Kept as the names whose refusal gets its OWN sentence, because "not
# editable" is less useful than "change it in constants_new.py". The
# refusal itself is decided by editable_paths(), not by this list.
NAMED_REFUSALS = ("value", "unit", "figures", "orrery_constant",
                  "_declared", "_comment")

# The words this editor offers, in the order the form shows them. A
# shell that lacks one gets it added on save; see plan().
# `hover` (L-421, 2026-10-06): the facts a hover states, served rather
# than typed in a renderer. Plain text; a new line starts a new line of
# the hover, and {name} is a served number the renderer fills in.
# `source_note` (L-421 part 3, 2026-10-16): the website's own words about
# a citation, printed after it in the i panel. On a shell carrying an
# `orrery_constant`, `source` itself is the orrery's (LINKED_ONLY_MIRROR)
# and is not offered.
# `panel_words` (L-330, Tony's ruling of 2026-10-17, the hovers' 17-line
# ceiling): sentences that left a shell's hover for its i panel, printed
# there before its model's formula, {name} filled as in its hover.
# `measure` (L-558, Dec 16, 2026): a surface's "What we measure", the
# middle of its three parts in the i panel, {name} filled as in its box.
WORD_FIELDS = ("name", "description", "measure", "about", "note", "source",
               "source_note", "info_url", "hover", "panel_words")

# The words on a linked shell that the mirror writes, not this writer.
LINKED_ONLY_MIRROR = ("source",)

# A feature served as PARALLEL LISTS rather than as a member each --
# Earth's two radiation belts -- keeps its words in these, one entry per
# belt, in step with `names`. `colors` and `info_borders` are drawing
# choices and are not here.
# hovers_band, hovers_shape and hovers_plane (L-421) are the belt
# hovers' served sentences, one entry per belt, as `hover` is a shell's.
# hovers_shape was hovers_rings until 2026-10-17 (L-330): the belts are
# dots along the field lines now, not rings. `details` (L-330) is what
# the i panel prints after the citation for each belt: the field lines'
# source, which has no row in the orrery's store.
BELT_WORD_LISTS = ("names", "descriptions", "abouts", "notes", "info_urls",
                   "flux_peak_of", "hovers_band", "hovers_shape",
                   "hovers_plane", "details")

# The one member this writer may REMOVE, by giving None (L-452).
REMOVABLE_WORDS = ("source_note",)

# SERVED WORDS THIS WRITER DOES NOT EDIT, and the served strings that are
# not words at all (L-421 part 2, 2026-10-16). With WORD_FIELDS and
# BELT_WORD_LISTS above they are the one home of the served-string
# vocabulary: documentation/smoke_typed_facts.js (the Typed facts row)
# reads all four tuples from this file, masks every word, and fails,
# naming it, on any served string key that is in none of them -- so a
# new kind of served word cannot pass the check unmasked.
#   SERVED_WORDS_PATCHED  words a visitor reads that a patch writes, not
#                         this writer: a number's own sentence, the
#                         streamer belt's cusp sentence, a model's formula
#                         for the i panel, the galactic plane's marker
#                         hovers. Earth's orientation.words entries are
#                         words too, by their place rather than their key.
#                         hover_line (L-451, 2026-10-17) is a served
#                         number's own sentence in a hover, served on the
#                         number beside its source: {value} is that
#                         number, filled in by the renderer.
#                         reason (L-535, 2026-11-15) is a fetched
#                         period's sentence saying what set its digits,
#                         the orrery's words, written by the objects
#                         mirror from the export, never by this writer.
#                         text, url, label (L-588, 2026-12-23): one source
#                         of a surface's list (source_items) or of a
#                         shell's measured color (color_source), carried
#                         from the orrery by tools/surface_words.py.
#   SERVED_SETTINGS       strings that are drawing choices or bookkeeping,
#                         never printed as words: colours, shapes, a stored
#                         drawing's name, units, figure counts, links into
#                         the store, a frame's label, the file's own notes.
SERVED_WORDS_PATCHED = ("radius_note", "cusp_note", "_model", "centre_hover",
                        "north_pole_hover", "south_pole_hover", "hover_line",
                        "reason", "text", "url",
                        "label")
SERVED_SETTINGS = ("color", "colors", "info_border", "info_borders", "shape",
                   "dots", "unit", "figures", "uncertainty",
                   "orrery_constant", "frame", "_comment", "_declared",
                   "_frame", "drawn_with", "dash")

# An object's place in the tree (L-515). Not a word: plan() accepts only
# the object's own center_slug for it.
TREE_FIELD = "parent"

# A word that must not be emptied: the shell list is keyed off it, and
# the renderers fall back to the raw key without it.
REQUIRED_WORDS = ("name",)

# L-578, the pilot of a room's three views (above): the block's name, a
# step's members in the order they are written, and how far a box goes.
# description: the name and the description; figures: and the lines that
# print the feature's numbers; whole: the box as it is without the pilot.
VIEWS = "views"
VIEW_STEP_FIELDS = ("key", "label", "drawn", "guides", "moon", "grid", "box")
# L-558, Build 3: a member a step may carry besides, written after `moon`.
VIEW_STEP_OPTIONAL = ("children",)
# Build 3: see, measure and infer, a surface's three parts, each a whole
# box of its own (gallery/room_views.js, boxText).
VIEW_BOXES = ("description", "figures", "whole", "see", "measure", "infer")
# A guide's key: its row's name as a shared link writes it
# (gallery/scene_address.js, slugOf): lower case, digits and dashes.
GUIDE_KEY_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789-"
VIEWS_DECLARED = (
    "Drawing choices for a room's three views (L-578), not measurements, "
    "so there is no orrery_constant link. Each step names the served "
    "shells it draws, by key; the guides the page builds that it draws, by "
    "the key a shared link gives their rows; whether the Moon is drawn; "
    "whether the grid and the frame's arrows and spacing chip are shown; "
    "and how far a tapped feature's box goes: description (its name and "
    "description), figures (and the lines that print its numbers) or whole "
    "(the box as it is with no view chosen). The label is the control's "
    "word for the step.")
# L-578, the lobby build's second push (Dec 11, 2026): each room's own
# record, the general one above with where it is read and whose rulings
# it carries. Earth's replaced the pilot's sentence, "read by the page
# only behind ?views=pilot", through restate_views(); the Sun's was
# written with its block by add_views().
# L-593, Build 2 (Dec 17, 2026): the sentence both records end with since
# the grid is on in World.
GRID_IN_WORLD = (
    " The grid is on in all three views since 2026-12-17, World included: "
    "Tony's words of 2026-12-17, \"the World view should have the grid. "
    "This is the most glaring change.\" (L-593), and the brief "
    "COORD_L593_five_controls_build_brief_20261217.md.")
EARTH_VIEWS_DECLARED = (
    "Drawing choices for Earth's three views (L-578), read by the page on "
    "every ?exhibit=earth since 2026-12-11 (a pilot behind ?views=pilot "
    "from 2026-12-09), not measurements, so there is no orrery_constant "
    "link. " + VIEWS_DECLARED.split("link. ", 1)[1] + " Tony's rulings of "
    "2026-12-09 (the design record's section A room's three views, and "
    "the pilot brief) and 2026-12-10 (the three views on every Earth room "
    "address, the lobby brief's amendment B)." + GRID_IN_WORLD)
SUN_VIEWS_DECLARED = (
    "Drawing choices for the Sun's three views (L-578), read by the page "
    "on every ?exhibit=sun since 2026-12-11, not measurements, so there is "
    "no orrery_constant link. " + VIEWS_DECLARED.split("link. ", 1)[1] +
    " World is what we can see of the Sun, Measured what we can measure, "
    "Everything what we infer of its structure and all the rest. Tony's "
    "rulings of 2026-12-11 (10:10, 10:22 and 10:29, the cut; and his "
    "approval of the survey, which placed the rotation axis in Measured "
    "and Everything and the galactic plane in Everything) and the brief "
    "BRIEF_L578_sun_views_20261211.md." + GRID_IN_WORLD)
# L-558 and L-593, Build 3 (Dec 18, 2026): the seven planets' record.
PLANET_VIEWS_DECLARED = (
    "Drawing choices for a planet's three views (L-558, L-593), read by the "
    "page on the planet's front-page line (?scene=<planet>) and by Center "
    "on, since 2026-12-18, not measurements, so there is no orrery_constant "
    "link. Each step names the served shells it draws, by key (the surface, "
    "the rings, the radiation belts); the moons it draws, by slug "
    "(children); whether the grid is shown; and how far a tapped feature's "
    "box goes: see (the box as built: the name, what we see and the radius "
    "line), measure (the name and what we measure) or infer (the name and "
    "what we infer). The label is the control's word for the step. The "
    "World step is the one store of what the planet opens on: its line's "
    "scene and its opening name no rows. Tony's rulings of 2026-12-17 (the "
    "three views for the planets, the box by the view, the grid in all "
    "three, his \"A\" of 11:10) and 2026-12-18 (14:41, 14:43 and 15:09 on "
    "Center on; 1 to 6 on Part 1) and the brief "
    "COORD_L558_build3_planet_views_brief_20261218.md.")

# L-596 (Dec 22, 2026): the Pluto system's record. It has no surface.
PLUTO_VIEWS_DECLARED = (
    "Drawing choices for the Pluto system's three views (L-596), read by "
    "the page on its front-page line (?scene=pluto) and by Center on, since "
    "2026-12-22, not measurements, so there is no orrery_constant link. The "
    "system is a center of mass and has no surface, so no step names a "
    "shell: each draws its mark, the bodies in children (Pluto and Charon) "
    "and the grid, the same picture in all three. The buttons change the "
    "words of the system's own box, by box: see (the name and what it is), "
    "measure (the name, its distance, its period, its orbit and the "
    "orrery's measured_note) or infer (the name and the orrery's "
    "inferred_note). The label is the control's word for the step. The "
    "World step is the one store of what the system opens on: its line's "
    "scene and its opening name no rows. Tony's rulings of 2026-12-21 "
    "(17:02, the words change and the picture does not; \"Approved as "
    "worded.\") and 2026-12-22 (10:07, the orbit line in Measured; \"Build "
    "all four\", with what a warning day keeps) and the brief "
    "COORD_L596_pluto_views_build_brief_20261222.md.")


# L-597: a short box's numbers, beside the words they count (above).
SHORT_FIELD = "box_short"
SHORT_LIST_FIELD = "box_shorts"


class WriteRefused(Exception):
    """A change this writer will not make. Nothing has been written."""


# ----------------------------------------------------------------------
# Paths
# ----------------------------------------------------------------------

def split_path(path):
    """['objects', '1', 'features', ...] from '/objects/1/features/...'.

    The same shape mirror_constants.collect_links builds, so a path
    printed by one tool can be pasted into the other.
    """
    if not isinstance(path, str) or not path.startswith("/"):
        raise WriteRefused(
            "a path must start with / -- got %r" % (path,))
    steps = [s for s in path.split("/") if s != ""]
    if not steps:
        raise WriteRefused("a path must name at least one step")
    return steps


def _walk_node(node, steps, path):
    """The Node at these steps. Raises WriteRefused naming the step."""
    here = node
    walked = ""
    for step in steps:
        parent = walked or "/"
        walked += "/" + step
        if isinstance(here.value, dict):
            if step not in here.members:
                raise WriteRefused("no %r under %s" % (step, parent))
            here = here.members[step][0]
        elif isinstance(here.value, list):
            try:
                index = int(step)
            except ValueError:
                raise WriteRefused(
                    "%s is a list, so %r is not a step in it" % (parent, step))
            if index < 0 or index >= len(here.items):
                raise WriteRefused(
                    "%s has %d item(s), so there is no item %d"
                    % (parent, len(here.items), index))
            here = here.items[index]
        else:
            raise WriteRefused(
                "%s holds a single value, so %r is not a step in it"
                % (parent, step))
    return here


def resolve(node, path):
    """The Node at this path, with its span in the text.

    Raises WriteRefused naming the step that failed, because 'not found'
    without the step is a message nobody can act on.
    """
    return _walk_node(node, split_path(path), path)


# ----------------------------------------------------------------------
# The three operations
# ----------------------------------------------------------------------

def _check_string(new, path):
    if not isinstance(new, str):
        raise WriteRefused("%s holds a string, not %s"
                           % (path, type(new).__name__))


def _check_string_list(new, path):
    if not isinstance(new, list):
        raise WriteRefused("%s holds a list, not %s"
                           % (path, type(new).__name__))
    for item in new:
        if not isinstance(item, str):
            raise WriteRefused(
                "%s holds a list of strings; %r is %s"
                % (path, item, type(item).__name__))


def _check_flag(new, path):
    if not isinstance(new, bool):
        raise WriteRefused("%s holds true or false, not %s"
                           % (path, type(new).__name__))


def _short_problem(new):
    """Why new is not a short box's numbers, or None (L-597): a map whose
    keys are box depths (VIEW_BOXES), each a non-empty list of whole
    numbers counted from 1, rising, none twice."""
    if not isinstance(new, dict) or not new:
        return "a short box is a map from a box depth to sentence numbers"
    for depth, numbers in new.items():
        if depth not in VIEW_BOXES:
            return "%r is not a box depth (%s)" % (depth, ", ".join(VIEW_BOXES))
        if not isinstance(numbers, list) or not numbers:
            return "%s's sentence numbers are not a non-empty list" % depth
        for at, n in enumerate(numbers):
            if isinstance(n, bool) or not isinstance(n, int) or n < 1:
                return ("%s's %r is not a sentence number, a whole number "
                        "counted from 1" % (depth, n))
            if at and n <= numbers[at - 1]:
                return ("%s's numbers must rise, none twice: %r"
                        % (depth, numbers))
    return None


def _check_short(new, path):
    why = _short_problem(new)
    if why:
        raise WriteRefused("%s holds a short box's numbers; %s" % (path, why))


def _check_short_list(new, path):
    if not isinstance(new, list) or not new:
        raise WriteRefused("%s holds one short box or null per entry, in "
                           "step with names" % path)
    for at, item in enumerate(new):
        if item is None:
            continue
        why = _short_problem(item)
        if why:
            raise WriteRefused("%s, entry %d: %s" % (path, at, why))
    if all(item is None for item in new):
        raise WriteRefused("%s holds no short box at all" % path)


_OPERATIONS = {
    "string": (str, _check_string),
    "string_list": (list, _check_string_list),
    "flag": (bool, _check_flag),
    "short": (dict, _check_short),
    "short_list": (list, _check_short_list),
}


def editable_paths(config_value):
    """{path: kind} -- every path this writer may write, and no other.

    kind is "string", "string_list", "flag", or, for a short box's
    numbers (L-597), "short" or "short_list". This is the writer's
    whole editable surface AND the window's source for what to show, so
    the two cannot come to disagree about what is editable.

    A ROOM is an object carrying an arrival block, or an entry in the
    "rooms" section carrying one (L-404). Jupiter and Saturn have
    feature blocks and no room, and their members carry no served
    `name` (L-231), so nothing of theirs is here. A rooms-section room
    has no shells, so only its `drawn` and `highlight` are here.
    """
    out = {}
    for index, entry in enumerate(config_value.get("objects", [])):
        # L-515: every object's place in the tree, whether it is a room
        # or not. Only an object with a parent and a fetched centre; the
        # root's null parent is not offered. plan() accepts only the
        # object's own center_slug here.
        if (isinstance(entry.get("parent"), str)
                and isinstance(entry.get("center_slug"), str)):
            out["/objects/%d/%s" % (index, TREE_FIELD)] = "string"
        # L-597: an object that serves its own description (a moon) may
        # carry its box's short numbers beside it, room or not.
        if isinstance(entry.get("description"), str):
            out["/objects/%d/%s" % (index, SHORT_FIELD)] = "short"
        if not isinstance(entry.get("arrival"), dict):
            continue
        base = "/objects/%d" % index
        arrival = entry["arrival"]
        if isinstance(arrival.get("drawn"), list):
            out[base + "/arrival/drawn"] = "string_list"
        if isinstance(arrival.get("moon"), bool):
            out[base + "/arrival/moon"] = "flag"
        # L-578: a views block's steps, each member by its kind.
        views = entry.get(VIEWS)
        steps = views.get("steps") if isinstance(views, dict) else None
        for at, step in enumerate(steps if isinstance(steps, list) else []):
            if not isinstance(step, dict):
                continue
            here = "%s/%s/steps/%d/" % (base, VIEWS, at)
            for field, kind in (("label", "string"), ("box", "string"),
                                ("drawn", "string_list"),
                                ("guides", "string_list"),
                                ("moon", "flag"), ("grid", "flag"),
                                ("children", "string_list")):
                if field in step:
                    out[here + field] = kind
        features = entry.get("features") or {}
        for group, params in features.items():
            if group == "orientation" and isinstance(params, dict):
                # L-452: no shells here, but its linked numbers' notes.
                for number_path in _linked_numbers(
                        params, "%s/features/%s" % (base, group)):
                    out[number_path + "/source_note"] = "string"
                # L-597: the axis box's short numbers.
                out["%s/features/%s/%s" % (base, group, SHORT_FIELD)] = "short"
                continue
            if not isinstance(params, dict):
                continue
            for key, member in params.items():
                if isinstance(member, dict) and isinstance(member.get("name"), str):
                    linked = "orrery_constant" in member
                    for word in WORD_FIELDS:
                        if linked and word in LINKED_ONLY_MIRROR:
                            continue
                        out["%s/features/%s/%s/%s" % (base, group, key, word)] = \
                            "string"
                    out["%s/features/%s/%s/%s" % (base, group, key,
                                                  SHORT_FIELD)] = "short"
            # L-452: the website's note beside any served number that
            # carries an orrery_constant, wherever it sits in the group.
            for number_path in _linked_numbers(
                    params, "%s/features/%s" % (base, group)):
                out[number_path + "/source_note"] = "string"
            names = params.get("names")
            if isinstance(names, list) and names:
                for listname in BELT_WORD_LISTS:
                    held = params.get(listname)
                    if not isinstance(held, list):
                        continue
                    for position in range(len(held)):
                        out["%s/features/%s/%s/%d"
                            % (base, group, listname, position)] = "string"
                out["%s/features/%s/%s" % (base, group, SHORT_LIST_FIELD)] = \
                    "short_list"
    for room in section_rooms(config_value):
        arrival = config_value[ROOMS][room]["arrival"]
        base = "/%s/%s/arrival" % (ROOMS, room)
        if isinstance(arrival.get("drawn"), list):
            out[base + "/drawn"] = "string_list"
        if isinstance(arrival.get("highlight"), str):
            out[base + "/highlight"] = "string"
    return out


def _linked_numbers(node, path):
    """Paths of every served number under node carrying an
    `orrery_constant` -- a dict with a numeric `value` -- that is not a
    shell (a shell's words, source_note included, are reached by name).
    Orientation is included: its rotation period is such a number."""
    out = []
    if not isinstance(node, dict):
        return out
    for key, child in node.items():
        if not isinstance(child, dict):
            continue
        here = "%s/%s" % (path, key)
        if ("orrery_constant" in child and not isinstance(child.get("name"), str)
                and isinstance(child.get("value"), (int, float))):
            out.append(here)
        out.extend(_linked_numbers(child, here))
    return out


def section_rooms(config_value):
    """The rooms kept in the "rooms" section: each key whose entry holds
    an arrival block. `_comment` and any other key starting with an
    underscore is the file's own note, not a room. A key holding a "/"
    could not be written as a path, so it is not offered."""
    section = config_value.get(ROOMS)
    if not isinstance(section, dict):
        return []
    return [key for key, entry in section.items()
            if not key.startswith("_") and "/" not in key
            and isinstance(entry, dict)
            and isinstance(entry.get("arrival"), dict)]


def room_ids(config_value):
    """Every room, in file order: the body rooms by slug, then the
    rooms-section rooms by key. This is the editor's room list."""
    bodies = [entry.get("slug") for entry in config_value.get("objects", [])
              if isinstance(entry.get("arrival"), dict)
              and isinstance(entry.get("slug"), str)]
    return bodies + section_rooms(config_value)


def is_section_room(config_value, room):
    """True for a room kept in the "rooms" section."""
    return room in section_rooms(config_value)


def drawable_keys(config_value, slug):
    """The keys an arrival block's `drawn` list may name, for one room."""
    return set(key for key, _label, _covers
               in arrival_choices(config_value, slug))


def view_keys(config_value, slug):
    """The keys a views step's `drawn` list may name (L-558, Build 3):
    drawable_keys(), and the keys the renderers stamp on what serves no
    display name, a ring by its own key and a planet's radiation belts by
    their group's, "radiation_belts" (gallery/feature_renderers.js,
    renderRingSystem and renderBelts)."""
    keys = drawable_keys(config_value, slug)
    index = object_index(config_value, slug)
    if index is None:
        return keys
    features = config_value["objects"][index].get("features", {}) or {}
    rings = features.get("ring_system")
    if isinstance(rings, dict):
        keys |= set(k for k, v in rings.items() if isinstance(v, dict))
    if isinstance(features.get("radiation_belts"), dict):
        keys.add("radiation_belts")
    return keys


def plan(text, changes):
    """[(start, end, piece, path, new)], one per change, unsorted.

    Every refusal happens here, before a single character is built.
    The path must be in editable_paths(); the value must match the kind
    that map gives; and a change that would alter a value's type is
    refused.

    A WORD FIELD A SHELL DOES NOT YET CARRY IS ADDED rather than
    refused. Not every shell is served with all six words -- the Sun's
    core has no `note` at gallery 2f971040 -- and a form that could show
    a field but never save it would be a trap. The insertion is the
    mirror's own: it lands after the last word the shell already has,
    with the separator and indent worked out from the file itself.
    """
    node = parse_with_spans(text)
    config_value = node.value
    allowed = editable_paths(config_value)
    planned = []
    seen = {}
    for path, new in changes:
        steps = split_path(path)
        field = steps[-1]
        if path not in allowed:
            raise WriteRefused(_not_editable(path, field))
        if path in seen:
            raise WriteRefused("%s was given twice in one save" % path)
        seen[path] = True
        kind = allowed[path]
        if new is None:
            planned.append(_plan_remove(node, steps, field, path))
            continue
        _OPERATIONS[kind][1](new, path)
        if kind == "short_list":
            names = _walk(config_value, steps[:-1]).get("names") or []
            if len(new) != len(names):
                raise WriteRefused(
                    "%s holds %d entr%s, and the group serves %d name(s): "
                    "one short box or null per name"
                    % (path, len(new), "y" if len(new) == 1 else "ies",
                       len(names)))

        if kind == "string":
            if field in REQUIRED_WORDS and not new.strip():
                raise WriteRefused(
                    "%s cannot be emptied: the shell list and the drawer "
                    "row are keyed off the name" % path)
        if len(steps) > 3 and steps[2] == VIEWS:
            # L-578: a view's guides, box and label have rules of their
            # own; its drawn is held to the room's shells just below.
            _check_view_value(field, new, path)
        if len(steps) > 3 and steps[2] == VIEWS and field == "children":
            room = _slug_at(config_value, steps)
            strays = sorted(set(new) - set(child_slugs(config_value, room)))
            if strays:
                raise WriteRefused(
                    "%s names %s, which does not circle %s"
                    % (path, ", ".join(repr(s) for s in strays), room))
        if kind == "string_list" and field == "drawn":
            room = _slug_at(config_value, steps)
            known = (view_keys(config_value, room)
                     if len(steps) > 3 and steps[2] == VIEWS
                     else drawable_keys(config_value, room))
            unknown = sorted(set(new) - known)
            if unknown and steps[0] == ROOMS:
                raise WriteRefused(
                    "%s names %s, which is not a row %s can tick. Every "
                    "drawer row can be ticked except the Sun, which is "
                    "always drawn; the page would warn about anything else"
                    % (path, ", ".join(repr(u) for u in unknown), room))
            if unknown:
                raise WriteRefused(
                    "%s names %s, which %s does not draw -- the Arrival "
                    "check would go red on it"
                    % (path, ", ".join(repr(u) for u in unknown), room))
        if (kind == "string" and steps[0] == "objects" and len(steps) == 3
                and field == TREE_FIELD):
            centre = config_value["objects"][int(steps[1])].get("center_slug")
            if new != centre:
                raise WriteRefused(
                    "%s may only be %r, the centre %s is fetched around: "
                    "the fetched centre rules the tree (L-515, ruling 6). "
                    "To move it in the tree, change what JPL is asked "
                    "around for it" % (path, centre,
                                       _slug_at(config_value, steps)))
        if kind == "string" and steps[0] == ROOMS and field == "highlight":
            room = steps[1]
            if new not in drawable_keys(config_value, room):
                raise WriteRefused(
                    "%s names %r, which is not a row %s can highlight. It "
                    "must be one of the drawer's rows other than the Sun; "
                    "the page would warn and highlight nothing"
                    % (path, new, room))

        parent = _walk_node(node, steps[:-1], path)
        if (kind in ("short", "short_list") and isinstance(parent.value, dict)
                and field not in parent.members):
            planned.append(_plan_insert_short(text, parent, steps, field,
                                              new, path))
            continue
        if isinstance(parent.value, dict) and field not in parent.members:
            if not new.strip():
                raise WriteRefused(
                    "%s is not served, and an empty word is not worth "
                    "adding -- type something or leave it be" % path)
            planned.append(_plan_insert(text, parent, steps, field, new, path))
            continue

        target = _walk_node(node, steps, path)
        held = target.value
        held_kind = ("flag" if isinstance(held, bool)
                     else "string" if isinstance(held, str)
                     else "short_list" if (kind == "short_list"
                                           and isinstance(held, list))
                     else "string_list" if isinstance(held, list)
                     else "short" if isinstance(held, dict)
                     else None)
        if held_kind != kind:
            raise WriteRefused(
                "%s holds %s, and this writer was going to write %s there"
                % (path, type(held).__name__, kind))
        planned.append((target.start, target.end, render(new), path, new))
    return planned


def _check_view_value(field, new, path):
    """L-578: the rules a view step's own members keep. A guide key is
    the key a shared link gives a guide's row; a box is one of
    VIEW_BOXES; a label is a word a visitor reads, so it is not empty."""
    if field == "guides":
        for item in new:
            if (not item or item.startswith("-") or item.endswith("-")
                    or any(c not in GUIDE_KEY_CHARS for c in item)):
                raise WriteRefused(
                    "%s names %r, which is not a guide's key: a guide is "
                    "named as a shared link names its row, its name in lower "
                    "case with dashes (\"earth-terminator-day-night-line\")"
                    % (path, item))
    if field == "box" and new not in VIEW_BOXES:
        raise WriteRefused("%s must be one of %s, not %r"
                           % (path, ", ".join(VIEW_BOXES), new))
    if field == "label" and not new.strip():
        raise WriteRefused("%s cannot be emptied: it is the control's word "
                           "for the step" % path)


def _slug_at(config_value, steps):
    """The room a path belongs to: the slug for /objects/<index>/...,
    the key for /rooms/<key>/..."""
    if steps and steps[0] == ROOMS and len(steps) > 1:
        return steps[1]
    try:
        return config_value["objects"][int(steps[1])].get("slug", "?")
    except (KeyError, IndexError, ValueError):
        return "?"


def _not_editable(path, field):
    """Why this path is refused, in words that say what to do instead."""
    if field in ("value", "unit", "figures", "orrery_constant"):
        return ("%s is not editable here: a number and its provenance "
                "arrive from the orrery through the export and the "
                "mirror. Change it in constants_new.py." % path)
    if field in LINKED_ONLY_MIRROR:
        return ("%s is not editable here: this shell carries an "
                "orrery_constant, so its citation is the orrery's, written "
                "by the mirror beside the number (L-421, Tony's option A). "
                "Change it in constants_new.py; the website's own words "
                "about it go in source_note." % path)
    if field in ("_declared", "_comment"):
        return ("%s is not editable here: it is the file's own record of "
                "why a block exists, and this editor does not offer it."
                % path)
    return ("%s is not something this editor changes. It writes a served "
            "shell's words (%s), a belt's parallel words, an arrival "
            "block's drawn and moon, a room's highlight, a view step's "
            "label, drawn, guides, moon, grid and box, a short box's "
            "numbers (box_short, box_shorts), and an object's "
            "parent, as its fetched centre. Everything "
            "else in this file -- "
            "slugs, colours, opacities, point counts, numbers and their "
            "links -- is outside it."
            % (path, ", ".join(WORD_FIELDS)))


def _plan_remove(node, steps, field, path):
    """The edit that REMOVES a source_note (L-452): the member and the
    comma that joins it to its neighbour, so the object reads as if it
    had never been there. Only a REMOVABLE_WORDS field that is present."""
    if field not in REMOVABLE_WORDS:
        raise WriteRefused(
            "%s cannot be removed: this writer removes only a %s; give a "
            "string to change it or an empty one to blank it"
            % (path, " or ".join(REMOVABLE_WORDS)))
    parent = _walk_node(node, steps[:-1], path)
    if not isinstance(parent.value, dict) or field not in parent.members:
        raise WriteRefused("%s is not served, so there is nothing to remove"
                           % path)
    order = sorted(parent.members.items(), key=lambda kv: kv[1][1])
    at = [k for k, _v in order].index(field)
    child, key_start = order[at][1]
    if at > 0:
        start, end = order[at - 1][1][0].end, child.end
    elif len(order) > 1:
        start, end = key_start, order[1][1][1]
    else:
        raise WriteRefused(
            "%s is the only member of its object; removing it would leave "
            "an empty object, which this writer does not make" % path)
    return (start, end, "", path, None)


def _plan_insert(text, parent, steps, field, new, path):
    """The edit that ADDS a word field to a shell that lacks it.

    The path is already known to be editable, so this only has to find
    something to sit beside and work out the separator.
    """
    _check_string(new, path)
    anchor = None
    if (field == "source_note" and "orrery_constant" in parent.members
            and not isinstance(parent.value.get("name"), str)):
        # L-452: a served number's note goes after its citation, or after
        # its link to the store where no citation is served yet.
        for candidate in ("orrery_constant", "source"):
            if candidate in parent.members:
                anchor = parent.members[candidate][0]
        piece = '%s"%s": %s' % (_separator(text, anchor.end), field,
                                render(new))
        return (anchor.end, anchor.end, piece, path, new)
    if not isinstance(parent.value.get("name"), str):
        raise WriteRefused(
            "%s is not a shell -- only a served shell, which carries a "
            "name, gets a word added" % ("/" + "/".join(steps[:-1])))
    for candidate in WORD_FIELDS:
        if candidate in parent.members:
            anchor = parent.members[candidate][0]
    if anchor is None:                      # unreachable: name is required
        raise WriteRefused(
            "%s carries none of the word fields to add beside"
            % ("/" + "/".join(steps[:-1])))
    piece = '%s"%s": %s' % (_separator(text, anchor.end), field, render(new))
    return (anchor.end, anchor.end, piece, path, new)


def _plan_insert_short(text, parent, steps, field, new, path):
    """L-597: the edit that ADDS a short box's numbers beside the words
    they count: after an object's own description; after the last of a
    shell's words or of a belt group's word lists; after the
    orientation group's words (its sentences). One line, as json.dumps
    writes it."""
    members = parent.members
    if field == SHORT_LIST_FIELD:
        candidates = BELT_WORD_LISTS
    elif steps[0] == "objects" and len(steps) == 3:
        candidates = ("description",)
    elif "words" in members and not isinstance(parent.value.get("name"), str):
        candidates = ("words", "note")
    else:
        candidates = WORD_FIELDS
    present = [members[c][0] for c in candidates if c in members]
    if not present:
        raise WriteRefused("%s carries none of the words a short box sits "
                           "beside" % ("/" + "/".join(steps[:-1])))
    anchor = max(present, key=lambda child: child.end)
    piece = '%s"%s": %s' % (_separator(text, anchor.end), field, render(new))
    return (anchor.end, anchor.end, piece, path, new)


def _separator(text, anchor_end):
    """What goes between the last member and the one being added.

    mirror_constants.member_separator reads the indent off the line
    AFTER the anchor, which is right while the anchor has a sibling
    below it and one level too shallow when the anchor is the object's
    LAST member -- then the next line is the closing brace. This editor
    meets that case, so the indent comes off the ANCHOR's own line
    instead. Members written on one line keep that shape, which is what
    member_separator's first test is for. Since L-421 part 3 the mirror
    meets it too, when it adds a citation after "orrery_constant", so
    the rule lives once, in mirror_constants.anchor_separator, and both
    tools use it.
    """
    return anchor_separator(text, anchor_end)


def edit(text, changes):
    """The config text with every change made, or WriteRefused.

    Bottom-up, so each span still points where it did when it was
    measured (safe-file-editing: edit bottom-up, line numbers shift).
    """
    planned = plan(text, changes)
    out = text
    rows = sorted(planned, key=lambda row: row[0], reverse=True)
    for later, earlier in zip(rows, rows[1:]):
        # Two edits that overlap would each be measured on a text the
        # other has changed; refuse rather than guess.
        if earlier[1] > later[0]:
            raise WriteRefused("%s and %s overlap in the file; save them "
                               "one at a time" % (earlier[3], later[3]))
    for start, end, piece, _path, _new in rows:
        out = out[:start] + piece + out[end:]

    # The finished text has to parse, has to hold what was asked for,
    # and has to stay ASCII. A result that fails any of these is not
    # written and not returned.
    try:
        reread = json.loads(out)
    except ValueError as err:
        raise WriteRefused("the result would not parse as JSON: %s" % err)
    for _s, _e, _piece, path, new in planned:
        if new is None:
            steps = split_path(path)
            if steps[-1] in _walk(reread, steps[:-1]):
                raise WriteRefused("%s is still there after its removal"
                                   % path)
            continue
        got = _walk(reread, split_path(path))
        if got != new:
            raise WriteRefused(
                "%s reads back as %r rather than what was asked for" %
                (path, got))
    try:
        out.encode("ascii")
    except UnicodeEncodeError as err:
        raise WriteRefused(
            "the result would put a non-ASCII byte in the file: %s" % err)
    return out


# L-515 step 2b, part 2: the words an added opening carries. Project words
# about the file, as every _declared is; no visitor reads them.
CENTRE_ARRIVAL_DECLARED = (
    "Drawing choices for what Centre on opens, not measurements, so there "
    "is no orrery_constant link. drawn lists this centre's own served "
    "shells ticked when the view is centred on it, by key; moon true would "
    "tick what circles it too. What was ticked stays ticked. Tony's rulings "
    "of 2026-11-09 (L-515, ruling 16) and 2026-11-06 (L-514, ruling 1: the "
    "symbol alone).")


def is_centre(config_value, slug):
    """True for a body something is fetched around, or that serves
    features of its own (L-515 rulings 6 and 9; the drawer's centresOf)."""
    objs = [o for o in config_value.get("objects", []) if isinstance(o, dict)]
    if any(o.get("center_slug") == slug and o.get("slug") != slug for o in objs):
        return True
    own = [o for o in objs if o.get("slug") == slug]
    return bool(own and isinstance(own[0].get("features"), dict)
                and own[0]["features"])


def child_slugs(config_value, slug):
    """The slugs of the objects fetched around `slug`: what folds under
    its row, and what an opening's `children` may name."""
    return [o.get("slug") for o in config_value.get("objects", [])
            if isinstance(o, dict) and o.get("center_slug") == slug
            and o.get("slug") != slug]


def add_arrival(text, slug, drawn, moon, declared=CENTRE_ARRIVAL_DECLARED,
                children=None):
    """The config text with an arrival block added to a centre that has
    none, or WriteRefused. Nothing else in the text moves. children
    (L-558, Pluto's fold): the children Centre on ticks, by slug, written
    only when given."""
    node = parse_with_spans(text)
    config_value = node.value
    index = object_index(config_value, slug)
    if index is None:
        raise WriteRefused("no object %r in the config" % slug)
    entry = config_value["objects"][index]
    if isinstance(entry.get("arrival"), dict):
        raise WriteRefused("%s already has an arrival block; change its drawn "
                           "and moon through the editor" % slug)
    if not is_centre(config_value, slug):
        raise WriteRefused("%s is no centre in the tree: nothing is fetched "
                           "around it and it serves no features, so Centre on "
                           "never opens it" % slug)
    _check_string_list(drawn, "/objects/%d/arrival/drawn" % index)
    _check_flag(moon, "/objects/%d/arrival/moon" % index)
    unknown = sorted(set(drawn) - drawable_keys(config_value, slug))
    if unknown:
        raise WriteRefused("%s's opening names %s, which %s does not draw"
                           % (slug, ", ".join(repr(u) for u in unknown), slug))
    if children is not None:
        _check_string_list(children, "/objects/%d/arrival/children" % index)
        strays = sorted(set(children) - set(child_slugs(config_value, slug)))
        if strays:
            raise WriteRefused("%s's opening ticks %s, which is not one of "
                               "its children" % (slug, ", ".join(
                                   repr(s) for s in strays)))
    objects_node = node.members["objects"][0]
    obj = objects_node.items[index]
    if "trace_policy" not in obj.members:
        raise WriteRefused("%s carries no trace_policy to place the block "
                           "after" % slug)
    anchor = obj.members["trace_policy"][0]
    sep = _separator(text, anchor.end)
    indent = sep.split("\n")[-1] if "\n" in sep else ""
    inner = indent + "  "
    piece = (sep + '"arrival": {\n' +
             inner + '"_declared": ' + render(declared) + ",\n" +
             inner + '"drawn": ' + render(list(drawn)) + ",\n" +
             inner + '"moon": ' + render(bool(moon)) +
             ((",\n" + inner + '"children": ' + render(list(children)))
              if children is not None else "") + "\n" +
             indent + "}")
    out = text[:anchor.end] + piece + text[anchor.end:]
    try:
        reread = json.loads(out)
    except ValueError as err:
        raise WriteRefused("the result would not parse as JSON: %s" % err)
    got = reread["objects"][index].get("arrival")
    want = {"_declared": declared, "drawn": list(drawn), "moon": bool(moon)}
    if children is not None:
        want["children"] = list(children)
    if got != want:
        raise WriteRefused("%s's arrival block reads back as %r" % (slug, got))
    before = json.loads(text)
    before["objects"][index]["arrival"] = got
    if reread != before:
        raise WriteRefused("adding %s's arrival block moved something else" % slug)
    try:
        out.encode("ascii")
    except UnicodeEncodeError as err:
        raise WriteRefused(
            "the result would put a non-ASCII byte in the file: %s" % err)
    return out


# L-596: the opening's words once its World view holds the bodies it ticks.
WORLD_ARRIVAL_DECLARED = (
    CENTRE_ARRIVAL_DECLARED + " The bodies circling it that are ticked are "
    "its World view's, in its views block, since 2026-12-22 (L-596).")


def drop_arrival_children(text, slug, declared=WORLD_ARRIVAL_DECLARED):
    """The config text with `children` taken off a centre's opening and
    that block's `_declared` restated, or WriteRefused (L-596). Refused
    unless the first step of its views names the same bodies: that step is
    then the one store of what it opens on. Nothing else moves."""
    node = parse_with_spans(text)
    config_value = node.value
    index = object_index(config_value, slug)
    if index is None:
        raise WriteRefused("no object %r in the config" % slug)
    entry = config_value["objects"][index]
    arrival = entry.get("arrival")
    if not isinstance(arrival, dict) or "children" not in arrival:
        raise WriteRefused("%s's opening names no children to take off" % slug)
    steps = (entry.get(VIEWS) or {}).get("steps") or [{}]
    if sorted(steps[0].get("children") or []) != sorted(arrival["children"]):
        raise WriteRefused("%s's first view does not name the bodies its "
                           "opening ticks (%s), so they would be lost"
                           % (slug, ", ".join(arrival["children"])))
    where = "/objects/%d/arrival/_declared" % index
    _check_string(declared, where)
    block = node.members["objects"][0].items[index].members["arrival"][0]
    order = list(block.value)
    at = order.index("children")
    if at == 0 or "_declared" not in order[:at]:
        raise WriteRefused("%s's opening is not laid out as add_arrival() "
                           "writes it" % slug)
    kids = block.members["children"][0]
    before_kids = block.members[order[at - 1]][0]
    said = block.members["_declared"][0]
    out = text[:before_kids.end] + text[kids.end:]
    out = out[:said.start] + render(declared) + out[said.end:]
    want = json.loads(text)
    del want["objects"][index]["arrival"]["children"]
    want["objects"][index]["arrival"]["_declared"] = declared
    try:
        reread = json.loads(out)
    except ValueError as err:
        raise WriteRefused("the result would not parse as JSON: %s" % err)
    if reread != want:
        raise WriteRefused("taking children off %s's opening moved something "
                           "else" % slug)
    try:
        out.encode("ascii")
    except UnicodeEncodeError as err:
        raise WriteRefused(
            "the result would put a non-ASCII byte in the file: %s" % err)
    return out


def add_views(text, slug, steps, declared=VIEWS_DECLARED):
    """The config text with a `views` block added after a room's arrival
    block, or WriteRefused (L-578, the pilot of a room's three views).
    steps: a list of dicts, each holding exactly VIEW_STEP_FIELDS, and
    may hold VIEW_STEP_OPTIONAL (Build 3: `children`, the moons by slug,
    each circling the room). Nothing else in the text moves."""
    node = parse_with_spans(text)
    config_value = node.value
    index = object_index(config_value, slug)
    if index is None:
        raise WriteRefused("no object %r in the config" % slug)
    entry = config_value["objects"][index]
    if not isinstance(entry.get("arrival"), dict):
        raise WriteRefused("%s has no arrival block, so it is no room to "
                           "give views to" % slug)
    if VIEWS in entry:
        raise WriteRefused("%s already has a views block; change its steps "
                           "through plan()" % slug)
    if not isinstance(steps, list) or not steps:
        raise WriteRefused("%s's views need at least one step" % slug)
    shells = view_keys(config_value, slug)
    kids = set(child_slugs(config_value, slug))
    seen = []
    for at, step in enumerate(steps):
        where = "/objects/%d/%s/steps/%d" % (index, VIEWS, at)
        if (not isinstance(step, dict)
                or not set(VIEW_STEP_FIELDS) <= set(step)
                or not set(step) <= set(VIEW_STEP_FIELDS + VIEW_STEP_OPTIONAL)):
            raise WriteRefused("%s must hold exactly %s, and may hold %s" % (
                where, ", ".join(VIEW_STEP_FIELDS),
                ", ".join(VIEW_STEP_OPTIONAL)))
        if "children" in step:
            _check_string_list(step["children"], where + "/children")
            strays = sorted(set(step["children"]) - kids)
            if strays:
                raise WriteRefused("%s/children names %s, which does not "
                                   "circle %s" % (where, ", ".join(
                                       repr(s) for s in strays), slug))
        key = step["key"]
        if (not isinstance(key, str) or not key or key in seen
                or any(c not in "abcdefghijklmnopqrstuvwxyz" for c in key)):
            raise WriteRefused("%s/key must be a new word in lower-case "
                               "letters, not %r" % (where, key))
        seen.append(key)
        _check_string(step["label"], where + "/label")
        _check_string(step["box"], where + "/box")
        _check_string_list(step["drawn"], where + "/drawn")
        _check_string_list(step["guides"], where + "/guides")
        _check_flag(step["moon"], where + "/moon")
        _check_flag(step["grid"], where + "/grid")
        for field in ("label", "box", "guides"):
            _check_view_value(field, step[field], where + "/" + field)
        unknown = sorted(set(step["drawn"]) - shells)
        if unknown:
            raise WriteRefused("%s/drawn names %s, which %s does not draw"
                               % (where, ", ".join(repr(u) for u in unknown),
                                  slug))
    objects_node = node.members["objects"][0]
    obj = objects_node.items[index]
    anchor = obj.members["arrival"][0]
    sep = _separator(text, anchor.end)
    indent = sep.split("\n")[-1] if "\n" in sep else ""
    inner = indent + "  "
    rows = []
    for step in steps:
        rows.append(inner + "  {" + ", ".join(
            '"%s": %s' % (field, render(step[field]))
            for field in _step_order(step)) + "}")
    piece = (sep + '"%s": {\n' % VIEWS +
             inner + '"_declared": ' + render(declared) + ",\n" +
             inner + '"steps": [\n' + ",\n".join(rows) + "\n" +
             inner + "]\n" +
             indent + "}")
    out = text[:anchor.end] + piece + text[anchor.end:]
    try:
        reread = json.loads(out)
    except ValueError as err:
        raise WriteRefused("the result would not parse as JSON: %s" % err)
    got = reread["objects"][index].get(VIEWS)
    want = {"_declared": declared,
            "steps": [dict((f, s[f]) for f in _step_order(s)) for s in steps]}
    if got != want:
        raise WriteRefused("%s's views block reads back as %r" % (slug, got))
    before = json.loads(text)
    before["objects"][index][VIEWS] = got
    if reread != before:
        raise WriteRefused("adding %s's views block moved something else"
                           % slug)
    try:
        out.encode("ascii")
    except UnicodeEncodeError as err:
        raise WriteRefused(
            "the result would put a non-ASCII byte in the file: %s" % err)
    return out


def _step_order(step):
    """A step's members in the order they are written: `children`, where
    given, after `moon` (Build 3)."""
    order = list(VIEW_STEP_FIELDS)
    if "children" in step:
        order.insert(order.index("moon") + 1, "children")
    return order


def restate_views(text, slug, declared):
    """The config text with a room's views block's `_declared` replaced,
    or WriteRefused (L-578, Dec 11, 2026). The one way this writer changes
    a `_declared`: the views block's own record of where the page reads it
    went stale when the pilot became the Earth room (push 1), and no other
    tool may write that block. Nothing else in the text moves."""
    node = parse_with_spans(text)
    config_value = node.value
    index = object_index(config_value, slug)
    if index is None:
        raise WriteRefused("no object %r in the config" % slug)
    views = config_value["objects"][index].get(VIEWS)
    if not isinstance(views, dict) or "_declared" not in views:
        raise WriteRefused("%s has no views block with a _declared to "
                           "restate" % slug)
    where = "/objects/%d/%s/_declared" % (index, VIEWS)
    _check_string(declared, where)
    if not declared.strip():
        raise WriteRefused("%s must not be emptied" % where)
    target = resolve(node, where)
    out = text[:target.start] + render(declared) + text[target.end:]
    try:
        reread = json.loads(out)
    except ValueError as err:
        raise WriteRefused("the result would not parse as JSON: %s" % err)
    got = reread["objects"][index][VIEWS].get("_declared")
    if got != declared:
        raise WriteRefused("%s reads back as %r" % (where, got))
    before = json.loads(text)
    before["objects"][index][VIEWS]["_declared"] = declared
    if reread != before:
        raise WriteRefused("restating %s moved something else" % where)
    try:
        out.encode("ascii")
    except UnicodeEncodeError as err:
        raise WriteRefused(
            "the result would put a non-ASCII byte in the file: %s" % err)
    return out


def _walk(value, steps):
    for step in steps:
        if isinstance(value, dict):
            value = value[step]
        else:
            value = value[int(step)]
    return value


def save(path, changes, config=CONFIG):
    """Apply the changes to the config on disk. Returns how many.

    Reads and writes bytes with an explicit newline, so a file that is
    LF on disk stays LF and Windows does not translate it on the way
    out. Nothing is written if anything is refused.
    """
    full = os.path.join(path, config) if path else config
    with open(full, "rb") as handle:
        raw = handle.read()
    crlf = b"\r\n" in raw
    text = raw.decode("utf-8").replace("\r\n", "\n")
    out = edit(text, changes)
    if out == text:
        return 0
    data = out.encode("ascii")
    if crlf:
        data = data.replace(b"\n", b"\r\n")
    with open(full, "wb") as handle:
        handle.write(data)
    return len(changes)


# ----------------------------------------------------------------------
# Paths the editor window needs, built here so both tools agree
# ----------------------------------------------------------------------

def object_index(config_value, slug):
    """Which entry in `objects` this room is, or None."""
    for index, entry in enumerate(config_value.get("objects", [])):
        if entry.get("slug") == slug:
            return index
    return None


def shell_fields(config_value, slug):
    """[(key, group, path, label)] -- the shells whose WORDS this editor edits.

    A shell is a member of a feature group that carries a display
    `name`. That is the same rule tools/check_cache_in_step.py counts by
    and the same set feature_renderers.js stamps with a shell key, so
    the editor's list, the cache check's count and what a visitor can
    tick all mean one thing. Measured at gallery 2f971040: 18 for the
    Sun, 14 for Earth.

    NOT INCLUDED, and said here rather than left to be noticed: Earth's
    two radiation belts. They are served as parallel lists -- `names`,
    `descriptions`, `abouts` -- under one group key rather than as a
    member each, so they have no per-belt entry to edit and none of the
    six fields below in the shape this editor writes. They do appear in
    the arrival choices, as one entry covering both. Editing their words
    is not in this build.
    """
    index = object_index(config_value, slug)
    out = []
    if index is None:
        return out
    features = config_value["objects"][index].get("features", {})
    for group, params in features.items():
        if group == "orientation" or not isinstance(params, dict):
            continue
        for key, member in params.items():
            if not isinstance(member, dict):
                continue
            if not isinstance(member.get("name"), str):
                continue
            out.append((key, group,
                        "/objects/%d/features/%s/%s" % (index, group, key),
                        member["name"]))
    return out


def arrival_choices(config_value, slug):
    """[(key, label, covers)] -- one row per tick box, the Moon aside.

    `key` is what goes in the arrival block's `drawn` list, and it is
    the key feature_renderers.js stamps on the trace. `covers` is how
    many drawn shells that one tick controls: 1 for a normal shell, 2
    for Earth's radiation belts, which are served under one group key
    with a `names` list and therefore tick together.

    A ROOMS-SECTION ROOM ticks BODIES, not shells: one row per drawer
    row in served order, the Sun aside (see _row_choices).
    """
    if is_section_room(config_value, slug):
        return _row_choices(config_value, slug)
    index = object_index(config_value, slug)
    out = []
    if index is None:
        return out
    features = config_value["objects"][index].get("features", {})
    for group, params in features.items():
        if group == "orientation" or not isinstance(params, dict):
            continue
        if isinstance(params.get("names"), list) and params["names"]:
            out.append((group, " and ".join(params["names"]),
                        len(params["names"])))
        for key, member in params.items():
            if isinstance(member, dict) and isinstance(member.get("name"), str):
                out.append((key, member["name"], 1))
    return out


def _row_choices(config_value, room):
    """[(slug, label, 1)] for a rooms-section room.

    One tick per drawer row, in served order, except the Sun, which is
    the fixed centre and always drawn. The label is what a visitor sees:
    the row's own `label` where it serves one (Pluto's row), otherwise
    the body's served `name`, otherwise the slug. A row the room serves
    behind See more says so, because ticking it is still allowed.
    """
    entry = config_value[ROOMS][room]
    rows = (entry.get("drawer") or {}).get("rows") or []
    names = {}
    for body in config_value.get("objects", []):
        if isinstance(body, dict) and isinstance(body.get("name"), str):
            names[body.get("slug")] = body["name"]
    out = []
    for row in rows:
        if not isinstance(row, dict) or not isinstance(row.get("slug"), str):
            continue
        slug = row["slug"]
        if slug == CENTRE_ROW:
            continue
        label = row.get("label")
        if not (isinstance(label, str) and label):
            label = names.get(slug, slug)
        if row.get("see_more") is True:
            label += " (a See more row)"
        out.append((slug, label, 1))
    return out


def arrival_paths(config_value, slug):
    """{'drawn': path, 'moon': path} for one room; missing keys omitted.

    A rooms-section room gives {'drawn': path, 'highlight': path}
    instead: it has no Moon.
    """
    if is_section_room(config_value, slug):
        arrival = config_value[ROOMS][slug]["arrival"]
        return dict((key, "/%s/%s/arrival/%s" % (ROOMS, slug, key))
                    for key in ("drawn", "highlight") if key in arrival)
    index = object_index(config_value, slug)
    out = {}
    if index is None:
        return out
    arrival = config_value["objects"][index].get("arrival")
    if not isinstance(arrival, dict):
        return out
    for key in ("drawn", "moon"):
        if key in arrival:
            out[key] = "/objects/%d/arrival/%s" % (index, key)
    return out
