"""
check_encounters.py -- the gallery run's Encounters row: every encounter
card, its package under data/encounters/, and the plan it must agree with.

WHAT IT CHECKS (L-529, guided encounters; the brief's step 13)

    For every card in gallery/gallery_metadata.json that carries an
    "encounter" block:
    - THE CARD: its block names an id, a package under data/encounters/,
      a centre and its craft; its live address is exactly
      interactive.html?encounter=<id>; it is not also a scene; its package
      is on disk, ASCII, with LF line endings.
    - EVERY BODY SHARES THE MOMENTS: the package's moments rise; every
      body holds one position, one velocity and one speed for each of
      them, all numbers; each body's JPL name, less its id, is its
      entry's horizons_name today.
    - NO GAP IN THE HOURS: the frames are every whole UTC hour from the
      window's start to its end, none missing, none twice.
    - THE MINUTE WINDOWS ARE WHOLE: for each craft, every minute of its
      flyby window on its entry (path.events) is a moment of the package.
    - EACH PASS IS THE PLAN'S: the package's copy of each craft's flyby
      is its entry's event, field for field; the package holds a moment
      at the plan's closest (JPL's clock, TDB), the distance there is the
      plan's to 0.1 km, and no minute of the window is nearer. This is
      also the alarm if the orrery's plan ever moves a completed pass.
    - THE PAGE FETCHES IT AND THE NIGHT LEAVES IT: gallery/encounter.js
      and each package are in the maintenance run's SERVED_FILES (the
      live check compares them with the site); daily_run.py's
      night_allow_list lets the night touch nothing under
      data/encounters/; and documentation/check_cache_siblings.py knows
      the folder by name.

    It prints what it examined and how many of each. Its self-test runs
    first: each fault below is planted in a copy and must be caught, or
    the row fails -- a gap in the hours, a body short of a moment, a
    minute window cut, a pass moved on the entry, a card whose address is
    not its encounter's, the package missing from SERVED_FILES, and the
    night's allow-list holding data/encounters/; and in the story, the 2021
    flyby, a Hill sphere of another size, a gold stretch in the wrong
    place, a picture missing, a row that is not the export's, and a card's
    distance changed. Nothing is fetched.

    A STORY (a card whose encounter block says "story": true; since
    December 26, 2026, BepiColombo's arrival) is held to its own rules,
    check_story:
    - its craft's and the Sun's names are JPL's, its moments rise, and
      every list holds one value to a moment;
    - ITS PICTURES are every hour, and every quarter hour from the moment
      the package names, none missing, none twice;
    - ITS EVENTS are the ones its card names, by kind and day, and each is
      the plan's own event, held at the plan's moment and distance: a
      flyby of another year is refused;
    - THE HILL SPHERE at every moment is the Sun's distance times the
      exported row, and the craft's distance is its place's; INSIDE OR
      OUTSIDE at every moment, and the crossings, follow from the two;
    - ITS ROWS are the export's today, by value and unit;
    - THE CARD'S TYPED FIGURES agree with the package: the distance and
      day of the pass, the days it fired and Mio separated, the days of
      the two crossings in the Hill sphere's words, the loops' height
      above the surface, the sphere's smallest and largest, and the day of the
      smallest.

HOW TO RUN IT
    From VS Code: open this file and press Run. The gallery run runs it as
    its Encounters row. It needs no internet.

Role: check
Domain: gallery

Written November 20, 2026 with Anthropic's Claude Opus 5.5 (L-529,
slice 1: ESCAPADE's Earth flybys).
Updated December 26, 2026 with Anthropic's Claude Opus 5.6 (L-529:
BepiColombo's arrival, a story).
"""

import copy
import json
import math
import os
import re
import sys
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
METADATA = os.path.join(ROOT, "gallery", "gallery_metadata.json")
CONFIG = os.path.join(ROOT, "data", "objects_config.json")
ENC_DIR = "data/encounters/"
LIVE_PREFIX = "interactive.html?encounter="
MINUTE = 1.0 / 1440.0
EPS = 1e-6           # days: about 0.09 s, finer than JPL's printed Julian date


def calendar_jd(text):
    """A plan's moment, 'YYYY-MM-DD HH:MM' on JPL's clock (TDB), as a TDB
    Julian date. The calendar is read on its own clock, so no leap second
    enters."""
    d = datetime.strptime(text, "%Y-%m-%d %H:%M").replace(tzinfo=timezone.utc)
    return 2440587.5 + d.timestamp() / 86400.0


