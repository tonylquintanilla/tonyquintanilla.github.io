# Paloma's Orrery - Module Index

**Generated:** December 31, 2026 by `module_atlas.py`  
**Repository:** Paloma's Orrery - Solar System Visualization Suite  
**Philosophy:** Data Preservation is Climate Action

This file and `MODULE_ATLAS.md` are generated from the SAME scan
(see `module_atlas.py`) -- they cannot diverge from each other the
way the old hand-maintained MODULE_INDEX.md did. This is the light,
human-browsable view; `MODULE_ATLAS.md` is the deep reference
(functions, dependencies, consumers) meant for AI-assisted queries.

**Total Python Files:** 71  
**Total Lines of Code (non-blank):** 46,190  
**Total Public Functions/Classes:** 843

## Classification Coverage

**Undetermined role (15).** No valid `Role:` tag in the module docstring. Not guessed -- add the tag and re-run `add_docstrings.py`, then this file.

- `tools/check_as_built_names.py`
- `tools/check_encounters.py`
- `tools/check_tree_parents.py`
- `tools/encounter_fetch.py`
- `tools/exhibit_store_editor.py`
- `tools/record_earth_scene.py`
- `tools/store_writer.py`
- `sweep_collapsed_features.py`
- `tools/test_compose_children.py`
- `tools/test_curve_error.py`
- `tools/test_exhibit_store_editor.py`
- `tools/test_kepler_solver.py`
- `tools/test_mirror_constants.py`
- `tools/test_pole_of_date.py`
- `tools/test_store_writer.py`

**Undetermined domain (8).** No valid `Domain:` tag.

- `tools/check_as_built_names.py`
- `tools/check_tree_parents.py`
- `tools/exhibit_store_editor.py`
- `tools/record_earth_scene.py`
- `tools/store_writer.py`
- `sweep_collapsed_features.py`
- `tools/test_exhibit_store_editor.py`
- `tools/test_store_writer.py`


---

## Visualization Modules

| Module | Description |
|--------|-------------|
| `presentation.py` | Layout, axes, colors, title, and layer ordering. (301 lines) |
| `render_events.py` | Perihelion and event_link markers. (20 lines) |
| `render_objects.py` | Object markers, center marker, and labels. (63 lines) |
| `render_orbits.py` | Osculating (and mean-elements) conics. (297 lines) |
| `render_spacecraft.py` | A spacecraft's path, or a comet's on an open path, drawn from its served positions. (435 lines) |

---

## Orbital Mechanics & Calculations

| Module | Description |
|--------|-------------|
| `compose_children.py` | A child drawn at its parent's place in the root. (130 lines) |
| `resolver.py` | SceneSpec -> AssemblyContext. (258 lines) |

---

## Data Catalogs & Constants

| Module | Description |
|--------|-------------|
| `catalog.py` | Object catalog from objects_config.json. (39 lines) |
| `models.py` | Data structures for the solar system assembler. (122 lines) |
| `pole_of_date.py` | The geometry of Earth's pole and tilt of date, for the gallery cache builder. (143 lines) |

---

## Cache Management

| Module | Description |
|--------|-------------|
| `cache_reader.py` | Reads the served gallery cache. (81 lines) |
| `gallery_cache_builder.py` | - standalone nightly builder for the Paloma's Orrery web gallery cache (Phase 1b, ledger L-098). GALLERY repo tool. (5,443 lines) |

---

## Save, Export & Pipeline Utilities

| Module | Description |
|--------|-------------|
| `assemble.py` | Top-level orchestration: scene_spec -> AssemblyResult. (163 lines) |

---

## Utility & Helper Modules

| Module | Description |
|--------|-------------|
| `errors.py` | Stable exception classes for the solar system assembler. (39 lines) |

---

## Developer Tools

