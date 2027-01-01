<!-- Doc-Kind: hand | What the website's interactive.html does now, room by room and part by part, moved whole from the interactive-exhibit skill (L-522 step 2); the skill keeps the rules. -->
# Interactive exhibits: as built

This page says what `interactive.html` and the files it loads do NOW:
which function or file does each thing, in what order, with Tony's
rulings on what a room must do. A build that changes the page changes
this page in the same commit. Changed text is replaced, never appended
to, and git keeps the old.

The rules a session follows are in the orrery's
`skills/interactive-exhibit/SKILL.md`; read the section here for the
part a build changes. Moved here whole from that skill's 1.40 on
2026-11-11 (L-522, document caps, step 2), in its own words: a remark
inside a sentence on how a thing used to be moved with its sentence,
and a later build that changes a paragraph drops such remarks then.
The check `tools/check_as_built_names.py` (the gallery run's "As-built
names" row) holds every code name below in backticks to the code.

## What this page holds

- The anatomy of an exhibit
- Provenance is part of the build
- What a room opens on is SERVED, not coded
- One drawer for every centre
- One picture: the folds and the view's middle
- The Solar System room's drawer: bodies, not shells
- A room's drawer lists its shells where each begins
- The Earth room's Sun line
- A room's three views
- A planet's three views
- A centre gets its opening
- A planet's surface
- One text box
- A box rounds to the night's miss; several orbits a day
- Readability
- The i panel, one sentence to a bullet
- A first visit's guide
- Encounters
- The headless recipe

## The anatomy of an exhibit (the Sun, read at fc8d9fb3; two rows corrected at 1.1)

Named so a new exhibit can be checked piece by piece against the
template. "Shared" means one copy serves every room; "per-body" means
the new exhibit brings its own.

| Piece | Where | Shared or per-body |
|---|---|---|
| `EXHIBIT` switch: `?exhibit=` lower-cased, default `solar-system` since 2026-10-22 (L-443, stage 10; until then `solar-system-explorer`); `EX = EXHIBITS[EXHIBIT]` is the room (since v1.34 an address in `EXHIBIT_ADDRESSES` opens a room on another body's opening -- `?exhibit=sun`, the Solar System room on the Sun's; `EXHIBIT_ASKED` is the address, `EXHIBIT` the room), and a key that is no room opens the Explorer, whose card links to `EXPLORER_EXHIBIT`, `solar-system-explorer` | interactive.html, `const EXHIBITS` | shared; a new room adds one ROW to `EXHIBITS` -- title, sceneTitle, pngName, halfRangeAu, driver, infoHtml, compose (since Earth step 3, L-291; at fc8d9fb3 it was one `EXHIBIT === "<key>"` branch per room) |
| `body.sun-exhibit` class and `.sun-chrome` show/hide rule, added for EVERY room | `applySunChrome()`, CSS | shared; the name stays `sun` until the rename (L-309) -- at fc8d9fb3 this row read per-body `body.<key>-exhibit` |
| Assembler modules list and the DRIVER: `assemble_scene({domain, content_type, objects, center, epoch}, Catalog(objects_config), CacheReader(coverage_index))` | `SUN_ASSEMBLER_MODULES`, `SUN_DRIVER` | shared code; per-body spec (`objects`, `center`) |
| Data read at boot: `data/solar-system/coverage_index.json`, `data/objects_config.json` | `initSunExhibit()` | shared |
| Feature handoff: `GalleryFeatures.buildFeatureTraces(features, positions, {sceneHalfRangeAu})`; anything larger than the frame goes to the drawer, not dropped | feature_renderers.js | shared |
| Arrival frame: measure every trace once (`sunTraceExtentAu`), half-range = 1.1 x the largest visible, floored at the body's constant (`SUN_HALF_RANGE_AU` 0.25) | initSunExhibit | mechanism shared; the floor and what is visible on arrival are per-body rulings |
| Layout builder: aspect 1:1:1 unless the body's physics says otherwise (the Sun's shells are spheres); axes state their unit; `tick0` 0 and `dtick` from `sunGridDtick(span)` | `buildSunLayout()` | per-body values, shared rules |
| Drawer replacing the legend: rows from `legendgroup`, `legendonly` hides, Reset in every room (L-477, L-482: the Solar System room's puts back its served opening and folds its groups, `ssReset`; the Sun's and Earth's put back their arrival, `sunReset`), focus row. A row's whole left end -- edge, box and colour dot, the full row height, about 65 px -- ticks and unticks; rows are at least 44 px tall; the name or GO on an UNTICKED shell ticks it and then frames it (L-318 round 3, amending L-267's G2 in that one case; GO still never hides anything). Since L-429 (Tony, 2026-10-10: "For uniformity rename the Go buttons in all rooms to Go To and center") the button reads GO TO and sits in the true middle of every room's row: the row is a three-column grid, the left end and the name in the first, Go To in the second, the room button (Solar System room) in the third; a long name wraps onto more lines rather than being cut. Naming a DRAWN shell also opens its hover text as a text box: on the desktop and a landscape phone a scene annotation pinned to its info marker with an arrow; on a portrait phone (`sunPhonePortrait()`) a page annotation centred in the view with no arrow, same text and width (L-318 round 5). Since v1.28 (L-497, 6a) it is the ONE text box: a tap on a marker in the picture opens the same box with that marker's words, and on a desktop a mouse resting on a marker opens it and moving off closes a box the pointer opened (`plotly_hover`, `plotly_unhover`, deferred out of Plotly's event); Plotly's own hover box is off (below, One text box). A tap in the scene, on the box, or on the backdrop closes it; the backdrop also closes the drawer; unticking closes it too (L-318) Since v1.33 (L-515) one builder lists every room's rows from one plan, with a fixed row for the centre in each and the trail line at the top of a centre's drawer (One drawer for every centre) | `drawerBuildRows`, `buildSunDrawer`, `sunApplyVisibility`, `sunFocusOn`, `sunLabelShow`, `sunLabelInstall`, `sunLabelRefresh`, `sunPhonePortrait`; knobs `SUN_LABEL_WRAP_CHARS` (34), `SUN_LABEL_PHONE_X` / `_Y` (0.5), `SUN_LABEL_FONT_PX` (12) | shared |
| Nav cluster: + / - / Home = FRAME zoom (range and dtick change together; the grid re-labels), plus four arrow buttons that turn the camera by a step scaled to the live eye distance, so a tap moves the same slice of screen at any zoom (L-310); on a portrait phone 768 px or narrower the arrow cross, Home with it, moves apart from + and - into its own holder, and the in-frame title stays (L-316). WHICH corner is set only by the `.nav-cross-apart` CSS rule in `nav_cluster.js` -- top right since round 4, after a round at the bottom left -- and the method that moves it, `crossApart(on)`, says nothing about the corner, so the next move is one CSS edit. The open drawer hides the cluster and the holder both. The page decides WHEN: `navPlaceCross()` asks `sunPhonePortrait()`, the same test the text box uses | gallery/nav_cluster.js (`crossApart`, `.nav-cross-apart`), `navFrameZoom`, `navHomeButton` (L-593), `navHome`, `navCameraStep`, `navPlaceCross`, `sunPhonePortrait` | shared |
| Click deferral: `plotly_click` -> `setTimeout(0)` -> focus | initSunExhibit | shared, CRITICAL (L-278) |
| i-panel follows the focus; curated link per feature stamped into trace `meta` by `stampLink`; its last line, in every room, is "About Paloma's Orrery", opening the lobby's About card at index.html#about (L-475), and closing the card steps back to the room that opened it (L-480, index.html's `aboutFromRoom`). Under every focused feature, in every room, a "Report a problem" link with a line beside it (v1.28, L-458, talk D's approved words): it opens the guest book's Google Form with its message box already written, "Problem report -- <room> room, <feature>", two prompts, and "Page: <the room's address>"; the form's address and the box's field were read from the form's public page (`REPORT_FORM`), so no second form and no account. `tools/guestbook_updater.py` shows a message beginning "Problem report" to Tony as a report, private, never offered for the lobby | `renderSunInfo`, feature_renderers.js; `REPORT_FORM`, `REPORT_WORDS`, `sunReportMessage`, `sunReportLink` | shared mechanism; per-body copy and links |
| Frame HUD: camera-following triad, Aries glyph with the frame note and its source, the ruler. A tap or hover anywhere on the triad opens the frame note, not on the Aries glyph alone; a tap on the ruler opens a note on what an AU is, its kilometres the served KM_PER_AU (IAU 2012 Resolution B2), its words resting on the IAU's Measuring the Universe page, both linked (v1.27, L-495). Since v1.29 (L-502) the HUD is a ROW across the bottom of every room (`.sun-hud`), 48 px above it, just clear of the drawer button, whose top was measured at 46.4 px on a 375 px page: the triad in its centre, drawn at three quarters (78 by 90 px over its 104 by 120 viewBox, its letters still printing at 11 px), the ruler at its right end. Since v1.30 (L-505, Tony's rulings of 2026-10-31) that end is a RULER, not a chip: its two x marks key the x marks on the three origin axis lines, a small x at every grid step and one twice the size at every second step, in the axis hue (Plotly's symbol "x"), with no hover and no drawer row, installed and restyled with the lines; its labels carry a thin dark halo. An x means nothing in the scene: circles are bodies, crosses are hover points (Tony, 2026-10-31, 20:43: "X is simply a graphical marker with no render significance"). Plotly's edge numbers are off in every room (`showticklabels: false`); the Explorer keeps its own. Mode 5 knobs, read once at load: `?tick=<minor>,<major>` (pixels, 3,6), `?ruler=<px>` (the line, 56), `?halo=<px>` (2, 0 for none); Tony kept all three as built (2026-11-02). The headless walk reads the spacing from the ruler's `data-spacing`. It is centred by `text-align`, because `body.sun-exhibit .sun-chrome` sets `display: block` and outweighs a flex rule on the HUD; the count line keeps to the triad's left (below) | `sunHud*`, `sunAuNote*`, `#sun-au-note`; `.sun-hud`, `.sun-triad`; the ruler `sunRulerX` | shared; reads the camera, never calls Plotly |
| Consent gate and Pyodide load | `loadPyodideRuntime`, `CONSENT_KEY` | shared |
| Back link: "Gallery" steps back in history when the gallery is behind it | BACK TO THE GALLERY block | shared |
| Visitor counting (Dec 7, 2026): the Google Analytics tag of index.html, the same property, sits in the head, so each room opened is a page view; before this the rooms were not counted. No events are sent from inside a room. The opening gate says so (Dec 8, 2026, Tony's ruling on L-578): "The orbital calculations run on your device. This site counts page visits with Google Analytics.", replacing "No data leaves your device.", which the tag had made untrue. | the head's Google Analytics script | shared |

## Provenance is part of the build
The exhibit renders only what the served entry carries, and every
rendered NUMBER carries its provenance in the served data, not in the
page:

- In `data/objects_config.json`, a measured value sits as
  `{ "value": ..., "unit": ..., "source": "...",
  "orrery_constant": "constants_new.py::NAME" }`. The value is the
  orrery store's value; the pointer names it; the source is the
  published authority. Earth's `planet_radius` at fc8d9fb3 is the
  worked example (IERS 2010, `EARTH_EQUATORIAL_RADIUS_KM`).
- **The citation is the orrery's, served like the number** (v1.16,
  L-421 part 3; Tony's option A, 2026-10-16: "Yes, A as ruled"). The
  orrery's export (schema 7) carries each row's `source`: its own
  `# Source:` text with continuations joined; for a citation that reads
  "as <ROW>.", that row's citation followed by the rest; for a derived
  row with none, its inputs' citations, in the order its `inputs` lists
  them, marked `source_inherited`. `tools/mirror_constants.py` writes it
  into the linked entry's `source`, as it writes the value, and the
  Config mirror check (`tools/check_constants_links.py --mirror`)
  compares the two word for word and fails on a difference. So a
  citation beside a served number is never edited in the gallery: it
  changes in `constants_new.py`. A row with no citation on either side
  is named as declared; a citation only the website keeps, beside a row
  with none, is named and left alone; an export older than schema 7 is
  refused by name.
- **A `source_note` holds only a drawing choice** (v1.17, L-452;
  Tony, 2026-10-16: "Wording that is relevant to the citation should be
  moved to the store. Notes should be dropped unless they are drawing
  choices."). Wording that bears on a citation -- a locator, an
  edition, an address, what the cited value is -- lives in the store,
  on the row: in its `# Source:` text when it is part of the citation,
  otherwise in the row's other comment lines (`# Note:`, `# Read:`,
  `# Corrected:`, `# Also:`), which no visitor sees. Words written for
  the store -- "this row", "this file", "here", a figure count, the
  history of a correction, our own check -- never go in `# Source:`,
  because a visitor reads it word for word (L-450). A claim a visitor
  reads keeps a citation the visitor can see (Tony, 2026-10-17: "why
  drop the source?"): where a hover's sentence rests on a source the
  number's own citation does not carry, that source joins the row's
  `# Source:`, as the geostationary ring's NASA page did. The note is a
  served WORD: `tools/store_writer.py` and the exhibit store editor
  write it, and the mirror never touches it. The store writer refuses a
  linked entry's `source`, which is the mirror's. The i panel prints the
  citation on its Source line and the note after it, after a dash. It
  carries no project words: no names, no dates of rulings. A hover
  carries neither (Tony's split of 2026-09-15). These are three of the
  five principles in provenance-discipline, What a Visitor Reads,
  which hold every word a visitor reads in either instrument.
- **The i panel lists its sources, one to a line, every address a
  link** (v1.18, L-456; Tony from his phone, 2026-10-20: "need
  hyperlinks" and "need some kind of itemization for readability").
  Under the link out, "Source:" or "Sources:" and a bulleted list: each
  citation after its label in bold where it has one, the website's
  note after a dash, and every `http://` or `https://` address in it a
  link that opens in a new tab, long addresses wrapping on the phone.
  A renderer that GATHERS citations -- `withGatheredSource()`,
  `withShellWords()`, the exosphere's fade, Earth's four drawn guides
  -- serves them as a list, `source_items` ({label, text, note}),
  beside the joined `source` line, and `stampLink()` carries it into
  the trace's meta. The joined line stays exactly as it was, because
  every other check reads it. The list is never split out of the
  joined line: one citation can hold "; " itself. A citation the
  orrery's export built from other rows' citations (a derived row's
  `source_inherited`) arrives already joined and stays one bullet until
  the export serves it as a list. `gallery/source_list.js` decides what
  the list holds (`panelSources`) and where an address ends
  (`pieces`): a sentence's full stop or comma is not the address's, a
  closing bracket is only when the address opened one. A DOI written
  without its address stays text; its address belongs on the row's
  Source line in the orrery (provenance-discipline 2.32). The gallery
  run's "Source list" check (`documentation/smoke_source_list.js`)
  names, for every feature in the Sun and Earth rooms, how many
  citations it lists and how many carry a link.
- **Scattered dots are the orrery's stored drawing** (v1.17, L-330;
  the rule L-434 set for the Hills cloud). Earth's two radiation belts
  are dots scattered at random along dipole field lines (r = L
  cos^2 latitude; Koskinen and Kilpua 2022, sec. 1.2.1), between each
  belt's measured edges and thickest at its measured peak (Tony,
  2026-10-17: both belts curved, "Yes, random"). The orrery places
  them once, from a seed (`van_allen_belt_sampler.py`), and
  `export_drawings.py` writes `data/drawings/van_allen_belts.json`: in
  Earth radii, in Earth's body frame (z the spin axis), each dot with
  its weight and its belt. The website draws the dots as given, scaled
  by Earth's served radius and turned to the served pole, and places
  none itself. The fade is a declared drawing choice and the hover says
  so: drawn to show the shape, not measured. A shape that is a few
  numbers and a formula (a sphere, a ring) is not stored; the website
  computes it from the served rows.
  THE STORED DRAWINGS at gallery d7195704 with the L-434 patches, each
  `data/drawings/<name>.json`, named by its feature's `drawing.dots`:
  the Sun's corona (`sun_corona`), its zodiacal dust cloud
  (`zodiacal_dust`), the Hills cloud (`hills_cloud`), the outer Oort
  cloud (`outer_oort_cloud`) and the galactic tide (`galactic_tide`);
  Earth's radiation belts (`van_allen_belts`) and its exosphere
  (`earth_exosphere`). The tide and the outer cloud joined on
  2026-10-22 (L-434): placed once from seed 434 by the orrery's
  `galactic_tide_sampler.py` and `outer_oort_sampler.py`, each checked
  at its rows' edges where it is placed, the website's own generators
  for them gone. The tide's cone is not stored: two numbers and a
  formula, the website works it out from the served rows. The streamer
  band is not stored either: a grid set by about twenty served numbers.
  The main belt's cloud (`main_belt`, v1.29, L-503) joined on
  2026-10-29: placed once by the orrery's `main_belt_sampler.py`, and
  the first stored drawing named on a ROOM's row rather than on a
  body's feature -- the Solar System room's row `{drawing: "main_belt",
  in, label, find, feature}` (below). So `tools/pull_drawings.py` and
  the builder's `serve_drawings()` read the drawing names in the
  config's `"rooms"` section as well as under the objects.
- The live maintenance run (`gallery_maintenance_run.py --live`, Store
  drift) follows every pointer into the orrery store at orrery HEAD and
  reports MATCH, DRIFT, or NOT IN STORE, by name. A new exhibit's
  pointers must read MATCH before the exhibit is called done. NOT IN
  STORE is fixed by adding the constant to the store (`constants_new.py`
  is the single value home), never by removing the pointer; DRIFT is a
  finding on whichever side moved.
- Colours, opacities, marker sizes, display names and point counts are
  the DECLARED zone (master plan Section 7 decision 18): style, no
  source expected. Match the orrery's palette so the legend reads the
  same.
- Text CLAIMS the page makes about ITSELF -- a room's own i-panel
  copy, the frame note -- carry their source in the page itself,
  because the assembler does not pass through the provenance scanner.
  The frame note's NAIF citation is the form.
- **A fact about one feature is served with that feature's words,
  never typed in a renderer** (v1.12, L-421). Code may type a sentence
  only when it is about the picture: a drawing choice ("drawn round",
  "our choice for the picture"), a frame limit, or how to use the
  page. A sentence about nature, about a paper, or naming a source --
  which particles a belt holds, how far a paper plots its model, the
  paper's name -- is served on the feature's row with its source, and
  the renderer prints what it is given. Where such a fact has no
  served row, the fix is a served row, not a typed line. The first
  case is Earth's inner belt: its "trapped protons" is the served
  `flux_peak_of`, beside the belts' other words. The rest found in the
  Earth and Sun rooms on 2026-10-06 are listed in
  documentation/MANIFEST_L421_typed_facts_20261006.md.
- **The typed-fact rule is checked, and the check gates** (v1.16,
  L-421 part 2). `documentation/smoke_typed_facts.js`, the gallery
  run's "Typed facts" row, builds the Sun and Earth rooms three times:
  as served, with every served word masked, and with every served
  number scaled. A sentence that survives the masking is typed. It
  passes only when the sentence is on the check's ALLOWED list (each
  with its class: about the picture, a frame limit, how to use the
  page, a number's label), and a number's own line passes when at most
  a few typed words sit beside the number. Each room's description in
  `interactive.html` is read the same way. The check prints its OPEN
  list without failing: sentences found on its first run and waiting
  for Tony's ruling (L-451). Adding a sentence to ALLOWED is a ruling,
  and the row prints the list in full so an addition is seen. The
  served words it masks are read from ONE home, `tools/store_writer.py`
  (`WORD_FIELDS`, `BELT_WORD_LISTS`, `SERVED_WORDS_PATCHED`,
  `SERVED_SETTINGS`); a served string under a feature in none of them
  is reported by name, never passed by silence. A new served word field
  is added there first.
- Where a value is unknowable or stylized (a dipole azimuth, the
  streamer belt's warp), the hover says so; silence reads as precision
  the model lacks (Show the Envelope of the Unknowable).
- **A hover prints a unit it is served; it never converts a served
  number to print it** (v1.5, L-345). The orrery's export serves each
  length row's value in km, AU, Earth radii and solar radii as `"in"`
  (schema 6), each worked out from the row's full digits and rounded
  once (provenance-discipline 2.22, Rule 3), and the mirror copies it
  onto the served node. A served number is already rounded, so
  multiplying or dividing it to print another unit is the rounded
  intermediate Rule 4 forbids -- the chromosphere read 0.00467 AU that
  way where its full digits give 0.00466. The page still converts
  freely to DRAW, where a rounded number moves nothing a visitor can
  see. A figure count is READ from the served entry, never recounted
  in the browser. A node with no `"in"` (an unvisited slice) prints as
  it did before.
- **The AU in brackets prints three figures, or the served count if
  that is fewer -- unless cutting to three would round a TIE** (v1.6,
  Tony's ruling of 2026-09-28). Three figures is Rule 7's one named
  format exception, a comparison aid kept short. But the served value is
  already rounded, and where the digits a cut to three would drop are
  exactly a 5 (5, 50, 500 ...) the page cannot know which way the full
  value leaned. There the served digits print in full. This is Rule 7's
  main rule -- print the declared count -- with the exception stepping
  aside, not a new exception. The inner core's 0.000008165 AU is the
  case. `auServed()` and `auTie()` in `feature_renderers.js` do it, and
  `documentation/smoke_display_figures.js` works the same test by its
  own arithmetic and NAMES each served tie in its report, so a new one
  is seen rather than only passed.
- **A slot measured in another unit is written from its row's `"in"`**
  (v1.6). A pointer names the row a number comes from, in the unit its
  source gives it, even where the slot is drawn in another unit --
  Earth's geostationary ring is drawn in Earth radii and points at the
  kilometre row. `tools/mirror_constants.py` writes such a slot from the
  row's `"in"` entry for the slot's unit: value, figures and print count
  as served. Nothing is multiplied in the gallery. A pointer is never
  aimed at a conversion name (`# Conversion:` in `constants_new.py`,
  orrery patch D20): those are not exported, and the export lists each
  one under not_exported with the row it is served through.
- **A shell may serve a `radius_note`** (v1.6): one sentence printed
  under its radius line, where the number needs a sentence to be read
  rightly. (Earth's crust was the first case, until L-588, Dec 23, 2026:
  its own words now say that it is drawn at the mean radius.) It is
  served words, so a change reaches a visitor only after the cache is rebuilt. Neither the mirror
  nor `store_writer` writes it; a patch does, as pointers are written.
- **A computed distance prints what its errors earn** (L-560, a digit
  is earned, the rule's build Part B, 2026-11-29; provenance-discipline
  2.41, A Computed Position Prints What Its Errors Earn; the orrery's
  build brief, `documentation/COORD_L560_digit_is_earned_build_brief_20261128.md`,
  section 2, and its words file). A body's distance in the Solar System
  room is worked out in the browser, so no row gives its count. Every
  distance prints in millions of kilometres with au beside it, au first
  from the Sun and kilometres first near a body ("5.200000 au from the
  Sun (777.9089 million km)", "0.4189 million km from Jupiter (0.002800
  au)"); both units carry one count, the more demanding of the two, each
  rounded once from the full digits; never finer than a whole kilometre
  (six decimals in millions). The count is the orrery's
  (`position_accuracy.py`), written again in `gallery/solar_system_figures.js`
  (`earnedCount`, `placeAt`, `pairText`). Where a source states how
  finely the position is known -- a planet's or a moon's
  `"position_accuracy"`, a link to its row written by the mirror like any
  other link (half a unit of the row's place is the error), or a small
  body's own 3-sigma, `"position_uncertainty"`, served by the builder and
  used whole -- the box prints what that source and the page's drift
  earn, fewer than four figures or more, and no sentence; where the drift
  takes figures from what the source alone earns, sentence 6. With no
  source, FOUR figures, the fallback (`FALLBACK_FIGURES`), and one
  sentence for what they rest on: sentence 8 where a check is on record
  (`CHECKED_NAMES`, the orrery's: Io, Europa, Ganymede, Halley,
  Ikeya-Seki, Bennu and Charon since L-558 Part 4), else sentence 5; sentence 6 instead once the drift takes
  figures, never both. Where JPL holds an uncertainty the page could not
  get -- a question that failed or was never asked, an answer refused, a
  served node with no readable kilometres -- no number, and sentence 9 or
  10 alone (`noSourceSentence`). The driver hands each body's name, which
  chooses between 8 and 5. The link reaches a visitor on the push alone;
  a small body's own uncertainty after the builder runs. Pluto and
  Charon, children of the Pluto system barycentre, link to the orrery's
  `PLU060_PLUTO_CHARON_POSITION_PLACE_KM` (10 km, from the published
  uncertainty in the masses of Pluto and Charon), for their distance from
  the barycentre only. The retired Earth room's Moon box
  (`earth_geometry.js`, `moonBox`) takes the new form through the shared
  `distanceLine` and keeps its own old sentence after it, and its
  Earth-Sun line keeps `kmAndAu`: no visitor sees either, and Tony's
  ruling of 2026-11-29 leaves them (L-562). Checked by the Solar System
  figures row: the rule's worked cases, each worked out beforehand by the
  orrery's formatter, its planted faults, and every body the room prints
  tonight held to the check's own working of the rule.
- **A body's words and link come from the orrery's object list** (v1.8,
  L-395; Tony's rulings of 2026-10-01). On an object in
  `data/objects_config.json`, `name`, `horizons_id`, `id_type` where the
  list states one, `description` and `info_url` are COPIES written by
  `tools/mirror_objects.py` from `data/objects_export.json`, which
  `tools/pull_objects_export.py` fetches at the orrery's HEAD SHA; never
  by hand, and the Objects mirror check fails on a hand edit. An object
  is linked when its slug equals a `'key'` on an entry in the orrery's
  `celestial_objects.py`; every drawer row of the Solar System room
  must be linked. The room's info panel shows the row's own `about`
  where the room serves one (Pluto's barycentre sentence), otherwise
  the `description`, and links `info_url`; the hover does not carry
  either. The Earth room's Moon box does carry the description, under
  the name, with `info_url` in its info panel (v1.32, L-513; Tony,
  2026-11-06: "so the Moon's text box shows its words, link, period and
  accuracy"). A changed `horizons_id` reaches the served cache only when
  the builder runs, so Cache in step fails until it has (Apophis,
  2026-10-01).
- **A body's orbital period is the orrery's, printed as served**
  (v1.15, L-431 build 3; Tony's rulings of 2026-10-11, section 2 item 6:
  "periods are basic data, for all bodies and should be part of the
  hover text"). The object's `period` block in
  `data/objects_config.json` is a COPY written by
  `tools/mirror_objects.py` from the orrery's export (schema 2), never
  by hand: `kind` (`fetched`, `typed`, `none`), `center` and
  `center_label`, `fetched` (the date), and `years` and `days` each as
  value, figure count and the orrery's printed text. The page prints
  the served text, never a recount (`SolarSystemFigures.periodLine`,
  shared by the Solar System room's body hovers and the Earth room's
  Sun Direction and Moon box). Three forms, and nothing else: "Orbital period: N
  years (M days), around <centre>, from JPL Horizons, fetched <date>.",
  followed, since L-535 (Tony's rulings of 2026-11-15), by the served
  `reason`, the orrery's sentence saying what set the digits
  (`orbital_period.period_reason`: "JPL gives no uncertainty for this
  period, so only the digits that stay the same over a year are shown.";
  "Rounded to JPL's stated uncertainty in the orbit."; "JPL's uncertainty
  for this period is smaller than its change over a year, so only the
  digits that stay the same over a year are shown."; or the small-body
  database's reason before ", so only the digits..."), copied by the
  objects mirror, never typed in the page (Typed facts masks it as a
  served word, `reason` in the store writer's SERVED_WORDS_PATCHED);
  "Orbital period: N years (M days). Typed value, not fetched from
  JPL." -- printed, marked, so the website and the orrery agree; and
  "Orbital period: not yet fetched from JPL." A PERIOD UNDER A YEAR
  PRINTS IN DAYS ONLY (v1.32, L-513; Tony's ruling of 2026-11-06: "print
  them in days only, with no years figure, for every moon, in the
  orrery and on the website. The days keep the digits the rule earns,
  so the Moon reads '27 days'"): "M days" stands for "N years (M days)"
  in the fetched and the typed form alike. The orrery decides, by the
  full period against the Julian year (`orbital_period.days_only`, the
  rule's one home), and prints so in its hover and its parameters
  window; the export serves the choice as `days_only`, with `years`
  null, and `periodLine` prints the days alone and decides nothing. On
  2026-11-06 that was Mercury, Venus, the Moon, 2025 PN7 and Apophis.
  The Solar System figures check fails a days-only period that prints
  a years figure. A body with no block (the
  Sun) prints no line; a fetched period served with no centre prints no
  line and the room says why in its warnings. The block is read from the
  config by the room's driver, so a change reaches a visitor on the
  push alone. An object without a `'key'` in the orrery's list has no
  period to serve; the Moon has one since 2026-11-06 (L-513), keyed
  'moon' and printed in the Earth room's Moon box.
- **The Solar System room's source line names each date's clock**
  (v1.29, L-504; Tony's rulings of 2026-10-28, "we should standardize
  on utc", and of 2026-10-29, the elements' date kept on JPL's clock,
  "Simple. Direct. Educational."). `solarSystemSourceLine` reads the
  elements' day from their Julian date, never converted: "dated <day>,
  midnight on JPL's ephemeris clock (TDB, 69 seconds ahead of UTC;
  Julian date <JD>)"; then "retrieved <day> UTC". For elements measured
  from the Sun's center it adds Tony's approved sentence
  (`SOLAR_SYSTEM_CENTRE_WORDS`): another reference measuring the orbit
  from the solar system's center of mass, or on another date, gives
  slightly different numbers, because the Sun itself moves around that
  center. The seconds are read from the served difference between JPL's
  clock and UTC (`solarSystemClockWords`, from `sceneClockS`; L-541), to
  the whole second, and the bracket reads "(TDB; Julian date <JD>)" where
  none is served.
- **The orbit is drawn around the period's centre** (v1.15, L-431 build
  3). Where a body's period is around the solar system's barycentre,
  the served cache carries `drawn_orbit`, the body's elements around it
  at the date of its Sun-centred ones; the room draws that ellipse,
  moved by `render_orbits.drawn_orbit_offset` to where the barycentre
  sits seen from the Sun, and draws no perturbation lines for it.
  The orbit's info marker names that centre. Without a `drawn_orbit`
  the room draws from the Sun-centred elements, as the orrery does, and
  its warnings say the builder has not run. It is cache data, so it
  needs the builder; `tools/check_cache_in_step.py` fails until it has
  run.
- **The website and the orrery agree on every object both draw, or the
  difference is written down** (v1.24, L-484; Tony, 2026-10-24: "we
  should add to the skill a check that the website and the orrery agree
  or we have a documented exception"). For each object both instruments
  draw they agree on its JPL record, its name, its dates and its words,
  or the difference is a documented exception. The check that holds this
  is not built: it is to find every disagreement and name it, object by
  object, fail on an undocumented one and print a documented one every
  run with its reason. Its first known findings are C/2025 K1's record
  (L-470, fixed) and the orrery's typed dates for each path and comet,
  which L-476 replaces with the path plan's. Until it is built, a build
  that serves an object compares the two by hand and says what it found.
- The Artifact Bounds the Audit, and The Braid orders it: the new
  exhibit's pointers are the slice; a provenance gap found elsewhere
  while building it is recorded, one ledger row per CLASS, not chased.
  This is the same discipline the orrery reached retroactively, applied
  to the assembler as it is built (Tony, 2026-09-06).

## What a room opens on is SERVED, not coded
Each room's object in `data/objects_config.json` carries an `arrival`
block: `drawn`, a list of shell KEYS, and `moon`, true or false.
`GalleryArrival.applyArrival` in `gallery/arrival.js` applies it before
the opening view is measured, so the view fits what is drawn. With no
block the page behaves as it did before arrival blocks existed --
nothing is hidden.

Tony's ruling, 2026-09-17, and it supersedes two earlier rulings of his
own (the Sun's 0.25 AU arrival of 2026-08-29 and L-291's eight-shell
Earth arrival): a room opens on "the surface shell plus frame elements
like sun direction, axes, terminator", and the Moon starts "with its box
not selected". There is NO floor under the opening view.

THE ARRIVAL BLOCK IS THE ONE PART OF A ROOM'S DATA THE PAGE READS
DIRECTLY. Everything else a room draws comes from the served cache under
`data/solar-system/`, which the cache builder writes. So a change to
`drawn` or `moon` reaches a visitor on the PUSH ALONE, while a change to
a shell's words does not reach them until the cache has been rebuilt.
Say which when telling anyone what a change will do.

**A ROOM THAT IS NOT ONE BODY keeps its settings in the config's
top-level `"rooms"` section** (v1.7; Tony's ruling of 2026-09-30,
"confirmed as recommended", L-392), keyed by the room's `?exhibit=` key.
The Solar System room's entry holds `arrival` -- `drawn`, the slugs
ticked on opening, and `highlight`, the row highlighted and named on the
closed drawer's handle -- and `drawer.rows`, its rows by slug in order
outward from the Sun (a served `see_more` is not read since v1.22,
L-477, and the drawer check fails on one). Since v1.21 a row may
be a GROUP row, `group` and `label`, and a body row names its group in
`in` (the next section). A row may carry the
WORDS a visitor sees for it: `label`, the name shown when it is not the
served name; `about`, a sentence for the text box and the panel; and
`source_note`, what the Horizons id in the source line is. Pluto's row
is the case: label "Pluto system" and "the center of mass of Pluto and
Charon" (Tony's "Yes" of Dec 8, 2026, L-558, Pluto's fold); its typed
sentence was removed that day, the box printing the orrery's served
words for the point instead, and Orcus's row keeps one. The page reads this section directly, so a
change reaches a visitor on the push alone. The cache builder and the
assembler read only `"objects"` and ignore it -- checked before the
section was added, and the reason it could be added without touching
them. Other readers have joined since, so do not repeat the older claim
that EVERY reader ignores it: `tools/mirror_objects.py` reads its rows
(v1.8, L-395), and `tools/store_writer.py`, `tools/exhibit_store_editor.py`
and their two suites read it (v1.9, L-404).

WHAT MAY BE EDITED IN A ROOMS-SECTION ROOM (v1.9, L-404): its arrival's
`drawn` and `highlight`, through the store writer, and nothing else in
the section. Each must name a drawer row other than the Sun, which is
the fixed centre and always drawn; the writer refuses anything else,
because the page would warn about it and highlight nothing. The editor's
room list is `store_writer.room_ids()`: the body rooms by slug, then the
section's rooms by key, so a room added in EITHER place appears with
nothing else to change. Until 2026-10-01 the list read only `objects`,
and the Solar System room, built the day before, could not be chosen at
all -- found by Tony at the editor. A row's own words (`label`, `about`,
`source_note`) are not in the allow list; a change to them comes as a
patch, and whether the editor should take them is Tony's question.

**THE MOMENT A ROOM OPENS ON, AND THE FREEZE PAST THE SERVED WINDOW**
(v1.35, L-515 part 4 with L-165; Tony's ruling of 2026-11-07, 12:53
Chicago: "Yes." Past the served window a room draws at the last day its
data covers and says so plainly; it never goes blank). A room draws
today at 00:00 UTC, or the minute it is opened where its `EXHIBITS` row
sets `epochNow` (the Solar System room and Earth). The page asks
`gallery/scene_moment.js` for that moment before the driver runs
(`SceneMoment.askFor`, from the served cache's `served_window`, handed
over as `EPOCH_ISO`, kept as `sceneMomentAsked`). Once the moment lies
past the window's end it asks for the window's LAST WHOLE MINUTE, never
after the end, so the resolver accepts it. The resolver is NOT changed:
it still refuses anything outside the window (gallery-assembler), so
nothing is drawn where nothing was checked against JPL. That split is
method: the page chooses inside the gate, and the gate stays a gate, so
a date a visitor chooses later (the road's goal) is never moved
silently.
- A FROZEN ROOM SAYS SO TWICE: under its title, "<moment>, the last day
  our data covers" (`SceneMoment.subtitle`); and right under the room's
  heading in its i panel, a note naming the moment and why
  (`panelNote`, `reportSceneFrozen`, `#scene-frozen`). Both are words a
  visitor reads, so they go to Tony's phone look before they are
  settled (built 2026-11-07, his look still to come).
- THE FROZEN LINE ON AN UPRIGHT PHONE (L-524; Tony, 2026-11-11: "the
  date line on the phone is problematic"). In one piece it is about 284
  px wide, and the gap between the zoom buttons and the arrow cross is
  about the screen's width less 212 px, so on every phone it pushed the
  title below the cross. `sunFitTitle` now tries the line in the gap in
  one piece, then in two lines, then in three
  (`SceneMoment.subtitleWraps`, `sunSceneSubtitleWraps`: the same words,
  only the breaks differ), and moves the title below the cross only if
  none fits. Every fit starts from one piece, so a screen turned
  sideways shows it whole. Measured with `?freeze=1` on 2026-11-11: two
  lines at 375, 412 and 430 px wide; three at 360; below the cross at
  320, as the plain line also goes there; sideways, one piece at the
  top.
- THE SENTENCES THAT SAY "TODAY" -- the spacecraft's dates sentence,
  a comet's span sentence, and since Dec 4 the three ring moons'
  prediction (Saturn's fold, below) -- take the frozen room's words there
  (`todayWords`: "where they were on the day shown", and "a year after
  <day>, the day its data was fetched", the day the comet's path was
  fetched, `path_source.retrieved`, as its source line prints it; Tony,
  2026-11-07, night: "It should print the fetch date"; without a day,
  "a year after the day its data was fetched") and are as approved
  otherwise. A new sentence a room prints that says "today" joins
  `TODAY_SWAPS`.
- NOT MOVED: a moment before the window's start (only a clock set wrong
  reaches it, and the ruling covers the end); and a cache with no
  window, where the resolver warns, as before.
- MODE 5 KNOB, read once at load: `?freeze=1` sets the clock a day past
  the window, so the frozen room can be seen before the day comes.
- CHECKED by the gallery run's Scene moment row
  (`documentation/smoke_scene_moment.js`, gates): nine worked cases; the
  real resolver in Python on the served cache, which must accept the
  frozen moment and refuse the one asked, so the gate the freeze steps
  around is shown live (it runs under the run's own Python, `PO_PYTHON`,
  and fails if none starts); the two sentences; the page's wiring; the
  real file broken three ways first. And walked headlessly
  (`walk_scene_moment.js`, each room opened plainly and with
  `&freeze=1`; the harness's `boot` takes `{query}`, and keeps what the
  page hands Pyodide on `window.__pyGlobals`).

**THE ROOMS' CLOCK: A BODY IS DRAWN WHERE JPL PUTS IT AT THE MINUTE SHOWN**
(L-541; Tony's ruling of 2026-11-21, 16:18 to 16:21: visitors see UTC;
the date line is the visitor's own UTC minute and does not change; the
room adds the difference before it looks up JPL's data; a body's source
line keeps naming JPL's clock for the date of its orbit; a plan's moment
printed to a visitor is UTC, converted. "Yes".) Every date the builder
serves from JPL is on JPL's clock, TDB; the minute a room asks is UTC.
Until this build nothing converted between them, and every body was
drawn where it was 69 seconds before the minute shown.
- ONE SEAM, in `gallery/assembler/resolver.py` (`resolve`). The minute
  asked is read as UTC (`asked_utc_jd`) and checked against the served
  window, which the builder makes on UTC too (`served_window_from`, the
  build's UTC minute plus or minus its span): the last minute allowed,
  and the refusal past it, do not move. Then the served difference
  (`_served_difference_s`, from the index's clock block through
  `gallery/assembler/cache_reader.py`'s `clock`) is added once, and
  `resolved_epoch_jd` is that minute on JPL's clock; the context keeps
  both and `tdb_minus_utc_s` (`gallery/assembler/models.py`). Nothing
  below it converts again: the orbits, the served points, the moons,
  the Lagrange points and a comet's reach all take `resolved_epoch_jd`.
  With no clock block served the room draws as before and the
  resolver's warning names it; it never refuses.
- TWO NUMBERS, NAMED BY CLOCK. The drivers in `interactive.html` hand
  the page `moment_utc_jd`, the date line's, and `moment_tdb_jd`, the
  lookups' and the subtractions', and the root's adds the served
  difference; the old `epoch_jd` and `epochJd` are gone, so a place
  still reading them prints no date and is named in the warnings
  rather than using the wrong clock. `sceneMomentStamp` is given only
  the UTC number. The drift and the checked span
  (`SolarSystemFigures.distanceLine`, `pastSpan`, `childBox`, and
  `gallery/earth_geometry.js`'s Moon box) subtract the minute on JPL's
  clock from the elements' date, which is JPL's. The unused Earth
  driver reads the resolver's two numbers and converts nothing.
- A DAY FROM A SERVED POINT'S DATE IS TAKEN FROM THE NEAREST MINUTE
  (the coordinating session's ruling of 2026-11-21): a craft's or a
  point's served days in its source line, its path sentence and its
  ended day (`solarSystemEndedEarly`) are taken back to UTC by the
  served difference, rounded to the nearest minute, and then read as a
  day (`solarSystemTdbDay`, from `sceneClockS`, through
  `SolarSystemFigures.servedDay` and `servedUtcMs`). Its reason: the
  builder asks its daily points at 00:01:00 on JPL's clock, 9 seconds
  before UTC midnight, and a printed day claims nothing finer than a
  minute, so a point asked for a UTC day prints that day (Juno's path
  ends 26 August 2028). It holds unchanged once the builder asks at true
  UTC midnight. A plan's moments are not served points: the loiter's
  days are taken back and read as they are (`planDay`). A date made on
  UTC (a point's hourly stretch) is printed as it is
  (`solarSystemJdDay`). The served difference is today's: TDB minus UTC
  was 48.183 s at the Voyagers' first served days in 1977 and 56.182 s
  at Galileo's in 1989 (astropy), so an old date taken back by today's
  figure is up to 27 s early; at every first served day the nearest
  minute still gives the right UTC day. Earth's Sun line names its elements' date as
  JPL's clock, and the Moon's arc (the unused Earth driver's) says its
  dates are on JPL's clock.
- THE DIFFERENCE IS SERVED, never typed: the index's clock block,
  written by `tools/gallery_cache_builder.py`'s `build_clock` at every
  build. JPL's TDB-UT is asked on a vectors query for Mercury at the
  served window's first and last minute and the build's own (the
  Horizons manual: "After 1962, UT means UTC"), and astropy's TDB minus
  UTC is worked out at the same minutes. The build stops, by name, if
  the two differ by more than `CLOCK_AGREE_S` (a thousandth of a
  second, under 0.2 km of the fastest served body's motion) or JPL's
  moves by more than `CLOCK_ENDS_S` across the window (a leap second
  inside it). The figure the room adds is JPL's at the build's minute;
  each figure carries its source.
- THE WITNESS, at every build (`build_witness`): JPL's places of Mercury,
  worked out by the room from its orbit, and 3I/ATLAS, from served
  points, at the build's own UTC minute on JPL's clock; Mercury's is the
  clock question's own answer. CHECKED by the gallery run's Room clock
  row (`documentation/smoke_room_clock.js`, gates, the night pass too):
  the real assembler works both places out at that minute and each must
  lie within the error its box prints of JPL's place, the separation of
  the two places, never their distances from the Sun; with the clock
  block taken out the same must be red, by about the 69 seconds of
  motion, every run; and at the window's last minute every body from
  served points keeps its place, a planted case named.

**THE SHARED SCENE LINK: THE ADDRESS CARRIES THE ROWS AND THE MINUTE**
(v1.37, L-518; Tony's rulings of 2026-10-29, 13:07 to 13:27, in the
orrery's documentation/DESIGN_shared_view_rulings_20261029.md: the
address carries the ticked rows and the minute, "I agree A and C"; the
maker's minute, "kept at the time it's made not the recipients time";
the page writes it itself, "1"; his go-ahead of 2026-11-08). Two
parameters beside `?exhibit=`, in every room of the tree:
- `show`: every row ticked, by its key, comma-separated -- a body's
  slug, a served shell's shell key (`meta.shell_key`; Earth's "crust"),
  else the row's name lower-cased with dashes (Earth's guides,
  "earth-sun-direction"); never the fixed centre row. In the Solar
  System room in tick order, so the handle names the last; elsewhere in
  the drawer's order. `show=` empty is nothing ticked; no `show` is the
  room's own opening.
- `at`: the minute shown, UTC, `2026-11-08T21:14Z` (seconds or a day
  alone are read too).
THE PAGE WRITES BOTH, with `history.replaceState` (no history entries,
so Back is as before): `at` once, when the room has opened
(`sceneAddressOpened`), the minute the room drew; `show` after every
tick, untick and Reset (`sceneAddressWrite`, from `renderSunDrawer` and
`sunReset`). So the browser's own Share sends the scene; there is no
Share button (option 2, declined). A scene inside a centre carries it
(`?exhibit=earth`), and `?exhibit=sun` keeps its address.
A ROOM OPENED FROM A LINK (`sceneAddressRead` before the driver runs,
`sceneShowApply` after the arrival block and before the opening view is
measured, so the view fits the shared rows): it draws the link's minute
and its rows. The title and the line under it stay as they are, and a
THIRD LINE under them, "Tap to update." (`SceneAddress.UPDATE_WORDS`;
Tony's phone look of 2026-11-08, night: "keeping the original lines and
adding a third line, 'Tap to update.'"), opens the room again at the
visitor's now, the rows kept and `at` taken out, so the line under the
title then shows the time now (`sceneUpdateMount`). It is a link of the
page's own (`#scene-update`, `.scene-update`), placed under the title's
line wherever `sunFitTitle` put it and again when the screen turns
(`sceneUpdatePlace`): the first build made the title's own line ", as
shared" and "tap for now" and took the tap on Plotly's text, which did
not register on Tony's phone, and the longer line pushed the title down
into the scene. A plain reload keeps the minute, so the line never
reloads. A minute OLDER than the served window's start opens at now and
says so; a minute PAST its end is handed to SceneMoment, which freezes
it like the clock, in the freeze's words, with no third line (method: the
freeze's ruling, L-165, decides what lies past the data); a row the
room no longer has is named. What a link could not show goes in a box
with the text box's look in the middle of the view, gone at the next
tap, and at the top of the i panel (`sceneAddressNoteShow`). A minute
the tab wrote itself is remembered in sessionStorage
(`po_scene_at_written`), so a reload or Back opens at now; a RECEIVED
link keeps its minute on a reload, and "Tap to update." is the way to
now. Reset still puts back the room's OWN opening, not the link's
(a room of shells is handed the arrival's ticks recorded before the
link's were applied, `servedShown`). The two sentences that say
"today" take the frozen room's words for a shared minute too. The logic
is `gallery/scene_address.js` (`SceneAddress`; L-338), on the live
check's file list. CHECKED by the gallery run's Scene address row
(`documentation/smoke_scene_address.js`, gates: worked cases with the
real SceneMoment, every served row and shell a plain key and no two in
the root alike, the page's wiring and its order; the real file broken
three ways first), and walked (`tools/headless/walk_scene_address.js`,
eight steps, both rooms, failing on a page planted without
`sceneShowApply`). The words are proposals for Tony's phone look. The
camera is not carried (layer B, not ruled in); a date picker later sets
the same `at`.

**A FRONT-PAGE LINE'S SCENE** (L-578 push 4, Dec 12, 2026; Tony's rulings
of that day, R1 to R4 of the orrery's
`documentation/BRIEF_L578_push4_scenes_and_comets_20261212.md`, and of
16:06 for Reset). Every line of the front page but the Sun's and
Earth's opens the Solar System room at `?scene=<name>`. The scenes are
SERVED, in the Solar System room's entry of the rooms section,
`"scenes"`: each names `drawn`, the rows ticked by the keys a shared
link writes (a body's slug; a planet's ring or belt as
`<planet>.<key>`; the belt's cloud as `drawing:main_belt`), the Sun
drawn besides; `centre`, the body the view is centred on, for a
planet's line and the Pluto system's; and `group`, the group the closed
list's button names, for the belt's, the Kuiper belt's, the Comets' and
the Spacecraft's lines. A planet's moons are lists chosen once (R4),
never worked out here. Today: Mercury and Venus alone; Mars with Phobos
and Deimos; the belt's cloud; Jupiter's eight moons, rings and
radiation belts; Saturn's Pan to Titan and rings; Uranus's seven;
Neptune's Despina to Triton (since Build 3, below, a planet's scene
names its centre alone and these moons are its World view's `children`,
Jupiter's radiation belts its Measured view's); the Pluto system, Haumea, Makemake and
Eris (the Pluto system's mark ticked, its fold shut: Pluto and Charon
are not drawn); Pluto and Charon around the Pluto system; Halley and
Encke; Voyager 1 and 2. The word is read once as the page loads
(`SCENE_ASKED`, lower case, `a-z`, `0-9` and `_`) and STAYS in the
address, so a reload or a copied link keeps the scene. As the room
opens, `sceneLineApply` makes the scene the room's opening (the
drawer's `opening`, so Reset and Home with nothing ticked put it back)
and hands its rows and centre to the shared link's path
(`sceneShowApply`, then `ssFoldsAtOpening` for a planet's rings and
belts and Center on its centre, framed on the rows ticked around it);
a link that names its own rows (`show=`, a reload) keeps them. Then
`ssSceneMark` unfolds the group, and the groups above it, in the closed
list, and the button names the group (its served `label`) while the row
in focus is the one the scene left there; a planet's button names the
planet. The list's first opening scrolls to the group, or to the
planet's row (`ssSceneScrollNow`). RESET IN A SCENE puts back that
scene (Tony's ruling of Dec 12, 16:06): `ssReset` runs the room's own
Reset and then `ssSceneReset`, which ticks the planet's rings and belts
again, centres on the scene's centre and marks the group again, so the
rows, the button, the centre, the frame and the folds are as the scene
opened. The plain opening's Reset is unchanged. A name the room does
not serve opens the plain opening and says so in the console; no guide
runs on a scene (`plain()` refuses `scene`). A key that names several
rows ticks them all (`sceneAddrRows`; Jupiter's three radiation belts
are one shell key), for a scene and a shared link alike; until push 4 a
shared link ticked only the last of them. WALKED by the gallery run's
Scene walk (`tools/headless/walk_line_scenes.js`, through
`tools/headless/run_walk.py scene`): each line opened at its own address,
the rows drawn printed by name on arrival and after Reset against R2's
and R4's lists typed in the walk, a planet's World shells typed beside
them since Build 3 (the surface and the rings; until then its served
features but not its surface, L-558's `surfaceAddrs`), World pressed, the
list closed, the button, the centre, the frame; the plain opening's
Reset; and the rows marked `description_first` by name, each panel in
order. Planted: Nereid added to Neptune's served scene, in a copy of the
config the walk serves to the page; and in the walk, Jupiter's 1 Bar
Level added to Jupiter's scene, named as drawn and not listed.

**A SCENE'S BUTTON COUNTS WHAT IT LEAVES OUT** (L-578 push 5; Tony's
ruling of Dec 12, 22:35, on his words of Dec 11, "listed in the
additional objects button"; two ovals since L-596, his ruling of Dec 21,
21:46: "Yes. I thought that was what we had decided."). Where a scene
leaves bodies out, the oval beside the list button's name
(`#sun-drawer-outside`) reads, for example, "3 not drawn", and a tap on
it opens the list at the first body not drawn, as the list shows it, so
the visitor can tick them. The name's oval is on every line the group's
label or the body's name with the arrow after it, and a tap on it opens
the list there, every time (`ssButtonNow.group`, `wireSunDrawer`).
`ssSceneLeftOut`
works them out from the served scene and the list, never typed: the
bodies of the scene's group at any depth (`members`), or of the fold of
the body it is centred on, in the list's own order (`listOrder`), that a
visitor can tick and the scene left undrawn; a ring, a belt, a shell or
the belt's cloud is not a body. `ssSceneMark` counts them as the scene
opens and after its Reset; the count's tap opens the folds down to the
first (`ssOpenTo`: its group and the groups above it, or its planet's
fold). The words show while the row in focus is the one the
scene left there, as the group's name does. The count is fixed as the
scene opens; it does not count down as the visitor ticks. ONCE THE
VISITOR TICKS OR UNTICKS A ROW the words leave the button (L-578 push 7,
Tony's "yes" of Dec 13; until then an untick left them): `ssTick` and a
group's Reset (`ssGroupReset`) mark the scene changed (`ssSceneChanged`,
`ssScene.changed`), and Reset, which marks the scene again
(`ssSceneMark`), brings them back with the scene. After a tick the button
names the body ticked; after an untick, the scene's group or centre
(Saturn's scene, Titan unticked: "Saturn"), or the row in focus with
"(not drawn)" when that row was the one unticked. Today: Saturn
3 (Hyperion first), Neptune 1 (Nereid), the Pluto system 4 (Styx), the
belt 9 (Dinkinesh), beyond Neptune 13 (Ixion), the Comets 25 (Tempel
2), the Spacecraft 19 (New Horizons); Mercury, Venus, Mars, Jupiter and
Uranus leave nothing out and show the name's oval alone. WALKED by the
Scene walk: each scene's two ovals, the arrow's place and the row a tap
on each opens the list at, by name, on arrival and after Reset, against
counts and names typed in the walk; the planted Nereid takes Neptune's "1
not drawn" away too; the count back in the name's place, and the name's
tap landing on the first body not drawn, each caught on a planted page.
In Chrome (Dec 22) every name is whole with one count at 375 and 320 px;
with both counts at 320 "Pluto system", "Beyond Neptune" and "Spacecraft"
are cut, the count never. The second oval covers part of the
"palomasorrery.com" credit: at 375 its first letters on the belt's and
beyond Neptune's lines, at 320 part of it on all seven; nothing is
changed for it without Tony.

## One drawer for every centre
v1.33, L-515 (one nested tree), step 2a; Tony's rulings 2 and 10 of
2026-11-07, on the ledger. The website's rooms are becoming ONE TREE:
the Solar System room is its ROOT, and a body with something served
around it is a CENTRE. Since v1.40 (step 2b) it is ONE PICTURE as well as
one drawer: `?exhibit=sun` and `?exhibit=earth` are addresses of the root
(`EXHIBIT_ADDRESSES`), and the Earth room's `EXHIBITS` row, its driver
`EARTH_DRIVER` and `EARTH_INFO_HTML` are OBSOLETE and kept (L-509), as the
Sun room's were. Only the Earth System door and the stars are rooms of
their own (Tony's ruling 14). The next section is the picture.

- **One builder, one plan.** `interactive.html`'s `drawerBuildRows`
  builds every centre's rows from `SolarSystemDrawer.rowPlan(served,
  groupKeys)` in `gallery/solar_system_drawer.js`: the centre's FIXED
  row first; then, in a centre that serves rows (the root), its group
  rows and body rows in served order; in a centre of shells (the Sun,
  Earth), its legend groups in `drawer_order.js`'s order. Each kind is
  wired by its own function (`ssGroupHead`, `ssWireRow`,
  `drawerWireFixed`, `drawerWireShell`); there is no second loop. A new
  centre adds a compose row to `EXHIBITS`, not a drawer.
- **The fixed row, in every centre.** The centre's own row: no tick box,
  no Go To (`.fixed`), always drawn, never counted, never unticked by
  Reset; its name opens its text box and its panel and moves nothing.
  Its trace group is the assembler's centre marker, `center`, in every
  room (`SolarSystemDrawer.SUN_KEY`). The root's is the Sun, as before;
  the Sun room's Sun row, tickable until v1.33, is fixed; Earth's is new:
  `earth_geometry.js` keeps the centre marker it used to drop, first,
  its box and panel the orrery's name, description and link from the
  driver's `payload.earth` (`earthBox`), as the Moon's are. The Sun
  room's marker carries `label_target` (`sunCentreWords`) so its name
  opens a box.
- **The trail line.** Since v1.40 the root shows it always, as a path down
  the tree (ruling 20; the next section). A centre of shells drawn on its
  own page -- none since step 2b, the Earth room being obsolete -- would
  still show "Solar system > <name>" (`drawerTrailMount`).
- **Center on, and nothing else.** On a body's row where "Enter the
  <name> room" stood, "Center on <name>" (`WORDS.enter`), since v1.40 for
  every centre in the tree (`centresOf`, compose's `drawer.centres`), the
  Sun's fixed row among them, and it moves the view in the page (the next
  section); until then, for a body whose slug was a key in `EXHIBITS`, it
  led to that room. Any other body shows NOTHING there,
  before or after its row is opened (v1.34; Tony's phone look of
  2026-11-07: "Remove 'Not built yet' and 'No room or cards yet.' A body
  with no centre shows neither label. It simply has no 'Center on'
  button."); the line under an opened row (`.sun-row-open`) is no longer
  made, and `centreOffer`, `WORDS.notBuilt` and `WORDS.noRoom` are gone.
  Which bodies are centres is READ FROM THE CONFIG, never typed
  (`centresOf`: an object fetched around it, or features served on its
  own entry): at 2b the Sun, Earth, Jupiter, Saturn and the Pluto system.
  Since v1.40 the Sun's row offers "Center on Sun" (ruling 16, reversing
  v1.34's "the root's Sun row offers no Center on").
- **The root's ticks are kept** (ruling 10: "returning to the root
  restores what the visitor had ticked there; Reset still starts
  fresh"). Since v1.40 Center on stays in the page, so the ticks stay in
  it; the keeper serves a saved picture opened from the root
  (`ssPicOpen`). Leaving the root keeps what is ticked
  and in what order (`tickMemory`, `treeTickMemoryKeep`) in
  sessionStorage under `po_root_ticks`, which the browser empties when
  the tab closes, so nothing is stored between sessions (Tony,
  2026-09-30). The root's next opening in that tab takes it, once
  (`treeTickMemoryTake`), and compose draws those ticks instead of the
  served opening (`tickRestore`, which drops a key that is no row now
  and refuses text it did not write); the handle names the last body
  ticked. Reset still puts back the served opening, which the drawer
  keeps as before. A browser that refuses the storage keeps nothing and
  the root opens as served.
- **Where a child's row sits** (v1.34, Tony's phone look of
  2026-11-07: "Order everything after the fixed centre row by distance,
  moons included. ... This replaces the rule 'shells, then moons'"; and,
  shown that the Moon's orbit lies beyond where the magnetotail begins,
  "Strict distance"). A centre's drawer lists its fixed row first
  (`placeCentre`), then its shells and its CHILDREN -- the objects
  fetched around it, read from the config (`childrenOf`) -- together, by
  distance: a shell where it begins (below), a child where its orbit as
  drawn comes nearest the centre (`DrawerOrder.plan`'s `children`). The
  guides keep their places. Earth: the bow shock (13.5 Earth radii), the
  magnetotail (30.6), the Moon (58), the Hill sphere (235). Until v1.34
  a child went right after the last shell (`placeCentreAndChildren`).
- **Which Reset a centre gets** (method, v1.33). Every centre's Reset
  puts back what THAT centre opened on, and never touches its fixed row:
  a centre that serves rows keeps the root's (`ssReset`: the served
  opening, every group folded, Find cleared, and since v1.34 the text
  box closed, as `sunReset` closes it); a centre of shells keeps
  `sunReset` (its arrival, recorded once at boot); a centre with both,
  when one is built (Mars, step 3), puts back its served opening and its
  shells' arrival together. Reset frames what it puts back, by the room's
  own rule (`sunTicksFrameR`; the root's `ssHome`, `sunReset` through
  `navHome`), not the frame the page opened on (L-518's received note).
  Since v1.40 Home and Reset also return the view's middle to the Sun
  (ruling 16); since Build 2 (L-593 item 9) Home in a line with its own
  starting body goes to that body instead (A room's three views, below). In the Earth room, `?exhibit=earth`, Reset centres on
  Earth again at the pressed view's own opening (`roomViewReset`; the
  pilot's rule of Dec 9, every Earth visitor's since Dec 11, L-578: "A
  room's three views").
- **The Sun's shells in the root** (v1.34, Tony's ruling 7 of
  2026-11-07; method where marked). The root's driver hands over the
  Sun's own features (the assembler's centre features, filtered to the
  Sun), and compose draws them with `buildFeatureTraces` at the Sun's
  half-range, `SUN_HALF_RANGE_AU`, so they are the Sun room's shapes. Each
  is a row, served back as `{shell, label}` (`rowsFromServed`,
  `isShell`), unticked on opening, found by its name in Find. PLACED BY
  DISTANCE (method): in the Sun's own order (`DrawerOrder.plan`), each
  right after the LAST top-level row nearer than where it begins
  (`placeShells`) -- a body's distance its served semi-major axis, a
  group's its nearest body's, the Sun's 0, a row with none (a
  spacecraft, a hyperbolic path) passed over; a shell with no distance
  (the rotation axis, the galactic plane) takes the one before it; never
  inside a group. "Last nearer", because the served order is not
  monotonic (the long-period comets sit near the top). So the inner
  shells, to the Alfven surface, follow the Sun ahead of the comet
  groups and Mercury, and the termination shock onward follow the
  trans-Neptunian objects, as in Tony's tree.
- **How the root frames a shell** (method, v1.34). A body is framed by
  its whole drawn orbit at the room's 20 percent (the one rule, L-558
  Part 4); a shell around the middle is framed by its whole drawn shape
  at 1.92 times its reach, one zoom tap wider than 20 percent
  (`sunGroupWideShell`, `sunGroupMargin`, `SHELL_FRAME_MARGIN`, which is
  `SHELL_FRAME_BASE` 1.2 times `NAV_ZOOM_FACTOR` 1.6; L-578, Tony's ruling
  of Dec 17, 2026, below, and Build 2, L-593: "I think one tick out
  works."), and a shell around another body as a body is, at the room's
  20 percent (Tony's ruling 4 of Dec 17 on Build 2's Part 1: seen from the
  Sun, Earth's crust reaches about 1 AU, and at 1.92 would outframe Earth's
  own orbit); the frame holds the farthest thing ticked, each
  compared as framed (`sunOutermostShown`). A shell is a trace with a
  served shell key or `frame_element`. The outside count counts no shell.
  So the Alfven surface ticked beside the inner planets is held, and a
  heliopause ticked frames at 1.92 times its reach, the planets small in
  the middle.
- **?exhibit=sun** (v1.34, ruling 7). The address is in
  `EXHIBIT_ADDRESSES` (`sun: "solar-system"`), which
  `tools/json_converter.py` reads so Studio still offers it; the Sun
  room's row in `EXHIBITS` is gone, and `SUN_DRIVER`, `SUN_INFO_HTML`
  and `sunCentreWords` are marked OBSOLETE, kept until a talk rules.
  (Since Dec 11, 2026, L-578, it opens on the Sun's three views instead:
  "A room's three views". What follows is the address from Nov 7 to Nov
  15.) It opens the root on the Sun's own arrival block, applied to the Sun's
  shells by `GalleryArrival.applyArrival` as the Sun room applied it
  (the photosphere, with the rotation axis as a frame element), no body
  ticked, no row highlighted, at the Sun room's opening frame (1.1 times
  what is drawn: 0.007883 AU on 2026-11-07); its Reset puts that back.
  It takes no kept ticks; the root's own address does.
- **Checked** by the Solar System drawer check's section 10 (the plan,
  the centres, Center on and no other words, the kept ticks; four
  planted breaks; the page's wiring) and section 11 (the Sun's shells
  placed by distance, a served shell row, an opening naming a shell;
  three breaks; the page's wiring for the shells, ?exhibit=sun and the
  frame), the Drawer order check (the order wanted worked out by its own
  reading of the config; a third self-test breaks the file so the Moon
  is not placed by distance), the Arrival check (Earth's fixed row
  expected drawn; a centre stamped as a shell planted), the Label words
  check (Earth's fixed row opens its own words; planted with the
  Moon's), and walked headlessly (`walk_solar_system_drawer.js`
  sections 26 and 27, 27 the Sun's shells in the root and ?exhibit=sun;
  `walk_drawer_order.js`, its Sun case the Sun's shell rows in the root;
  `walk_shell_reset.js`, its Sun case ?exhibit=sun). The
  harness's `boot` takes `{session}` to open the page with sessionStorage
  already holding what an earlier page kept.

## One picture: the folds and the view's middle
v1.40, L-515 (one nested tree), step 2b; Tony's rulings 13 to 20 of
2026-11-09 (on the ledger), with L-514 rulings 1 and 4; method where marked.

- **A body that folds** (rulings 13, 14). Every object fetched around a
  body the root draws -- the Moon, Io, Titan, Pluto, Charon at 2b, read
  from the config's `center_slug`, never typed -- is a row folded under
  that body's row, behind an arrow at the start of its name (`.bfold`),
  closed on opening, Reset closing it again. The row keeps its tick box: a
  body that ticks AND folds. A child row names its parent in `under`
  (`rowsFromServed`); it shows only while its parent shows and its fold is
  open (`folds["body:<slug>"]`, `foldKey`, a key of its own), one step in,
  never parted from its parent by a Sun's shell (`placeShells`), never a
  spacecraft's companion. Ticking a moon ticks its planet, before it in
  Home's order; unticking the moon leaves the planet (`ssTickParent`,
  `parentOf`). Find finds a child and brings its parent's row with the fold
  open (`searchHits`' `heads`, `searchFoldOpen`). A fold lists the
  centre's own shells and guides and its children together by distance
  (`DrawerOrder.plan`, the strict-distance rule): Earth's Moon between the
  magnetotail and the Hill sphere, Io beyond Jupiter's rings and belts,
  Titan beyond Saturn's E ring. A body's saved-picture folds sit right
  under its row, ahead of its moons.
- **A moon is drawn at its planet's place** (ruling 13; method). Its orbit
  and marker are its own JPL elements around the planet PLUS the planet's
  position worked out for the same minute, in the root's driver, by
  `gallery/assembler/compose_children.py` -- adding, never the retired
  subtraction (gallery-assembler 1.4, No composition between frames). The
  resolver's frame rule is unchanged: a Sun-centred scene still refuses
  an object stored around another centre. The marker carries `rel_au`
  (the moon around its planet, as served) and `parent_au`.
- **A moon's box** (rulings 8 and 18; L-513's pattern;
  `SolarSystemFigures.childBox`): its name; the orrery's words; its
  distance FROM ITS PARENT, read from `rel_au`, by the rule (L-560,
  above: its row and its drift, or four figures on the fallback), with
  the rule's one sentence or none; past its checked span -- the trust block's `delta_days`
  either side of `element_epoch_jd`, written in whole hours under a day,
  days to one decimal above -- one sentence, "This position may be less
  accurate: the time shown is more than <span> from the date of JPL's
  orbit, <date> on JPL's clock." (`SolarSystemFigures.SPAN_WORDS`, Tony's
  approval of Dec 20, 2026, L-597, replacing his words of 2026-11-10; the
  date `orbitDateText`, day, month and year with no "midnight"; after a
  held sentence of the same date, `SPAN_AFTER_HELD_WORDS`, "... more
  than <span> from that date.", `spanSentence`; on the Typed facts
  check's ALLOWED); its period. A parent row that
  says what its Horizons id is names the parent (Pluto's: "the
  center of mass of Pluto and Charon", since Dec 8, 2026). Go To on a moon opens the moon's own box
  (L-514 ruling 4): its marker is the row's label target, and the Earth
  room's Moon is marked so too. A moon the orrery does not key yet (Io,
  Titan, Pluto, Charon at 2b) has no words, link or period; the box says
  nothing of it and the Solar System figures check lists them every run.
- **A held body's box** (L-525, hold the bad data; Tony's ruling of
  2026-11-11, 11:22: "Hold the bad data and report, then continue."). The
  cache builder serves a body whose newer orbits failed its check against
  JPL, or that JPL did not answer, from its last good build, with a
  `hold` block on its entry (gallery-cache-builder); the driver hands it
  on as the body's `hold`, a moon's too, with its trust's `delta_days`.
  Its box says so first, after the class and the row's words, in one
  sentence dated on JPL's clock as the span sentence is
  (`SolarSystemFigures.heldLine`, `HELD_WORDS`; shorter by Tony's
  approval of Dec 20, 2026, L-597): a failed test, "<Name> is drawn from
  JPL's orbit of <date> on JPL's clock, the last one that passed our
  check; newer ones have not passed yet."; JPL not answering (its fetch
  or its check), "... the last one we could check; JPL has not answered
  since."; answers with no position, "... the last one we could check;
  JPL's answers since gave no usable position."; held after the night's
  checks, "... the last one that passed our nightly checks; the newer one
  has not passed yet."; held at a build that had not passed either, "...
  the last one we served; it has not passed our check." A WARNING DAY
  (L-597, Tony's plan of Dec 20, item 2, and his answer that night, "Name,
  warnings, distance"): a box carrying the held sentence or the span
  sentence is a short box of its own, the name, the warnings and the
  distance with how it was placed (a moon's drawn-within and prediction
  sentences; `SolarSystemFigures.WARNING_DAY_KEEPS`); the class, the
  row's words, the description, the rounding sentence, the period and the
  orbit line are in the i panel that day, which prints the whole box. The Moon and
  the Sun open "The Moon", "The Sun" (`subject`). A held Sun-centred body
  past its own checked span also prints `SPAN_WORDS`, as a moon does. A
  path is never held. A hold whose orbit's date is not served prints no
  sentence and is named in the room's notes. Words settled by Tony's
  phone look of 2026-11-11, 19:20 Chicago: "The hover is fine." The
  room's title and date line do not change for a held body. MODE 5 KNOB, read once as the room is
  built: `?hold=halley` (several by commas, `?hold=all` every body;
  `SolarSystemFigures.holdKnob`, `holdFor`) draws those bodies as held, so the sentence can be seen when
  nothing is held, as `?freeze=1` shows the freeze. CHECKED by the Solar
  System figures row (`heldWorked`: the three sentences, the knob read as
  slugs, a held moon's box; four breaks of the real file first), and
  walked headlessly (`tools/headless/walk_held_body.js`: nothing held,
  the knob, a served hold planted on Jupiter and on the Moon, upright and
  sideways; shown failing on the page as it stood before). Not covered:
  Earth's own box in its fold (`earthBox`, `moonBox` in
  `gallery/earth_geometry.js`) does not print the sentence.
- **The view's middle and the shift** (rulings 15, 17; method). The view
  is a box about its MIDDLE: the Sun; or the body Center on put there; or,
  after Go To, what the body circles -- a moon's planet, else the Sun --
  its whole orbit fitted (L-479). Before a centred or close view is drawn
  the whole drawing is moved so the middle is the scene's origin, in 64-bit
  numbers (`viewShiftTo`): every trace's absolute points kept once, at the
  first shift (`viewAbs`), each shifted copy made from them. Frames stay
  `[-r, r]` about the origin, so Go To, Center on, +, - and Home frame
  about the middle, and every reader of the plot's points -- the frame, the
  outside count, the axis lines and their x marks (through the middle, in
  the Sun's directions), the text box's anchor -- agrees with it. The two
  that keep copies of their own, the direction arrows and the far lines,
  are handed the view's box in absolute points and give back shifted ones
  (`ViewCentre.absBox`, `shiftedParts`). WHY: a phone's WebGL holds 32-bit
  floats; Math.fround on the served positions of 2026-11-10 put Earth 5 km
  off, Jupiter 18 km, the Pluto system 121 km and Charon 173 km, against
  Pluto's 1,188 km radius; with the planet at the middle every moon's
  error is under 0.07 km. The frame note gains one line, "In this view the
  lines cross at <name>." (`#sun-frame-cross`, `viewCrossFill`; words for
  the phone look). Logic in `gallery/view_centre.js` (`ViewCentre`, L-338),
  on the live check's file list.
- **Center on** (rulings 15, 16). Picture A: the body in the middle, every
  orbit still drawn around what JPL measured it around; nothing new asked
  of JPL. It opens the centre's OWN served opening (`openingKeys`): the
  centre's row, each shell its arrival block names and, with them, its
  frame elements, and what circles it only where the block serves `moon`
  true, or the children its `children` names (L-558, Pluto's fold, Tony's
  ruling 2 of Dec 7, 2026: the Pluto system ticks Pluto and Charon, and
  `viewCentreFrameR` frames the opening on those, each by its whole
  orbit, as a tick frames); nothing is unticked, and the outside count
  counts what lies outside. Every centre opens on its symbol alone, never a
  shell, the Pluto system with its two (L-535, Tony's
  ruling of 2026-11-15: "the crust view is a legacy default. we should
  remove it"; a shell's view is the visitor's to choose, tick it, then Go
  To): the Sun's and Earth's arrival blocks were set to `drawn` [] by the
  store writer that day, so `?exhibit=earth` opens on Earth with its
  guides, as Mars's,
  Jupiter's and Saturn's open on the symbol alone (served arrival blocks
  written by the store writer, `add_arrival`; Only two tools write the
  served config). Until then the Sun's opened on the photosphere and the
  axis, Earth's on the crust and its guides. THE SUN'S IS THE SOLAR
  SYSTEM VIEW (L-535, Tony's "Yes, like Home" of 2026-11-15): Center on
  Sun is Home (`navHome`, the bodies ticked framed by the one rule,
  fitted), its fold opened, and `?exhibit=sun` opens as
  `?exhibit=solar-system` does, the root's served opening ticked and its
  kept ticks restored, so the Sun card and Center on Sun agree; the Sun's
  own opening on that address is retired (`openingOfSunObsolete`, kept
  and marked). Walk sections 27 and 33 hold both. SINCE DEC 11, 2026
  (L-578, the lobby build's second push) `?exhibit=sun` opens on the
  Sun's first view, World, and takes no kept ticks ("A room's three
  views"); Center on Sun is still Home, and walk section 27 holds the
  new opening. CENTER ON OPENS THE BODY'S
  OWN FOLD (L-535, Tony, 2026-11-15), every body, beside `ssTickParent`'s
  rule: `ssCentreOn` opens the groups above the body's row
  (`ssPicShowRow`) and its fold, so after Center on Mars the drawer lists
  Phobos and Deimos, after Center on Earth its shells and the Moon; the
  drawer itself stays shut, as Center on leaves it. Walk sections 34, 37
  and 27 hold both, and fail on a page without the fold line. How a
  centre's opening is framed (method): the shells it ticked, whole, at 10
  percent; with none, the whole orbits of its moons (not its own shells)
  at the room's 20 percent; with neither, the room's half-range. A shared
  link opened centred on a body keeps the link's rows and frames on them.
- **Every frame fits across the picture** (L-514 session 2, Tony's
  rulings of 2026-11-15). In every place a frame is set, the frame that
  place works out by its own rule is then widened, if it must be, until
  the farthest point of what it frames lies inside the picture's narrow
  side with 10 percent to spare (`viewFitR`, `viewFitPoints`,
  `VIEW_FIT_MARGIN` 1.1), worked out from the scene's own box on each
  phone, from the camera the frame is seen from. On a picture wider than
  tall nothing changes. The grid spacing is worked out after, from the
  frame as widened, so the grid's label matches it. The places:
  - each room's opening, the Solar System view's, `?exhibit=sun`'s and
    `?exhibit=earth`'s (the boot, after Plotly lays the picture out; Home
    then returns to the fitted frame, `navArrivalR`);
  - a tick in the root, and Go To, a moon's included (`sunFrameOn`, the
    visitor's camera kept);
  - Center on (`viewCentreFrameR`, the opening camera) and a tick inside
    a centred view's fold (`viewFoldFrameR`, the visitor's camera);
  - Home and Reset (`ssHomeAtSun`, and `navHome` in a room of shells; the
    Explorer's frame, not a cube, is kept); Home in a line with its own
    starting body sets no new frame but the line's opening one
    (`ssHomeAtStart`, L-593).
  Where a shell sets the frame of a tick or a Go To (`sunFrameOn`;
  `viewFoldFrameR`, the farthest framed being a shell), the narrow side's
  spare is the shell's own, `SHELL_FRAME_MARGIN`, not `VIEW_FIT_MARGIN`
  (L-578, Tony's phone look of Dec 17, 2026: "I think this view of the
  sun argues for a +20% framing."; 1.92 since Build 2, L-593, and only
  for a shell around the middle), so on an upright phone, where this fit
  and not the margin sets the frame, a shell is held at its margin too;
  a view's opening and Reset likewise where a shell is the farthest
  (`roomViewFrameR`). Measured in Chrome on Dec 17, Build 1 to Build 2,
  at 375 x 812 (1440 x 900 after the slash): Mercury's crust ticked
  2.606e-5 to 4.136e-5 AU (2.047e-5 to 3.275e-5); the Sun's photosphere,
  Go To in Everything, 0.007373 to 0.01173 (0.005581 to 0.008929);
  Earth's crust, Go To, 6.805e-5 to 1.080e-4 (5.346e-5 to 8.553e-5); the
  heliopause ticked 193.3 to 306.5 (145.2 to 232.3). The rooms' openings:
  the Sun's World 0.006806 to 0.01177 (0.005597 to 0.008956), its
  Measured 177.6 to 306.5, its Everything 1.967e5 to 3.395e5 (each a
  view's own opening, by Reset in Build 1); Earth's World 0.004372
  unchanged (the Sun line's cross sets it), its Measured 0.01133 to
  0.01868, its Everything 0.01470 to 0.02538. Unchanged: the Alfven
  surface beside the inner planets, 2.266 (Mars sets it), and every
  planet's line's opening (the centre's own, `viewCentreFrameR`, keeps
  `SHELL_FRAME_BASE`: nothing in a planet's scene changes in this build,
  Tony, Dec 17). Walked by the drawer walk's 38 (Go To on Mars's crust,
  Mars in the middle, on an upright picture reaches the width at 1.92,
  just), its shell section (the Alfven surface and the heliopause at
  1.92), and the Scene walk's L-593 "shell" case (the Sun's World at 1.92
  times its chromosphere; Earth's crust at 1.92 around Earth and the
  room's 1.2 with Mercury in the middle), each planted once.
  **An untick keeps the view** (Tony's ruling of Dec 13, 18:37, B; L-514
  and L-578): an untick, a group's Reset and an encounter room's untick
  set no frame, the camera and the zoom as they are
  (`sunApplyVisibilityKeepView`: the restyle, the Sun line, the readout,
  the labels); only a tick reframes. It replaces, for unticks only, his
  rulings of Nov 15 that a tick, an untick or a group's Reset frames on
  the farthest row drawn. Home and Reset are the ways back to a fitted
  view. In an encounter room an untick still moves the readout's focus to
  the outermost row drawn, so it never names a hidden row. His case: after
  the guide's Halley view, zoomed in on Earth, the Moon or Mars unticked,
  the view jumped back out to Halley's orbit. Checked: the guide walk in
  Chrome (zoomed in, the Moon then Mars unticked, the camera and the
  frame unchanged; Mars ticked, reframed; the old reframe planted and
  caught, 26.5 AU to 135.6); the drawer walk (a group's Reset, an untick
  in Jupiter's fold; both red on a page planted with the old reframe, by
  hand, `WALK_FULL_PAGE`); the encounter walk's 4b (red on the old
  reframe, by hand).
  What is framed is measured as each place's rule measures it: a shell by
  its whole drawn shape; a body, in the Solar System room, by where it is
  now, unless the frame is on its whole orbit (Go To, Center on); every
  other trace by all its points (`viewTracePoints`). A frame on the
  farthest row drawn holds every row drawn (`viewShownGroups`). The Sun
  line, the direction arrows and the axis lines set no frame. WHY: the
  frame is a cube, and Plotly holds the picture's height to the camera's
  field of view, so an upright phone's picture (331 x 689 on a 375 x 812
  phone) showed only about 0.8 of the frame across, and Deimos's, Io's,
  Titan's and Charon's orbits ran 4 to 19 px off its sides. The sum, in
  `ViewCentre.fitAcross`, is Plotly 2.35.2's own (its scene read on the
  Mars view: a point scaled to p / 2r, a look from the eye, a perspective
  of pi/4 at width over height), held to its measured matrices in the
  View centre check. Measured in a browser at 375 x 812 on 2026-11-15:
  where a frame had to widen, what it frames came 15 px inside the side,
  exactly the 10 percent (Center on Mars, Jupiter, Saturn, the Pluto
  system and Earth; Go To Phobos, Deimos, Mars and Jupiter; a tick of Io;
  `?exhibit=earth`); where it already fitted it was kept (the Solar
  System view's opening, Home and Reset, with Earth's position 58 px
  inside; `?exhibit=sun`, 37 px). At 1200 x 700 every frame measured is
  the one before the fit. A frame on where bodies are now holds the
  bodies, not their orbits: at the Solar System view's opening Mars's
  orbit still runs 11 px off the side. Walked in
  walk_solar_system_drawer.js section 38.
- **The trail** (ruling 20): the path down the tree to what is in focus,
  `ViewCentre.trailPath`/`trailParts` -- every part but the last a link to
  that centre's own opening, ticks kept ("Solar system" the Sun's view,
  Home's); the last what is in focus, bold, no link. "Solar system" alone
  on opening and after Home or Reset; "Solar system > Photosphere" centred
  on the Sun or on `?exhibit=sun`; "Solar system > Jupiter > Io" after Go To
  on Io; "Solar system > Earth > Crust"; "Solar system > Pluto system >
  Pluto". It moves on Go To, Center on, Home and Reset, not on a name tap.
- **A centre's fold of its own shells** (ruling 14; method). Earth's served
  shells and guides are the Earth room's own drawing
  (`EarthGeometry.composeScene`), Jupiter's and Saturn's rings and
  Jupiter's radiation belts the renderers' (`buildFeatureTraces`), each
  moved to the centre's place by adding its position, from the driver's
  `fold_features`. A fold is drawn the FIRST TIME it is needed -- its
  arrow opened, its centre centred on, or at the room's opening when the
  address asks for it -- and its stored drawings are fetched only then
  (`ssFoldBuild`, `ssFoldsAtOpening`): Earth's two, 110 KB, against the
  466 KB of the Sun's five and the belt's cloud the root fetches on
  opening; Jupiter's and Saturn's need none. Until Earth's fold has been
  opened once, Find does not find its shells. A fold's shell is keyed
  "<centre>.<shell key>" in the root ("earth.crust",
  `meta.place_key`), for a place and a shared link, since the Sun's Hill
  sphere and Earth's would otherwise be one key; its guides by name.
  READ BACK BY NAME TOO (L-578 part K, Dec 12, 2026; Tony's phone, Dec
  11): a guide has no shell key, so the root writes it by its name with
  dashes ("earth-rotation-axis-and-equator"), and until Dec 12 it could
  not read that back on `?exhibit=solar-system` and said the row was "no
  longer shown". A missing key "<centre>-..." whose centre has a fold
  (`ssFoldPayload.fold_features`) now waits for that fold like
  "<centre>.<key>" (`sceneFoldCentreOf`, `sceneFoldKeyMaybe`), and
  `ssFoldsAtOpening` builds it and ticks the row; a key it still cannot
  meet is warned and named in the note as before. Walked by
  `walk_scene_address.js` step 11, with a planted copy that must show
  the note.
- **?exhibit=earth** opens the root centred on Earth, on Earth's opening,
  no body of the root's served opening ticked; an Earth room link's bare
  keys (`&show=crust,moon`) are read as Earth's; a scene made centred on
  Earth keeps `?exhibit=earth` (L-519's leftover 1). The Earth room's
  Sun line is not drawn in the root.
- **The Pluto system** (ruling 19). Its row reads "Pluto system" (served,
  the row's `label`), Pluto, Charon and, since Dec 8, 2026, Styx, Nix,
  Kerberos and Hydra in its fold; Find still finds it by
  "Pluto"; a barycentre's row -- JPL's own name for it ends "Barycenter" --
  also answers to the names of the bodies folded under it, so a plan's
  flyby of Pluto still ticks it. Its marker is the drawing code's
  barycentre mark, the open white square (`render_objects.build_center_marker`),
  in the Sun's view and as the middle of a view centred on it (the
  coordinator's lean, ruled Dec 7, 2026: Pluto's fold, ruling 3). Its box
  prints the orrery's served description of the point, which carries the
  "tipped over" sentence (ruling 9): a barycentre whose row types no
  sentence prints its served description (`baryOf`).
- **Places and scenes.** The moons' rows (by slug) and a fold's shell rows
  (by "<centre>.<key>") are places; the gallery editor's tree
  (`tools/drawer_places.py`, `FOLD_CENTRES`, `fold_shells`) and the New
  Scene window's known rows (`tools/scene_card.py`) learn them, the shells
  by the renderers' own keys -- held so by the Drawer places check, which
  builds each fold centre's features with the real renderers.
- **Checked** by the gallery run's Compose children row
  (`tools/test_compose_children.py`: the moon at its planet's place by
  adding, its orbit about the planet's marker, its distance its own; three
  breaks), View centre row (`documentation/smoke_view_centre.js`: the
  trail, Center on's ticks, the shift keeping its gaps, the 32-bit error
  measured on every moon and printed, the page's wiring; four breaks;
  L-515, Nov 26: the error with the planet at the middle held under
  `SolarSystemFigures.FINEST_KM` alone, with no ratio to the error from
  the Sun, which falls by the luck of the date; worked cases both ways
  and the shift left out as a planted fault), the
  Solar System drawer check's section 13 (a body that folds; four breaks),
  the Solar System figures check (`childWorked`, three breaks; every moon's
  span and missing words printed), Typed facts (the moons' boxes built),
  Drawer places and Scene cards (the folds), and walked
  (`walk_solar_system_drawer.js` sections 32 to 35: the moons, the view
  moved, Earth's fold and `?exhibit=earth`, Jupiter's, Saturn's and the
  Pluto system's; each shown failing on a planted page;
  `walk_scene_address.js` section 7, the Earth link). The walk's taps are
  cancelable, as a real tap is, and settle twice. `walk_shell_reset.js`
  refuses `earth`, now an address of the root.

## The Lagrange points
L-297, Session 2 of its brief (November 19, 2026); Tony's rulings of
2026-11-18 (a marker alone, placed at the minute shown; the curve's error)
and 2026-11-19 (an hour apart near today); ruling 6 of 2026-11-07 (the
fetched centre rules), which replaced ruling 4's listing by pair.

- **What is drawn.** Eight points, the orrery's keys: Earth-Moon L1, L2,
  L4, L5 (`em_l1` ...) served around Earth, and Earth-Sun L1, L2, L4, L5
  (`semb_l1` ...) served around the Sun. JPL has no L3. Each is a marker
  alone, the orrery's open square, its name beside it, no line, placed by
  `position_at` on its served positions (`build_point_traces`); a minute
  outside its served days draws no marker and is named in the notes.
- **Where.** The Earth-Sun points are rows of the root, in the group
  "Earth-Sun Lagrange Points" right after Earth's row. The Earth-Moon
  points are children of Earth (their `center_slug`), folded under Earth
  by their distance from it now (`dist_au`, a point having no orbit), and
  drawn at Earth's place by ADDING Earth's position to their own
  (`build_point_child_traces`), never a difference. L4 and L5 are each
  as far from Earth as the Moon is, and their figures differ only in the
  17th decimal place, so distance cannot order them: children whose
  distances differ by less than half a kilometre, the finest a box
  prints (`TIE_KM`, held equal to `FINEST_KM` by the Drawer order
  check), are listed by name (`settleTies`, in gallery/drawer_order.js;
  L-544, 2026-11-22), so L4 is always above L5, before and after Earth's
  fold is drawn.
- **The page fetches** every point's positions file, rows and children
  alike (`solarSystemPositionFiles`, by the served category).
- **The box** (`pointBox`): its name; the orrery's words (NASA's, as
  approved); its distance from its own centre, Earth or the Sun, read from
  its own position around it (`rel_au`), to what working out between its
  points earns; "JPL states no accuracy for this position." (JPL's 2xr
  answer for the points, every uncertainty column "n.a.", read
  2026-11-19). No orbit, no period. Its source line (`pointSourceLine`):
  JPL's id and name for it, the centre, the days served, the steps, and,
  when JPL did not answer at the last build, that these are the days
  saved before it.
- **The marker's error** is the chord figure, as for every path. The
  curve's error is built and switched off for every kind
  (`CURVE_KINDS`), pending Tony's ruling (L-297's note of 2026-11-19).
- **The label side** (`label_side_for`, gallery/assembler/presentation.py):
  a side per body for its name, "top center" unless set; ESCAPADE-Gold's
  below, and the near points' below or beside. Mode 5.
- **ESCAPADE's loiter** names the point as the room does, "Earth-Sun L2",
  read by the driver from the point's own entry (`loiterPoint`).
- **Checked** by Compose children (a point's worked case; planted: its
  parent subtracted), Solar System figures (`pointWorked`, two breaks; the
  real points, each with its record, file and box), Tree parents (no body
  served around a point), Cache in step (the serving shape), Served list
  (a point joins), and the builder's suite (the fourth serving shape).

## The Solar System room's drawer: bodies, not shells
v1.9, L-363 step 3b. It is the SAME drawer as the Sun's and Earth's --
One chrome, many rooms -- with four things added for a room whose rows
are bodies. A room gets them by handing `drawer` (its served rows and
opening) back from its `compose`; the page then sets `ssDrawer`, and the
`ss*` functions above `buildSunDrawer` do the work. In the Sun and Earth
rooms `ssDrawer` is null and every branch that asks is skipped. Each
decision is made in `gallery/solar_system_drawer.js`, checked by
`documentation/smoke_solar_system_drawer.js` (a gating checker that
breaks the file three ways first); the page only touches the DOM and
Plotly.

- **The drawer opens at the row its handle names** (Tony's ruling of
  2026-11-16, his run record
  `WHERE_WE_ARE_11-15-26_0837_run_record.md` [not in the code, L-522];
  L-535). `setSunDrawer(true)` calls `sunDrawerToHandle`: the handle's
  row (`sunFocusIdx`, drawn `focused`) has its groups and fold opened
  (`ssPicShowRow`) and is scrolled to the top of the list, the list alone
  scrolled as `guideScrollTo` does. Earth at the opening (the served
  highlight, his Sep 29 choice), Venus after a tap on Venus, the Sun at
  the top after a tap on the Sun, a centred body with its fold below it.
  Walk section 39 holds the four, on a list given row places, and fails
  on a page without the call. The first guide's cards are unchanged; its
  steps 3 and 4 open the menu with Earth's row at the top.
- **The Sun's row is fixed**: no tick box, no GO, never unticked by
  Reset. It still highlights and opens. The Sun's trace group is
  `center` (the assembler's centre marker), not its slug.
- **A row opens, and a centre is one tap away.** Tapping a name
  highlights the row and opens it; a second tap closes it. Ticking a
  body opens its row too (Tony, 2026-09-30). A centre in the tree (until
  v1.40 a body whose slug was a key in `EXHIBITS`) shows "Center on
  <name>" (until v1.33 "Enter the <name> room"; One drawer for every
  centre, above) on its OWN row, to the
  right of Go To, always and on every screen, so one tap enters the
  room (L-429; Tony, 2026-10-10: "so the visitor does not need to tap
  the row to see the button then tap again"; and "Go To, takes them
  the orbit and hovertext. if there is a room, it opens the room. in
  that order"). The Sun's row keeps Go To's space, hidden, so its
  button lines up. A body with no room shows nothing there, before or
  after its row is opened (v1.34; until then "No room or cards yet",
  under the row upright and on the name's line sideways, Tony,
  2026-10-03, and "Not built yet" on a centre in the tree, v1.33). It is
  read from the page's own table, so the next room lights its row by
  itself.
- **No See more** (v1.22, L-477; Tony, 2026-10-24: "No "see more" Let
  that be permanent."). He found the referents mixed: "See more/fewer
  rows all/none celestial objects" -- See more acted on the list, All /
  none on the picture, and a group row's name and box did one each. So
  each control acts on one thing: every group is always listed, folded
  shut, and nothing behind a button.
- **One body at a time, and Reset** (v1.22, L-477; Tony: "change
  all/none to "Reset" that resets the view to the starting view when
  the visitor wants a fresh start," and "The starting view is unticked.
  The visitor tries some objects. A Reset button can bring back the
  original unticked list. "All" is very confusing with too many orbits
  all at once. It is better for the visitor to develop the view."). In
  this room the top bar's button reads Reset (`WORDS.reset`; `ssReset`,
  through `ssHome(gd, true)`): what the room opened on, ticked, in its
  opening order, its highlighted row named, every group folded, the
  opening frame and angle, the drawer closed. Inside an open group, once
  one of its bodies is ticked, "Reset <group>" unticks them all and no
  other (`groupReset`, `groupResetOffered`; `ssGroupReset`). Nothing
  ticks many bodies at once, save a spacecraft or a comet and its
  companions (v1.25 and v1.27, below). Since v1.23 the Sun and Earth rooms have
  the same button (L-482; Tony, 2026-10-24: "Yes all rooms should use
  the same Reset button and no 'see more'"). There it puts back the
  room's arrival: every shell ticked or unticked as the room opened,
  recorded once at boot from the drawer as the served arrival block left
  it (`sunOpening`, `sunOpeningState`), so the opening has one
  definition and Reset never reads the block a second time; then the
  text box closes and Home runs, the opening frame and angle with the
  drawer closed (`sunReset`). It replaced All / none, which ticked or
  unticked every shell. No room has a See more.
- **Home remembers the tick order**, for the open tab only: the last
  body ticked that is still ticked, at the opening angle, drawer closed,
  falling back through the order. With nothing ticked it puts back the
  room's SERVED opening -- the one time Home changes what is drawn.
  Reset differs: it puts back the opening whatever is ticked, and folds
  every group shut; Home keeps the ticks.
- **Selecting moves nothing.** A tap on a body in the picture
  highlights its row and opens its hover; a name tap highlights and
  opens the row. Only GO moves the view. (These, the Sun's missing GO,
  Home's served opening and the opening frame below were Claude's calls
  inside the build; Tony confirmed all five on 2026-10-02.)
- **Rows are found by the group they name** (`data-k`), never by their
  place in the list: opened rows, group rows and a group's Reset sit
  between them. `renderSunDrawer` does this for every room.
- **Groups fold open** (v1.21, L-443; Tony, 2026-10-22, at the mock-up:
  "B. this is the right view. the "room" would only apply if the
  object has additional features beyond the symbol such as future moon
  shells, or spacecraft encounters, or comet perihelion encounters, or
  asteroid near earth encounters, etc."). A served row `{group, label}`
  gathers the body rows that name it in `in`, listed after it. It is
  always listed (since v1.22, L-477). A tap anywhere on its row folds it
  open or shut and moves nothing; where a body row has its tick box it
  has its fold arrow (`groupArrow`); folded, its bodies hide, open, they
  show indented under it. It ticks nothing: until v1.22 its box ticked
  every body in it, and a thumb reaching for its name landed there
  (Tony's phone look of 2026-10-23). Its line counts its bodies, and how
  many are ticked. A group is never a body: it is not counted, ticked,
  or offered a room.
  `"order": "a"` lists its bodies by their served semi-major axis,
  nearest first (`orderGroups`, from each body's `a_au`, which the
  driver now hands the page); without it they keep the served order,
  the comets' by first apparition. Each group is JPL's own class for
  its bodies (the Small-Body Database's orbit class), not a judgement,
  and one class to a row (v1.26; Tony, 2026-10-26: "Split with asteroids
  in the correct order among the planets"). The rows, in the drawer's
  order: after the Sun, Encke-type comets (ETc), Jupiter-family comets
  (JFc), Halley-type comets (HTC), Comets (COM), Hyperbolic comets (HYP)
  and Interstellar objects (the IAU's "I" numbers; JPL gives HYP, and
  HYA for 'Oumuamua); Aten asteroids (ATE) after Venus; Spacecraft after
  Earth; Historical missions after the Spacecraft (v1.30, L-507; like
  Spacecraft, a group of missions, not a JPL class); Apollo (APO) and
  Amor (AMO) asteroids after them (since v1.35 under their parents,
  below);
  Main asteroid belt (MBA) after Mars; Jupiter Trojans (TJN) after
  Jupiter; Centaurs (CEN) after Saturn; Beyond Neptune (TNO, key `tno`;
  "Trans-Neptunian objects" until Dec 22, 2026, L-596, renamed for the
  small phones, and still found by "trans-Neptunian" and "Kuiper belt")
  after Pluto. A comet group without "order": "a" lists its bodies by
  designation, which is the order they were found. The classes were
  read live for every body on 2026-10-26
  (documentation/CHECK_L443_drawer_classes_20261026.md); no body sat in
  the wrong group, and two groups had gathered several classes. This supersedes the
  front-door design's line that a group's bodies appear only in the
  group's room (2026-09-29): a group may still get a room, with a cloud
  drawn, when it has more than its bodies to show. The logic is in
  `gallery/solar_system_drawer.js` (`rowsFromServed`, `rowVisible`,
  `groupCount`, `groupArrow`, `groupReset`, `groupResetOffered`,
  `orderGroups`); the page's part is `drawerBuildRows`, `ssGroupReset`,
  `ssFold`. Checked by the drawer check's sections 4 and 6, with seven
  planted faults, and walked headlessly (`walk_solar_system_drawer.js`,
  sections 1, 6, 11, 15 and 16).
  THE COMETS, SINCE L-578 PUSH 4 (part D of the lobby brief; Tony's
  ruling of Dec 10, 2026, "Closed and open with JPL classification in
  the information field", and his approval of the words, Dec 12): the
  six comet groups above are two, Closed orbits (`comets_closed`, JPL's
  ETc, JFc, HTC and COM, 14 comets) and Open orbits (`comets_open`,
  JPL's HYP and the three interstellar objects, 13), under Comets. A
  merge of JPL's classes with no dividing line changed: piece C of
  C/2025 K1 is closed, K1, K1-B and K1-D open, as JPL classes them. Each
  group's `about` says what the orbit's shape means; each comet's row
  keeps its JPL class as `class_about`, a list of sentences (the
  interstellar objects' two, 'Oumuamua's JPL's HYA), which the page
  shows after the group's, a bullet each in the text box and in the
  panel's class line (`compose`). Search words: "comet", "closed" and
  the four codes; "comet", "open", "HYP", "HYA" and "interstellar".
  Checked by the drawer walk's sections 21 and 12 (West's six lines,
  its group's sentence before its class).
- **Parent groups** (v1.35; Tony, 2026-11-07, night: "one "Comets" group
  that opens to the six comet sub-groups. The same for spacecraft and
  asteroids where several groups sit together."). A served group row may
  name a parent group in `in`, as a body names its group, and is then a
  SUB-GROUP: listed under its parent, indented as a body is, and shown
  only while every group above it is open (`rowVisible`, `ancestors`);
  its bodies sit one step further in (`depthOf`, the row's `deep`
  class). A group's bodies are every body under it at any depth
  (`members`), so a parent's count, its "Reset <parent>" and where a
  Sun's shell is placed beside it reach through its sub-groups; a shell
  never goes among a parent's sub-groups (`placeShells`). A sub-group
  stays open inside a parent folded shut, and shows open again when the
  parent reopens; Reset folds all. A parent serves no `about`, so a
  body's first bullet stays its own group's class. Which groups get a
  parent is mechanical: groups of one kind that sit together in the
  served order, each keeping its place by distance. Since 2026-11-07:
  Comets (`comets_all`) over the six comet groups; Spacecraft
  (`spacecraft_all`) over Active missions (`spacecraft`, the twelve) and
  Historical missions; Apollo and Amor asteroids (`apollo_amor`) over
  those two; the Aten asteroids stay after Venus, alone. Two groups were
  relabelled so no name repeats its parent's: JPL's COM class reads
  "Other comets" (its `about` still opens "Comet: JPL's class ..."), and
  the twelve read "Active missions". The three parents' labels and the
  two relabels are words for Tony's phone look. Checked by the drawer
  check's section 12 (the parent, the depth, a parent's bodies, count
  and Reset, visibility, the plan, Find, a shell's place; four planted
  breaks; each served sub-group's parent; the page's wiring) and walked
  (section 28).
- **A group beside a body** (L-578 part F; Tony, Dec 10, 21:54, "yes" to
  Earth, Spacecraft (Active, Historical), Encounters, then the Earth-Sun
  Lagrange Points). A served group row whose `in` names a body the room
  serves, not a group, sits BESIDE that body: `rowsFromServed` gives it
  `at` (the body's key) and no parent; `groupAt` names the body for it
  and its sub-groups. It is listed right under the body's row, its
  sub-groups and bodies with it, then the body's folds (Scenes,
  Encounters, Links, Saved pictures), then the body's own rows (the
  Moon, its layers): `listOrder` moves the block and leaves a
  `{foldsOf}` marker, which `rowPlan` turns into a "folds" entry, the
  body's entry marked `foldsLater` so `drawerBuildRows` draws the folds
  there. It is indented one step (`depthOf` adds one; the head's
  `member` class, `inset` in `ssGroupHead`), its sub-groups two and their
  bodies three (`deeper`, 84 px), and it is always listed, as every
  top-level group is, never hidden behind the body's arrow. Today one:
  Spacecraft (`spacecraft_all`, `in: "earth"`), its served `about`
  "Spacecraft launched from Earth, wherever they are now." (Tony's
  approval, Dec 11), moved in `data/objects_config.json` with its rows
  to just after Earth's. Checked by the drawer check's section 14 (three
  planted breaks) and its served-row checks, and walked (sections 20,
  21, 28, 29b and 32, and section 45 for `open=spacecraft_all`).
- **The list opened by the address** (L-578 part C, Dec 12, 2026): a
  link may open the room at a group (`?open=belt`, `tno`, `comets_all`,
  `spacecraft_all`), and "Everything in the orrery" opens it with the
  list alone (`?open=list`). Since push 4 the front page's other lines
  open scenes (What a room opens on, A front-page line's scene); only
  "Everything in the orrery" uses `open=` there. What is drawn is the
  plain opening, the inner four (the comment above `OPEN_ASKED` said
  "nothing ticked or drawn" until push 4, which the page never did). The
  word is read once as the page loads (`OPEN_ASKED`, lower case, only
  `a-z`, `0-9` and `_`) and taken out of the address at once, so a link
  copied later never carries it. When the room is ready, in place of the
  i note (`ssOpenAsked`): a group the list holds is unfolded with every
  group above it, the list opened and the group's head scrolled to the
  top; `list` opens it alone, at its top, the Sun's row first (L-595, Tony,
  Dec 21: "Let's keep it."; the list's own button still lands on the
  highlighted body, `sunDrawerToHandle`); any other name opens the list
  alone and says so in the console. Nothing is ticked beyond the plain
  opening, and
  the guide does not run (`plain()` refuses `open`, finding A). Walked by
  the drawer walk's section 45, with a planted page that opens the list
  without unfolding the group.
- **A drawing row** (v1.29, L-503; Tony's ruling of 2026-10-29: "a
  tickable row named "The belt's cloud", first inside the Main-belt
  asteroids group, ticked and reset like a body, Go To fitting the
  cloud"). A served row `{drawing, in, label, find, feature}` has no
  slug, because it is no body the orrery lists; its key is
  `drawing:<name>` (`DRAWING_PREFIX`), the trace group the page draws
  it in (`buildRoomCloud` in `gallery/feature_renderers.js`). It is
  tickable, counted with its group's rows, unticked by Reset and by the
  group's Reset, and opens no room; in an `"order": "a"` group it
  stays first, ahead of the bodies sorted by semi-major axis
  (`isDrawing`, `orderGroups`). Its cross stands just past the farthest
  drawn point -- the distance table's 100th entry times 1.02 -- 45
  degrees round from the x axis in the ecliptic, and is the text box's
  marker, so Go To fits the cloud. Checked by the drawer check's section
  9, with two breaks: the row read as a body and sorted after the
  bodies, and the row not tickable.
- **Every comet is drawn from its elements of today** (v1.21; Tony's
  ruling of 2026-10-22, "Yes"). A comet anchored at perihelion
  (`overrides.comet.anchor: "Tp"`) is trusted only for a span around
  that date: Encke's had ended in May 2025 and Halley's in February
  2024, which is why neither was in the drawer. Anchored at today, the
  marker is where the comet is now, and the ellipse is today's orbit.
  The builder keeps the perihelion path, held by its offline tests on a
  copy of the config; a comet's own room can show the perihelion orbit
  later.
- **The front door** (v1.21, stage 10; Tony's ruling of 2026-10-01): a
  bare `interactive.html` opens this room. The Explorer's card links to
  `interactive.html?exhibit=solar-system-explorer`, and
  `tools/json_converter.py`'s scene list reads the page's
  `EXPLORER_EXHIBIT` to offer it.
- **The outside count, on the list button** (L-472, Tony's ruling of
  2026-10-23; the layers, L-578 part J, Dec 12, 2026; on the button since
  L-578 push 6, Tony's option A of Dec 13, 2026, and his ruling of Dec 13,
  09:55). Zooming in stays a cutout in every room. When ticked bodies lie
  outside the view, or ticked layers reach past it, the list button says
  how many after its arrow: "Earth", the arrow, "1 outside"
  (`#sun-drawer-outside`, since Build 2 an oval of its own, below;
  written by `sunDrawerButtonWords`, which
  `ssOutsideUpdate` calls at the end of every frame change). A body is a
  row of a served object (it has a slug), outside when its marker is past
  the box on any axis (`outsideKeys`, by `outsideCount`'s rule); a layer is
  a row with a served shell trace (`meta.shell_key`) whose drawn reach
  from the view's middle (`sunGroupRadius`) is more than the view's
  half-range (`SolarSystemDrawer.layersPast`); a guide, the Sun's axis
  and the Sun line are neither. The count is bodies and layers together,
  one number; at zero there are no words. Where a scene's "N not drawn"
  also applies (A SCENE'S BUTTON COUNTS WHAT IT LEAVES OUT), both share
  the count's oval, "3 not
  drawn, 1 outside", never added together. The button
  ("Mars: Crust v 2 outside") has two targets (L-592, the list
  opens at the wrong row; Tony's "B" of Dec 17, 2026): a tap on its name
  opens the list at the row it names (`sunDrawerToHandle`, the ruling of
  Nov 16), and a tap on its count lands as below; so with Earth's and
  Mars's crusts ticked, a tap on "Mars: Crust" opens at Mars's crust
  (walked by the drawer walk's 39b). TWO OVALS (L-593 item 7, Tony, Dec
  17, 2026: "the visitor read the button as one button. I would suggest
  two ovals one with the name and a second if there are outside
  objects"): the count is its own button, `#sun-drawer-outside`
  (`.drawer-btn.drawer-count`), beside the name's `#sun-drawer-btn` in
  the bar, which is a flex row from Build 2 (`body.sun-exhibit
  .drawer-bar.sun-chrome`; the rooms' chrome rule had made it a block),
  left where the one button sat, 8 px apart; the name's oval gives way,
  cut with an ellipsis, the count's never; both carry `aria-expanded`;
  `wireSunDrawer`'s one `tap(onCount)` serves both. The count's oval shows
  whenever there is a count, "N not drawn" too since L-596; the name's
  always names a row or a group.
  Measured at 320 px in Chrome (DM Sans): "2 outside" 87 px, the name's
  oval 201 px, the longest row name ("Sun: Galactic Tide (sparse at the
  plane and poles)") cut to 134 px of text. The guide walk reads both
  ovals in both rooms' views at 320 to 375 px and at the longest name:
  one row, 8 px apart, the count whole; a planted bar a block again
  caught. ONE TAP on the count
  (`ssButtonLanding(onCount)`, `ssOpenTo`) opens the whole list at the first row
  either count refers to, in the list's own order (`listOrder`): its
  group, the groups above it and its planet's fold opened, the row
  scrolled into view with its Go To; with no count, the tap only opens
  the list. Today: the Earth room's Measured view 1 outside, Everything 2
  (Earth: Magnetotail first); the Sun room's Measured 6, Everything 13
  (Sun: Corona first); both rooms' World views none. HISTORY: from L-472
  until push 6 a line at the lower left said "N ticked bodies are outside
  this view" (L-478 moved it out of the HUD; v1.29, L-502, set its width);
  part J added the layers, "Tap to list them." and a list of those rows
  alone. Tony's phone look of push 5 found the views bar over it, and
  push 6 retired the line and its list (Tony: the bar comes to every
  room). `WORDS.outside` and `listHits`, the line's words and its list,
  stay in the module unused by the page, recorded on L-509 (obsolete
  code). Checked by the drawer walk's sections 16, 17 and 44 (the room's
  opening and the Sun's World view show no count; Everything counts its
  13 layers; one tap lands on the first in the list; Go To on the
  farthest clears the count), the Scene walk (both rooms' three views,
  the words and the landing row by name; Saturn's scene zoomed in three
  taps shows both counts; a planted landing by the count's own order,
  Sun: Streamer Belt, is caught) and `smoke_solar_system_drawer.js` (the
  module's words, `outsideKeys`, `layersPast`, the page's wiring).
- **The orbit line** (v1.22, L-479; Tony, 2026-10-24: "It would also
  give an intuitive sense of the eccentricity," then "Yes" to one short
  line). Every body on a closed orbit ends its hover with "Orbit:
  perihelion q AU, its closest to the Sun, to aphelion Q AU, its
  farthest." (the words since v1.26; JPL's terms kept and explained,
  below), perihelion a(1 - e) and aphelion a(1 + e) from its
  served Sun-centred elements (the driver passes `e` beside `a_au`),
  never typed: `SolarSystemFigures.orbitLine`. Three significant
  figures, or fewer where the error the body's distance line uses earns
  fewer (L-560, ruling 7), au first with millions of kilometres beside:
  "Orbit: perihelion 0.983 au (147 million km), its closest to the Sun,
  to aphelion 1.02 au (152 million km), its farthest." An open orbit prints no line and the room's notes say why.
  Checked by the figures check's part 6, with three planted faults, which
  prints every body's line. The line is wrapped at 60 characters like
  every other bullet (v1.27, L-495): it was the one left unwrapped, and
  Halley's ran 88, so the box Plotly opens on a tap came out wider than
  a phone's view and was cut on both sides (Tony: "The hover tapping the
  object overruns its box").
- **The spacecraft** (v1.24, L-443 build B, 2026-10-25). A group row,
  Spacecraft, right after Earth's row (Tony, 2026-10-24), the twelve in
  launch order, each with the label a visitor reads where the orrery's
  name is shorthand (OSIRIS-APEX, Parker Solar Probe, Solar Orbiter,
  Psyche spacecraft, Europa Clipper). A spacecraft is drawn from its
  served positions file (`positions/<slug>.json`), which the page
  fetches for the room's own rows before the driver runs
  (`solarSystemPositionFiles`, the room's `servedPositions: true`) and
  hands to the assembler through the CacheReader as `POS_JSON`; the
  assembler opens no file. `gallery/assembler/render_spacecraft.py`
  splits the path at the minute shown: solid behind, dashed ahead --
  JPL's predicted part, never a line extended -- the two
  meeting at the marker, the orrery's diamond-open, in the orrery's
  colours. The marker is worked out on the parabola through the three
  served points nearest the minute, and its error is that parabola's
  distance from the straight chord between the two points either side;
  near today the builder serves a point a day. The text box, Tony's
  words of 2026-10-25, under L-560 (rulings 2 and 4): the distance to
  four figures, or fewer where that error takes them
  (`SolarSystemFigures.pathDistanceLine`), with ruling 2's sentence,
  "Taken from JPL's path and shown to four figures. JPL states no
  uncertainty for this distance.", or sentence 4 where the working-out
  sets the figures; a comet on an open path, four figures with "Shown to
  four figures: JPL's own uncertainty for this position is not yet
  included." (Tony, 2026-11-29: "first B then A"); a Lagrange point keeps
  its rounding and "JPL states no accuracy for this position." (ruling
  6); and "Its path is solid where it
  has already flown, and dashed where JPL's predicted path takes it next,
  as far as <the served path's last day>." No period line and no orbit
  line. Its source line (`spacecraftSourceLine`) names the Horizons id,
  the span drawn, the day retrieved and the plan's step. The panel shows
  the orrery's description and link, as for any body. A row the served
  cache does not hold yet -- before the builder has served a new body,
  or when its first fetch failed -- is named in the room's notes and left
  out, rather than stopping the room. The gallery run is red on it twice
  until the builder serves it, both correct, one cause: Cache in step,
  and the Solar System figures check ("<slug>: the served cache has no
  as_of_today or trust"; v1.28, found adding 2026 ED138, L-501). Checked by the figures check's
  part 7 (three worked cases, two planted faults, every served
  spacecraft) and walked headlessly (`walk_solar_system_drawer.js`,
  section 20, shown failing once on a predicted part drawn solid).
  "Predicted" is JPL's own word, by Tony's ruling of 2026-10-25 ("use
  the word JPL uses"): Juno's data sheet calls its part after
  2026-09-23 "a planning prediction"; Voyager 1's speaks of "a new
  solution and prediction". Since v1.30 (L-507) every spacecraft's box,
  after the path sentence, carries the DATES SENTENCE, Tony's words of
  2026-11-02: "Its path covers the mission's own dates, but the planets
  are drawn where they are today, so a flyby bends the line where the
  planet was then, not where it is now." (`SPACECRAFT_DATES_WORDS`; not
  on a comet's box.) So the box is four bullets.
- **An ended mission** (v1.30, L-507, historical missions slice 1; Tony's
  rulings of 2026-11-02, the words in
  documentation/WORDS_L507_historical_missions_20261102.md). A past
  voyage is drawn as Voyager is, on today's date, over the mission's own
  dates; the room's date does not move (that is slice 2, encounters).
  Galileo and Cassini are the first, in a group row of their own,
  Historical missions, right after the Spacecraft group's twelve, in
  launch order (Tony, 2026-11-01: "a separate group for historical
  missions in addition to active missions"); find words "probe",
  "mission", "ended". How one is added, end to end:
  - THE ORRERY KEYS IT WITH `mission_end`, the day NASA's mission page
    says it ended, cited on the entry, and the path plan ends the path
    on that day (horizons-orbital-mechanics, How a Path's Events Are
    Found). Before keying, put JPL's last day beside that page's date:
    more than a day apart is Tony's (Galileo's JPL path runs nine days
    past its impact, leaving Jupiter as if it never hit; he ruled "Yes
    stop at impact"). Keyed in the same round as its website entry and
    drawer row, as any spacecraft (the objects mirror refuses a key with
    no entry).
  - THE BUILDER FETCHES ITS LAST DAY (`fetch_path_last_day`;
    gallery-cache-builder, A Spacecraft Is Fetched by Its Plan), so its
    last served point is on that day and not up to six days short at
    the 7-day backbone. It serves no `as_of_today`.
  - THE RENDERER: past the last served point, `build_spacecraft_traces`
    draws the whole path solid and puts the marker ON the last served
    point, where it was on its last day: the spacecraft's diamond-open
    (orrery-coding-conventions, Marker Symbol Convention), its meta
    `ended: true` and `interp_err_km` 0, since nothing is worked out
    between points. No hover on the line. Before the first point it
    still draws the path dashed with no marker, and says so. Whether the
    ended line should look different is Tony's (Mode 5); built solid.
  - THE TEXT BOX, five bullets: "This mission ended on <day>. The marker
    is where it was that day." (`ENDED_OPENING`, verbatim as ruled; the
    day is the path's last served day, which the plan made the
    mission's); the distance "... AU from the Sun (... km) on its last
    day", to whole kilometres, the finest the room prints; the note on
    JPL's uncertainty; "Its path is solid all the way, since all of it
    was flown, from <first day> to <last day>."; the dates sentence. Its
    source line says "to the day the mission ended" in place of "as far
    as JPL's data runs", which would be false where the plan stopped the
    path short of JPL's data.
  - THE DAY AND WHAT BECAME OF IT (v1.31, L-507, more voyages; Tony's
    rulings of 2026-11-05; words in
    documentation/WORDS_L507_more_voyages_20261105.md). The day printed
    is the orrery's `mission_end` where the mirror copied one
    (`solarSystemMissionEndDay`), else the path's last served day; for
    Galileo and Cassini the two are one day. A craft that flew on --
    the Pioneers -- carries the orrery's `end_note`, printed as its own
    bullet right after the opening ("It is still flying, heading out of
    the solar system, but no one has heard from it since."), so its box
    is six bullets. A path that stops BEFORE its mission ended
    (Akatsuki: JAXA's end 18 September 2025, its path cut on 26 April
    2024, the last day JPL's solution is fitted to tracking;
    `solarSystemEndedEarly`, the end day later than the path's last
    served day) opens "This mission ended on <mission_end>." and then
    the orrery's `cutoff_note` in the same bullet (`ENDED_EARLY_OPENING`),
    Tony's words of 2026-11-05: "Contact was lost at the end of April
    2024. The path is drawn to 26 April 2024, the last day JPL's
    solution is fitted to tracking, and the marker is where it was that
    day." (without a cutoff_note: "The path is drawn to <last day>, and
    the marker is where it was that day."); then its `end_note`: six
    bullets. Its distance ends "on the last day drawn", and its source
    line "to the last day drawn" -- the words describe what is drawn and
    do not vouch for JPL's accuracy. Checked by the figures check's part
    7 (`missionEndIssue`: no path past its mission_end, the early case
    read as early, a cutoff_note only on a path cut short and naming its
    last day as printed, a still-flying mission serving none of the
    three, five planted cases; L-554, Nov 26: `endsAfterWindow` excuses
    the three on a craft whose last day, its mission_end or its cut
    path's last day, lies after the served window's last day, still
    flying in that folder and printed by name, as on the cache builder's
    suite's nights of 2026-07-09; shown both ways) and the walk's
    section 20b (the seven in launch order, Pioneer 10's six bullets, Akatsuki's six and its
    source line, each one's companion by its plan; both shown failing on
    a page planted without the two sentences).
  - A CRAFT STILL FLYING, PAST ITS PATH'S LAST POINT: two cases, told
    apart by the orrery's `cutoff_note`. The renderer's `ended` says only
    that the minute shown is after the path's last served point. Where
    the entry has no `mission_end` (the fourteen still flying; all seven
    ended missions carry one) the box does not say the mission ended
    (`pastPath`).
    - NO CUT (L-533, ESCAPADE; Tony's approved words of 2026-11-25,
      09:57, in the orrery's documentation/WORDS_L533_path_end_20261125.md).
      JPL's published path has simply run out. The box opens "JPL's
      published path for this craft stops on <last day>. The marker is
      where that path ends." (`PAST_PATH_OPENING`); its distance ends "on
      the last day of JPL's path"; then the note on JPL's uncertainty;
      "Its path is solid all the way, since the day shown is past the end
      of JPL's path, from <first day> to <last day>."; the dates sentence:
      five bullets. Its source line ends "as far as JPL's data runs", a
      flying craft's. The words say only what the data supports: no end
      is recorded, not that the mission goes on. No craft meets them
      before real time passes the end of some flying craft's path.
    - CUT BY THE ORRERY (L-554, JPL's sentence when a path is a
      prediction; Tony's seven approved sentences of 2026-11-25, in the
      orrery's documentation/WORDS_L554_path_cut_20261125.md). The entry's
      `path_cutoff` stops the plan's span before JPL's data does, and the
      mirror copies its `cutoff_note` and `end_note`
      (`solarSystemPathCut`: ended, no `mission_end`, a `cutoff_note`).
      No flying craft is cut now. BepiColombo's was the first, at JPL's
      fit date of 17 November 2026, and came off at JPL's refit (fit
      through 7 December 2026; Tony's go-ahead of 2026-12-10); its path
      is served whole again, a flying craft's, dashed past today to 10
      April 2027. The branch stays for the next cut. A cut craft's box
      opens with its `cutoff_note` as one bullet (the entry's sentences,
      which name its path's last day); then its `end_note`, if any; its
      distance ends "on the last day drawn" (`ENDED_EARLY_DISTANCE_WORDS`,
      Akatsuki's); then the note on JPL's uncertainty; "Its path is solid
      all the way, since the day shown is past the last day drawn, from
      <first day> to <last day>." (`CUT_PATH_WORDS`); the dates sentence.
      Its source line ends "as far as JPL's data is fitted"
      (`CUT_SOURCE_WORDS`). The cut and its notes come off together, in
      the orrery, when JPL fits its path past the reason for the cut (the
      orrery's night says JPL REFIT); the objects mirror then removes the
      two notes from a spacecraft's entry by itself and names them,
      NOTES REMOVED, in the night's record and its commit title
      (`tools/mirror_objects.py`, WHAT IT REMOVES; Tony, 2026-12-10). A
      day shown before a cut (a shared minute from the served window)
      keeps a flying craft's box, its dashed part ending on the cut day:
      words not yet ruled (L-554).
    - Checked by the walk's section 42 (no cut: a flying craft with no
      `cutoff_note`, planted past its path's last point, and every ended
      mission's box as it was), section 43 (a cut: read as served where
      the payload serves one, else planted on a stand-in, the first craft
      still flying with no cut, with two notes the walk writes itself,
      "PLANTED BY THE WALK: ..."; either way the box is held to the notes
      read back from the payload, then sentences 5 to 7 in order, word for
      word), and the figures check (part 7's `missionEndIssue` reads a
      `cutoff_note` with no `mission_end` as a cut that must name its
      path's last day, an `end_note` only beside one; its worked cases a
      made-up craft's, cut at 3 March 2031; the page's list holds both
      branches). Shown failing on the page before each change (42a; 43),
      on a page planted to give every flying craft the cut (42a), on one
      planted to read a `cutoff_note` before a `mission_end` (42b,
      Akatsuki), on pages planted to read no cut and to drop the
      `end_note` (43, served and on the stand-in; 2026-12-10), on the
      page's list read against the page before L-554, and on the check's
      own rule planted as before.
  - Its companions by the same logic, unchanged: Galileo's plan names
    flybys of Venus and Earth and its arrival at Jupiter; Cassini's,
    Venus, Earth and Jupiter flybys and its arrival at Saturn.
  - Checked by the figures check's part 7 (an ended mission held by its
    last served point on its span's last day, shown failing on a path
    running past its end and on one stopped short, and the page held to
    its ended box) and walked headlessly (section 20b: the group's
    place, Galileo whole and solid with its marker on its last point,
    its box and source line, both companion lists, Reset).
  - Seven since 2026-11-05 (v1.31): Pioneer 10, Pioneer 11, Galileo,
    Cassini, Rosetta, Akatsuki and DART, in launch order. Apollo 11's
    S-IVB and Artemis II wait for slice 2, the encounters (Tony,
    2026-11-05: "Apollo in slice 2").
- **A loiter** (L-533, ESCAPADE's path, 2026-11-18). ESCAPADE-Blue and
  ESCAPADE-Gold looped near Earth around L2 for about a year before each
  made its one powered flyby of Earth. The orrery's path plan serves
  that as one event of kind `loiter` (horizons-orbital-mechanics, How a
  Path's Events Are Found): its body JPL's point (`SEMB-L2`), its window
  from its first day to its flyby, at a 1-day step, which the builder
  fetches as it fetches any event's window. The driver hands the box
  the first loiter in the plan (`path_loiter`: the point, the window's
  two ends, and the body of a flyby whose moment is the window's end),
  and the box prints one more bullet after the path sentence,
  `SolarSystemFigures.loiterLine`: "From its launch on 13 November 2025
  until its flyby of Earth on 7 November 2026, it flew wide loops near
  Earth, around the point called L2." (`LOITER_WORDS`, Tony's
  "Approved, with two changes" of 2026-11-18, the words in
  documentation/WORDS_L533_escapade_20261118.md in the orrery). The
  launch day is the event's `launch`, JPL's first position, which the
  orrery's plan reads where a loiter begins on the path's first day and
  the mirror copies; without one the sentence starts on the loiter's
  first day. The plan's moments are on JPL's clock: `planDay` takes
  each back by the served difference and prints its UTC day (L-541),
  and with no difference served `loiterLine` prints no line and says
  why. L2 is named in words only: no room draws it (L-297, the
  ten Lagrange points, next). A point the box cannot name is a room
  note, not a line. A loiter is no companion: `path_events` names only
  flyby, arrival and departure bodies, so ticking a craft ticks Earth
  and Mars and never the point. Checked by the figures check's part 7b
  (four worked cases, three planted faults: the flyby left out, the
  launch ignored, and any served body named as the point).
- **A spacecraft's companions** (v1.25, L-443; Tony, 2026-10-25: "in
  addition to the default inner planets, add the farthest planet orbit
  that the object has reached ... This gives perspective to a spacecraft
  plot," then "Maybe flyby planets too," and "Yes" to the rule). Ticking a
  spacecraft, or Go To on one not ticked, also ticks among the drawer's
  top-level body rows -- the planets and Pluto, the rows no group
  gathers, so no list of planets is typed -- every one its path plan
  names as a flyby, arrival or departure (matched by any name the row
  goes by: Pluto by its label), and the farthest whose perihelion
  a(1 - e) its path goes beyond, Pluto the last. The path is the whole
  one drawn, predicted part included; its reach is the farthest served
  point from the Sun, worked out by the driver (`path_reach_au`, beside
  `path_events`), never typed. The logic is
  `SolarSystemDrawer.companions`; compose works each spacecraft's out and
  hands them to the drawer (`drawer.companions`); `ssTickCompanions`
  ticks them before the spacecraft in Home's order, so the handle names
  the spacecraft. They are ordinary ticks: unticking the spacecraft
  leaves them, and Reset puts the room back as it opened. A plan's name
  no row goes by (the Moon) is reported by the logic and ticks nothing.
  A comet ticks companions by the same logic, reached by a different
  rule (A comet's companions, below).
  Voyager 1: Jupiter, Saturn, Pluto; Voyager 2: Jupiter to Neptune and
  Pluto; Juno, Lucy, JUICE and Europa Clipper: Jupiter. Checked by the
  drawer check's section 7 (seven cases, two breaks) and walked
  (section 20: Juno, and Voyager 1 by Go To).
- **The comets on open paths** (v1.26, L-443, slice 2, build B part
  2). Fourteen comets whose orbit is open, or too near open for an
  ellipse to mean anything -- ten hyperbolic comets, the three
  interstellar objects and piece C of C/2025 K1 -- carry `open_path`,
  marked in the orrery's object list and copied by the mirror. Each is
  fetched by its own path plan, as a spacecraft is (horizons-orbital-
  mechanics, How a Path's Events Are Found; gallery-cache-builder, A
  Spacecraft Is Fetched by Its Plan), and drawn the same way: solid
  behind the minute shown, dashed after, meeting at the comet's diamond,
  through the same `render_spacecraft.py` with the comet's symbol
  (`symbol_for`). The span is Tony's ruling of 2026-10-24: a year before
  its perihelion to a year after today, inside JPL's data. Its driver
  kind is `comet_path`. The text box, Tony's words of 2026-10-26
  (documentation/WORDS_L443_comets_20261026.md): the distance line and
  its note, as a spacecraft's; "Its path is solid where it has already
  traveled, and dashed where JPL predicts it will go, as far as <the
  last day>."; and "It is drawn from a year before its perihelion to a
  year after today, or less where JPL's path stops sooner; those two
  years are our choice for the picture." The source line names no "as
  far as JPL's data runs" and says the points are closer together around
  its perihelion. No period and no orbit line; its companions are the
  bullet after next (until v1.27 this said it had none). The room's
  second list has a bullet for them. Walked (section 21: the groups'
  places, West, C/2025 K1's name, Go To on 3I/ATLAS, Reset).
- **A name keyed with an underscore** (v1.26). The orrery keys the four
  pieces of C/2025 K1 as "C/2025_K1", "C/2025_K1-B" and so on; the
  room's driver shows every served name with a space where it has an
  underscore, and looks nothing up by name.
- **A comet's companions** (v1.27, L-443 and L-495). A comet ticks a
  companion planet as a spacecraft does, by the same logic
  (`SolarSystemDrawer.companions`), and no other kind of body does
  (Tony, 2026-10-26: "Not every body, not minor planets, only spacecraft
  and comets"); an asteroid or a dwarf planet ticks nothing with it. A
  comet on an OPEN PATH ticks the farthest planet whose perihelion its
  path has passed SO FAR, up to the minute shown: its dashed year ahead
  is a drawing choice, not JPL's plan, so it does not count (Tony: "so
  far"; `_path_reach_au` with the moment shown, in the room's driver).
  West, McNaught, 'Oumuamua and 2I/Borisov bring Pluto; 3I/ATLAS
  Saturn; the rest Jupiter. A comet on a CLOSED ORBIT ticks the farthest
  planet its orbit reaches, judged by its aphelion a(1 + e) from the
  served elements, since its whole orbit is drawn (`closedComet` in the
  room's compose): Ikeya-Seki, Halley, Hale-Bopp and the other long
  orbits bring Pluto; Churyumov-Gerasimenko and Schaumasse Jupiter;
  Encke, Tempel 2 and Howell Mars, already ticked.
- **The Find a body box** (v1.27, L-493; Tony, 2026-10-26: "as we create
  more objects in the website, could we add a search window to find the
  right row?"). At the top of the Solar System room's drawer. It matches
  a body's four names: the drawer's label, the orrery's name, JPL's name
  (`horizons_name`, copied by the objects mirror from the orrery's
  export) and the Horizons id where that id is a designation, not a bare
  number. It ignores capitals, spaces and punctuation, and matches part
  of a name. A group with a match opens and says how many of its bodies
  show ("1 of 10 shown"); a body found only by JPL's name or its id says
  which, under its name ("JPL's name: ATLAS (C/2025 K1)"). The clear
  button or Reset empties the box. When the typed words change, by
  typing or by the clear button, the list goes to its top (`ssFindType`;
  L-598, Dec 19, 2026), so the body named first shows first: the list
  opens scrolled to the highlighted body, and a search that shortened it
  had left the planet's own row above the window, a moon showing. Drawer
  walk section 48 types Tony's eight words with the list 806 pixels down,
  with a planted page that leaves it there. The logic is the drawer file's FIND
  (`searchKey`, `searchNames`, `searchHits`, `searchVisible`,
  `searchGroupCount`, `searchVia`); checked by the drawer check, with two
  planted breaks, and walked.
  A GROUP IS FOUND TOO (v1.28, L-496; Tony's ruling of 2026-10-27,
  "results list matching groups closed, with counts; choosing one opens
  it; a single match opens directly"). It matches the group row's label
  and its `find` words, served on the row in the rooms section: JPL's
  class code and plain words ("comet" on the five comet groups; "HYA",
  "comet" and "interstellar" on the interstellar objects; "asteroid" on
  the asteroid groups, with "near-Earth" on Aten, Apollo and Amor;
  "probe" and "mission" on the spacecraft; "CEN" on the centaurs; "TNO"
  and "Kuiper belt" on the trans-Neptunian objects). A body row may
  serve `find` too: the eight planets serve "planet", which is no row's
  label, and Pluto serves none. Several groups matching are listed
  closed, each with its count ("n bodies"), and the count line names
  groups ("6 groups match"); choosing one clears the box and unfolds it,
  ticking nothing; one group alone, with no body found outside it, opens
  whole. Since v1.35 only the OUTERMOST group that matches is listed: a
  sub-group whose parent matches too is not listed again ("comet" lists
  Comets alone, closed, since the Sun's Roche limit row "(Comets)" is
  found outside it; "JFc" opens the Jupiter-family comets with Comets
  open above them), and a group chosen from the results opens with its
  parents. The box still reads "Find a body". The logic is the drawer file's GROUPS FOUND (`searchHits`
  returns `listed` and `opened`; `searchOpen`; `WORDS.listed`,
  `WORDS.found`), checked by the drawer check's section 8b with two
  planted breaks. The `find` words were written by hand into
  `data/objects_config.json`; neither `tools/store_writer.py` nor the
  exhibit store editor takes them, as they take no other word of a
  rooms-section row (`label`, `about`, `source_note`).
- **The direction arrows** (v1.27, L-495; Tony, 2026-10-26: "a small
  directional arrow right on the orbit line near the objects showing the
  direction of travel of objects. This is to make clear what the orbit
  is"). A flat arrowhead in the orbit's own plane, on each drawn body's
  orbit or path, its tip five arrowhead lengths ahead of the body (Tony
  chose the style and the distance from renders of the real room). Its
  direction is never typed: an orbit is served in order of true anomaly
  (`render_orbits.sweep_conic`), which grows the way the body moves, and
  a path in time order, so the arrow points from each point to the
  next; Halley and Ikeya-Seki point clockwise. Its size is a fraction of
  the view's width, so it keeps its size on screen, and it is placed
  again at every frame change, outside the Plotly event (L-278). It is
  not drawn when its tip falls outside the view, or when the line is too
  short for it at that scale. It sits in its body's legend group with
  no hover. `gallery/direction_arrows.js`, checked by the gallery run's
  Direction arrows check (`documentation/smoke_direction_arrows.js`: six
  worked cases, and the real file broken three ways first), which
  gates; the orrery's dashboard has its button.

- **Saved pictures beside their rows** (v1.36, L-517 part 1; Tony's
  rulings 4 and 5 of 2026-11-08: the Solar System pictures go into the
  live tree, "temporary drawers to the existing rooms to hold these
  pictures ... groups with the items upon opening them", and "beside its
  row. It's temporary but not quick."). Every Solar System card that is
  not a live room's -- the Solar System Explorer included -- sits in a
  fold under the row of the body it shows.
  WHERE is ONE field on the card's entry in `gallery/gallery_metadata.json`,
  `drawer_row`: a body row's slug, or a group row's key -- and since
  v1.39 one of the Sun's shells or the belt's cloud, and one place or
  several (Places, below). The drawer reads it; twins carry the same. The
  converter keeps a field it does not know, so it survives its saves; the
  gallery editor writes it (Places, below).
  Which row is METHOD: a comet's pictures beside that comet; a body with
  no fold of its own (Jupiter, Pluto, Mercury) gets one under its row, and
  the card's own room names the body where that room is a body (New
  Horizons' Jupiter flyby under Jupiter); Artemis II and Apophis under
  Earth; a mission's pictures beside its spacecraft (Psyche's four, New
  Horizons' whole mission); a picture whose body has no row beside the
  nearest parent group's row (Near Earth Asteroids beside Apollo and Amor
  asteroids); the Explorer, which belongs to no single body, beside the
  Sun's row. Tony judges each place at his phone look.
  THEY LOOK UNLIKE THE TICKED ROWS, since they open a page and draw
  nothing: the fold's head has a picture mark where a body row has its
  colour dot, its count on the right, and folds as a group does; it is
  closed when the room opens. Open, one line, "Saved pictures: each opens
  on its own page.", then each picture with an arrow where a tick box
  would be, and no Go To. Never ticked or counted with the bodies; Reset
  folds every fold shut. Indented one step under its row (`pf-1` to
  `pf-3`). `ssPictureFold`, `ssPicsRender`, `ssPicFold` in the page.
  THE RIGHT SHAPE is decided by `gallery/picture_folds.js`
  (`PictureFolds`), by the gallery's own rule written out again
  (index.html's phone filter and `inCurrentMode`): a phone (`isPhone`,
  index.html's own test) is offered a card's portrait twin and a desktop
  its landscape one, a card with no twin both, a "none" card never a
  phone. A place that names no row is reported, in the console and by the
  check, never dropped quietly.
  A PICTURE OPENS index.html#<id>, or the card's live address (the
  Explorer). BACK RETURNS TO THE ROOM: before it goes, the room keeps
  `po_room_return` ({exhibit, fold, card, url}) and its ticks (the root's
  tick memory) in sessionStorage, and its next opening in the tab takes
  both, once (`ssPicReturn`): the drawer open at that fold, its groups
  open, the ticks as left. A page the browser kept whole and shows again
  drops what was kept (pageshow). index.html, when the page behind it is
  interactive.html and the card is the one named, shows one way back,
  "Back to the live solar system", in place of the card's room chain, and
  its turn card's back button goes there too; it steps back through
  history. The other direction of `po_gallery_from`. The Explorer's own
  page, like every room under the Solar System door, draws no chain in
  its top bar since L-517 part 3 (the door names a card in "opens"); the
  browser's Back returns to the room.
  FIND finds a picture's title (`searchHits`' fourth argument, from
  `PictureFolds.searchWords`): a row shown in a search opens its fold with
  its matching pictures, "k of n". Only when no body and no group matches
  by its own words do a picture's words alone bring its row into view,
  the groups above it open, counted "N saved pictures match" ("Artemis"
  opens Earth's fold); so "comet" still lists Comets alone, closed (L-496)
  -- method. Choosing a fold from a search clears it and leaves the fold
  open.
  EACH FOLD LEAVES ITS ROW WHEN THE ENCOUNTER THAT REPLACES IT IS BUILT:
  the card's `drawer_row` is taken off (or the card retired), and the
  fold goes by itself.
  Checked by the gallery run's Picture folds row
  (`documentation/smoke_picture_folds.js`, gates: worked cases, every
  Solar System card placed on a phone and a desktop and printed by row,
  twins together, both pages' wiring; five breaks of the two files), and
  walked (`walk_solar_system_drawer.js` section 29; given a planted copy
  of the page as its third argument it walks that section alone and must
  fail; the harness's `boot` takes `{page}` and `{width}`). The live check
  fetches `gallery/picture_folds.js` and `gallery/gallery_metadata.json`.
  SINCE v1.38 A FOLD HAS AN ID OF ITS OWN (`data-pf`): the row's key for
  its saved pictures, `scenes` for the scenes (below), and the row it sits
  under (`rowOf`); `PictureFolds.foldsAt` gives a row's folds in the order
  they are drawn. A scene is never a saved picture, whatever it carries.

- **Scenes** (v1.38, L-519, Featured's rethink; Tony's design of
  2026-11-09, 09:44: "What if the card functions just like a shared link
  but is permanent through the tree? In a sun drawer called 'Scenes' and
  Featured for a second link to the Featured section. So basically the
  gallery editor just creates the link card."; 09:48: "Now. A specific
  time is for the future date picker and encounters."). A SCENE is one
  card in `gallery/gallery_metadata.json` marked `"scene": true`: its
  name the title, its link the live address, Featured on or off, room
  `solar_system`, no files, and its places in `drawer_row` (none: under
  the Sun; v1.39, Places, below). It carries its name only;
  each body's own words stay in the room, so no copy of the orrery's
  words is made and L-520's class (words with no source) does not arise.
  THE LINK is a shared scene link (above) with no minute:
  `interactive.html?exhibit=<room>&show=<keys>`, so it always opens at
  the visitor's now; `exhibit` is one of the tree's three rooms
  (`solar-system`, `sun`, `earth`); a scene made while centred on Earth
  opens the Earth room.
  THE GALLERY EDITOR MAKES IT: New Scene... (toolbar and Card menu). Tony
  pastes the link his phone's Share gives; the window takes off the
  website's address in front, the minute (`at=`), anything after # and
  every other parameter, naming each; the cleaned link sits in a box he
  can edit, read again after each edit, with Look opening it in his
  browser (the local server if it runs, else palomasorrery.com). It reads
  the `show` keys against the rows that room's address may name
  (`scene_card.known_rows`: the root's served body and drawing rows, the
  Sun's shells and its rotation axis; Earth's shells, the Moon and the
  three guides `earth_geometry.js` names), names any it cannot find and
  then asks before saving; refuses a link with no `show`, an empty one, a
  room the tree does not serve, and a link another card already opens
  (compared after the same cleaning); suggests a name from the rows'
  names in the link's order; and adds the card after the last card in
  its room, for Save All to write. The tree marks it "scene". The logic is
  `tools/scene_card.py` (no window, by L-338); the window only shows it.
  Read on 2026-11-09 against the real page headlessly: the editor knows
  exactly the keys each room writes (the root 115, Earth 20 and one key
  its two belts share).
  IN THE ROOM: a fold, Scenes, under each row the scene is placed beside
  (the Sun's when it names none; v1.39), ahead of that row's saved
  pictures, with a bookmark mark where a picture fold has its
  picture mark (`SCENE_MARK`), its count, closed when the room opens.
  Open, one line, "Each scene opens with its bodies ticked, at today's
  date." (`PictureFolds.WORDS.scenesLine`), then each scene's name with
  an arrow and no Go To. A tap opens its link: the room again, at now,
  its rows ticked by the shared link's rule, with no "Tap to update."
  line. Words for Tony's phone look: "Scenes" and the line.
  BACK: before it goes, the room keeps `po_room_return` with the fold, the
  card, its own address (`url`) and the scene's (`to`), and NO ticks --
  the scene's opening must draw the scene's rows, and the room's own
  address already carries what was ticked. The page keeps the address it
  was opened at (`PAGE_OPENED_HREF`), and `PictureFolds.returnFor`
  decides: the scene's own opening leaves what was kept ("keep"); the
  room opened at `url`, which is Back, takes it once, the drawer open at
  Scenes ("take"); any other opening, a reload of the scene among them,
  drops it ("drop"). A saved picture's return is taken once, as before.
  An Earth scene's room draws no Solar System drawer and leaves it.
  FIND finds a scene's name, as a picture's title is found, and counts it
  apart: "1 scene matches", "2 saved pictures and 1 scene match"
  (`searchHits`' `s`, `WORDS.found`'s fourth argument). A scene's name
  brings its rows into view even when a body's or a group's name matches
  too, since a scene sits by its places, not by the bodies it names: "1
  body and 1 scene match" (v1.39; Tony's phone look of 2026-11-09, "find
  ed138 only finds the object not the scene"); a saved picture's words
  still bring its row only alone.
  FEATURED ON: the same card is on the lobby's Featured strip with the
  Interactive tag, by index.html's Featured rule as for any live card; a
  tap opens the same link. A Solar System room address opens the live
  room (L-517 part 3), so a scene is on no gallery room page.
  CHECKED by the gallery run's Scene cards row (`tools/test_scene_card.py`,
  gates: worked cases for the cleaning, the refusals, the missing keys,
  the name and the card; every served row a known row; the page serving
  the three rooms; every scene in the real metadata clean, its rows found,
  in its room; the real file broken three ways first), the Picture folds
  row (section 6: the fold under the Sun, ahead of the pictures, a scene
  never a picture, Find, returnFor's three answers; the page's wiring; two
  more breaks, seven in all), and walked (`walk_solar_system_drawer.js`
  section 30, on a copy of the metadata holding two scenes, served by the
  harness's new `{serve}`: the fold's place, look and count, its line and
  links, Find, Reset, the tap keeping the fold and no ticks, the scene's
  opening on its rows with the drawer shut and no "Tap to update." line,
  Back at Scenes, a reload dropping what was kept; a planted page with the
  "keep" taken out fails it).
- **Places, and the gallery editor's drawer tree** (v1.39, L-519 part 2;
  Tony, 2026-11-09, 14:53: "The gallery tree as shown in the gallery
  editor now does not match what we see in the website. For example, I
  should be able to put the ED138 scene next to the ED138 body instead of
  the one scenes drawer."; 14:58: "can we put it next to more than one
  body"; 15:00: "B so I can decide what goes where"; that evening, of the
  Sun's shells and the belt's cloud: "Yes we can add them").
  A PLACE is any row the root's drawer lists, named by what the row is
  keyed by in the served data: a body's slug, a group's key, one of the
  Sun's shells by its served shell key ("heliopause", never its legend
  group "Sun: Heliopause"), the belt's cloud by its drawing's name
  ("main_belt"), tried in that order (`PictureFolds.rowKeyFor`). The page
  hands each Sun's shell row its shell key, read from the shell's traces
  (`shell_key` on the row, `shellKey` once served; the rotation axis, a
  frame element, has none and is no place). `drawer_row` is one place (a
  string) or several (a list of two or more), each read once
  (`placesOf`); a scene with none sits beside the Sun.
  IN THE ROOM the card is one record shown in a fold under each of its
  rows -- a Scenes fold for a scene (`sceneFoldFor`: the Sun's is
  `scenes`, another row's `scenes:<row key>`), the row's saved pictures
  for a picture -- and counted once, by the folds and by Find. Any row
  already asks for its folds (`drawerBuildRows`), so a shell's and a
  drawing's need nothing more of the page. Back returns to the fold the
  card was opened from (the fold id it keeps).
  PLANET FEATURES (method, Tony's ask of 2026-11-09, that the
  architecture take them: Mercury's sodium tail, the giant planets'
  magnetospheres and Hill spheres, the few visible at the Solar System's
  scale): once the root draws such a feature as a row, as it draws the
  Sun's shells, it is a place by its served shell key with nothing else
  to change. A feature drawn only in its planet's own room is a row of
  THAT room's drawer, which holds no folds yet: placing a card there is a
  later step, its place naming the room as well. Which features the root
  draws is each planet room's design talk.
  THE GALLERY EDITOR'S SOLAR SYSTEM DOOR lists the room's own drawer,
  read only from `data/objects_config.json`: the Sun first with "The
  Sun's shells" under it (in the config's order; on the website each sits
  at its distance among the rows, `placeShells`, which the editor does not
  work out a second time), then every group and body row in served order,
  a row under the group it names, a sub-group under its parent, an
  `"order": "a"` group with its drawing first and its bodies by
  semi-major axis from the served cache's newest elements; each card under
  every row it is placed beside, scenes first; "Not in the drawer" for
  the room cards; "Places the drawer does not list" for any place no row
  is. The Earth System and the Stars keep the hand-curated tree (method).
  A Solar System card's form shows "Places in the drawer" in place of its
  room: Add place... (a window with the same tree and a Find box) and
  Remove place; a twin's places follow; one place is written as a
  string, several as a list, none as no field, and a scene beside the
  Sun alone as no field; removing a picture's last place asks first, and a
  scene's last place leaves it beside the Sun. Save All names each change
  (`drawer_row` old -> new). Move up and down move a card among the cards
  at that place. The logic is `tools/drawer_places.py` (no window, by
  L-338).
  CHECKED by the gallery run's Drawer places row
  (`tools/test_drawer_places.py`, gates: worked cases for the tree, the
  order, the places and the writing; the real tree holding every served
  row once, in the order the website's own `orderGroups` gives, worked
  out by node; the Sun's shells the served shells the New Scene window
  knows; every real card's places rows the tree lists; the real file
  broken three ways first); the Picture folds row (section 7: places read
  once, a card once in each place and counted once, a shell named by its
  key and not its legend group, the belt's cloud, Back's fold; the real
  root's rows with the Sun's served shells; three more breaks, eleven in
  all; the page handing each shell row its key); and walked
  (`walk_solar_system_drawer.js` section 31: a scene beside Jupiter and
  the Heliopause, each fold right after its row and none under the Sun, a
  picture beside 3I/ATLAS and the belt's cloud, Find counting the scene
  once, Back keeping the Heliopause's fold; failing on a copy with the
  old `picture_folds.js`). And read once against the real page
  headlessly on 2026-11-09: the editor's tree and the page's rows agree,
  116 rows in the same order, and the Sun's shells but the rotation axis.
- **Links** (L-540, a reel on a Featured card; Tony, by voice,
  2026-11-21: "outside links should fit like saved scenes. Or saved
  pictures. ... they're like special links but they are connected to
  specific bodies"; a reel goes under the body of the encounter it
  shows, "the Earth encounter belongs under Earth"). A LINK CARD is a
  card whose live address is another website's, by the lobby's own test
  (index.html: it starts with http:// or https://), and is neither a
  scene nor an encounter (`PictureFolds.isLink`). With a place it sits in
  a fourth fold, Links, under each row it names (`linkFoldFor`:
  `links:<row key>`), after that row's Encounters and ahead of its Saved
  pictures (`foldsAt`), never among them, and counted once (`links`).
  With no place it is in no fold and the check lets it be: the lobby's
  Featured carries it, and it is the one Solar System card that needs no
  place. Its mark is an arrow leaving a box (`LINK_MARK`); open, one
  line, "Each link opens another website in a new tab."
  (`PictureFolds.WORDS.linksLine`), then each link's name with an arrow.
  A tap opens the card's own address in a new tab (`target` `_blank`,
  `rel` `noopener`) and calls no `ssPicOpen`: the room stays open in its
  own tab, so nothing is kept for Back and no ticks. FIND finds its
  title beside a body, as an encounter's, and counts it apart: "1 link
  matches", "1 body and 1 link match" (`searchHits`' `l`, the sixth
  argument of `WORDS.found`). Words for Tony's phone look: "Links" and
  the line. CHECKED by the Picture folds row (section 9: the fold's
  place and order, its count, a link never a picture, Find, the live
  address, a link with no place in no fold; the real-file print shows
  each Links fold; four more breaks, nineteen in all; the page's mark,
  words and new tab) and walked (`walk_solar_system_drawer.js` section
  41, on a copy of the metadata with the reel beside Earth: right after
  Earth's Encounters and ahead of its pictures, its name, mark and count,
  its line, the link opening its own address in a new tab, a tap keeping
  nothing, Find counting a link; failing on a planted page whose links
  lose `_blank`). THE EDITOR draws the same fold under each row
  (`DRAWER_FOLDS`, `drawer_places.fold_kind` and `is_link`) and marks the
  card "link". New Link Card... asks which row, from the drawer's rows as
  Add place... offers them, or "No row": with a row the card is saved in
  room `solar_system` beside it (`link_card.new_entry`'s place); with
  none, in Storage, as any new card. There is no links room. CHECKED by
  the Drawer places row (the four folds and their order, two more breaks)
  and the Link cards row (a link card's places are rows the drawer
  lists, in the Solar System room; a new card's place sets its room).

**ONE FRAMING RULE, Tony's ruling "A" of 2026-12-06, night** (L-558
Part 4, Build B, Dec 7, 2026; "i don't always remember our rules. the
simpler approach would be one rule, including the orbit"; and his "yes"
of 2026-12-07 to no ceiling). A ticked body is framed by its whole
drawn orbit or path, along its widest side, plus 20 percent, as the orrery
frames, in every room, the Solar System room included: the opening, a
tick, Home, Reset, Center on and Go To all measure it the same way.
`sunGroupRadius` measures a group whole, the widest coordinate of its
traces as plotted (`sunExtents`, a far line by its full served reach,
not the cut drawn); `sunGroupMargin` gives a shell around the middle its
own margin (`SHELL_FRAME_MARGIN`, 1.92 since Build 2, L-593;
`sunGroupWideShell`) and a body, or a shell around another body, the room's (`sunFrameMargin()`, the
Solar System room's `frameMargin: 1.2`); the farthest thing ticked,
compared as framed (`sunOutermostShown`), sets the frame; the fit
across the picture's narrow side (`viewFitR`, `viewTracePoints`) takes
every point of every trace, the direction arrows, the Sun line and the
axis lines left out. The room opens the same way: the farthest thing
drawn, each by its whole drawn shape times its margin, with no 1.2 AU
minimum; Mercury to Mars opens at about 1.98 AU (Mars's orbit reaches
1.65 AU on an axis), where the rule of 2026-10-02 opened at 1.96 (Mars
where it was, 1.63 AU). Go To no longer differs from a tick (L-479):
it frames the one body, a tick every body ticked, each by the same
measure, and Go To still opens the body's text box; one tap on the
picture closes it. A spacecraft's whole drawn path, flown and
predicted, counts, and a comet's open path. NO CEILING: ticking C/2025
K1-C, whose drawn orbit reaches 10,729 AU on an axis, frames about
12,875 AU, the planets a dot until the visitor zooms in. A zoom-out
tap never makes a view smaller, nor wider once it is past the buttons'
5,000 AU cap (`navFrameZoom`); zoom-in works from any frame, and Home
or Reset brings the frame back. A ticked body's orbit is no longer cut at
the box's edge. The count of ticked bodies outside the view is
unchanged (on the list button since L-578 push 6) (`ssOutsideUpdate`, a body where its marker is): in the
Solar System view it reads nothing after a tick and counts after a
zoom in; in a centred view it still counts the root's bodies ticked
far off (Saturn with Phoebe, Neptune with Nereid: Mercury to Mars, 4). Gone: the room's `frameOnPosition` switch and the measure it
read, a body's distance now (Tony's ruling of 2026-10-02, "B but with
a buffer of 20%"). CHECKED by the drawer walk (`radius` is now the
body's whole drawn group at 20 percent, its direction arrow left out;
12b holds a tick on Pluto to Go To's frame and wider than Pluto where
it is now; 19 ticks C/2025 K1-C past the cap; 19 of 400 checks failed
on a page with the old measure planted back), and by the drawer smoke
test, which fails on a page still carrying `frameOnPosition` outside
its comments. The lobby card's picture tool,
`tools/headless/draw_room_still.py`, frames by the same rule; its strip
is cut round Mars's orbit, so the picture is as it was.

## A room's drawer lists its shells where each begins
v1.19, L-460. Tony's ruling of 2026-10-20: in every room each shell
takes its place in the drawer at the distance where it begins,
"basically when we reach that shell's distance, that is its place in
the order." And on 2026-10-21, looking at the list: "the order goes by
the distance of the nearest part of the feature. if the visualization
is displayed according to the sourced distance data, then they are
correct. this is not a visual judgement."

So the order is READ, never typed. `gallery/drawer_order.js`
(`DrawerOrder.plan`) reads it from the room's served rows when the page
opens, before anything is cut to the view, and `buildSunDrawer` lists
the legend groups in that order. A new shell takes its place with
nothing else to change. The Solar System room is not ordered here: its
rows are bodies, served outward from the Sun (the section above), and
the page never calls the file for it.

WHERE A SHELL BEGINS is the first of these its served row has, each
the nearest part of the feature as it is drawn:
1. `inner_radius`, the row's own inner edge (the Hills cloud, the
   clumps, the tide, Earth's exosphere);
2. `drawing.dots`, a stored drawing: its nearest dot as drawn (the
   corona, the zodiacal dust cloud, Earth's radiation belts);
3. `standoff`, a surface fitted to the solar wind, at its nose (the
   magnetopause, the bow shock);
4. `drawn_radius`, a shell drawn at a distance other than the one it
   reports, where it is drawn (the Roche limit: drawn at its formula's
   full answer, 3.45 solar radii, where its row reports 3);
5. `radius`, a sphere or a ring;
6. `range.low`, a band at its near end;
7. a shape in `FRAME_SHAPES` (the galactic plane): a reference across
   the frame, not a region, so it has no distance and keeps its place;
8. otherwise the nearest point the page drew.
Lengths are compared in AU, converted as the renderers convert them:
km by the served KM_PER_AU, solar and Earth radii by the body radius
the shell's own group serves.

`drawn_radius` is read only on a row that also reports a `radius`
(L-460, 2026-10-22): Earth's magnetotail carries `drawn_radius` for its
WIDTH about its axis, 30 Earth radii, and reports no `radius`, so it
is placed by the nearest point drawn, where it begins at 30.6.

A ROW OPENS ITS OWN WORDS (L-468, 2026-10-22). Naming a row opens the
info cross of the row's OWN feature, not the first cross the group
holds. `GalleryFeatures.labelTraceIndex(traces, indices)` makes the pick and
`sunLabelMarker` in `interactive.html` asks it; the gallery run's
"Label words" check (`documentation/smoke_label_words.js`) holds every
shell row in both rooms to it, with a planted fault. Tony's phone look
of 2026-10-21 found the corona's row opening the belt's old words.
ONE ROW, ONE THING (v1.28, L-497, 6b; Tony, 2026-10-27, "Yes"). No
member in either room is served `drawn_with` another now: the streamer
belt, which was, has its own row again, directly under the corona's,
with its own cross, hover and Go To box, placed by its own nearest edge
(`range.low`, HELMET_CUSP_LOW_RADII, 2 solar radii), with no typed
order. The corona's hover points at the belt's row in one sentence.
This reverses Tony's ruling of 2026-10-04 (one name, one checkbox).
The renderers still honour `drawn_with` if a member serves it -- its
traces join the host's row and yield to the host's cross -- but the
Label words check now fails on a shell row holding more than one info
cross and on a Sun room with no row of the belt's own; its self-test
plants the old join on a copy of the config.
A STORED DRAWING'S CROSS STANDS CLEAR (v1.29, L-502; Tony, 2026-10-27:
"can we move the hover crosses away from the most dense areas where
they get lost in the glare?"). In the Sun room every stored drawing's
info cross -- the corona, the dust cloud, the Hills cloud, the outer
Oort cloud, the galactic tide -- stands at least 15 degrees off every
axis line through the Sun, and no two within 10 degrees of each other
in direction (`AXIS_CLEAR_DEG`, `APART_DEG`). The Label words check
holds it, prints each one's place, and is first shown red with the
Hills cloud's angle taken off a copy of the config. The angle is served
on the drawing, `drawing.info_polar_deg`, picked where the drawing's
own dots are sparse, its reason in the node's `_declared`: the Hills
cloud 45, the outer Oort cloud 225 and the galactic tide 135 degrees
from the ecliptic's north pole, each at its outer edge.

TIES AND PLACES:
- A drawing whose nearest dot lies at or under its body's surface
  begins AT the surface, and sorts after every shell drawn at the
  surface or inside it.
- Two shells that begin at the same distance keep their present order
  (the config's).
- A row that is not a shell -- the axis, the Sun direction, the
  terminator, a frame shape -- keeps its place in the list, and the
  shells fill the other places in order. Since v1.33 the centre's fixed
  row goes first, and since v1.34 its children (the Moon) are placed by
  distance among the shells, where each one's orbit as drawn comes
  nearest (One drawer for every centre).
- A shell whose distance cannot be read keeps its place and is named in
  the room's notes. It is never guessed.

THE ORDER IS ONLY AS RIGHT AS THE DRAWING. Tony's rule makes the
drawing the measure, so a drawing that starts where no row says puts
its row in the wrong place, and no order check can see it. The corona
was the case: its dots began at the Sun's surface, under the
chromosphere, so the drawer listed the corona first. The paper its dots
follow puts the base of the corona 3,000 km above the surface (Mann et
al. 2023); the drawing was moved there, and the drawer now lists the
chromosphere first. So the order rests on the gallery run's Drawn ends
check, which holds every drawing's ends to its rows
(provenance-discipline, What a Visitor Reads, principle 4).

THE CHECKS. The gallery run's "Drawer order" row
(`documentation/smoke_drawer_order.js`) builds the Sun and Earth rooms
with the real renderers and holds the page's order to one it works out
from the same rows by its own arithmetic, each stored drawing's nearest
dot read from its file; first it moves the Roche limit's edge and
breaks its own file, and must go red on both. It prints both rooms'
order every run. `tools/headless/walk_drawer_order.js` boots the real
page and compares the drawer's rows, with the same planted fault
(Claude-only, the headless recipe below). The order as first shipped:
gallery `documentation/DRAWER_ORDER_L460_20261021.md`.

## The Earth room's Sun line

THE EARTH ROOM'S SUN LINE (since v1.40 the Earth room is obsolete, and
the root's fold of Earth does not draw the line: it stood for a Sun the
room could not draw, and the root draws the Sun at its true place, the
day-night line showing which side faces it -- method, the brief's.
EXCEPT IN THE EARTH ROOM, L-578: on `?exhibit=earth` (`ROOM_VIEWS_ON`)
Earth's fold draws the line again, in all three views, Tony reversing his
Nov 10 "leave it out" for the pilot on Dec 9, and the pilot becoming the
Earth room on Dec 11 (his "connect the three views to the earth room",
Dec 10). EVERYWHERE SINCE BUILD 3 (L-558 and L-593, Tony's ruling 4 of
Dec 18 on its Part 1): Earth's fold keeps the line in every room, its
row, "Earth: Sun Direction", unticked until a view or Center on ticks
it; until then Centre on Earth from the Solar System view drew none.
`ssFoldTraces` keeps the `sun_line` groups; `ssFoldBuild` registers
the line in `sunLineTraces` whenever it builds Earth's fold; the line counts only its own fold's shells
and the Moon (`sunLineCounts`, by `meta.child_of`), starts where it is
drawn (its first point), and moves with the view's middle like the rest
of the fold (`viewOwnedElsewhere` passes over a line that carries
`child_of`). The day-night line's words name a Sun line, which the Earth
room draws.)
FOLLOWS THE TICKS (v1.34, L-515; Tony's phone
look of 2026-11-07: "Make it reach about 10 percent past the farthest
orbit or shell currently drawn. It should grow and shrink as rows are
ticked and unticked."). The line and its cross carry `meta.sun_line`
(the unit direction, the centre, the crust) from `earth_geometry.js`;
the page draws it 1.1 times the farthest served shell or orbit drawn
(a trace with a shell key, or the Moon's), measured as the frame
measures (`sunLinePlan`, `sunLineFit`), at boot, after every tick and
on Reset; a text box open on its cross moves with it; with nothing else
drawn it reaches past the crust. It sets no frame and is never the row
the handle names (`sunOutermostShown` passes over it). Its cross sits
on the view's edge when the Sun lies along a grid axis, at an equinox
or a solstice: recorded on L-515, not chased.
IN THE EARTH ROOM'S WORLD VIEW (L-578, Tony's phone look of Dec 9:
"extend beyond the Moon's orbit and not just beyond it"; his choice of
Dec 10 between previews at 1.3 and 1.5): in the room's opening view the
line reaches 1.3 times the farthest drawn (`SUN_LINE_PAST_WORLD`,
`sunLinePast`, `roomViewIsOpening`), and the opening frames its cross
(`roomViewLineR`: the line's length plus the room's 20 percent, fitted
on the phone by `viewFitPoints`), the one place the line sets a frame.
Measured on Dec 10: inside the Moon's frame the cross was cut at the
picture's edge from 1.15, the Sun lying almost flat across the screen.
Measured and Everything, judged right on Dec 9, keep 1.1 and their own
frames; so does a shared Earth scene opened with no view pressed.
CENTER ON EARTH outside the guide (Build 3, Tony's ruling 2 of Dec 18:
"Center on Earth's Sun line reaches 1.3 times the farthest thing drawn,
and the frame holds its cross") ticks Earth's World rows and sets
`ssCentreWorld` to Earth while Earth is the middle, so `sunLineWorld()`
is true: the line is fitted at 1.3 (`sunLinePast`) and Center on frames
the larger of `roomViewFrameR` and `roomViewLineR`. A fold's line is
fitted only while its body is the middle (`sunLineFit`, by the line's
`meta.child_of`): the extents it measures are from the middle, and with
Mars there they had stretched it to about 1 AU; elsewhere it keeps its
length. Measured in Chrome at 375 x 812, Dec 18: Center on Earth from
Explore, the line 0.00351 AU, 1.3 times the Moon's reach, the frame
0.00435 AU; Center on Mars after it, the line kept at 0.00351.

## A room's three views

A ROOM'S THREE VIEWS (L-578; Tony's rulings of Dec 9, 2026 on the brief
BRIEF_L578_earth_views_pilot_20261209.md and the orrery's design record
DESIGN_L578_rooms_in_the_tree_20261208.md, "A room's three views").
EARTH'S, ON EVERY `?exhibit=earth`: a pilot behind `?views=pilot` from
Dec 9, passed on Tony's phone Dec 10 ("looks right"), the Earth room for
every visitor from Dec 11 by his ruling of Dec 10 (the lobby brief's
amendment B). The old `views=pilot` changes nothing. THE SUN'S, ON EVERY
`?exhibit=sun`, from Dec 11 (the lobby build's second push; Tony's
rulings of Dec 11, 10:10 to 10:29, and his approval of the survey,
`documentation/SURVEY_L578_sun_views_20261211.md` in the orrery): what
we can see of the Sun, what we can measure, what we infer of its own
structure. `ROOM_VIEWS_BODY` ("earth" or "sun", `RoomViews.bodyOf`) names
the room and `ROOM_VIEWS_ON` is either; what is Earth's alone (its Sun
line) reads the body. An encounter's address, Centre on Earth and Centre
on the Sun from the Solar System view never open the views; since
Build 3 a planet's front-page line opens its own (A planet's three
views, below), and Center on never shows the buttons.
- SERVED STEPS. The room's `views` block in `data/objects_config.json`,
  after its arrival block, written by `store_writer.add_views`; each
  step's `label`, `drawn`, `guides`, `moon`, `grid` and `box` are on the
  allow list, and the block's `_declared` is restated only by
  `store_writer.restate_views` (Earth's, Dec 11, from the pilot's "only
  behind ?views=pilot"). EARTH: World draws the crust, the day-night line
  and the Sun line and the Moon, the grid; Measured the measured shells
  (crust out to the belts and the magnetotail), the same guides, the
  grid; Everything every shell and guide. THE SUN: World the photosphere
  and the chromosphere, no guide, the grid; Measured adds the corona, the
  Alfven surface and its usual range, the streamer belt, the termination
  shock and the heliopause, the rotation axis (`sun-rotation-axis`, the
  Sun's one guide), the grid; Everything adds the core, the radiative
  zone, the Roche limit, the zodiacal dust, the Oort cloud's three shapes,
  the galactic plane and the gravitational sphere. The Oort cloud and the
  dust leave the Sun's fold on its second pass (Tony, Dec 11; L-558). A
  shell is named by its served key, a guide by the key a shared link
  gives its row (`SceneAddress.rowKey`). Each step sits inside the next.
  THE GRID IS ON IN ALL THREE VIEWS OF BOTH ROOMS since Dec 17 (L-593
  item 5, Tony: "the World view should have the grid. This is the most
  glaring change."): World's `grid` set true through the writer's allow
  list and each block's `_declared` restated with `GRID_IN_WORLD`
  (`store_writer.py`); served on the push alone, as the page reads the
  block from `data/objects_config.json` and the cache carries no grid.
  Until then World drew none.
- THE LOGIC with no browser is `gallery/room_views.js` (`RoomViews`:
  `bodyOf`, `shown`, `read`, `stepOf`, `draws`, `boxText`), by L-338.
- THE CONTROL, `#room-views`, three buttons with the served labels,
  centred on the bottom row, right above the drawer button, hidden with
  the drawer open. Since L-578 push 5 (R6, Tony's option A of Dec 12,
  11:05) the bar and the HUD row swapped: while the bar is mounted
  (`body.room-views-on`, set by `roomViewsMount`) the HUD row, the triad
  when shown and the spacing chip, sits above the bar (104 px up, the
  bar's 44 px and a 4 px gap over the bar's 56 px), and the frame note
  with it (184 px). Since L-578 push 6 (Tony's phone look of push 5: the
  bar overlapped what sat on its left) the bar stands 56 px up, not 48,
  9 px clear of the list button on a phone; the guide walk measures it
  in Chrome at 320 to 375 px wide in the Earth and Sun rooms' three
  views, at least 8 px apart, the bar planted back at 48 px caught at
  1 px. A room with no views keeps the bar out of the page
  (`body.sun-exhibit .room-views[hidden]`), where from Dec 11 to push 6
  an empty 8 px box stood at the bottom's centre. A Mode 5 knob: Tony judges it on his phone;
  shrinking the triad into a corner (option C) only on his word. The room opens
  on the first step (`roomViewsOpen`, after boot's Centre on Earth; on
  `?exhibit=sun` at the end of `ssFoldsAtOpening`, the room having ticked
  no body, `ownOpening`, and taken no kept ticks), framed by the room's
  one rule, the farthest thing the step draws plus 20 percent, a shell
  around the middle at its own margin, 1.92 since Build 2
  (`roomViewFrameR`, each row's `sunGroupMargin`, the upright phone's fit
  at the shell's margin where a shell is the farthest; Tony, Dec 17,
  20:34, "Yes"): each shell by
  its whole drawn shape, and the Moon's whole orbit when the step draws
  the Moon (Dec 10, Tony's phone look of Dec 9: World had framed the crust
  alone, the Moon's orbit was stowed outside the view, and "1 ticked body
  is outside this view" showed), then the Sun line's cross in World (the
  Sun line section). A guide sets no frame. A view's opening and its
  Reset were at 20 percent in both rooms from Tony's decision D of Dec 11
  ("my ruling of Dec 9 and 10") to Build 2; since then a shell around the
  middle sets them at its own margin, as it sets a tick or Go To on it
  (`SHELL_FRAME_MARGIN`; Tony's "+20% framing" of Dec 17, L-578, and "I
  think one tick out works.", L-593). Measured Dec 17 in Chrome at 1440 x
  900: the Sun's World at +/-0.008956 AU, 1.92 times the chromosphere
  (the numbers by view in the fit section above). Measured on Dec 10, phone upright: World's half-range
  1.74 times the Moon's orbit's far reach. The card seen over the room in
  the Dec 9 browser look was the i note (L-494), shown once on any first
  visit where the guide does not run, not the guide, which runs only in
  the Solar System room; it stays in the Earth room, as a real first
  visitor sees it (Tony, Dec 10). A step (`roomViewSet`) unticks or ticks Earth's
  fold rows and the Moon, never removing a row (a body folded under Earth
  that is not the Moon is the visitor's); restyles; fits the Sun line;
  shows or hides the grid, the coloured axis lines and their ticks, and
  the HUD (`roomViewGrid`, body class `room-view-bare`; a step that keeps
  the grid as shown draws nothing again, L-593); closes an open
  box; and writes the address. THE CAMERA AND THE ZOOM ARE KEPT (Tony:
  "I'll judge the framing on my phone"). The rows a step decides are the
  room's own (`roomViewRows`, `roomViewOwnTrace`): Earth's fold and the
  Moon; the Sun's shell rows and its axis, under no body. Reset
  (`roomViewReset`) unticks every row the room did not open on (a body, a
  planet's shell, a fold's child the visitor ticked; L-482's rule, Dec 11,
  after the shell Reset walk found them kept), closes the drawer, puts
  the room's body at the middle again (Centre on Earth; the Sun by
  `viewShiftTo`) and frames the first step's opening, World pressed,
  whichever view was pressed or none, the three buttons back if they had
  left (L-593 item 10, Tony's rulings of Dec 17; until then the step
  pressed). Reset notes the frame again for Home (`ssStartFrameNote`).
- A PRESS OPENS THE WORDS (L-597, Tony's rulings 1 to 3 of Dec 18; the
  guide's Earth included, Dec 19). A press on World, Measured or
  Everything, World included though already pressed, ends by opening the
  surface's box in that view's words (`roomViewSurfaceShow`, after the
  step is shown): the row whose shell is the World step's first `drawn`
  key -- the photosphere in the Sun's room, the crust for Earth, Mercury,
  Venus and Mars, the 1 bar level for the four giants -- opened as a tap
  on its name opens it (`sunLabelShow`), cut by `roomViewBoxText`. The
  opening, a line's World and Reset run `roomViewSet` with `opening` true
  and open nothing. One tap on the picture closes the box, as any box.
  On a planet's line and in Earth's room that box is titled with the
  planet's name (next).
- A PLANET'S LINE SPEAKS FOR THE PLANET (L-610; Tony's ruling B of Dec 24,
  2026, all the planets: "so basically this is a special view with a
  unique text box set and i panel."; Earth's room too, "Earth as you
  showed it: yes."). While a planet is in the middle with its three
  buttons up, `roomViewLineSurface` gives its own row its surface's row.
  THE BOX a button opens (`sunLabelBy` "view") has the planet's name for
  its title, "Mars", its words the surface's in that view as they were
  (`sunLabelRefresh`). THE I PANEL (`renderSunInfo`), the same before any
  press and after each: the planet's name and its own text; the surface's
  three parts whole (`sunSurfaceParts`); the links of both; the sources of
  both, none twice; the surface's radius line. A press brings the panel
  back to the planet after Go To or a name took it elsewhere
  (`roomViewSet`), and a shared link's panel holds the same, its buttons
  up with none pressed (`ssFoldsAtOpening`). Go To the surface, or a tap
  on the globe, gives the surface's own box and panel, "Mars: Crust". With
  the buttons gone the planet's row is its own again. Not for the Sun's
  room, which was not asked about, nor the Pluto system, whose own row
  holds its three parts.
  In Earth's and the Sun's rooms the surface's box shows its view's own
  part (L-588); every other row's there grows (next).
- THE BUTTONS LEAVE ON A NEW TICK (L-597; Tony, Dec 19, 10:53: "The
  buttons have done their job, introduce the visitor to the list."; 11:00,
  Reset brings them back with World pressed). A tick or an untick by the
  visitor, of any row, a row the view drew included, takes the three
  buttons away as a move of the middle does (`roomViewsTickLeave`, then
  `roomViewsLeave`): the tick box (`ssTick`), a group's Reset
  (`ssGroupReset`) and Go To on a row not ticked (`ssGoHere`), which on
  most rows takes the buttons and is not a change (below). A view's own
  ticks (`roomViewSet`), the opening, Reset, Center on and a shared link
  tick by other paths, and opening the list ticks nothing, so none of
  them counts. A body Center on brought the same (`roomViewsGuest`). SINCE
  DEC 19, NIGHT (L-597; Tony's "Go ahead as you proposed": "a tick closing
  the view's box"): the box a view opened closes with the buttons
  (`sunLabelClose`, in `roomViewsTickLeave`), so a box opened after it, by
  Go To or a tap, shows the row's own words; and the tick counts as the
  visitor's change (`roomViewsChanged`), until Reset. GO TO IS NOT A
  CHANGE, SINCE DEC 22, NIGHT (L-607; Tony's "b" and, for which rows,
  "B", "anything that isn't a moon or a shell"): it ticks its row, the
  buttons go and the box closes, and `roomViewsChanged` stays as it was
  (`ssGoToIsLooking`, handed to `roomViewsTickLeave`). Counted still: a row
  under a body, which a press on that body's view could untick -- a moon,
  a planet's shell, an Earth-Moon Lagrange point, Pluto and Charon -- and
  the Sun's shells.
- THE STARTING BODY, AND THE BUTTONS LEAVE WITH IT (L-593 items 1, 8
  and 9; Tony's rulings of Dec 17, 2026, the brief
  COORD_L593_five_controls_build_brief_20261217.md (the orrery) and his rulings 2 to
  4 on its Part 1: "The 3 views are an entry point only not a menu.").
  THE STARTING BODY is the body the page started on, read from its address
  once the room has opened (`ssStartMark`, at boot, after `ssSceneMark`;
  `ssStartKey`): Earth on `?exhibit=earth`; on a front-page line's scene
  centred on a body, that body (the seven planets' lines, the Pluto
  system's barycenter); else the Sun (the Sun's line, a group's scene --
  the belts, the comets, the spacecraft -- Explore, Everything, Show me
  around, the plain address). `ssStartFrameR` is the frame the line
  opened on, noted again after Reset. THE BUTTONS LEAVE when the middle
  leaves the starting body by any control -- Center on, Go To, Home,
  the trail -- one mechanism in `viewShiftTo` (`roomViewsLeaving`,
  `roomViewsLeave`): the bar gone, `room-views-on` off, every box whole,
  nothing ticked changed; they do not come back when the middle returns
  (`roomViewsGone`), only on Reset, World pressed, or a new entry. The
  guide's Earth (L-578 push 7) leaves by the same rule, its steps let go
  as before. HOME (`navHomeButton`), in a line with its own starting body
  (`ssStartHomes`: Earth's, the seven planets', the Pluto system's), goes
  to that body at the frame the line opened on (`ssHomeAtStart`; not the
  frame of every ticked body, Tony's ruling 3), the opening camera, the
  list closed, nothing ticked changed, the buttons not back; elsewhere
  Home is as before (`navHome`), and Center on the Sun, the trail's
  "Solar system" and the guide still go to the Sun. Measured in Chrome
  Dec 17: Earth's room, Center on Mercury, then Home, centred on Earth at
  0.004372 AU, the opening's (1.481 at the Sun before); Mars's line, Earth
  ticked, Home, Mars at 0.0002286 (2.266 at the Sun before); the belt's
  line, Home, the Sun as before.
- A SHARED SCENE (`?exhibit=earth&show=...` or `?exhibit=sun&show=...`,
  Dec 11) keeps its rows: `roomViewsOpen(linkRows)` mounts the control
  with no step pressed (`roomViewKey` null), so boxes are whole and the
  Sun line keeps 1.1, until the visitor picks a view; Reset then opens
  World. A Sun link naming the axis (`show=photosphere,sun-rotation-axis`)
  opens with exactly those rows and no "no longer shows" note, and its
  address reads back the same (the scene-address walk, step 10).
- THE BOX AT THREE DEPTHS (option A). Each of Earth's shell boxes carries
  `meta.box_cut` (`markBox`, `feature_renderers.js`): where it may be cut
  after its name and description, and after the lines that print its
  numbers. `sunLabelRefresh` prints `roomViewBoxText(m)`: the marker's
  own text, cut to the step's `box` for a feature of the room's own
  (`roomViewOwnTrace`). World shows the name and the description;
  Measured adds the figures; Everything the box whole. A guide's box, the
  Moon's, every box with no step pressed and every box outside the two
  rooms are whole. The Sun's (Dec 11): the Hills cloud, the outer Oort
  cloud and the galactic tide cut after their distance line; the
  streamer belt's figures cut is the box whole, its figures and notes
  interleaved; the corona, the zodiacal dust, the Alfven surface's usual
  range and the galactic plane are whole at every depth, the first three
  printing their numbers inside their description's sentences and the
  plane none (Tony's decision E). A SURFACE DOES NOT GROW (L-588, Dec 23,
  2026; Tony's "A" of Dec 17): Earth's crust and the Sun's photosphere
  carry a surface's parts, so `RoomViews.boxText` reads the step's three
  depths as what we see, what we measure and what we infer (`depthOf`),
  as a planet's surface's. The code asks whether the row carries those
  parts, never which body it is.
- CHECKS. `smoke_arrival.js`'s views section, for both rooms (every name
  against the real scene, the nesting, the cuts, the views read on every
  Earth or Sun room address and no other, a shared scene kept, the
  opening's margin by row, planted breaks for each room, the Sun's a
  misspelt key); `walk_line_scenes.js`'s L-593 cases (the starting body
  of six addresses; the bar gone on Center on in both rooms and not back
  on Center on Earth, nothing ticked changed; Reset World in both rooms
  after Everything and after the bar left; Home in Earth's, Jupiter's and
  the Pluto system's lines to the starting body at the opening frame, the
  belt's to the Sun; World's grid in both rooms; the shell's 1.92 around
  the middle only; the count's own oval), each rule broken once on a
  planted page, the grid on a planted config; `walk_scene_address.js` steps 7 and 10;
  `walk_solar_system_drawer.js` sections 27 and 34, and since L-597
  section 49 (the buttons on a press and the list opened, gone on a
  tick, an untick of a view's row, Go To ticking a row and a group's
  Reset, back with World on Reset, in Earth's room, Mars's line and the
  Sun's room; each of the three doors planted out); `walk_line_scenes.js`'s
  press case (L-597: on the nine lines no box on arrival, each press and
  World again opening the surface's box in its view's words, a tap
  closing it, Reset opening none; three planted pages);
  `walk_shell_reset.js`, both rooms;
  `smoke_hover_budget.js` (the box goes through `roomViewBoxText`, the
  marker's own text outside the Earth room);
  `test_store_writer.py` checks 13 and 14 (`add_views`, the allow list,
  the refusals; `restate_views`; on the real file, the Sun's block
  rebuilt byte for byte and a Sun step naming Earth's crust refused).

## A planet's three views

A PLANET'S THREE VIEWS (L-558 and L-593, Build 3, Dec 18, 2026; the
orrery's brief `documentation/COORD_L558_build3_planet_views_brief_20261218.md`
and Tony's rulings 1 to 6 of Dec 18 on its Part 1; his rulings of Dec 18,
14:41, 14:43 and 15:09 on Center on). Mercury, Venus, Mars, Jupiter,
Saturn, Uranus and Neptune each serve a `views` block, and the room's
own machinery shows it: no second mechanism.
- SERVED STEPS, by `store_writer.add_views` with `PLANET_VIEWS_DECLARED`.
  World draws the surface (`crust` or `one_bar_level`), the rings by
  their own keys (Jupiter's halo, main, Amalthea and Thebe gossamer;
  Saturn's D to E rings) and the moons the scenes of Dec 12 named, now
  the step's `children` (Mars two, Jupiter eight, Saturn Pan to Titan,
  Uranus seven, Neptune Despina to Triton; Mercury and Venus none);
  Mercury draws its sodium tail too (`sodium_tail`), and in Everything its
  Hill sphere, as Earth's Everything does (L-529, Dec 26, 2026);
  Measured the same, Jupiter adding its radiation belts
  (`radiation_belts`, the key `renderBelts` stamps); Everything as
  Measured. The grid in all three; no guides; `moon` false. A step's
  `children` is on the writer's allow list, each a body that circles the
  planet (`child_slugs`); a step may name a ring or the belts
  (`view_keys`), an arrival block still may not.
- THE ONE STORE (ruling 5). The World step is what the planet opens on:
  its line's scene names its centre alone (the targeted edit of the
  rooms section, by `parse_with_spans`; the scenes' `_declared` says
  so) and its arrival block names no rows. `sceneLineApply` reads World
  for a scene centred on a body with views (`roomViewsWorld`,
  `RoomViews.worldKeys`: the body, `<body>.<shell>` for each shell, the
  guides, the children) and sets `roomViewsLineBody`; a scene that
  still names rows is warned about in the console and not read. The
  Arrival check fails a scene or an opening that names rows.
- THE LINE OPENS ON WORLD. `roomViewsBody()` and `roomViewsOnNow()`
  count the line's body, so the room's own functions do the rest:
  `roomViewsOpen` at the end of `ssFoldsAtOpening`, World pressed and
  framed by `roomViewFrameR` (each shell by its whole shape, each moon the
  step draws by its whole orbit, `roomViewSet`); the buttons leave when
  the middle leaves the planet and come back on Reset
  (`roomViewReset` runs the line's own `ssReset`, then World). The rows
  a step decides are the planet's fold (`roomViewRows`); a body folded
  under a planet is one of its moons, ticked by the step's `children`
  (`RoomViews.draws`; under Earth only the Moon). One reader of the
  served views, `roomViewsOf`, for the rooms, the lines and Center on.
- A SHARED LINK from a planet's view works as Earth's (ruling 6): its
  `show=` rows kept, the buttons mounted with no view pressed
  (`ssScene.linkRows`, read before the scene fills `show` in).
- THE BOX BY THE VIEW (Tony's "A" of Dec 17, 11:10). World shows the
  surface's box as built (`see`: the name, what we see, the radius
  line); Measured its name and what we measure; Everything its name and
  what we infer (`measure`, `infer`), each a whole box of its own built
  by the renderer from the filled words (`meta.box_parts`,
  `feature_renderers.js`) and picked by `RoomViews.boxText`. A moon's or a
  ring's box is whole in every view. Lines at 70 characters and on the
  phone at 34 (the Hover budget prints them): Jupiter's Measured 16 and
  35, Venus's Everything 16 and 36, the two tallest on a phone; the
  ceiling of 17 holds.
- THE NEW CENTER ON (Tony's rulings of Dec 18, 14:41, 14:43 and 15:09;
  2 and 3 on Part 1). Center on a body that serves views, from anywhere
  but the guide's Earth and the Earth and Sun rooms' own body, ticks its
  World rows by the same store, the globe included, unticks nothing,
  shows no buttons, and frames as the line opens (`ssCentreOn`,
  `roomViewsWorld`; a shared link's centre keeps its own rows). Center
  on Earth so draws Earth's crust, Sun Direction, terminator and Moon,
  not its rotation axis (ruling 3), with the Sun line as the Earth
  room's World draws it (The Earth room's Sun line). That line widens
  the frame only while Earth is the middle (`sunLineAtMiddle`, L-606,
  Dec 22, 2026): it stays drawn after Earth, and until then the next
  planet, and its three views, kept Earth's width. Earth's Sun
  Direction row is in its fold everywhere, unticked (ruling 4).
- CENTER ON BRINGS THE BUTTONS, SINCE DEC 19, NIGHT (L-597; Tony's "Go
  ahead as you proposed": "Center on's rule, with the view last pressed
  kept"; his ruling 9, 22:05: "Drop it: the guide opens framed on the
  Moon's orbit, like any Center on Earth." and "the website should work as
  normal we are only adding a guide like a museum docent"). A visitor's
  Center on (the row's link, the trail's) a body that serves views, while
  the visitor has ticked or unticked nothing since the page opened or
  since Reset (`roomViewsChanged`; Go To on a planet, a comet or any row
  but a moon or a shell is not a change, L-607), brings that body's three buttons, its
  views working as on its own line (`roomViewsGuest`, `roomViewsBody`,
  `roomViewsSunOwn`), opened on the view the visitor last pressed where
  the body serves one of that key (`roomViewLast`, kept when the buttons
  leave, forgotten at Reset), else World; not where its buttons already
  show. Once the visitor has changed something it is as Build 3 built it
  above: the World rows, no buttons. The middle moved anywhere else lets
  the body's buttons go and puts back the room's own steps, kept for
  Reset (`roomViewsOwn`, `roomViewsLeave`, `roomViewReset`). The guide's
  Center on Earth is a visitor's like any other: its exception, which
  held the Moon back and framed the crust close up, is gone. Checked by
  `walk_solar_system_drawer.js` section 50 (Center on Earth, World;
  Measured's box; a name and Go To keeping the buttons; Center on Mars
  on Measured; a tick taking the buttons and the box; Center on Jupiter
  with none; Reset, then Saturn on World), five planted pages caught by
  name: no buttons, the last view forgotten, a tick not counted, the
  box left open, a name taking the buttons. And section 50b, Go To then
  Center on, by clicks: Saturn, Halley, Phoebe, Earth-Moon L1, a tick
  after Go To, and in the Sun's room Mars and the Streamer Belt; three
  planted pages: Go To counted as before Dec 22, a moon's not counted, a
  shell's not counted.
- THE PLUTO SYSTEM'S THREE VIEWS (L-596, Dec 22, 2026; the orrery's
  `documentation/COORD_L596_pluto_views_build_brief_20261222.md`; Tony's
  rulings of Dec 21, 17:02 and "Approved as worded.", and of Dec 22). It
  is a center of mass and has no surface, so its steps name no shell
  (`PLUTO_VIEWS_DECLARED`; `children` Pluto and Charon in all three) and
  the picture is the same in all three: the views change the words of the
  body's OWN box. The orrery's export gives this one body `measured_note`
  and `inferred_note`, copied by `tools/mirror_objects.py`; from them and
  the lines of the box as built the page makes three whole boxes
  (`bodyBoxParts`, into `meta.box_parts` with a `see`). World: the name
  and the description, a sentence to a bullet. Measured: the distance, the
  period, the orbit line and `measured_note`. Everything: `inferred_note`.
  `RoomViews.hasOwnParts` tells such a row by the parts it carries, not by
  which body it is: `boxText` gives its World box too, `shortOf` keeps
  its short numbers for the box of no view, `roomViewBoxDepth` gives the
  centred body's own row the view's depth, and `roomViewSurfaceShow`
  opens that row, World naming no shell. Every other body's own row stays
  whole. With no view pressed the box is as before L-596. The i panel
  holds every sentence of the three once (`sunInfoBoxLines`; until then
  the description printed twice). A WARNING DAY (Tony, Dec 22: "Build all
  four", to the table of Part 1; `OWN_PARTS_WARNED`): the warnings open
  every view, then World keeps the first two sentences, Measured the
  distance and `measured_note`, Everything its sentence; at 34 characters
  15, 14 and 12 lines, and 15, 18 and 4 on a plain day.
- CHECKS. `smoke_arrival.js`'s planet views section (each planet's
  steps, names, nesting, boxes and words; the one store; planted: Mars's
  scene naming rows, a ring Mercury does not serve, Titan under
  Jupiter; since L-596 the Pluto system, planted with a crust and with
  each of its two sentences dropped); `walk_line_scenes.js` (World's rows typed per planet, World
  pressed; the Build 3 cases line, link, centre, earth and direction,
  each broken once on a planted page; the runner's planted Nereid in
  Neptune's World; Jupiter's belts planted in its World; since L-596 the
  Pluto line in the press case, and the words case, its three boxes and
  its i panel held to the export to the letter, four planted pages);
  `walk_solar_system_drawer.js` sections 33 to 37c, 39b and 46 (Center
  on's World rows; section 46's plant, Mercury's World without its
  crust; 37d, Center on the Pluto system bringing its buttons, the other
  bodies' own rows whole in every view, two planted pages); `smoke_hover_budget.js` (the 14 Measured and Everything boxes
  under the ceiling; the box rule, a planet's line body set in one
  place); `test_store_writer.py` checks 15 and 16; `test_mirror_objects.py`
  (the two sentences, each dropped and refused).
- TIME (ruling 1: "The time is accepted for now"). Center on Jupiter,
  Saturn and Uranus in turn, each run a fresh Chrome window at 375 x 812
  with software drawing, Dec 18, quiet machine: before Build 3 (website
  47259cba) 1.34 to 1.74 s each; after it 2.07 to 2.34 s once warm, and
  2.08, 2.24 and 3.02 s on the first run. The same six Plotly updates run
  either way; the extra time is drawing the moons and rings World adds,
  the new code about 25 ms of it. Tony judges it on his phone.

## A centre gets its opening

A CENTRE GETS ITS OPENING (v1.40, L-515 step 2b, ruling 16). The writer's
`add_arrival(text, slug, drawn, moon)` gives a centre in the tree that has
no arrival block one (`_declared`, `drawn`, `moon`), inserted after its
`trace_policy` with the file's own separator; it refuses a body that is no
centre, one that has a block, and a `drawn` naming what it does not draw.
Jupiter's and Saturn's openings, the symbol alone (L-514 ruling 1's
pattern), were written so; once added, a block's `drawn` and `moon` are on
the allow list, and the exhibit store editor lists the centre as a room
(with no word rows and no ticks until its shells carry served names). A
rooms-section row's own words (`label`, `about`, `source_note`) are still
not the writer's: the Pluto row's "Pluto system" (ruling 19) was written as
one string replaced in place with the shared scanner (`parse_with_spans`),
the file read back whole and nothing else moved -- the targeted edit this
section's rule names for them. SOME OF A CENTRE'S CHILDREN (L-558,
Pluto's fold, Part 4, Dec 8, 2026; Tony's ruling 2 of Dec 7 and his "Yes"
of Dec 8 to a separate setting): `add_arrival` takes `children`, the
slugs folded under the centre that Centre on ticks, written after `moon`
only when given and refused when it names anything that is not one of
the centre's children (`child_slugs`); `moon` true still ticks them all.
It is not on the allow list, so the exhibit store editor does not show
it. The Pluto system's block was written so until L-596, when its World
view took over `children` and `store_writer.drop_arrival_children` took
them off (refused unless the first view names the same bodies);
its row's `about` was removed and its `source_note` changed by the same
targeted edit as its label. SINCE BUILD 3 (L-558 and L-593, Tony's
ruling 5 of Dec 18) a body that serves a views block opens under Center
on on its World step, the one store (A planet's three views, below), and
its arrival block names no rows: `drawn` none, `moon` false, no
`children`; the Arrival check fails one that does.

## A planet's surface

A PLANET'S SURFACE (L-558, the website's half of seven planets'
surfaces, Dec 16, 2026; the orrery's brief
`documentation/COORD_L558_surfaces_build_brief_20261213.md`, Half 2, as
rewritten that day). Mercury, Venus and Mars serve their crust, Jupiter,
Saturn, Uranus and Neptune their 1 bar level, the level a giant's radius
is measured to, each as a row a visitor ticks. Pluto's waits on L-587 (a
feature of a body drawn at another's place).

EARTH'S CRUST AND THE SUN'S PHOTOSPHERE are two more (L-588, Dec 23,
2026), served in their rooms' own groups, `earth_interior.crust` and
`sun_structures.photosphere` (`HELD` in `tools/surface_words.py`). Their
`radius` stays in the Earth's and the Sun's radii, and the kilometres
their words print are a member of their own (`mean_radius_km`,
`nominal_radius_km`). TWO COLORS ARE MEASURED, the photosphere's and the chromosphere's,
from the orrery's `MEASURED_COLORS`; the chromosphere serves its color's
source as `color_source`, printed after its figures' citations, and a
white `info_border`, a red outline being lost on its pinkish red. Their
info crosses stand 0.365 of the Sun's radius apart by the page's own
steps, so the orrery's 20 degree step is not served.

THE SOURCES, of all nine surfaces (Earth's and the Sun's since L-588, the
seven planets' since L-610, Dec 24, 2026), are the box's whole list, the
orrery's `box_sources()`: `source_items` on the surface, each a `text` and
a `url`, Earth's and the Sun's color's labelled "Color", every sentence's
source and not only a figure's. `withShellWords` prints that list and no
figure's citation again. `tools/surface_words.py` writes it; the record
holds ten lists, Pluto's waiting with its words.

THE SERVED GROUP. Each of the seven planets' objects in
`data/objects_config.json` carries `features.interior`, one of
`SHELL_SET_KEYS`: the surface under the orrery's key (`crust`, or
`one_bar_level` on the giants, from the orrery's `shell_configs.py`) and
`planet_radius`, both linked to the planet's radius row
(`MERCURY_RADIUS_KM`, `MARS_MEAN_RADIUS_KM`,
`JUPITER_EQUATORIAL_RADIUS_KM`, and so on). On the surface: its `name`
("Crust", "1 Bar Level"), its `radius` in km, one member for every other
figure its words print, each linked to its row and written by the mirror
(`tools/mirror_constants.py`: value, figures, uncertainty, `in`, the
citation), the orrery's `color` and `opacity`, its `info_border` where the
orrery sets one (the outline of the info cross: Mars's crust, white, since
Dec 22, 2026, L-594; carried and compared by `tools/surface_words.py`,
red where none is served), Earth's crust's
`n_points` and `marker_size`, and a `_declared` naming those as drawing
choices. Its words are three fields: `description`, what we see;
`measure`, what we measure, the radius sentence first; `about`, what we
infer; and its `info_url`, the research report's geology or atmosphere
page. Mercury and Venus gained an arrival block (`add_arrival`, `drawn`
none, `moon` false, as Mars's), which makes each a room: its row offers
"Center on". Since Build 3 each planet's World view draws its surface, so
its front-page line and Center on tick it (until then no scene drew a
surface and no opening ticked one); a shared link names one
`<planet>.<member>`, `jupiter.one_bar_level`. Its box in Measured is its
name and what we measure, in Everything its name and what we infer (A
planet's three views); opened by a view's button, its title is the
planet's name (A room's three views).

THE WORDS ARE THE ORRERY'S, CARRIED BY A TOOL. The orrery writes each
surface's three parts once, through `surface_box` in its
`planet_visualization_utilities.py`, every figure printed from a row
(`row_text`, and `give_or_take` for the row's stated uncertainty). No
export carries them yet (L-511), so `tools/surface_words.py` runs the
orrery's modules on Tony's computer, where both folders sit side by
side, with those functions swapped for markers: it learns which row each
figure is and how the orrery prints it, never reading a figure out of
prose. `--write` adds a missing group and writes the words through
`tools/store_writer.py`, where `measure` is one of `WORD_FIELDS`, each
figure named in braces; `--record` writes the record the night's check
reads, `documentation/fixture_surface_words_L558.json`, each planet's
sentences as the orrery prints them, the headings and the orrery's
commit; with no flag it compares the orrery's words now with the record.
THREE WAYS TO SAY A SERVED NUMBER (`servedForms`, in `withShellWords`):
`{key}` as every number prints, with a comma from 1,000; `{key_plain}`
without it, where the orrery's sentence prints it so: a
figure under 1,000, or one with exactly three decimals, Mars's three
equator radii, since "3,390.219" reads like three million (Tony, Dec 24,
2026, L-600);
`{key_unc}` the row's served uncertainty, the orrery's "give or take".
`withFilledWords` fills `measure` as it fills `about` and `note`, and
each number the words name brings its citation to the Sources list.

THE BOX AND THE I PANEL. The box is the surface's name, its description
and its radius line, as any sphere shell's (`renderShellSet`); no
`radius_note`. `stampLink` carries `measure` and, with it, the filled
description to the panel. `renderSunInfo` prints a row whose words carry
`measure` in three parts, "What we see", "What we measure" and "What we
infer", each heading (`.info-focus-part`) over its sentences, one to a
bullet (`sunSentenceList`), then the link and the sources. The headings
are `GalleryFeatures.SURFACE_PARTS`, the page's one copy, the orrery's
`SURFACE_BOX_HEADINGS` word for word. A row with no `measure` prints its
`about` as before.

CHECKED. The Surface walk (`tools/headless/walk_surface_sentences.js`,
through `tools/headless/run_walk.py surface`) Centers on each planet,
names its surface's row and reads the panel: the three headings, and
under each the bullets, equal to the record's sentences in number and to
the letter, a difference named by planet, heading and sentence; 195
today (Mercury 6+3+8, Venus 4+4+10, Mars 4+7+8, Jupiter 7+11+11, Saturn
9+9+8, Uranus 8+10+6, Neptune 8+11+4, Earth 3+8+7, the Sun 9+6+6). It
opens the seven planets' lines and Earth's room as a visitor does and
reads the box and the panel before any press, after each, after Go To and
after the press that follows it, two pages planted on Mars's line, each
caught by name (L-610). It holds each surface's list of sources too, line
by line, and for Earth's and the Sun's
the colors; and it opens their two rooms and reads every row's box in
each view: the surface's is its view's own part, each other's grows.
Planted there: a source taken away, and a crust whose box grows. Pluto's is named as waiting, and
fails if served while the record says it waits. Where the orrery is
beside the website the row first holds the orrery's words now to the
record (`orrery_words`); at night its line says the record stands
unchecked. Planted: the panel printing "What we infer" under "What we
measure", and in the walk a changed word in Mercury's served words. The
drawer walk's section 46 (`surfaces`): each row unticked on its planet's
scene and after Center on, drawn when ticked with the frame holding it,
the view kept on untick; planted, an opening that ticks Mercury's crust.
The Scene walk leaves a surface out of a planet's served features
(`surfaceAddrs`); planted, Jupiter's 1 Bar Level in Jupiter's scene. The
Hover budget measures the seven boxes and prints them, at the hover's
width and on the phone.

## Mercury's sodium tail and Hill sphere

Two rows under Mercury (L-529 (guided encounters), item 9a of the
orrery's COORD_L529_bepicolombo_build_brief_20261225.md;
Tony, Dec 17, 2026: "Mercury on its globe and the sodium tail when we
rewrite it."; built Dec 26).
- SERVED. `features.sodium_tail`, `features.hill_sphere` and
  `features.orientation` (the pole) on Mercury in
  `data/objects_config.json`. The sizes are linked rows
  (`tools/mirror_constants.py`). The name, the words and the sources are
  the orrery's `room_words`, from `data/objects_export.json`, written by
  `tools/mirror_objects.py` (`plan_words`) onto any shell the website
  serves under the same key: `words`, a box and a panel, each in three
  parts, and `source_items`. A shell told and not drawn here is named;
  words no longer exported are refused.
- THE TAIL, `renderSodiumTail` (shape `sodium_tail`): 1,500 dots out
  to `length`, 3.4 million km, on the side away from the Sun, by
  the orrery's rule for its width (`width` at `width_at`, no wider than
  `side`). `buildFeatureTraces` takes the Sun's direction as `sunDir`,
  and `ssFoldTracesOf` hands it over; without it the tail is not drawn.
  It opens from Mercury's middle and a dot inside the globe is left out
  (29 of them), so it begins around the night side with no edge. The dots
  are about evenly spaced for the first `even_radii`, 3 Mercury radii,
  then ever farther apart, so the globe's view and the whole tail's both
  show it. Until Dec 27 they started at the surface, 138 of them in one
  flat sheet, a wall from the side (Tony: "I thought it would be more
  gradual."). They are dimmed along the tail (`bright_near`,
  `bright_far`), not see-through: overlapping see-through dots washed
  out to white. All of that is the entry's `drawing` block, choices.
- THE HILL SPHERE: Earth's kind of sphere at its smallest size, 175,000
  km, and a dashed circle at its `largest`, 266,000 km, in the plane of
  Mercury's equator (`largestCircle`), on the same row.
- THE WORDS ARE PRINTED AS SERVED, nothing added, a radius line included
  (`wordsBox`). With no view pressed the box has all three parts, each
  under its heading, which `GalleryTextBox` leaves unbulleted; a view's
  box is its part alone (`box_parts`). The i panel prints the longer
  form bullet for bullet (`panel_parts`, `sunSurfaceParts`), then the
  sources by name.
- THE OPENING STAYS ON THE GLOBE, and the tail runs out of the picture. A
  shell served `sets_frame` false sets no frame beside anything else
  drawn (`sunGroupNoFrame`, `sunFramers`, read by `roomViewFrameR`,
  `viewCentreFrameR`, `viewShownGroups`, `sunOutermostShown` and
  `viewFoldFrameR`). So Mercury's line, its three views, Home, Reset and
  Center on are framed at two Mercury radii. Go To the tail, or ticking
  it, frames it whole. The list button counts the tail among the things
  outside the view, "1 outside", by the rule it follows everywhere.
- CHECKED. Drawn ends (`documentation/smoke_drawn_ends.js`): both rows'
  ends on their served rows, every dot away from the Sun, and no slice
  across the tail a tenth of a Mercury radius thick holding over 2% of
  its dots; planted, a tail half as long, one toward the Sun, its first
  shape with the sheet, a dashed circle at 220,000 km. The
  Scene walk's tail section: the frame on arrival, after Everything,
  Home, Reset and Center on, after Go To and a tick; planted, a tail that
  sets the frame, two ways, and one never framed. The Surface walk: both
  boxes in every view, both panels and their sources, to the letter;
  planted, one word. The drawer walk's section 47, which holds a panel to
  its box word for word, names these two and leaves them to it, since
  their short box is written apart from their panel. The Hover budget and the Box fit walk measure the
  boxes, the tallest 18 lines on the small phone.
  `tools/test_mirror_objects.py`: the words' copy, two mirrors planted.

## One text box

**One text box, for a tap and for Go To** (v1.28, L-497, 6a; Tony,
2026-10-27: "why not have one hover box for both methods?", then
"Confirmed"). Every room shows a feature's words in one box, the
page's, whether the visitor taps the feature, rests a mouse on it, or
names its row. Plotly's own box is switched off by `hovermode: false`
in `buildSunLayout`'s scene; read from plotly.js 2.35.2, gl3d/scene.js,
that gates only the box (`Fx.loneHover`), so `plotly_click` and the
hover events still fire. A tap is deferred out of the event (L-278) and
opens `sunLabelShow` with the marker's words, through `sunTapOpen`,
whether Plotly sent it as `plotly_click` or, for a finger, as
`plotly_hover` (L-523, 2026-11-11; Tony: "tapping on the phone is hit or
miss on small object dots"). Plotly 2.35.2 sends a pick as a click only
under 5 px from the finger (`src/plots/gl3d/scene.js`, line 459), and
a finger's pick reaches 22 px, so a thumb a little off a dot was sent
as a hover, which opened nothing. The 22 px reach is any finger's or
pen's, in either orientation (Tony's ruling of 2026-11-11, "Yes, any
finger"; until then a portrait phone's only, by the screen's shape):
`GalleryTapHover.widePick` decides from the last pointer's kind, and
`sunTapPicking` applies it at every press and after every plot; a
mouse's press puts back Plotly's own 10 px. `gallery/tap_hover.js`
(`GalleryTapHover`) decides: a finger's or a pen's hover opens the box
when its press was a tap by the page's own test (`isTap`: one finger,
at most `SUN_LABEL_TAP_PX` moved, lifted within `SUN_LABEL_TAP_MS`),
the picked trace carries words (`sunTraceCarriesWords`), the press is
not served yet (`sunClickServedTap`), and the hover comes within
`SUN_LABEL_TAP_MS` of the lift; a hover while the finger is still down
is kept (`sunPressHover`) and the lift decides (`atLift`); a mouse keeps
its own path. The last press is `sunPress`. Checked by the gallery run's
Tap hover row (`documentation/smoke_tap_hover.js`: 25 worked cases, the
page's wiring, the real file broken five ways first) and walked
(`tools/headless/walk_tap_hover.js`: a tap sent as a hover after the
lift and during the press, the hover re-sent, a drag, a pinch, a late
hover, a wordless trace, the mouse, a click, and the 22 px reach for a
finger on a landscape window; it failed three of its checks on the page
before the fix, and the last one before the ruling was built). In the Sun and Earth
rooms the camera still frames the shell, in the Solar System room it
moves nothing. The box is left-aligned, its border the feature's colour
at 2 px, and OPAQUE (v1.35; Tony, 2026-11-07, night: "fully opaque, so
the triad and axes don't show through the words"; it was 95 percent):
the axes drawn behind it no longer show. The triad and the ruler are
page chrome stacked above the plot, so no box colour can cover them;
while the open box covers either, the HUD row is hidden
(`sunHudBoxCheck`, every frame in `sunHudWatch`, since a scene box moves
with the camera; `GalleryTextBox.overlaps`; the class
`sun-box-over-hud`, by visibility, so nothing moves). The box is the
`annotation-text-g` Plotly draws in its info layer, page or scene
annotation alike (read from plotly.js 2.35.2); the site credit by the
ruler is passed over. The Hover budget check holds it: five overlap
cases, the page's wiring, and a copy of the file whose test always says
no. Its WORDS are decided by `gallery/text_box.js`
(`GalleryTextBox.bullets`), a file of its own by L-338, loaded by a
script tag and so on the live check's file list: a soft break becomes a space, the
first line is the title in bold, a line already opening with a bullet
stays, a line opening "=" carries on the line before it as one bullet,
every other line is cut into its sentences by the i panel's own cut
(`GallerySources.sentences`), one to a bullet, and empty lines go;
nothing else is added or dropped. The check is the gallery run's Hover
budget row (`documentation/smoke_hover_budget.js`): five worked cases
for the file, the page loading it and turning Plotly's box off, and a
copy of the file with its sentence cut taken out, which must fail; it
measures the phone's boxes bulleted. (The file's own header names a
`documentation/smoke_text_box.js` [not in the code, L-522], which does not exist at acbf206b.)

**Every box fits the small phone** (L-597, after Tony's phone look;
brief COORD_L597_look_fixes_brief_20261219.md (the orrery) and his
rulings of Dec 19, 20:59 to 23:18). "Yes the Small phone" (20:59): at
375 x 667 the band between the arrow buttons' foot (216 px) and the
views bar's top holds 21 lines (`SUN_LABEL_BAND_LINES`, measured in
Chrome on Dec 19). THE SHORT BOX ("A", 21:27): a box too tall for it
shows chosen whole sentences, numbered beside its words in the served
config (`box_short`, by depth; a belt's `box_shorts`, one per name;
written through `tools/store_writer.py`, a planet's surface's by
`tools/surface_words.py` from the orrery's `surface_box(..., short=)`).
The page's words are `sunLabelWords`: the view's cut
(`roomViewBoxText`, `roomViewBoxDepth`), bulleted, then
`RoomViews.shorten` keeps the title and the numbered sentences
(`RoomViews.shortOf`: a depth with no numbers falls back to the row's
own box where the text shown is whole; a moon's lines are numbered by
kind, `meta.box_numbering`, from `SolarSystemFigures` childBox). On
every screen, desktop too. The rows given one: the seven surfaces'
infer or measure boxes, Earth's crust's two of those and the
photosphere's see (L-588), the Sun's Rotation Axis and Galactic Tide, Earth's
Outer Radiation Belt, Magnetopause, Magnetotail, Bow Shock and Rotation
Axis and Equator (its numbers built in `gallery/earth_geometry.js`),
and Saturn's Pan, Prometheus and Pandora, with Europa on their pattern
(Dec 20). THE I PANEL keeps every sentence: it prints the whole box for
each row given a short box, shell or not (`sunInfoBoxLines`). THE BOX IN
THE BAND ("Go ahead as you proposed"): on a portrait phone the box's
middle is the band's middle (`sunLabelBandY`: the `.nav-cluster`
buttons' foot to the views bar's top, or the list button's with no bar;
the picture's middle where nothing can be measured), and a guide card
moves clear of it (`guideBoxRect`), not counted in the band. CHECKED by
the gallery run's Box fit walk (`tools/headless/walk_box_fit.js`, run by
`run_walk.py fit`): the nine lines (ten since L-596, the Pluto line with
them, on both scenes), with no view pressed and in each
view, every box of each line's own rows wrapped at 34 and held to 21
lines (812 boxes, Dec 20, the tallest the Sun's Corona at 21); the other
bodies' boxes over the band are printed by name, not failed (27 on Dec
20: comets, craft, Lagrange points, Pluto; outside this build). Planted:
the page showing the whole box, caught at Jupiter's line; the page as
committed before this build fails it at 48 boxes. AT NIGHT (Tony's "Yes"
of Dec 20, 18:11, the plan's first part): the gallery run's night pass
hands the walk `--night` (`NIGHT_ARGS`), and a box of the nine lines over
the band is printed by name ("OVER ...", and in the row's line) and does
not fail the night, since a night that holds a body (L-525) gives its
box the held sentence and runs the pass again; every other check still
fails, and the planted page is walked by the day's rule every night. By
day the walk fails as before. `--hold=<slug>` opens each line with the
page's `&hold=` knob, to plant a held box by hand: on Dec 20 a held Io
ran to 25 lines, red by day and named at night.
EVERY BOX, AT 19 LINES (L-597 Part B; Tony's "Yes" of Dec 20, 18:11, to
the plan, his approval of the words and cuts, and his answers that
night): the walk holds every box of every row the nine lines draw, a
comet, a craft, a Lagrange point and the belt's cloud too, to the band
less `SUN_LABEL_BUFFER_LINES` (2), 19 lines, room for figures that grow
by the day; a box of 19 passes, 20 fails. A drawer row with no box the
walk could measure is named and fails. `run_walk.py fit` walks it on the
scene of the minute and on the served window's last minute with
`?hold=all`, a warning day with both sentences (Dec 20: 15,464 boxes of
1,553 rows, counted line by line, each case all within 19, the tallest
Akatsuki at 19). The short boxes this needed, each a body's numbers on
its entry in the config's objects through `tools/store_writer.py`: a
body on an orbit (its lines numbered by kind in the room's compose, 1
the group's class, 2 the row's class, 3 its words, 4 the distance, 5 its
sentence, 6 the period, 7 the orbit line, 8 and 9 a mission's end and
its note, 10 the path line, 11 a loiter, 12 the drawn-span or dates
sentence, 0 a warning) leaves out the period, and the orbit line too
for Halley and Ikeya-Seki; a comet or visitor on an open path the
group's "Open orbit" sentence and the drawn-span sentence; Akatsuki,
Pioneer 10 and 11 and the two ESCAPADEs the path line, and Akatsuki
"It was orbiting Venus at the time." too; a Lagrange point
(`SolarSystemFigures.pointBox` cuts its description into sentences, a
quotation one unit, `sentenceUnits`) keeps JPL's name, the barycenter
and NASA's "tend to stay put", an Earth-Moon point its first two; a moon
(Pluto and its four small moons, Ganymede, Enceladus, Tethys, Dione,
Portia, Triton) its period. The belt's cloud keeps sentences 1, 2, 4
and 7, its numbers in its rooms row, beside its words
(`buildRoomCloud`). And the nine lines' own rows: the Sun's Rotation
Axis (its period sentence), Corona (the streamer belt's pointer), Outer
Oort Cloud (clumps) (where it begins); Earth's Magnetotail (its
description), Inner Radiation Belt ("one continuous region"), Sun
Direction (its period, numbered by kind in `gallery/earth_geometry.js`)
and Terminator (the Sun line's sentence); Saturn's 1 Bar Level in World
(the Voyager sentence, by `surface_box(short=)`'s `see`).

## A box rounds to the night's miss; several orbits a day

**A box rounds to the night's miss; several orbits a day** (L-557,
L-558, L-567; the orrery's
`documentation/COORD_L558_jupiter_website_build_brief_20261202.md`,
Part 2, and its approved visitor words; built Dec 2, 2026, on website
4483992a). ONE RULE FOR WHICH ORBIT: `render_orbits.nearest_orbit`
returns, for a served record and a minute on JPL's clock, the served
orbit nearest that minute: from the record's `osculating_series` where
the night served one (a moon over 2.4 degrees, several orbits a day),
else its `osculating`. The assembler's ring and marker
(`assemble.py`), each moon and its parent in the room's driver
(`compose_children.build_child_traces`, `build_point_child_traces`) and
the boxes' source, size and shape (`_served`, `child_bodies`) all take
it, so a dot sits on its ring and a box describes the orbit its dot is
drawn from. A body drawn around its barycentre keeps tonight's orbit for
its ring, since a `drawn_orbit` is paired with that one only.

THE BOX. The driver's `_measure` hands each box the night's measured
miss, served on the entry beside its trust block: for one orbit, the
worse of one and two days on; for a body given several orbits, the worst
at its spacing; and whether the minute is past what the night checked
(more than two days after its one orbit, or later than its list's last
orbit by more than half its spacing). `distanceLine`, given that
`measure`, rounds the distance to the miss in distance where the trust
block's straight-line drift used to; with no miss served (a cache built
before the night measured it, a measure that failed) it prints no
distance and tells the room why. Where the miss in position is larger
than the place the distance is rounded to and the minute is not past
what the night checked, a moon's box adds Q's second figure (Tony, Dec
1, 11:15), "The moon is drawn within about N km of where JPL puts it.",
N to two figures (`aboutKm`), and `childBox` hands the i panel E2 (11:26)
as its `detail`, or E2's variant for a body given several orbits a day
(Dec 2, 16:17), its count and spacing filled from the served list
(`E2_WORDS`, `E2_LIST_WORDS`). A body around the Sun whose miss would
earn the second figure prints none: the words are for a moon only, and
the Solar System figures check names each such body every run. Past
what the night checked, `SPAN_WORDS` says so, dated from the orbit the
body is drawn from (since Dec 20, 2026, `spanSentence`: the date once
after a held sentence of the same date), with no second figure. Sentence 6's new words
(`WORDS_DRIFT`, Dec 1, 11:36) and sentence 8's plain rewrite
(`WORDS_CHECKED`, Dec 2, 12:32) replace the old; sentence 8's last
clause, `WORDS_CHECKED_LISTED`, prints only where the body's entry
serves a `check`, never by a list of names. Callisto left
`CHECKED_NAMES` (Dec 1, 13:44). `periodLine` prints the served sentence
P, a period's `once_around` sentence (Dec 1, 11:36), where the orrery
measured the time once around.

THE PANEL (L-566's slice). `panelCitations` hands the i panel each
moon's accuracy citation under the heading "JPL's published accuracy"
(the Moon, Phobos, Deimos, Charon), and, for a moon whose entry serves a
`check` (Io, Europa and Ganymede, copied by `tools/mirror_objects.py`
from the orrery's export), the line naming Morgado et al. (2022) (Dec 2,
12:28, `checkWords`) and, under it, the paper with its address; the room
lists them after the elements' source line as `source_items`, each web
address a link. "JPL" is explained once, at the panel's opening, under
its heading (Dec 2, 12:33).

SATURN'S FOLD (L-558 Part 4, Dec 4, 2026; the orrery's
`documentation/DESIGN_L558_saturn_fold_20261203.md`). The config holds
Saturn's twelve moons, Pan to Phoebe, each with `center_slug` "saturn",
so the drawer folds them under Saturn's row among its rings by distance
with no drawer code (`DrawerOrder.plan`). Nine (Mimas, Enceladus,
Tethys, Dione, Rhea, Titan, Hyperion, Iapetus, Phoebe) serve a
`position_accuracy` pointing at their Jacobson (2022) SAT441 row,
filled by `tools/mirror_constants.py`, so their distances print by the
rule with a source and the panel lists the citation under "JPL's
published accuracy"; Titan left `CHECKED_NAMES`. The three ring moons
(Pan, Prometheus, Pandora) serve the orrery's `prediction` block,
copied by `tools/mirror_objects.py` (its `INSERTED`): `childBox` prints
its `sentence` once, right after the drawn-within line, or after the
distance where there is none, and also where no distance shows (Tony,
Dec 4: "the three boxes always carry the prediction sentence on the
website, after the drawn-within number, sent by the orrery's export");
`panelCitations` adds its `sources` after the box's own citations, each
as "<text>, <address>" under its label (`predictionSentence`,
`predictionCitations`). A served block with no readable sentence is
named in the box's warnings. The sentence says "today"; in a frozen or
shared room `childBox` passes it through the room's words (its seventh
argument, `SceneMoment.todayWords`), and it reads "on the day shown is a
prediction" (`TODAY_SWAPS`; Tony, Dec 4: "Yes, on the day shown"). Every
moon's period prints at most three
figures (the orrery's `VISITOR_PERIOD_FIGURES`, Tony's ruling of Dec 4),
in the served sentence P, which the page prints as served.

URANUS'S FOLD (L-558 Part 4, Dec 5, 2026; the orrery's
`documentation/DESIGN_L558_uranus_fold_20261205.md`). The config holds
Uranus's seven moons, Portia, Mab, Miranda, Ariel, Umbriel, Titania and
Oberon, each with `center_slug` "uranus", so Uranus is a centre and the
drawer folds them under its row, nearest first, with no drawer or page
code; Uranus serves no feature, so its fold is its moons alone, as
Mars's is. Its opening, written with `add_arrival`, is its symbol alone,
no moon ticked, as Jupiter's and Saturn's. Five (Miranda, Ariel,
Umbriel, Titania, Oberon) serve a `position_accuracy` pointing at their
URA182 row (Jacobson and Park 2025, Table 7, 100 km), filled by
`tools/mirror_constants.py`, so their distances print by the rule with a
source and the panel lists it under "JPL's published accuracy"; Portia
and Mab serve none, so their boxes take the fallback, as Callisto's:
Mab four figures with `WORDS_UNREAD`, and Portia, served several orbits
a day (12 hours apart on Dec 5), the figures its measured miss in
distance leaves (about 120 km: three) with `WORDS_DRIFT`. The builder knows
Uranus as a centre since this build (`CENTER_SLUG_MAP`, the cache
builder's as-built page). Checked by the Solar System figures row (the
seven held to their rows), and the drawer walk's section 37b (the fold
nearest first, Centre on Uranus on its symbol alone, Ariel's and
Portia's boxes and panels).

NEPTUNE'S FOLD (L-558 Part 4, Dec 7, 2026; the orrery's
`documentation/DESIGN_L558_neptune_fold_20261206.md`). The config holds
Neptune's six moons, Despina, Galatea, Larissa, Proteus, Triton and
Nereid, each with `center_slug` "neptune", so the drawer folds them
under Neptune's row, nearest first, with no drawer or page code; Neptune
serves no feature, so its fold is its moons alone. Its opening, written
with `add_arrival`, is its symbol alone, no moon ticked, as Uranus's;
`viewCentreFrameR` frames it on the whole orbits of its fold, so
Nereid's far end sets it. No accuracy source is read for any of the six
(the design record's Decision 3), so each serves no
`position_accuracy` and its box takes the fallback, as Portia's and
Mab's. Despina and Galatea are served several orbits a day (12 hours
apart on Dec 7, worst slips 0.77 and 0.40 degrees), the other four one
orbit a night. Triton's served description ends with the orrery's
retrograde sentence, which the box prints as served. The builder knows
Neptune as a centre since this build (`CENTER_SLUG_MAP`, the cache
builder's as-built page). Checked by the Solar System figures row (the
six held to no row), and the drawer walk's section 37c (the fold nearest
first, Centre on Neptune on its symbol alone, Triton's and Galatea's
boxes and panels).

PLUTO'S FOLD (L-558 Part 4, Dec 8, 2026; the orrery's
`documentation/DESIGN_L558_pluto_fold_20261207.md`). The config holds
Pluto's four small moons, Styx, Nix, Kerberos and Hydra, beside Pluto
and Charon, each with `center_slug` "pluto_barycenter", so the drawer
folds all six under the Pluto system's row, nearest first; their facts
are the objects mirror's, from the export. The Pluto system's opening,
written with `add_arrival`, ticks Pluto and Charon and not the four
(`children`, Tony's ruling 2 of Dec 7 and his "Yes" of Dec 8 to a
separate setting), and `viewCentreFrameR` frames it on those two, each by
its whole orbit at 20 percent: Charon's sets it, 19,307 km on Dec 8;
ticking Hydra frames 72,320 km. Every distance in the fold reads "from
the center of mass of Pluto and Charon", the Pluto system row's
`source_note` (Tony's "Yes" of Dec 8), and so do the axis lines' cross
note and the moons' source lines. The Pluto system's box prints the
orrery's served description, its "tipped over" sentence (ruling 9).
Pluto and Charon print by the PLU060 row (10 km); the four small moons
serve no `position_accuracy` (ruling 10), so each takes the fallback,
and the night's measured miss in distance (35 to 283 km on Dec 8) sets
their figures below four, with `WORDS_DRIFT`, as Portia's: Styx,
Kerberos and Hydra three, Nix two, that night. Each period prints as
served, at the 2024 paper's digits (ruling 11). All six are served one
orbit a night (worst slip 0.26 degrees, Nix's). The builder already
knew '@9' (`CENTER_SLUG_MAP`). Checked by the Solar System figures row
(the four held to no row), the centre check (`openingKeys` with
`children`, and a stray child reported), and the drawer walk's section
37d (the fold nearest first; Centre on the Pluto system with Pluto and
Charon ticked and the four not, framed on Charon's orbit; its box; the
six distance lines; Styx's box; Hydra ticked; Find "Pluto"), which
failed on a page planted to ignore `children` and on one planted with
the opening's old frame.

RIDING ALONG. The drawer's fold arrows are 18 px, one size for a group's,
a body's and the saved pictures' (`--fold-arrow`, L-565); the Mode 5
knob `?arrows=b` shows 22 px for Tony's pick. The shared link carries
the view's centre, `centre=<slug>`, when it is not the Sun (L-515's
leftover 3; `SceneAddress.search`, `sceneAddressWrite`), and a link
centred on a body opens centred there (`ssFoldsAtOpening`).

Checked by the Solar System figures row (the moon box's worked cases on
the miss, the second figure, E2 and its variant, the span sentence, the
clause, Morgado's line; eight planted faults; since L-558 Part 4 the
ring moon's prediction line and sources, five planted faults, Saturn's
twelve held to their rows and the prediction served for the three ring
moons only), Typed facts, Scene address, and the two walks.

## Readability

**Readability, Tony's three asks of 2026-10-24** (v1.23, L-481; built at
gallery 96173b8 and approved on his phone look the same day). In the
Solar System room each line of a body's hover after its name is a
bullet, written `&#8226;`, because Plotly 2.35.2 converts only eight
named entities. Every source line that names JPL Horizons carries its
address, https://ssd.jpl.nasa.gov/horizons/, which the i panel makes a
link (`gallery/source_list.js`). Each room's closing paragraph, "Part
of Paloma's Orrery", is a bulleted list, one sentence to a bullet, and
reads "named for the creator's daughter".

## The i panel, one sentence to a bullet

**The i panel, one sentence to a bullet** (v1.25, L-487; Tony,
2026-10-25: "put bullets on all sentences for readability including the
source paragraph," for all objects). A focused feature's description,
its notes, its detail and each of its citations are lists, a sentence to
a line, every web address a link; a citation's label sits on its first
sentence and the website's note after its last. The words are cut where
the room shows them (`GallerySources.sentences`, `sourceBullets`;
`sunSentenceList`), never where they are stored: a body's description is
the orrery's own. A sentence does not end at a common abbreviation,
initials ("J.", "U.S."), a Roman numeral ("II.") or a journal's
abbreviated name in a citation ("Celest. Mech. Dyn. Astron."), whose
words are capitalised. A citation is not cut inside a quotation, a title
or a source's own words (L-588, Dec 23, 2026). A PARAGRAPH IS (L-610;
Tony, Dec 24, 2026, "two bullets would be better"): a quotation of two
sentences is two bullets, each in its own quotation marks, added where the
words are shown and not where they are stored (`GallerySources.sentences`;
its second argument is the citation's rule). Phoebe, Venus, L4 and L5 have
one today. The picture box keeps such a quotation in one bullet. Checked by the Source list check's part 5, which
cuts every served text and names any piece that starts with a small
letter or loses text, with four breaks; and walked (section 20).

THE ORDER, in the Solar System room (`renderSunInfo`): the class line
(the group's `about`, `class_about`), then the body's words (`about`: the
row's own sentence where the room has one, else the orrery's
description). A row marked `description_first` (L-578 push 4, R7, Tony's
ruling of Dec 12, 2026: "place them first in the i panel; do not rewrite
them") leads with the whole served description (`lead`), then the class
line, then the row's own sentence: Ceres, the Pluto system, Haumea,
Makemake, Eris, Orcus, Gonggong, Quaoar, Sedna and 2026 ED138, so each
says which kind of dwarf planet it is first; Orcus's barycentre sentence
keeps its place after. The text box a tap opens is unchanged. Walked by
the Scene walk, which prints the marked rows by name. A planet's surface
prints its words in three headed parts instead of its `about` (L-558; A
planet's surface, above).

**The panel holds the whole box** (L-558, Tony, Dec 17, 2026: "the i
panel should consistently hold all the words of the 3 views too.").
For a shell or a feature (`sunGroupIsShell`), after the panel is built,
`sunInfoBoxLines` reads the info cross's whole text (no view pressed),
cut as the box cuts it (`GalleryTextBox.bullets`), and prints each
sentence the panel does not already hold in a list under the panel's
name (`.info-box-lines`), in the box's order, word for word; the panel's
own parts stay where they were. Measured Dec 17 on the page: 189 such
sentences over all 56 served shells and features, among them each
surface's radius line ("Radius: 2,439.4 km (0.0000163 AU)"); none
missing after. Walked by the drawer walk's 47 (every shell's panel
holds every sentence of its box, the added ones in order, under the
name); the Surface walk's three parts are unchanged.

**A tap elsewhere closes the panel** (L-558, Tony, Dec 17, 2026: "we
should be able to close the i panel with a tap elsewhere like the
hover."). `infoPanelTapAway`, wired once from `wireInfoToggle`: a tap
anywhere outside the open panel, the i button and the first visit's
note closes the panel and clears the i button, and the tap still does
its own job (a box, the list, a view). A tap is the text box's own test
(`GalleryTapHover.isTap`, `SUN_LABEL_TAP_PX`, `SUN_LABEL_TAP_MS`), so a
drag that turns the picture leaves the panel open. The i button still opens and
closes it; a link inside it still opens. Walked by the drawer walk's 22c.

## A first visit's guide

L-527; Tony's rulings of 2026-11-11 and 12, on the ledger, and the
coordinating session's two changes of 2026-11-12. Built 2026-11-12, the
Solar System room's part (Part 2), then the front page's way in (Part
3), whose page, `index.html`, is not this page's subject: there a first
visit's start card offers "Show me around" (`guide=1`) and "Explore on
my own" (`guide=0`), then one button, "Explore the solar system", whose
address carries the setting's own value; "Show me around" writes `on`,
"Explore on my own" `off`; and a Tutorial switch under Featured turns
the setting. Every way in carries the choice in the address, so a
browser that keeps nothing opens the room as its front page showed it
(`GalleryGuide.FRONT`, `frontView`, `keeps`, `roomAddress`). Since Dec
12, 2026 (L-578, design A3): no start card; a first visit's "Show me
around" with its note, then "Everything in the orrery" (`open=list`,
`guide=0`, keeping nothing) for every visit; "Explore on my own" is
gone with A3, and the Tutorial row, under the ways in, shows only once a
choice is kept. Its line names the button above it (L-595, Tony, Dec 18):
"On. The short guide runs the next time you tap Explore the solar
system.", or "Off. Turn it on to see the short guide again the next time
you tap Explore the solar system."

THE WAY BACK (L-595, Dec 21, 2026; L-615, Dec 28). The end card's button
opens the front page at its top (Tony, Dec 28; until then with the ways in,
near its foot, in the middle of the screen).
The room (`guideToStart`): the setting off and the guide gone, then, for a
visitor who came from the front page (`cameFromGallery`, the test the
"Paloma's Orrery" link steps back by), a note for this tab
(sessionStorage `po_front_start`) and a step back through history; for
anyone else, or a browser that keeps nothing, `index.html#start` in the
room's place. Either way the phone's Back does not open the room again.
The front page takes the note, or `#start`, once (`startAsk`) and lands
(`startLand`): as it is drawn (`renderLobby`), or, when the browser kept
the page and shows it again with nothing loaded, on `pageshow` with
`persisted` true, after `guideViewsRefresh` has brought the Tutorial row.
It lands once: the counts that lengthen the lines later
(`lobbyCountsLoad`) push nothing above the top, so a visitor who has
scrolled by then stays where they are.

- **What it is.** On the room's plain opening, five steps (Tony's phone
  look of 2026-11-12, evening: Halley a step of its own), each a card in
  the i note's yellow asking for one action and waiting for it, "Step n
  of 5" and one dot a step (`GalleryGuide.COUNTED`): 1, turn the
  picture; 2, tap Earth, a ring on it; 3, open the menu, Center on Earth;
  4, tap Measured on the views bar, tick Earth's Hill Sphere, then
  "Take me there" (L-597, Tony's order of Dec 19); 5, tap Halley, a ring
  on it;
  then the end card, its button "Take me where we started" (The way back,
  above) and, where the other cards have "Skip the guide", its link "Stay
  here", which ends the guide as Skip does and leaves the view as it is
  (L-595). The cards give instructions; one, step
  4's Hill Sphere card, also says in a clause what the row is ("where
  Earth's gravity outweighs the Sun's"), by Tony's approval of Dec 19,
  14:06 (L-597); every other fact stays in the text boxes. Every
  word, the steps and what ends each one are `gallery/first_guide.js`
  (`GalleryGuide`: `STEPS`, `WORDS`, `create`, `doneBy`), a file of its own
  by L-338, loaded by a script tag and on the live check's file list.
- **American English** (Tony's phone look of 2026-11-12, 15:55): step 2
  says "Find our home planet" (not "Find home", which could be read as the
  Home button), and the cards say "Center" and "around". The drawer's
  button reads "Center on <name>" with them (`WORDS.enter` in
  `gallery/solar_system_drawer.js`); code names keep "centre". Other
  British spellings a visitor reads in the room are listed on L-527 and
  left as they are.
- **When it runs** (`GalleryGuide.shouldRun`, read once as the page loads,
  `GUIDE_RUN`): only on the plain opening -- the Solar System room by its
  own address, no `show` or `at`, so never on a shared link, a scene,
  `?exhibit=earth` or `?exhibit=sun`; since Dec 12, 2026 (L-578, finding
  A) not with `centre` or `open` either, so a world's row on the front
  page and "Everything in the orrery" open with no guide on a first
  visit; then `?guide=1` runs it whatever the
  setting (the front page's "Show me around" and the test address,
  `interactive.html?guide=1`, beside which `&freeze=1` still works),
  `?guide=0` never, and otherwise the visitor's setting decides. `guide=`
  leaves the address at once (`GalleryGuide.withoutGuide`), so a link
  copied later never carries it.
- **The setting**: `paloma_orrery_guide` in the visitor's browser
  (`GalleryGuide.KEY`), `on` or `off`; none counts as on, so every browser
  meets the guide once after the update, and the i note's own key does not
  count. Skip and the end card's "Stay here" write `off` (`guideClose`), and
  so does its button (`guideToStart`). A
  browser that keeps nothing runs it on every plain opening.
- **The i note** (L-494): while the guide runs it stands in for the note,
  which `guideStart` keeps back; once the guide ends by Skip or Stay here,
  `infoHintMaybeShow` shows it as for any first visit. With the guide off
  the note behaves as before. The front page's Tutorial switch turned on
  clears the note's mark (`GalleryGuide.NOTE_KEY`, the page's
  `INFO_HINT_KEY`; `clearNote`), so the note shows again after the end
  card.
- **What says a step is done**: the page's own functions tell the guide
  (`guideSignal`), and the guide moves on only on the current card's own
  action (`GalleryGuide.ends`), so anything else leaves the card as it is.
  A box opened: `sunLabelShow`. The menu opened: `setSunDrawer`. The view
  centred: `ssCentreOn`. A row ticked: `ssTick`. Step 1's turn: Plotly sends
  no event while a finger turns a 3D scene, so `guideFrame`, run each frame
  from `sunHudWatch`, compares the live camera with the one when the card
  came up (`GalleryGuide.turned`, more than `GUIDE_TURN_DEG`, 5; a zoom is
  not a turn). A card whose action is already done moves on at once
  (`settle`). The next card comes `GUIDE_PAUSE_MS` (900) later, by a timer,
  never inside a Plotly event (L-278).
- **Steps 3 and 4's menu.** Center on closes the menu, so the Hill Sphere's
  card opens it again, with Earth's fold open and
  the row scrolled into view (`guideOpenAt`, `guideFoldsTo`,
  `guideScrollTo`). A card names a row of a fold's shells by its address
  key, `earth.hill_sphere`, the key a shared link gives it, since the row's
  own key is its display name; the page finds the row (`guideGroupKey`) and
  tells the guide a tick or a box by that key (`guideKeyOf`, in
  `guideSignal` and `guideSnap`). The list the visitor opens with its own
  button while a card points at a row lands on that row too, not on the
  highlighted body (`sunDrawerToHandle`, `guideRowNow`; L-595 item 2, Tony's
  ruling of Dec 18, built in L-597). Every card keeps clear of an open text
  box where it can (`guideBlockers`, `guideBoxRect`: each annotation the
  picture draws but the site credit), since the Hill Sphere's card had
  covered the crust's box; the box is a soft blocker, the last to give way
  (Where a card sits, below), so where no place clears both, the card's
  target wins (an open Sun box at the ring's card at 375 x 667, the guide
  walk, Dec 19). The
  row is
  scrolled in the menu's own list only: `scrollIntoView` also scrolls the
  picture's area, overflow hidden or not, and moved the drawer, the ring
  and the card off where they are measured (seen sideways in the walk).
  Since L-578 push 7 (Tony's ruling of Dec 13, 13:42) the row lands at the
  TOP of the list, as the "not drawn" button's tap lands its row, not
  just inside the list's bottom edge.
- **Step 3's Center on Earth opens the Earth room's World view** (L-578
  push 7, Tony's ruling of Dec 13, 13:42, his option A; SINCE DEC 19,
  NIGHT, L-597, any visitor's Center on does: A room's three views, Center
  on brings the buttons). This bullet records it as built until then:
  Earth as the front page's Earth line opens it, here in the Solar System
  room. While the Center on Earth card was up, `ssCentreOn` set
  `roomViewsGuest` before Earth's fold was built, so the fold was built as
  the Earth room builds it, its Sun line kept (`roomViewsBody`). Then a
  function of its own (gone Dec 19) read Earth's served steps through the
  room's one reader (`roomViewsOpen`) and showed the first
  (World) whole: the crust, the day-night line and the Sun direction, the
  rotation axis unticked, the grid off, the views bar on World, framed as
  the Earth room frames it (the Sun line as long as the Moon's orbit sets
  the frame, 0.0042 AU on Dec 13). The Moon, unless the visitor had ticked
  it, is then unticked with the camera kept; since L-597 no card asks for
  it, and Measured, pressed at step 4, draws it as each of Earth's steps
  does. The bodies ticked before stay ticked, as every Center on keeps
  them, so the list button reads "3 outside" (Mercury, Venus, Mars). While
  the middle is Earth, Earth's three views work here as in the Earth room
  (`roomViewsOnNow`: the views bar, each box cut to the view's depth); the
  middle moved anywhere else (Take me there's `navHome`, Reset, another
  Center on) ends it first (`viewShiftTo`, `roomViewsLeave`, since L-593
  the rooms' rule too: the bar gone, the grid back where a view left it
  off, every box whole, the rows kept). Center on Earth
  outside the guide is unchanged. Checked by the guide walk, in Chrome:
  at each phone size, Earth's rows drawn by name, the view, the grid and
  the frame held to the Earth room opened at the same size, the Moon held
  back and its row at the list's top, and the World view whole once it is
  ticked; two planted pages caught by name, Center on Earth left plain and
  the old "just in view" scroll (the Moon's row 118 px down).
  THE CLOSE-UP, THE PAUSE AND THE THREE VIEWS (Tony's phone look of Dec
  13, 15:17: the Moon's card covered the scene, and "this view should
  show the Earth's crust shell like we see the Sun at the beginning, then
  zoom out to the Moon's orbit with the next card"; then "show them the
  three scene types when we do the moon", and his "Yes, build it with
  those words"). With the Moon held back, the view is framed by the
  room's rule on what it draws now, Earth's crust close up (0.00007 AU on
  Dec 13, the Sun line's cross as short as the crust; since Build 2, L-593,
  one zoom tap wider with the views' rule, as the Sun's World is: 1.08e-4
  AU at 390 x 844 in Chrome, 2.43 times the crust, the guide walk holding
  it between 1.92 and 3.84 times). STEP 4 SINCE L-597 (Tony's order of Dec
  19, 12:09 to 13:07; his "Approved" of 14:06 to the words). The first
  card waits `GUIDE_EARTH_LOOK_MS` (3000) after the view reaches Earth, so
  the close-up is seen: `views`, placed "views", just above the bar,
  "These three buttons show Earth three ways: World, Measured and
  Everything. Tap Measured.", ended by a view other than the room's first.
  The press opens Earth's crust box in Measured's words, as every press
  does (A room's three views); the camera is kept, so Measured's shells
  and the Moon are drawn mostly outside the close-up (measured Dec 19 at
  375 x 812: the list button "10 outside"). Then `hill`, placed by its row
  in the opened list, the row at the list's top, clear of the crust's
  box: "Now tick Earth's Hill Sphere, where Earth's gravity outweighs the
  Sun's." The tick is the visitor's own, so it takes the three buttons
  away (`roomViewsTickLeave`) and frames Earth's fold (0.025 AU at 375 x
  812). At 375 x 667 the row's long name wraps to five lines, 125 px,
  taller than what is left of the list, so the row lands at the list's
  top with its tick box shown and its last line under the screen's edge;
  the walk holds the box on screen (`rowStarts`) and taps it. Then
  `comet`: "Your tick put the buttons away. Next, a comet.",
  its button "Take me there" (until Dec 19, night; below). The guide walk drives it all at each phone size
  (`earthStepDrive`): the pause timed in the page from the view reaching
  Earth to the views card (2.5 s at least); no box on arrival; Measured's
  crust box in its words; the Hill Sphere's card clear of the box, the
  list at its row and at its row again when the list is closed and opened
  by its button, the buttons kept; the tick, the buttons gone, the frame
  holding the Hill Sphere; the comet card's words. Its planted pages,
  each caught by name: Center on Earth left plain, the old "just in view"
  scroll, the pause back at 1.2 s, the close-up left out, the bar's tap
  not told to the guide, World's grid left off (L-593), and since L-597 a
  press opening no box, the card free to cover the box, the list's button
  opening at the highlighted body, a row told to the guide by its own key,
  a tick leaving the buttons.
  SINCE DEC 19, NIGHT (L-597, after Tony's phone look; his rulings of 21:56
  to 23:18). Center on Earth is any Center on Earth (ruling 9): Earth's
  World view, the Moon drawn, framed on the Moon's orbit as the Earth line
  opens, the views card after `GUIDE_EARTH_LOOK_MS` as before. A card asks
  for one action ("Otherwise approved", 21:56), so after the Hill Sphere's
  tick comes `goto`, placed by the row: "Your tick put the buttons away.
  Now tap GO TO on the same row to see it and read about it.", ended by
  the Hill Sphere's box (`wait: "box"`); the tick has closed the crust's
  box. SINCE DEC 28 (L-615, Tony: the guide "never" showed the sphere)
  `close` comes next: a card placed by the box and clear of it, saying to
  tap the picture beside the box; it waits (`wait: "closed"`) until no box
  is open, closed in any way, which `sunLabelClose` tells the guide. Then
  `comet`, in two sentences, the first telling the visitor to look at the
  sphere, its button "Take me there": its card keeps clear of the sphere
  as drawn (`sight`, read by `guideShellRect` from the shell's own points
  through Plotly's camera), so the whole sphere stands above it at both
  phone sizes. Both cards belong to step 4, so the dots stay five. The
  views card is passed when no buttons show (a visitor who ticked before
  Center on Earth gets none; `guideShow`). And the list the visitor opens
  while a card points at a row ("have the guide visibly scroll the list to
  that row", 23:18) opens where it lands with no card (`sunDrawerToFocus`),
  then after `GUIDE_SETTLE_MS` the guide scrolls it to the row in view
  (`guideScrollSmooth`); the guide's own opening of the list
  (`guideOpenAt`) still lands at the row, the visitor's scroll cancelled. The guide walk holds the frame
  to the Earth line's within 5 percent, the Moon as it draws it, the list
  not yet at the row 150 ms after the button and at it 1.6 s later, the
  box gone after the tick, the Go To card's words, Go To opening the Hill
  Sphere's box, the comet card's words; its planted pages since then:
  Center on Earth bringing no buttons, the World view framed three times
  wider, the list opened already at the row (a tick leaving the view's
  box open is the drawer walk's section 50 plant: here the list is closed
  by a tap outside it, which closes the box first)
  (the old plants of Center on left plain and the close-up left out are
  gone with what they tested).
  Leaving Earth (`roomViewsLeave`) puts the grid back only where a view
  left it off; since L-593 no served view does, and a step that keeps
  the grid as shown draws nothing again (`roomViewSet`; it still updates
  the readout and the outside count, `sunHudUpdate`), as a second
  relayout cost Take me there about a second. The walk times
  Take me there by the page's events, not a clock allowed (Tony, Dec 13,
  before his commit; `watchArm`, `goRead`, `goFaults`): the grid never
  turned on from Center on Earth to Halley, as it shows all the way
  (Tony's ruling 1 of Dec 17 on Build 2; until then once, by Measured);
  the swing timed from its first
  camera move to its last, held to `GUIDE_SWING_MS` within its longest
  move, its length printed; Halley's card as it ends. Measured Dec 13 in
  headless Chrome (no graphics card): 908 ms in 5 moves at 390 x 844, 929
  ms in 6 at 375 x 667, the longest redraw 116 ms; then about 250 ms for
  the readout (`sunHudUpdate`) before the card. Under the old 18 moves it
  took 2.8 to 4.5 s there. Planted, each caught by name: the swing timed
  by its 18 moves (2785 ms), the grid turned on again on leaving Earth
  (once, where it should be never).
- **Take me there** (`guideGo`, Tony's "Yes, C"; since L-578 push 4
  Halley sits in Closed orbits, the fold below opened in its place): the text box closed;
  `navHome`, the trail line's "Solar system", the Sun's view with the ticks
  kept (L-515 ruling 20); Halley ticked (`ssTick`, which ticks Neptune with
  it, as a comet's tick does); the menu opened, folded open at Comets and
  Halley-type comets and scrolled to Halley's row, for
  `GUIDE_DRAWER_SHOW_MS` (2500); the menu closed; the view swung
  (`guideSwingTo`, over `GUIDE_SWING_MS`, 900, by the clock since Dec 13:
  each camera move reads the time elapsed and sets the camera for that
  fraction, `GUIDE_SWING_GAP_MS` between moves, a move that would end past
  900 ms the last, on the face-on camera; a slow redraw makes fewer moves,
  not a longer swing; before, 18 moves of 50 ms each) to look straight down on the plane of Halley's drawn
  orbit from the north, its long axis up the screen and the far end at
  the top, the orbit from 14 to 50 percent of the picture's height, above
  where the card goes (`GalleryGuide.faceOn` and `cameraFor`, from the
  drawn orbit, the scene's ranges and Plotly's projection; `FACE_FIT`);
  then Halley's ring and card. No orbit drawn, or Plotly's internals not
  where 2.35.2 keeps them: the view stays as it was.
- **The ring** (`guideRingPlace`): a circle over the picture
  (`#guide-ring`), letting every tap through, put each frame on the body's
  own marker (`sunLabelMarker`) by Plotly 2.35.2's own sum for a point of a
  3D scene, `GalleryGuide.screenOf` (src/plots/gl3d/project.js with the
  scene's `cameraParams` and `dataScale`, and scene.js's placement), read
  from `gd._fullLayout.scene._scene` as the tap fix reaches it. No ring
  when that is not where 2.35.2 keeps it, or the body is outside the box or
  behind the camera; the card's words still say where to tap.
- **Where a card sits** (`guideCardPlace`, `GalleryGuide.place`): the page's
  own pieces measured each frame -- the title, the scene's update line, the
  sideways line, the zoom buttons and the arrow cross, the frame row, the menu
  button and, open, the menu (`guideBlockers`) -- and the card's target, the
  ring, the row, or the menu button (`guideTarget`), which it never covers.
  Upright the card is centred, at the top or the bottom by its place;
  sideways it is at most 300 px or 40 percent wide, at the right, else the
  left. What may be covered when nothing else fits goes in an order
  (`GalleryGuide.OVER`; L-615, Dec 28): the frame row first (a sideways
  phone's picture is about 315 px tall, the frame row 90 of them), then the
  title and the update line, and an open box last. Until then the title was
  kept clear before the box, and at 375 x 667 the Hill Sphere's card
  covered the box it asks the visitor to read. The place taken is on the card as `data-place`. The sideways
  placement stays, for the paused card and a phone turned mid-step.
- **Held sideways** (Tony's ruling of 2026-11-12, 13:18 and 13:44: the
  room is built and used upright; some saved pictures, Earth Science's
  above all, may use landscape, the room does not). The test for a phone
  held sideways is `GalleryGuide.SIDEWAYS`, "(orientation: landscape) and
  (max-height: 500px)", the same words as the page's CSS. Held sideways
  the room shows one line, `#upright-line`, "This room works best with
  your phone upright." (`GalleryGuide.WORDS.sideways`), shown by CSS alone
  in `body.sun-exhibit`, just under the picture's title and its lines
  (`uprightLinePlace`, each frame from `sunHudWatch`), in the cards'
  yellow so it reads apart from the picture (Tony, 15:55); no popup, nothing
  to dismiss, `pointer-events: none`, so the picture still turns and
  zooms; gone when upright. The guide, held sideways, pauses
  (`guideSideways`): its card keeps the step's label and dots, says "Turn
  your phone upright to continue." (`WORDS.upright`), keeps Skip, has no
  button and no ring, and sits at the top clear of the line; no action
  counts (`guideSignal` returns), and nothing of the step is done (no
  menu opened, no camera taken). Turned upright, `guideFrame` sees the
  card no longer suits the phone (`data-paused`) and `guideShow` puts up
  the same step, its camera taken afresh. The open menu shows no rows
  sideways (its header, trail line and Find fill its 40 percent of a
  picture about 315 px tall): not supported, by the ruling, not a fault.
- **Checked** by the gallery run's First guide row
  (`documentation/smoke_first_guide.js`, gates): the steps, the setting,
  the address, the turn, the card's places and the words, worked on the
  real file; the page's Plotly read from its script line, red, naming both,
  if not 2.35.2; the ring's sum held to Plotly 2.35.2's own code, copied in
  `documentation/fixture_plotly_2_35_2_placement.js`, on 2,000 cameras; the
  page's wiring; the sideways test, the line's words, where the CSS shows
  it, its yellow and that it lets touches through; the real file broken
  ten ways, a page on another Plotly and three pages with a wrong sideways
  line (other words, another test, a dark line) first. And walked in a real browser
  (`tools/headless/walk_first_guide.js`, below, The headless recipe).
- **Seen in the walk, not the guide's** (2026-11-12): Plotly picks one
  pixel, and at some angles a line drawn through a dot's centre takes it,
  so a click dead on Earth's centre opened nothing and one 4 px off opened
  Earth's box (375 x 667, the line traces hidden, the click opened Earth).
  The walk taps again a little off, as a finger would; Tony's phone look
  is the test of a finger.

## Encounters

L-529 (guided encounters), slice 1, built 2026-11-20 on Tony's design of
that day (the orrery's design record, DESIGN_encounters_20261120.md):
an encounter is a completed pass of a craft by a body, kept as its own
package, opened from the fold of the body it is centred on, and played
with every body moving. ESCAPADE's Earth flybys are the first: both twins
in one encounter, with the Moon and Earth-Sun L2, around Earth's centre.

- **The package** is `data/encounters/escapade_earth_2026.json`, written
  by `tools/encounter_fetch.py`, which Tony runs from VS Code's Run button
  and nothing else runs (not the nightly builder, not the Daily Run). It
  asks JPL's Horizons API directly (always fresh) for each body around
  the centre's id, ecliptic of J2000, positions and velocities in km and
  km/s as JPL prints them, every body at the same moments: every hour of
  the window, and every minute of each twin's flyby window on its entry
  (`path.events`). Every span is asked on JPL's clock (TDB); each
  moment's UTC is worked back by astropy. The window is the one typed
  thing, with Tony's ruling beside it (`ENCOUNTERS`): 18 October 2026,
  20:00 UTC to 14 November 2026, 10:00 UTC, the hour before Blue's last
  crossing inward of the Hill sphere the page draws to the hour after
  Gold's first crossing outward, 639 hourly frames. The tool holds each
  answer to the entry's `horizons_name` and the centre's id, refuses
  bodies answered at other moments, and copies each twin's flyby event
  into the package only when JPL's distance at the plan's own moment is
  the plan's. Each body's speed is the one figure it works out, from
  JPL's three components, stored with a line saying so. A second run
  with nothing changed writes nothing at all; a changed answer is named
  and written. `python tools/encounter_fetch.py --check` plants faults in
  made-up answers. Colours, name sides and symbols come from
  `gallery/assembler/presentation.py` and `render_spacecraft.py`.
- **The address** is `interactive.html?encounter=escapade-earth-2026`
  (`ENCOUNTER_ASKED`), the room `EXHIBITS.encounter`, marked `noPyodide`:
  no consent gate and no Pyodide; the loading line says "Loading the
  encounter...". `initSunExhibit` waits for the page's load (drawn
  sooner, the 3D picture kept a third of the screen), then `encOpen`
  fetches the card whose encounter id is the address's (its name is the
  title, the top bar and the tab; `Encounter.infoHtml` fills the i
  panel), its package, and the centre's Hill sphere from the served cache
  (`data/solar-system/feature_configs.json`), drawn by
  `GalleryFeatures.buildFeatureTraces` as the centre's fold draws it.
- **The scene** is built by `gallery/encounter.js` (`Encounter.compose`),
  which works out no figure: Earth at the centre with its served words;
  the Hill sphere with its served words; each body's whole path through
  every moment in the package, minute points included, so a pass seen
  close is a curve (Earth-Sun L2 a marker alone, L-297's rule); each
  body's marker and name; each closest pass marked "Closest, 7 November
  2026," with "10:00 UTC" under it (two lines, so the words stay on a
  phone's screen), from the pass the package copied from the plan, its
  words on the craft's own side. It frames on what it draws plus 10
  percent across the narrow side, as the Sun and Earth rooms framed: the
  Hill sphere, and the twins' paths where they reach past it. The drawer
  is the shell drawer, one row a body; the outside count counts them.
- **The player** (`encPlayerMount`): Play and Pause and a slider 44 px
  tall above the drawer button, page chrome. One frame an hour, applied
  by `encGo` with `Plotly.update`: each moving marker's place and box
  words, each name's place, and the line under the title (the frame's
  date and time in UTC, then each twin's distance from Earth's centre in
  whole kilometres and its speed to the metre per second), in one call.
  Not `Plotly.animate`: measured 2026-11-20 on a desktop in this room,
  animate redrew the whole 3D scene every frame, 0.5 to 1.8 s, and drew
  it from the layout's camera, so a turn made during play was lost;
  update took 17 to 39 ms and leaves the camera and the zoom as the
  visitor set them. `ENC_FRAME_MS` (120 ms) is a Mode 5 knob; the whole
  visit plays in about 90 s on a desktop. A frame waits while a finger
  or the mouse is down on the picture. A box opened by any route pauses
  it (`sunLabelShow`), so its figures stay the frame's; Play closes it.
  THE BUTTON ANSWERS THE PRESS (`encToggle`; Tony's phone look of
  2026-11-20: "the Pause button is difficult to activate while Play is
  not an issue"): its pointerdown, not the click that follows. The
  reading it was built on, not measured on a phone: while it plays the
  page is busy drawing, a phone's click waits for the finger to lift
  and the page to be free, and a second tap then started it again. The
  click after a press does nothing; a click with no press (the
  keyboard's) still works; a second press inside `ENC_PRESS_GAP_MS`
  (350 ms) is the same press. The button is 44 px tall. The oval around
  the player is clear (his "make the play bar oval around the bar
  opacity 0"), and the button carries the fill it showed inside it.
- **The box** (`Encounter.boxText`): the name; the body's served words;
  "At <date, time> UTC: <km> from Earth's centre, moving at <km/s>.";
  for a spacecraft and a Lagrange point, "JPL states no accuracy for this
  position." (JPL's answer reads "n.a."); a source line with JPL's id and
  name, around Earth's centre, and when the package was retrieved. The
  digits: nothing drifts and nothing is worked out between points, so
  the room's floor sets the distance, whole kilometres; the provenance
  rule does not reach a speed, printed as the orrery's path plan prints
  one, open for Tony's look (L-529).
- **The row**: one card in `gallery/gallery_metadata.json` with an
  `encounter` block (id, package, centre, craft) and `drawer_row` "earth".
  `PictureFolds.foldsFrom` puts it in an Encounters fold under Earth's
  row (`encounterFoldFor`), after the row's scenes and ahead of its saved
  pictures (`foldsAt`), never among either; its mark is `ENCOUNTER_MARK`,
  its line "Each encounter plays a completed pass, one hour to a frame.",
  and beside its name the dates of its passes, "7 and 9 November 2026",
  read from the plan's events on the craft's entries
  (`Encounter.rowDates`; a moment within two minutes of midnight on JPL's
  clock prints none rather than guess the UTC day). A tap keeps the fold
  and the encounter's address as "to", and no ticks, as a scene does
  (`ssPicOpen`). Find finds its name beside a body and counts it apart:
  "1 encounter matches" (`searchHits`' `e`, the fifth argument of
  `WORDS.found`). The gallery editor's tree lists a place's cards as the
  website does, scenes, encounters, links, pictures
  (`drawer_places.fold_order`), and marks the card "encounter".
- **Back**: "Back to Earth" in the top bar (`encBackMount`). Opened from
  the fold in this tab it steps back through history, and the room takes
  what it kept and opens its drawer at the fold (`ssPicReturn`,
  `returnFor`'s "take"); opened any other way it opens
  `interactive.html?exhibit=earth`.
- **The night** never runs the tool, never swaps the folder (it is not
  under `data/solar-system/`) and never commits it (`night_allow_list`
  holds nothing under it). `documentation/check_cache_siblings.py` knows
  `data/encounters/` by name.
- **Checked** by the gallery run's Encounters row
  (`tools/check_encounters.py`, gates: the card's address, every body at
  every moment, every hour of the window, every minute of each flyby
  window, each pass the entry's event at the plan's moment and distance
  with no minute nearer, the files in `SERVED_FILES`, the night's
  allow-list, the sibling check's folders; seven faults planted first);
  the Typed facts and Hover budget rows, which build the encounter from
  its real package (`smoke_typed_facts.js`: served words masked, every
  position, speed and moment moved, its typed sentences on `ALLOWED`);
  the Picture folds row (section 8, four more breaks, the real card in
  its fold, the page's wiring); the Scene cards row (an encounter is not
  a scene, and opens its own address); the Drawer places row; and walked
  (`tools/headless/walk_encounter.js`).

### A story: BepiColombo's arrival

L-529, built 2026-12-26 on the design Tony approved (the orrery's
COORD_L529_bepicolombo_build_brief_20261225.md) and his rulings of that
day. A STORY is an encounter whose card says `story: true`: a craft's
whole arrival, with a card of words first. ESCAPADE's encounter stays a
pass and is drawn as before.

- **The package** is `data/encounters/bepicolombo_mercury_2026.json`,
  its schema encounter-story/1, written by
  `python tools/encounter_fetch.py bepicolombo-mercury-2026`: BepiColombo
  (-121) and the Sun around Mercury's centre, from JPL Horizons, October
  12, 2026, 05:00 UTC to December 9, 2026, 23:00 UTC. 3,428 moments; 2,740
  of them are pictures (`moments.frame`), one an hour and, from
  `window.fine_from_utc`, one every quarter hour. The tool works out the
  distance, the Hill sphere's size at each moment (the Sun's distance
  times the orrery's row), inside or outside, the crossings and the
  loops. It copies the plan's two events, chosen by kind and day because
  the plan holds six flybys of Mercury, and refuses to guess between two.
  It copies the rows it uses from `data/constants_export.json`.
- **The words** are the orrery's, read live from
  `data/objects_export.json` (`encounter_words.bepicolombo_arrival`): the
  card, whom the mission is named for, the four points, the i panel's own
  two parts (`panel.mission`, the two missions, first; `panel.arrival`,
  this story point by point), where the arrival began
  (`craft_box.start`), the Hill sphere's and the sodium tail's boxes and i panel,
  each part's sources listed after it by name, as in the rooms' i panel
  (which sentence each stands behind is kept in the export). What the page
  types is `WORDS` in
  `gallery/encounter_story.js`: controls, headings and the spheres' names,
  and three sentences in the i panel.
- **The page.** `encStoryOpen()` in `interactive.html` runs ahead of the
  pass's opening and hands over to `EncounterStory.open`; `window.encStory`
  is the open story, for a walk. The body carries `enc-story`, and only
  under it do the story's styles apply.
- **The note on the i button** comes before everything (Tony, Dec 26, 2026:
  "start with the card pointing to the i button requiring
  acknowledgement"): the rooms' own note (`info-hint`) in the story's words
  (`WORDS.hint`), over a dark sheet (`enc-hold`) that takes every tap until
  "Got it" or the i button. `encHintShow` and `encHintDone` in
  `interactive.html`; once in a browser for each story
  (`enc-hint-seen:<id>`), whatever room's note was seen before.
- **The card** opens first on a first visit
  (`localStorage`, `enc-card-seen:<id>`), and "The story" brings it back.
  Its chart is drawn from the package. Its button stays in sight on a
  short screen.
- **The picture.** Mercury at its size; the Hill sphere at its size for
  the date shown, a shaded blue ball seen through (Tony, Dec 28, of two
  pictures: "Use B for the Hill Sphere shaded."; until then a flat, gray
  one), with dashed circles for its largest and smallest; the
  path flown bright, the path to come faint, gold where the craft was
  outside; the sodium tail away from the Sun, its width the measured one
  where it was measured. On a wide screen the tail and
  the scene's box reach farther, and the camera stands nearer, so the
  opening view is the same.
- **The four points** are the card's chart's (`fourPoints`): the first
  loop's closest and farthest from the package, ESA's two events, with the
  chart's numbers and colors, 2 in gold. Each appears when its moment
  comes.
- **The words on the picture** are the page's own, in a layer over it
  (`enc-labels`), since plotly.js cannot keep two apart. After every
  picture and every turn `labelPlaces` finds each a free place near what it
  names: not on another, nor behind the box or the buttons, nor past the
  edge; one with no free place is left out until it has one. It runs from
  the end of plotly.js's own drawing (`glplot.onrender`).
- **At the opening**, until the first pass, "This blue sphere is not the
  planet" (`WORDS.notPlanet`, his "yes" of Dec 27) stands just outside the
  ball's edge as drawn on the screen, at the top where it can; it is placed
  after the craft's name, and gives way to the three sizes below.
- **The tail's name**, "Mercury's tail of sodium gas" (`WORDS.tailName`,
  Tony's "Approved." of Dec 29, after a visitor took the dots for
  satellites), stands on the tail's dots or right beside them (`TAIL_AT`,
  some of the dots, closer together near the planet), from the opening on. It
  is placed after every name above, so it gives way to them, and never on the
  craft or the planet (an item's `clear`).
- **"Inside the Hill sphere"** (`WORDS.within`, approved with it) shows while
  the eye of the picture stands inside the sphere: `eyeWithin` measures the
  eye's distance from the planet's center, from the camera that drew the
  picture, against the sphere's size at that moment, and never the date. It
  names no one place, so it takes a free one near the top's middle, off the
  tail's dots. Zoom out and it goes.
- **With the Hill sphere's box open** its three sizes, and no other name, are
  on the picture: the date's own, the smallest, the largest. The picture moves
  up into the room above the box, and `hillFit` sizes it by the circle drawn,
  so that all three show even while the story is zoomed in; it goes back
  when the box closes. On a short screen the zoom buttons wait under a long
  box.
- **Why it does not use `Plotly.update`:** at 3,428 points a picture that
  took the phone's frame. Each picture goes straight to the drawn traces
  (`scene._scene.traces[uid].update`, then `glplot.redraw`), and is kept
  in `gd.data` too. These are plotly.js 2.35.2's inner parts: a change of
  that version needs the story walk and a look on the phone.
- **The player** keeps to the clock and leaves pictures out when a device
  is slow, so the story takes 60 seconds anywhere; 40 and 90 can be
  chosen. IT ZOOMS IN BY ITSELF (Tony: "zoom in by itself, with the button
  to turn it off") by moving the camera alone. + and - and Home are
  buttons because finger gestures did not work on his phone; pressing one
  turns the self-zoom off.
- **The X** of a box is made once, beside the words and not among them
  (`enc-box-in` holds the words, written again at every picture by
  `boxFill`; L-615, Dec 28). Until then it was made again with them, and
  while the story played a finger came up on a different X than it went
  down on, so the browser made no click and the box stayed. A closed box
  stays closed while the story goes on, until its own button opens it.
- **The boxes** have a bullet to each sentence, cut as the rooms' boxes are
  (`GallerySources.sentences`), and hold 19 lines at the most (17 today).
  At a crossing the craft's distance and the edge's read the same, so the
  craft's box prints one, says "at the edge", and that this is the edge;
  until the first pass it adds where the arrival began.
  Links here and on the card are gold with a line under them, as in the
  rooms' i panel. A tap on the craft,
  the tail or the Hill sphere's ring opens its box, as its button does.
- **The row** sits in an Encounters fold under Mercury, its line
  `WORDS.storiesLine` when every entry of the fold is a story, its dates
  the card's own events'. BACK: Mercury has no room of its own, so
  `encBackMount` opens `interactive.html?scene=mercury`, its front-page
  line's address.
- **Checked** by the Encounters row (`check_story`, ten faults planted,
  the flyby of 2021 among them; it works the loops' heights, the pass's
  speed, the escape speed and JPL's height for Mio's release out of the path
  and holds the words to them),
  the Story walk row (`tools/headless/walk_encounter_story.js`: every
  picture's sphere, tail and gold against the package and the rows, and
  every picture's names against each other, the box and the edge; the X
  pressed and released a tenth of a second apart, playing and paused;
  the ball and its line; the tail's name and "Inside the Hill sphere", on an
  upright phone's screen and a computer's; planted, the tail toward the Sun,
  an X made again at every picture, no line, a line on the craft, the tail
  not named, its name away from the dots, and the second name by the date),
  and the Typed facts, Hover budget and Picture folds rows.
- **Not known:** JPL has no path for Mio. ESA gives Mio's height when it
  separated as 8,847 km; JPL's path puts BepiColombo 8,489 km up then. The
  card and point 4 print ESA's, rounded; the i panel gives both, and says
  the difference is not explained.

## The headless recipe

   **THE HEADLESS RECIPE** (v1.9, L-405; first used for L-363 step 3b).
   The stand-in scene above, made concrete, in `tools/headless/` in the
   gallery repo. Two of its walks are checks of the gallery run since
   L-545 (2026-11-26, Tony: "Option 3 and add it to the dashboard"), at
   night on GitHub and on Tony's computer, each with its dashboard button
   (the walk bullet below), and three more since Dec 12, 2026 (L-578 part
   H: the shell Reset, held-body and encounter walks, their dashboard
   buttons owed in the orrery, L-550); the rest are a session's to run
   when its work touches them. jsdom is not in the gallery. Its one place is the folder
   `palomas_orrery_walks` in the home folder (`WALKS_LIBRARY` in
   `run_walk.py`), outside OneDrive and both repositories on Tony's
   computer and outside the checkout on GitHub; `run_walk.py --install`
   puts jsdom 24.1.3 and the 62 packages it needs there with `npm ci`, each
   version pinned by `tools/headless/walks_library/package-lock.json`. A
   walk run by hand takes `NODE_PATH=<home>/palomas_orrery_walks/node_modules`.
   The guide walk's library (L-578, Dec 11, Tony's addition) has its own
   folder, `palomas_orrery_guide_walk` in the home folder, never the
   walks' one: Playwright 1.55.1 (1.48.2 until Dec 12, the lobby build's
   part I; 1.66.0 was tried first and passed 4 runs in 7, each failure at
   step 2, the ring's pin; 1.55.1 passed 5 in 5) and `plotly.js-dist-min`
   2.35.2, pinned by
   `tools/headless/guide_walk_library/package-lock.json`, beside the
   walks' list, installed there by `npm ci` with
   `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` (the walk runs in the computer's
   Chrome, `WALK_CHANNEL=chrome`). npm's audit names Playwright below
   1.55.1 for downloading browsers without checking the certificate
   (CVE-2025-59288); this install downloads none. Run by hand with
   `NODE_PATH=<home>/palomas_orrery_guide_walk/node_modules`.
   - `run_room_driver.py <DRIVER> <EPOCH> <out.json>` runs a room's REAL
     driver in plain CPython on the served cache, handing it the Solar
     System room's spacecraft positions files as the page does (v1.24). The driver is ordinary
     Python over `gallery/assembler/`; only Pyodide is missing.
   - `page_harness.js` boots the REAL `interactive.html` in jsdom with
     the real gallery files, that payload, and a stand-in Plotly that
     records restyles and relayouts. It measures the chrome's MECHANISM
     -- rows, ticks, focus, frames, Home -- and nothing a visitor sees.
   - `compare_rooms.js <before> <after> <room> <payload>`: when SHARED
     chrome changes, drive every other room the same way in the old and
     the new copy -- every row's box in turn, the top bar's button
     twice, Home -- and require the two to be identical. "Both rooms are Mode 5 targets"
     (One chrome, many rooms) still holds; this makes the first pass
     cheap and exact.
   - `walk_shell_reset.js <root> <sun|earth> <payload> [planted page]` (L-482): reads
     what the room opened on from the traces as first plotted, moves
     every tick, the frame, the camera and the text box away from it,
     presses Reset twice, and holds each result to that opening. Run
     against the page from before L-482 it fails 20 checks of 33 in
     each room.
   - A walk per room (`walk_solar_system_drawer.js`) checks each step
     against values worked out in the walk itself, not by the page's own
     helpers. It fixes its own opening, so a change to what the room
     opens on does not break it.
   - THE WALKS IN THE GALLERY RUN (L-545). The rows "Drawer walk" and
     "Clock walk", of the runner kind "walk", run `run_walk.py drawer` and
     `run_walk.py clock`. Each run reads the library against the lock,
     package by package; makes its scenes fresh with `run_room_driver.py`
     in a temporary folder outside the repository, at the run's own
     minute (the clock walk also at the served window's last whole
     minute, in the solar-system and earth rooms, by the page's own rule:
     `last_minute_of` steps 0.6 s back from the end, as `lastMinuteMs`
     does, and the Scene moment check holds the two together for 58
     ends, the runner's old rule planted beside it; until Dec 8 the
     runner took no step back, and an end in a minute's first 0.6 s, one
     build in a hundred, turned the night red, L-485); walks the real page,
     which must pass; then walks a planted copy of the page with one line
     changed, which must fail on the check named: for the drawer walk an
     ended mission's last day one day early (`solarSystemMissionEndDay`,
     section 42b, 7 of 66 red), for the clock walk the freeze that never
     answers (`?freeze=1` read as "0", 7 of 13 red, all in the frozen
     step; `walk_scene_moment.js` takes the planted page as its fifth
     argument). Its last line is the row's. Exit 3, the library missing
     or not the lock's, or Node missing, is UNREACHABLE, naming the
     command that installs it. Exit 4 is NOT RUN, at night only, when the
     workflow's install step failed: reported and not red (Tony's ruling
     B, 2026-11-26), and the night's commit title starts "WALKS NOT RUN:
     library did not install". Measured on Nov 26 on Tony's computer:
     the drawer walk holds from 42 days before a build to 80 days after
     it and fails on Io's printed distance at 88 (the walk's 1 percent
     against the page's two figures, recorded on L-545); the run's minute
     is a day or two after the night's build. The two add about 75
     seconds to a run.
     THREE MORE ROWS (L-578 part H, Dec 12, 2026; Tony, Dec 11, 16:14:
     "Agree."; on Dec 11 push 1 broke Earth's Reset under a green night
     and only a hand run caught it): "Reset walk", "Held walk" and
     "Encounter walk" run `run_walk.py reset`, `held` and `encounter`
     (`WALKS[...]["cases"]`, `_walk_cases`): one scene, the Solar System
     room's at the run's minute; each case walked on the real page, which
     must pass; then the planted case on a planted page, which must fail
     with a red line holding the walk's words. The planted faults: Reset
     that leaves the visitor's ticks (`roomViewReset` unticks nothing),
     walked in earth, 6 of 33 red; the held sentence handed no hold
     (`SolarSystemFigures.heldLine(null, ...)`), 4 of 10 red; "Back to
     Earth" without its room's address (`encBackMount`), 1 of 29 red. The
     held row's line is "HELD-BODY WALK:", since the walk prints its own
     "HELD WALK:" line. A walk's lines outside ASCII (the encounter walk's
     triangle) print as their escapes. Measured Dec 12 on Tony's
     computer: 82, 13 and 17 s, about 2 minutes on a run. The Scene walk
     runs its real and planted passes at the same time (`"together"`,
     L-596, Dec 22, 2026): one after the other they had come to 854 s of
     the 900 a checker is given (`TOOL_TIMEOUT_SECONDS`).
   - A walk in a REAL browser (L-527, 2026-11-12):
     `walk_first_guide.js . <payload.json> [planted page]`, with Playwright
     and the npm package `plotly.js-dist-min@2.35.2` in the guide walk's own
     folder (`palomas_orrery_guide_walk`, its pinned list
     `tools/headless/guide_walk_library/`, above).
     It opens the real page in Chromium with WebGL, the CDN's Plotly served
     from that package and the driver's payload handed over in place of
     Pyodide, and does what a visitor does with the mouse: drags, taps the
     ring's centre (which must open the body's box), taps the menu's rows
     and the card's buttons at their centres, never scrolling first. It
     holds the ring to a Plotly scene annotation pinned at the same point,
     at two phone sizes upright (the room is built and tested upright,
     Tony's ruling of 2026-11-12), and walks the setting's states; at two
     sizes sideways it checks the line (its words, its place and the
     cards' yellow, read from the browser) and the paused card, that the
     picture still turns and zooms, and that turned upright the same step
     goes on. After Take me there it measures the swing: the camera
     straight down on Halley's drawn orbit, and the whole orbit on screen
     by Plotly's own camera, Halley above the Sun, clear of the card.
     Then the front page (Part 3; A3 since Dec 12, 2026): a first
     visitor's two lines and "Also here", "Show me around" and
     "Everything in the orrery" with their notes, 44 px or taller, no
     Tutorial row, A3's order and ten worlds; "Show me around" into the
     room with the guide; Skip and Back to the returning button and the
     Tutorial row; the switch deciding what that button opens;
     "Everything in the orrery" opening the list with no guide; Mars's
     row on a first visit opening on Mars with no guide (finding A); a
     browser that keeps nothing (`WALK_ONLY=front` walks this part alone).
     Since Dec 21, 2026 (L-595) the whole guide is walked twice at each
     size: from the room's address to "Stay here", and from the front
     page's "Show me around" to "Take me where we started" and Back
     (`WALK_ONLY=guide`), in a Chrome started so that it keeps the page
     behind it, as a phone's browser does (Playwright turns that off); the
     walk reads `persisted` and fails if the page was loaded instead. Then
     the landing case by case (`WALK_ONLY=start`), at the page's top: the
     page kept, left from its foot; loaded
     again with the counts held back, before them and after; a visitor who
     scrolls first, two distances, Chrome's own holding of the place
     turned off; the room opened by its own address; a browser that keeps
     nothing; planted pages, each caught by name.
     Its report names each step passed and whether the ring was
     drawn. A ring tap that opens nothing is tried again 4 px off, up to
     four, each said. On Tony's computer Playwright's own Chromium would not start
     (2026-11-12); `WALK_CHANNEL=chrome` runs it in the computer's Chrome
     (Edge 157 would not start that evening), in the browser's new
     headless mode, on
     a fresh profile of its own.
   - `walk_encounter.js . <payload.json> [planted page]` (L-529,
     2026-11-20): the room centred on Earth, its Encounters fold, its
     words and dates, the tap keeping the fold; the encounter booted with
     what the room kept (the harness's `selfStart`, as it starts itself);
     Play moving both twins, the Moon, L2 and the date, Pause holding,
     the slider, a tap pausing and opening the box; Back's link, and the
     room opening at the fold. On a page planted with a player that never
     advances it fails three checks of 26.
   - A CANDIDATE, not yet a file in either repository (v1.27, L-495):
     real pictures before a build. On the night of 2026-10-26 the
     direction arrows' styles and distances were rendered in the
     sandbox's Chromium from the real page, with the pinned Plotly bundle
     and the room's payload handed to the page in place of Pyodide, and
     Tony chose from those renders before anything was built. It shows
     what a visitor would see, which jsdom cannot; it is still not the
     phone. Until it is a file, say in the handoff that it was used and
     how.
   The page's CDN scripts are refused by the harness's loader, which
   serves the stand-in Plotly instead. Say in the handoff what was run
   this way and that the phone has not seen it.