def utc_of(text):
    s = text.replace(" ", "T")
    if s.endswith("Z"):
        s = s[:-1] + "+00:00"
    d = datetime.fromisoformat(s)
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return d


def entry_of(config, slug):
    for o in config.get("objects", []):
        if o.get("slug") == slug:
            return o
    return None


def flyby(entry, centre_name):
    for ev in ((entry or {}).get("path") or {}).get("events") or []:
        if ev.get("kind") == "flyby" and ev.get("body") == centre_name:
            return ev
    return None


def encounter_cards(metadata):
    return [v for v in metadata.get("visualizations", [])
            if isinstance(v, dict) and isinstance(v.get("encounter"), dict)]


def check_card(card, read_text):
    """(failures, package) for one card. read_text(path) -> text or None."""
    bad = []
    enc = card["encounter"]
    cid = enc.get("id")
    if not isinstance(cid, str) or not cid:
        return ["card %s: its encounter block names no id" % card.get("id")], None
    if card.get("live") != LIVE_PREFIX + cid:
        bad.append("card %s: its address is %r, not %r" % (card.get("id"), card.get("live"),
                                                        LIVE_PREFIX + cid))
    if card.get("scene") is True:
        bad.append("card %s is both an encounter and a scene" % card.get("id"))
    if not isinstance(enc.get("centre"), str) or not isinstance(enc.get("craft"), list) \
            or not enc.get("craft"):
        bad.append("card %s: its encounter block names no centre or no craft" % card.get("id"))
    pkg_path = enc.get("package")
    if not isinstance(pkg_path, str) or not pkg_path.startswith(ENC_DIR) \
            or not pkg_path.endswith(".json"):
        bad.append("card %s: its package %r is not under %s" % (card.get("id"), pkg_path, ENC_DIR))
        return bad, None
    text = read_text(pkg_path)
    if text is None:
        bad.append("card %s: its package %s is not on disk" % (card.get("id"), pkg_path))
        return bad, None
    if any(ord(ch) > 127 for ch in text):
        bad.append("%s is not ASCII" % pkg_path)
    if "\r" in text:
        bad.append("%s has CR line endings" % pkg_path)
    try:
        pkg = json.loads(text)
    except ValueError as exc:
        bad.append("%s is not JSON: %s" % (pkg_path, exc))
        return bad, None
    if pkg.get("id") != cid:
        bad.append("%s is encounter %r, the card's is %r" % (pkg_path, pkg.get("id"), cid))
    return bad, pkg