| Module | Description |
|--------|-------------|
| `add_docstrings.py` | Two related tools for module-level docstrings. (1,210 lines) |
| `check_cache_in_step.py` | - the served cache holds the same objects and the same shells as data/objects_config.json. (364 lines) |
| `check_constants_links.py` | - two checks over the gallery's links into the orrery's store, sharing the mirror's own reading so one cause prints one explanation. (310 lines) |
| `check_drawings.py` | - every stored drawing the served config names is pulled, served, and the drawing it claims to be. (667 lines) |
| `check_horizons_confirmations.py` | - every object the website takes from the orrery's list has been confirmed against JPL Horizons, recently, and has not changed since; and each period it prints from JPL too (L-395, L-431). (259 lines) |
| `daily_run.py` | - the gallery's Daily Run (L-281, Tony's design of 2026-09-27). (2,022 lines) |
| `debug_encke_tp.py` | - run the EXACT same live Horizons query gallery_cache_builder.py's fetch_solution_tp() makes for Encke, and print the complete raw response text. (61 lines) |
| `drawer_places.py` | - where a card sits in the Solar System room's drawer. (326 lines) |
| `fingerprint.py` | L-080 semantic fingerprint. (98 lines) |
| `front_page_card.py` | - the gallery editor's half of the front page's "Happening now" cards (L-615): which card may be chosen, until when, and with which picture. (169 lines) |
| `gallery_cleanup.py` | Remove orphan gallery files not in gallery_metadata.json. (184 lines) |
| `gallery_editor.py` | Gallery Editor for Paloma's Orrery -- schema version 2 (L-287). (2,144 lines) |
| `gallery_json_fixer.py` | Gallery JSON Fixer - Update older gallery JSON files for current viewer. (485 lines) |
| `gallery_maintenance_run.py` | One pass over the gallery's generators and checkers. (2,160 lines) |
| `gallery_studio.py` | Gallery Studio - Interactive HTML Export Tool for Paloma's Orrery (5,545 lines) |
| `guestbook_updater.py` | - look after the lobby's guest book (L-281). (555 lines) |
| `inspect_staging.py` | - read the results of a gallery_cache_builder.py dry-run and print a plain-language summary (real dates, TP values, point counts), so you can check them without opening the raw JSON files by hand. (131 lines) |
| `json_converter.py` | Gallery JSON Converter - Extract Plotly figures from HTML and save as JSON. (883 lines) |
| `link_card.py` | - a LINK CARD: a card that is only a link to another website, made by the gallery editor's New Link Card window (L-540). (159 lines) |
| `mirror_constants.py` | - write the orrery's exported numbers into data/objects_config.json, and name every link it cannot serve yet. (808 lines) |
| `mirror_objects.py` | - write each served object's identity, description and NASA link into data/objects_config.json from the orrery's objects export, and name every difference it finds. (755 lines) |
| `module_atlas.py` | Codebase encyclopedia generator for Paloma's Orrery (855 lines) |
| `night_push.py` | Push the night's one commit to main, and when another push got there first, replay it on top or yield to that push. (222 lines) |
| `pull_constants_export.py` | - copy the orrery's constants export into the gallery, and record the SHA it came from. (247 lines) |
| `pull_drawings.py` | - copy the orrery's stored drawings into the gallery, and record the SHA they came from. (211 lines) |
| `pull_objects_export.py` | - copy the orrery's objects export into the gallery, and record the SHA it came from. (111 lines) |
| `scene_card.py` | - a SCENE: a shared link from the Solar System room kept as a card, made by the gallery editor's New Scene window (L-519, Featured's rethink). (337 lines) |
| `serve_gallery.py` | - serve this repo over http://localhost and open the assembler dev page in a browser. (107 lines) |
| `surface_words.py` | - carry the planets', Earth's and the Sun's surfaces' words from the orrery to the website, and keep the record the website's check reads (L-558, the folds after Mars: the second pass's first build, seven planets' surfaces). (725 lines) |
| `sweep_report.py` | Which cards sweep on a phone in portrait, and why. (152 lines) |
| `test_artifact1_earth.py` | Artifact 1 (Earth alone) end-to-end, CPython side. (164 lines) |
| `test_drawer_places.py` | - checks tools/drawer_places.py, the logic behind the gallery editor's drawer tree and its Places list (L-519 part 2, Featured's rethink), without opening the editor. (333 lines) |
| `test_drawn_orbit.py` | - an orbit whose period is taken around the solar system's barycentre is drawn around the barycentre, moved to where the barycentre sits seen from the Sun; and every way of getting that wrong is caught (L-431, build 3). (268 lines) |
| `test_front_page_card.py` | - checks tools/front_page_card.py, the logic behind the gallery editor's front page boxes and checklist (L-615), without opening the window. (223 lines) |
| `test_gallery_cache_builder_offline.py` | Offline smoke test for gallery_cache_builder.py. Mocks the Horizons fetch layer (no network) and exercises the pipeline: first-build -> derive -> structural validation -> atomic swap, a nightly re-run (shrink gate), and the Guard v2 MONITOR path (warn + keep, never reject). Run: python3 this_file.py (4,354 lines) |
| `test_guestbook_updater.py` | - the guest book updater, checked offline (L-281). (315 lines) |
| `test_link_card.py` | - checks tools/link_card.py, the logic behind the gallery editor's New Link Card window (L-540), without opening the window. (145 lines) |
| `test_mirror_objects.py` | - tools/mirror_objects.py does what it says, on fixtures where each refusal and each kind of write must happen, and then on the real config. (781 lines) |
| `test_night_push.py` | A night whose push is refused replays its commit, yields or ends red, as night_push.py says it does; and proof that this check can fail. (580 lines) |
| `test_pull_failures.py` | - a pull that cannot fetch fails by name, writes nothing, and the mirror after it does not run; and proof that this check can fail. (524 lines) |
| `test_scene_card.py` | - checks tools/scene_card.py, the logic behind the gallery editor's New Scene window (L-519, Featured's rethink), without opening the window. (213 lines) |
| `test_served_list.py` | - the live check's positions files come from the website's config, a body that crosses e = 1 changes the list by itself, and proof that the live check can fail. (249 lines) |