def check_package(pkg, card, config, counts):
    """Failures for one package against its card and the config."""
    bad = []
    enc = card["encounter"]
    m = pkg.get("moments") or {}
    jds = m.get("jd_tdb") or []
    n = len(jds)
    if n < 2 or any(not isinstance(j, (int, float)) for j in jds):
        return ["its moments are fewer than two, or not numbers"]
    if any(not (jds[i] > jds[i - 1]) for i in range(1, n)):
        bad.append("its moments do not rise")
    if len(m.get("utc") or []) != n or len(m.get("frame") or []) != n:
        bad.append("its UTC or frame list is not one to a moment")
        return bad
    centre = entry_of(config, enc["centre"])
    if centre is None:
        return bad + ["its centre %r has no entry in the config" % enc["centre"]]
    bodies = pkg.get("bodies") or {}
    counts["bodies"] += len(bodies)
    counts["moments"] += n
    for slug, b in sorted(bodies.items()):
        for f in ("pos_km", "vel_kms", "speed_kms"):
            arr = b.get(f)
            if not isinstance(arr, list) or len(arr) != n:
                bad.append("%s: its %s holds %s values for %d moments"
                           % (slug, f, len(arr) if isinstance(arr, list) else "no", n))
                continue
            flat = [v for row in arr for v in (row if isinstance(row, list) else [row])]
            if any(not isinstance(v, (int, float)) or math.isnan(v) for v in flat):
                bad.append("%s: its %s holds something that is not a number" % (slug, f))
        e = entry_of(config, slug)
        hid = str(b.get("horizons_id"))
        tail = " (%s)" % hid
        jn = str(b.get("jpl_name") or "")
        name = jn[:-len(tail)] if jn.endswith(tail) else None
        if e is None:
            bad.append("%s has no entry in the config" % slug)
        elif name != e.get("horizons_name") or hid != str(e.get("horizons_id")):
            bad.append("%s: JPL's name %r and id %s are not its entry's (%r, %s)"
                       % (slug, jn, hid, e.get("horizons_name"), e.get("horizons_id")))
    # No gap in the hours.
    w = pkg.get("window") or {}
    try:
        w0, w1 = utc_of(w["start_utc"]), utc_of(w["end_utc"])
    except (KeyError, ValueError):
        return bad + ["its window's start or end cannot be read"]
    hours = int(round((w1 - w0).total_seconds() / 3600.0))
    frames = [utc_of(m["utc"][i]) for i in range(n) if m["frame"][i]]
    counts["hours"] += len(frames)
    want = [w0.timestamp() + 3600.0 * k for k in range(hours + 1)]
    got = [f.timestamp() for f in frames]
    if got != want:
        missing = sorted(set(want) - set(got))
        extra = sorted(set(got) - set(want))
        bad.append("its hours are not every hour of the window: %d frames for %d hours; "
                   "missing %s; extra %s"
                   % (len(got), hours + 1,
                      [datetime.fromtimestamp(t, timezone.utc).strftime("%Y-%m-%d %H:%M")
                       for t in missing[:3]],
                      [datetime.fromtimestamp(t, timezone.utc).strftime("%Y-%m-%d %H:%M")
                       for t in extra[:3]]))
    # The minute windows, and each pass.
    passes = {p.get("slug"): p for p in (pkg.get("passes") or []) if isinstance(p, dict)}
    for slug in enc.get("craft") or []:
        ev = flyby(entry_of(config, slug), centre["name"])
        if ev is None:
            bad.append("%s: its entry has no flyby of %s" % (slug, centre["name"]))
            continue
        a, z = calendar_jd(ev["window"][0]), calendar_jd(ev["window"][1])
        mins = int(round((z - a) / MINUTE))
        idx = {}
        for i, j in enumerate(jds):
            k = (j - a) / MINUTE
            if -EPS * 1440 <= k <= mins + EPS * 1440 and abs(k - round(k)) * MINUTE < EPS:
                idx[int(round(k))] = i
        counts["minutes"] += len(idx)
        if sorted(idx) != list(range(mins + 1)):
            bad.append("%s: its minute window %s to %s TDB holds %d of its %d minutes"
                       % (slug, ev["window"][0], ev["window"][1], len(idx), mins + 1))
            continue
        p = passes.get(slug)
        if p is None:
            bad.append("%s: the package holds no pass for it" % slug)
            continue
        counts["passes"] += 1
        if p.get("event") != ev:
            diff = sorted(k for k in set(ev) | set(p.get("event") or {})
                          if ev.get(k) != (p.get("event") or {}).get(k))
            bad.append("%s: the package's pass is not its entry's event (%s differ)"
                       % (slug, ", ".join(diff)))
        cj = calendar_jd(ev["closest"])
        i = p.get("index")
        if not isinstance(i, int) or not (0 <= i < n) or abs(jds[i] - cj) > EPS:
            bad.append("%s: the package's pass is not at the plan's closest, %s TDB"
                       % (slug, ev["closest"]))
            continue
        pos = bodies[slug]["pos_km"]
        d = math.sqrt(sum(c * c for c in pos[i]))
        if round(d, 1) != round(float(ev["dist_km"]), 1):
            bad.append("%s: %.1f km at the plan's closest, the plan's %.1f km"
                       % (slug, d, ev["dist_km"]))
        nearest = min(idx.values(), key=lambda q: sum(c * c for c in pos[q]))
        if nearest != i:
            bad.append("%s: a minute of its window, %s, is nearer than the plan's closest"
                       % (slug, m["utc"][nearest]))
    return bad


MONTHS = ("January February March April May June July August September "
          "October November December").split()


def day_words(utc):
    return "%s %d" % (MONTHS[utc.month - 1], utc.day)


def near_words(km, step):
    return "{:,.0f}".format(round(km / step) * step)


def low_between(jds, dist, i):
    """The least distance near moment i, between the package's points. Close
    to a low point the distance squared is a parabola in time, so the one
    through three points gives it; the nearest point alone can be 20 km
    high, being up to 2.5 minutes off."""
    t = [(jds[k] - jds[i]) * 86400.0 for k in (i - 1, i, i + 1)]
    y = [dist[k] ** 2 for k in (i - 1, i, i + 1)]
    d1 = (y[1] - y[0]) / (t[1] - t[0])
    d2 = (y[2] - y[1]) / (t[2] - t[1])
    a = (d2 - d1) / (t[2] - t[0])
    v = d1 + a * (t[1] - t[0])             # the slope at the middle point
    return math.sqrt(y[1] - v * v / (4 * a)) if a > 0 else dist[i]