---

## Undetermined -- Needs a Role: Tag

| Module | Description |
|--------|-------------|
| `check_as_built_names.py` | - every code name the as-built pages give in backticks is found in the code it belongs to: INTERACTIVE_AS_BUILT.md and CACHE_BUILDER_AS_BUILT.md (PAGES). (584 lines) |
| `check_encounters.py` | - the gallery run's Encounters row: every encounter card, its package under data/encounters/, and the plan it must agree with. (626 lines) |
| `check_tree_parents.py` | - every object's parent in data/objects_config.json is the centre JPL is asked around for it. (195 lines) |
| `encounter_fetch.py` | - ask JPL Horizons, fresh, for an encounter's bodies around its centre, and write the encounter's package under data/encounters/. (973 lines) |
| `exhibit_store_editor.py` | - edit the words a visitor reads in the exhibit rooms, and tick what each room opens on. L-334 pieces 3 and 4. (690 lines) |
| `record_earth_scene.py` | Tools/record_earth_scene.py -- re-record documentation/payload_earth_scene.json, the saved Earth scene four checks compose the Earth room from. (105 lines) |
| `store_writer.py` | - change the WORDS in data/objects_config.json without disturbing anything else. L-334 piece 2. (1,438 lines) |
| `sweep_collapsed_features.py` | DISCOVERY ONLY. Finds every drawable thing in the gallery whose own identity -- its name, its colour, and therefore its link -- is not stored with it in data/objects_config.json. Fixes nothing. Prints a list. (228 lines) |
| `test_compose_children.py` | - the moons in the Solar System room are drawn where their planets are, by ADDING, and their distance is their own. (299 lines) |
| `test_curve_error.py` | - a marker placed between served points prints an error never smaller than its real miss. (496 lines) |
| `test_exhibit_store_editor.py` | - the editor's logic, checked without opening a window. L-334 piece 5, the editor's half. (412 lines) |
| `test_kepler_solver.py` | - the assembler's Kepler solver gives the right answer for every eccentricity and every mean anomaly, or it says so. (204 lines) |
| `test_mirror_constants.py` | - the mirror writes what it should, refuses what it must, and leaves everything else alone. (735 lines) |
| `test_pole_of_date.py` | Offline checks of Earth's pole and tilt of date as the gallery cache builder computes them. (228 lines) |
| `test_store_writer.py` | - the in-place writer does what it says, and refuses what it must. L-334 piece 5, the writer's half. (1,032 lines) |

---

*Generated by `module_atlas.py` -- Paloma's Orrery Developer Tools. For function-level detail, dependencies, and consumers, see `MODULE_ATLAS.md`.*