def check_story(pkg, card, config, export, words, counts):
    """Failures for a story's package against its card, the plan, the
    exported rows and the orrery's words for it."""
    bad = []
    enc = card["encounter"]
    m, c, sun = pkg.get("moments") or {}, pkg.get("craft") or {}, pkg.get("sun") or {}
    jds, hill = m.get("jd_tdb") or [], pkg.get("hill_km") or []
    n = len(jds)
    lists = {"utc": m.get("utc"), "frame": m.get("frame"), "the craft's pos_km": c.get("pos_km"),
             "dist_km": c.get("dist_km"), "outside": c.get("outside"),
             "the Sun's pos_km": sun.get("pos_km"), "hill_km": hill}
    short = [k for k, v in lists.items() if not isinstance(v, list) or len(v) != n]
    if n < 2 or short:
        return ["%s: not one value to a moment" % (", ".join(short) or "its moments")]
    if any(not (jds[i] > jds[i - 1]) for i in range(1, n)):
        bad.append("its moments do not rise")
    counts["moments"] += n
    counts["bodies"] += 2
    centre, e = entry_of(config, enc["centre"]), entry_of(config, enc["craft"][0])
    if centre is None or e is None:
        return bad + ["its centre or its craft has no entry in the config"]
    if c.get("jpl_name") != "%s (%s)" % (e["horizons_name"], e["horizons_id"]):
        bad.append("JPL's name %r is not its entry's %r" % (c.get("jpl_name"), e["horizons_name"]))
    if sun.get("jpl_name") != "Sun (10)":
        bad.append("JPL's name for the Sun reads %r" % sun.get("jpl_name"))
    # The pictures: every hour, and closer from the moment it names.
    w = pkg.get("window") or {}
    w0, w1, wf = utc_of(w["start_utc"]), utc_of(w["end_utc"]), utc_of(w["fine_from_utc"])
    step = 60 * int(w["fine_step_min"])
    want = {w0.timestamp() + 3600 * k for k in range(int((w1 - w0).total_seconds() // 3600) + 1)}
    want |= {wf.timestamp() + step * k for k in range(int((w1 - wf).total_seconds() // step) + 1)}
    got = [utc_of(m["utc"][i]).timestamp() for i in range(n) if m["frame"][i]]
    counts["hours"] += len(got)
    if got != sorted(want):
        bad.append("its pictures are not every one of the window: %d for %d" % (len(got), len(want)))
    # The events, by kind and day, and each the plan's own.
    evs = [(x.get("kind"), x.get("day")) for x in enc.get("events") or []]
    held = pkg.get("events") or []
    if [(x["event"].get("kind"), str(x["event"].get("closest"))[:10]) for x in held] != evs or not evs:
        bad.append("its events are not the ones its card names, %s" % evs)
    for x in held:
        ev = x["event"]
        if ev not in ((e.get("path") or {}).get("events") or []):
            bad.append("its %s of %s is not its entry's event" % (ev.get("kind"), ev.get("closest")))
        i = x.get("index")
        if not isinstance(i, int) or not 0 <= i < n or abs(jds[i] - calendar_jd(ev["closest"])) > EPS:
            bad.append("its %s is not at the plan's moment, %s TDB" % (ev.get("kind"), ev.get("closest")))
        elif round(c["dist_km"][i], 1) != round(float(ev["dist_km"]), 1):
            bad.append("its %s is %.1f km away, the plan's %.1f km"
                       % (ev.get("kind"), c["dist_km"][i], ev["dist_km"]))
        else:
            counts["passes"] += 1
    # The rows, the export's today.
    rows = export.get("rows") or {}
    for name, r in sorted((pkg.get("rows") or {}).items()):
        now = rows.get(name) or {}
        if (r.get("value"), r.get("unit")) != (now.get("value"), now.get("unit")):
            bad.append("its row %s is %s %s, the export's %s %s: run tools/encounter_fetch.py %s"
                       % (name, r.get("value"), r.get("unit"), now.get("value"), now.get("unit"),
                          pkg.get("id")))
    val = {k: r["value"] for k, r in (pkg.get("rows") or {}).items()}
    # Every moment: the two distances, the sphere, inside or outside.
    def size(p):
        return math.sqrt(sum(v * v for v in p))
    factor = (rows.get(pkg.get("hill_row")) or {}).get("value") or 0
    off_d = max(abs(size(c["pos_km"][i]) - c["dist_km"][i]) for i in range(n))
    off_h = max(abs(size(sun["pos_km"][i]) * factor - hill[i]) for i in range(n))
    if off_d > 0.2:
        bad.append("its craft's distance is %.1f km from its place's" % off_d)
    if off_h > 0.2:
        bad.append("its Hill sphere is %.1f km from the Sun's distance times the row" % off_h)
    out = [1 if c["dist_km"][i] > hill[i] else 0 for i in range(n)]
    cross = [{"way": "out" if out[i] else "in", "index": i} for i in range(1, n) if out[i] != out[i - 1]]
    if out != c["outside"] or cross != pkg.get("crossings"):
        bad.append("its outside stretch does not agree with the crossings")
    counts["story"] += n
    # The card's typed figures, and the words' days.
    if not words:
        return bad + ["the export holds no words %r for it" % enc.get("words")]
    cardw = words["card"]
    items = " ".join(cardw["items"])
    def says(text, piece, what):
        if piece not in text:
            bad.append("the words do not say %r (%s)" % (piece, what))
    utc = [utc_of(u) for u in m["utc"]]
    if len(held) == 2 and len(cross) == 3 and not bad:
        fly, arr = held[0]["index"], held[1]["index"]
        says(items, "On %s, %d, it got as close as %s km from Mercury's center" % (day_words(utc[fly]), utc[fly].year,
             near_words(c["dist_km"][fly], 1000)), "the pass")
        burn = re.search(r"on %s, at about ([\d,]+) km above the surface, it fired its thrusters"
                         % day_words(utc[arr]), items)
        if not burn:
            bad.append("the words do not say the burn's day and height (the arrival)")
        says(items, "on %s Japan's orbiter, Mio, was released about " % day_words(utc[pkg["marks"][0]["index"]]), "Mio")
        lows = [low_between(jds, c["dist_km"], x["low"]) - val["MERCURY_RADIUS_KM"] for x in pkg["loops"]]
        counts["lows"] = "%.0f to %.0f km" % (min(lows), max(lows))
        says(cardw["chart"][2], "%s to %s km" % (near_words(min(lows), 10), near_words(max(lows), 10)),
             "the loops' heights, %.0f to %.0f km" % (min(lows), max(lows)))
        # The four points and the i panel's lines: their days, and what is
        # worked from the path. ESA's height at the burn is ESA's, near JPL's.
        def short(i):
            return day_words(utc[i])[:3] + day_words(utc[i])[len(MONTHS[utc[i].month - 1]):]
        far = max((i for i in range(fly + 1, arr) if out[i]), key=lambda i: c["dist_km"][i])
        mio = pkg["marks"][0]["index"]
        for i, p in zip((fly, far, arr, mio), words["points"]):
            says(p, short(i) + ": ", "a point's day")
        up = re.search(r"([\d,]+) km up", words["points"][2])
        if not up or abs(float(up.group(1).replace(",", "")) - lows[0]) > 10:
            bad.append("the burn's height in the words is not within 10 km of JPL's %.0f km" % lows[0])
        if burn and up and burn.group(1) != up.group(1):
            bad.append("the burn's height is %s km on the card and %s at point 3" % (burn.group(1), up.group(1)))
        told = " ".join(words["panel"]["arrival"]["lines"])
        mission = " ".join(words["panel"]["mission"]["lines"])
        # Mio's release: JPL's own height at that minute, and ESA's, which is
        # another; each is printed with whose it is. The rounded one is ESA's.
        jpl = c["dist_km"][mio] - val["MERCURY_RADIUS_KM"]
        says(told, "JPL's path puts it about %s km up at that minute" % near_words(jpl, 100), "JPL's height for Mio")
        esa = re.search(r"ESA says it was ([\d,]+) km above the surface", told)
        near = near_words(float(esa.group(1).replace(",", "")), 100) if esa else "?"
        for text in (items, words["points"][3]):
            says(text, "released%s about %s km" % ("," if text != items else "", near), "ESA's height for Mio")
        # The first loop after the burn: ESA's hours, near JPL's.
        first = (jds[pkg["loops"][1]["low"]] - jds[pkg["loops"][0]["low"]]) * 24
        ran = re.search(r"in loops of (\d+) hours", mission)
        if not ran or abs(float(ran.group(1)) - first) > 1.5:
            bad.append("the first loops' hours in the words are not near JPL's %.1f" % first)
        # Where the arrival began, before the package's days: one figure,
        # said alike on the card, in the craft's box and in the i panel.
        began = re.search(r"arrival began on (\w+ \d+, \d{4}, about [\d.]+ million km from Mercury)", words["craft_box"]["start"])
        for text in (cardw["opening"], mission):
            says(text, began.group(1) if began else "the start", "where the arrival began")
        speed = size([c["pos_km"][fly + 1][k] - c["pos_km"][fly - 1][k] for k in range(3)]) / (
            (jds[fly + 1] - jds[fly - 1]) * 86400.0)
        away = math.sqrt(2 * rows["MERCURY_GM_KM3_S2"]["value"] / c["dist_km"][fly])
        says(told, "about %s km from Mercury's center at %.2f km/s. Escaping Mercury from there takes %.2f km/s"
             % (near_words(c["dist_km"][fly], 1000), speed, away), "the pass's speed and the escape speed")
        last = [x for x in pkg["loops"] if x["whole"]][-1]
        says(told, "from about %s to %s km above the surface, every %.1f hours" % (
             near_words(lows[pkg["loops"].index(last)], 10),
             near_words(c["dist_km"][last["far"]] - val["MERCURY_RADIUS_KM"], 10),
             (jds[pkg["loops"][-1]["low"]] - jds[pkg["loops"][-5]["low"]]) * 24 / 4), "the last loops")
        counts["worked"] = ("%.3f km/s at the pass, %.3f to escape; the last loops to %.0f km"
                            % (speed, away, c["dist_km"][last["far"]] - val["MERCURY_RADIUS_KM"]))
        hs = words["features"]["hill_sphere"]
        hw = " ".join(hs["box"]["measure"])
        says(hw, "around %s and came back inside around %s" % (day_words(utc[cross[1]["index"]]),
             day_words(utc[cross[2]["index"]])), "the crossings")
        says(" ".join(hs["box"]["infer"]), "about %s km, and largest when farthest, about %s km"
             % (near_words(val["MERCURY_HILL_SPHERE_SMALLEST_KM"], 1000),
                near_words(val["MERCURY_HILL_SPHERE_LARGEST_KM"], 1000)), "the sphere's sizes")
        near = min(range(n), key=lambda i: hill[i])
        says(" ".join(hs["panel"]["infer"]), "at the smallest, on %s, 2026" % day_words(utc[near]),
             "Mercury nearest the Sun")
        counts["words"] += 22
    return bad


def check_wiring(cards, served_files, allow, known_folders):
    bad = []
    need = ["gallery/encounter.js"]
    if any(c["encounter"].get("story") is True for c in cards):
        need += ["gallery/encounter_story.js", "data/objects_export.json"]
    for f in need:
        if f not in served_files:
            bad.append("%s is not in the maintenance run's SERVED_FILES" % f)
    for c in cards:
        p = c["encounter"].get("package")
        if p not in served_files:
            bad.append("%s is not in the maintenance run's SERVED_FILES" % p)
    files, folders = allow
    held = [f for f in files if f.startswith(ENC_DIR)] + \
        [f for f in folders if ENC_DIR.startswith(f) or f.startswith(ENC_DIR)]
    if held:
        bad.append("the night's allow-list holds %s" % ", ".join(held))
    if "encounters" not in known_folders:
        bad.append("documentation/check_cache_siblings.py does not know data/encounters/")
    return bad


def run_all(metadata, config, read_text, served_files, allow, known_folders):
    counts = {"cards": 0, "bodies": 0, "moments": 0, "hours": 0, "minutes": 0, "passes": 0,
              "story": 0, "words": 0}
    export = json.loads(read_text("data/constants_export.json") or "{}")
    told = json.loads(read_text("data/objects_export.json") or "{}").get("encounter_words") or {}
    bad = []
    cards = encounter_cards(metadata)
    counts["cards"] = len(cards)
    for c in cards:
        cb, pkg = check_card(c, read_text)
        bad.extend(cb)
        if pkg is not None:
            if c["encounter"].get("story") is True:
                found = check_story(pkg, c, config, export,
                                    told.get(c["encounter"].get("words")), counts)
            else:
                found = check_package(pkg, c, config, counts)
            bad.extend("%s: %s" % (c["encounter"]["id"], s) for s in found)
    bad.extend(check_wiring(cards, served_files, allow, known_folders))
    return bad, counts


def load_real():
    with open(METADATA, "r", encoding="utf-8") as f:
        metadata = json.load(f)
    with open(CONFIG, "r", encoding="utf-8") as f:
        config = json.load(f)
    sys.path.insert(0, ROOT)
    sys.path.insert(0, os.path.join(ROOT, "documentation"))
    import gallery_maintenance_run as gmr
    import daily_run
    import check_cache_siblings
    allow = daily_run.night_allow_list(ROOT)

    def read_text(rel):
        p = os.path.join(ROOT, rel.replace("/", os.sep))
        if not os.path.exists(p):
            return None
        with open(p, "rb") as f:
            return f.read().decode("latin-1")
    return (metadata, config, read_text, list(gmr.SERVED_FILES), allow,
            dict(check_cache_siblings.KNOWN_FOLDERS))


def self_test(real):
    """Each fault planted in a copy must be caught. Returns the faults that
    were not."""
    metadata, config, read_text, served, allow, known = real
    cards = [c for c in encounter_cards(metadata) if c["encounter"].get("story") is not True]
    if not cards:
        return ["there is no encounter card to plant faults in"]
    card = cards[0]
    pkg = json.loads(read_text(card["encounter"]["package"]))
    pkg_path = card["encounter"]["package"]
    missed = []

    def caught(label, md=None, cfg=None, pk=None, sv=None, al=None, kn=None, words=None,
               at=None):
        def rt(rel):
            if pk is not None and rel == (at or pkg_path):
                return json.dumps(pk)
            return read_text(rel)
        bad, _c = run_all(md or metadata, cfg or config, rt, sv or served,
                          al or allow, kn or known)
        hit = [b for b in bad if words in b]
        print("  %s planted: %s -> %s" % ("ok  " if hit else "MISS", label,
                                          hit[0] if hit else "not caught"))
        if not hit:
            missed.append(label)

    # A gap in the hours: one hourly frame taken out (every list in step).
    p1 = copy.deepcopy(pkg)
    k = [i for i, f in enumerate(p1["moments"]["frame"]) if f][100]
    for f in ("jd_tdb", "utc", "frame"):
        del p1["moments"][f][k]
    for b in p1["bodies"].values():
        for f in ("pos_km", "vel_kms", "speed_kms"):
            del b[f][k]
    for p in p1["passes"]:
        p["index"] -= 1 if p["index"] > k else 0
    caught("an hour taken out of the frames", pk=p1, words="not every hour")
    # A body short of a moment.
    p2 = copy.deepcopy(pkg)
    slug = sorted(p2["bodies"])[0]
    p2["bodies"][slug]["speed_kms"] = p2["bodies"][slug]["speed_kms"][:-1]
    caught("a body short of a moment", pk=p2, words="speed_kms holds")
    # A minute window cut: a minute of the first craft's window taken out.
    p3 = copy.deepcopy(pkg)
    craft = card["encounter"]["craft"][0]
    pi = [p for p in p3["passes"] if p["slug"] == craft][0]["index"]
    cut = pi + 5
    for f in ("jd_tdb", "utc", "frame"):
        del p3["moments"][f][cut]
    for b in p3["bodies"].values():
        for f in ("pos_km", "vel_kms", "speed_kms"):
            del b[f][cut]
    caught("a minute cut from a flyby window", pk=p3, words="minute window")
    # The plan moves a completed pass: the entry's distance changed.
    c4 = copy.deepcopy(config)
    ev = flyby(entry_of(c4, craft), entry_of(c4, card["encounter"]["centre"])["name"])
    ev["dist_km"] = float(ev["dist_km"]) + 2.0
    caught("the plan's pass moved 2 km on the entry", cfg=c4, words="is not its entry's event")
    # A card whose address is not its encounter's.
    m5 = copy.deepcopy(metadata)
    for v in encounter_cards(m5):
        v["live"] = "interactive.html?encounter=another"
    caught("a card opening another encounter's address", md=m5, words="its address is")
    # The package missing from SERVED_FILES.
    caught("the package missing from SERVED_FILES",
           sv=[s for s in served if s != pkg_path], words="SERVED_FILES")
    # The night's allow-list holding data/encounters/.
    caught("the night's allow-list holding data/encounters/",
           al=(allow[0], list(allow[1]) + ["data/encounters/"]), words="allow-list holds")
    # The story's own faults.
    stories = [c for c in encounter_cards(metadata) if c["encounter"].get("story") is True]
    if not stories:
        return missed + ["there is no story to plant faults in"]
    st = stories[0]["encounter"]
    spath = st["package"]
    real_s = read_text(spath)
    plan = entry_of(config, st["craft"][0])["path"]["events"]
    centre = entry_of(config, st["centre"])["name"]

    s1 = json.loads(real_s)
    s1["events"][0]["event"] = [ev for ev in plan if ev["kind"] == "flyby" and ev["body"] == centre][0]
    caught("the flyby of 2021 for the one of 2026", pk=s1, at=spath, words="not the ones its card names")
    m7 = copy.deepcopy(metadata)
    for v in encounter_cards(m7):
        if v["encounter"].get("story") is True:
            v["encounter"]["events"][0]["day"] = "2021-10-01"
    caught("a card naming the flyby of 2021", md=m7, words="not the ones its card names")
    s2 = json.loads(real_s)
    s2["hill_km"][700] += 500.0
    caught("a Hill sphere 500 km too large at one moment", pk=s2, at=spath, words="its Hill sphere is")
    s3 = json.loads(real_s)
    s3["craft"]["outside"][s3["crossings"][1]["index"]] = 0
    caught("the gold stretch an hour short", pk=s3, at=spath, words="outside stretch")
    s4 = json.loads(real_s)
    s4["moments"]["frame"][300] = 0
    caught("a picture missing from the story", pk=s4, at=spath, words="its pictures are not every one")
    s5 = json.loads(real_s)
    s5["rows"]["MERCURY_SODIUM_TAIL_WIDTH_KM"]["value"] = 4300.0
    caught("a tail's width that is not the export's", pk=s5, at=spath, words="its row MERCURY_SODIUM_TAIL_WIDTH_KM")
    s6 = json.loads(read_text("data/objects_export.json"))
    its = s6["encounter_words"][st["words"]]["card"]["items"]
    its[0] = its[0].replace("88,000", "98,000")
    caught("the card's 88,000 km changed to 98,000", pk=s6, at="data/objects_export.json", words="the pass")
    s7 = json.loads(read_text("data/objects_export.json"))
    its = s7["encounter_words"][st["words"]]
    its["points"][1] = its["points"][1].replace("Nov 6", "Nov 7")
    caught("point 2 dated a day late", pk=s7, at="data/objects_export.json", words="a point's day")
    s8 = json.loads(read_text("data/objects_export.json"))
    its = s8["encounter_words"][st["words"]]["panel"]["arrival"]["lines"]
    its[1] = its[1].replace("0.71", "0.61")
    caught("the escape speed changed to 0.61", pk=s8, at="data/objects_export.json", words="the escape speed")
    s9 = json.loads(read_text("data/objects_export.json"))
    its = s9["encounter_words"][st["words"]]
    its["points"][3] = its["points"][3].replace("8,800", "8,500")
    caught("Mio's height at point 4 changed to 8,500 km", pk=s9, at="data/objects_export.json", words="ESA's height for Mio")
    return missed


def main():
    print("=== Encounters (L-529): the cards, their packages, the plan, the night ===")
    real = load_real()
    missed = self_test(real)
    bad, counts = run_all(*real)
    cards = encounter_cards(real[0])
    for c in cards:
        print("  examined: card %s -> %s (%s)" % (c["id"], c["encounter"].get("package"),
                                              ", ".join(c["encounter"].get("craft") or [])))
    print("  examined: %d card(s); %d bodies at %d moments in all; %d hourly frames; "
          "%d flyby minutes; %d passes held to the plan; the story's Hill sphere and "
          "outside stretch at %d moments; %d of its typed figures and days"
          % (counts["cards"], counts["bodies"], counts["moments"], counts["hours"],
             counts["minutes"], counts["passes"], counts["story"], counts["words"]))
    print("  examined: SERVED_FILES, the night's allow-list (%d files, folders %s), "
          "the sibling check's known folders (%s)"
          % (len(real[4][0]), ", ".join(real[4][1]), ", ".join(sorted(real[5]))))
    print("  worked out: each loop's lowest height above the surface, %s" % counts.get("lows"))
    print("  worked out: %s" % counts.get("worked"))
    for b in bad:
        print("  FAIL " + b)
    if missed:
        print("  FAIL the self-test missed: " + "; ".join(missed))
    if not cards:
        print("  FAIL no encounter card was found, so nothing was examined")
    ok = not bad and not missed and bool(cards)
    print("=== %s ===" % ("PASS" if ok else "FAIL"))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
