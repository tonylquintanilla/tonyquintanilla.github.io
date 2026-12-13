"""
test_compose_children.py -- the moons in the Solar System room are drawn
where their planets are, by ADDING, and their distance is their own.

L-515 (one nested tree), step 2b, part 1; Tony's rulings 13 and 14 of
2026-11-09. gallery/assembler/compose_children.py draws each object fetched
around a body the root draws (the Moon, Io, Titan, Pluto, Charon) at its
parent's place: its own JPL elements around the parent plus the parent's
position from its own elements around the Sun, for the same minute.

WHAT IT CHECKS
  1. Worked cases on made-up elements: a child on a circle around a parent
     on a circle lands at the sum; its orbit is centred on the parent's
     marker, its widest point a(1 + e) from it; the marker carries the
     child's own position (rel_au) and the parent's (parent_au), and
     rel_au is the child's elements' answer exactly, never a difference.
  2. The real served cache and config, the files the browser fetches:
     every object whose center_slug is a body the root draws is found in
     config order; each composed marker is the parent's marker plus the
     child's own answer to 1e-12 AU; each child's printed distance (from
     rel_au) equals its own elements' distance; a child of a body the
     root does not draw is not composed.
  3. The root's driver in interactive.html composes them by this module
     and the page loads it.

WHAT MAKES IT FAIL
  Any of the above, each named. A SELF-TEST first runs the cases on three
  broken copies -- the parent SUBTRACTED, the orbit left at the Sun, and
  rel_au worked out as the sum minus the parent (the retired difference)
  -- and each must turn them red.

RUN (from the gallery root):  python tools/test_compose_children.py

Role: test
Domain: assembler

Written November 10, 2026 with Anthropic's Claude Opus 5.5 (L-515 step 2b,
part 1).
Updated November 19, 2026 with Anthropic's Claude Opus 5.5 (L-297, the
Lagrange points: a point served around Earth is composed the same way, its
own served position at the minute PLUS Earth's; a worked case, a fourth
break (the parent subtracted from a point), and the real served points,
each at Earth's marker plus its own place, its distance its own.)
Updated December 12, 2026 with Anthropic's Claude Opus 5.5 (L-525, hold the
bad data, made general after night 112): when every failure is one moon's,
on the served data, each is printed again as "BODY FAULT <slug>: ..."
(body_of), which the night holds.)
"""

import json
import math
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "gallery"))

from assembler import compose_children as REAL          # noqa: E402
from assembler import render_orbits                    # noqa: E402
from assembler import render_spacecraft                # noqa: E402
from assembler.cache_reader import CacheReader         # noqa: E402

J0 = 2461353.5


def circle(a, n_deg, center, m0=0.0):
    return {"a_au": a, "e": 0.0, "i_deg": 0.0, "node_deg": 0.0,
            "peri_deg": 0.0, "M0_deg": m0, "epoch_jd": J0,
            "n_deg_per_day": n_deg, "center": center}


def cases(cc):
    fails = []

    def want(cond, what):
        if not cond:
            fails.append(what)

    parent = circle(5.0, 0.1, "@sun", m0=90.0)      # at (0, 5, 0) on J0
    child = circle(0.003, 200.0, "@599", m0=0.0)    # at (0.003, 0, 0) on J0
    parts, rel = cc.build_child_traces("Io", child, parent, "jupiter", J0,
                                       "#fff", "io", 36)
    by = {}
    for role, t in parts:
        by.setdefault(role, []).append(t)
    mk = by["object_marker"][0]
    want(abs(mk["x"][0] - 0.003) < 1e-12 and abs(mk["y"][0] - 5.0) < 1e-12,
         "the child is not drawn at its parent's place plus its own: (%r, %r)"
         % (mk["x"][0], mk["y"][0]))
    want(mk["meta"]["rel_au"] == list(render_orbits.propagate_marker(child, J0)),
         "rel_au is not the child's own elements' answer, digit for digit")
    want(abs(mk["meta"]["parent_au"][1] - 5.0) < 1e-12,
         "parent_au is not the parent's own answer")
    orbit = by["orbit"][0]
    far = max(math.hypot(x - 0.0, y - 5.0) for x, y in zip(orbit["x"], orbit["y"]))
    want(abs(far - 0.003) < 1e-12,
         "the child's orbit is not centred on its parent's marker: widest %r" % far)
    want(orbit["meta"].get("drawn_center") == "jupiter" and
         all(t.get("meta", {}).get("child_of") == "jupiter" for _r, t in parts),
         "a child's traces do not name what they are drawn around")
    lab = by["label"][0]
    want(lab["x"][0] == mk["x"][0] and lab["y"][0] == mk["y"][0],
         "the child's label is not at its marker")
    # L-297: a Lagrange point around Earth, served three positions a day
    # apart on a straight line through (0.0026, 0, 0) on J0, drawn at
    # Earth's place on J0 + 0.5 plus its own.
    earth = circle(5.0, 0.1, "@sun", m0=90.0)
    pay = {"data": {"t": [J0 - 1, J0, J0 + 1],
                    "x": [0.0026 * 149597870.7] * 3,
                    "y": [-0.0026 * 149597870.7, 0.0, 0.0026 * 149597870.7],
                    "z": [0.0, 0.0, 0.0]}}
    pparts, (prel, _w) = cc.build_point_child_traces(
        "Earth-Moon L2", pay, earth, "earth", J0 + 0.5, "#fff", "em_l2")
    pmk = [t for r, t in pparts if r == "object_marker"]
    want(len(pmk) == 1 and len(pparts) == 2,
         "a point child is not a marker and a label alone: %r"
         % [r for r, _t in pparts])
    if pmk:
        own = render_spacecraft.position_at(render_spacecraft._series(pay),
                                            J0 + 0.5)["km"]
        own = [v / 149597870.7 for v in own]
        ep = render_orbits.propagate_marker(earth, J0 + 0.5)
        want(abs(pmk[0]["x"][0] - (ep[0] + own[0])) < 1e-12 and
             abs(pmk[0]["y"][0] - (ep[1] + own[1])) < 1e-12,
             "the point is not drawn at Earth's place plus its own: (%r, %r)"
             % (pmk[0]["x"][0], pmk[0]["y"][0]))
        want(list(pmk[0]["meta"]["rel_au"]) == own and list(prel) == own,
             "the point's distance from Earth is not read from its own position")
    return fails


def broken_subtract():
    class B:
        children_to_draw = staticmethod(REAL.children_to_draw)
        build_point_child_traces = staticmethod(REAL.build_point_child_traces)

        @staticmethod
        def build_child_traces(name, c, p, ps, t, col, lg, n=360):
            parts, rel = REAL.build_child_traces(name, c, p, ps, t, col, lg, n)
            pp = render_orbits.propagate_marker(p, t)
            for _r, tr in parts:
                if tr.get("mode") == "markers" and (tr.get("meta") or {}).get("rel_au"):
                    tr["x"] = [rel[0] - pp[0]]
                    tr["y"] = [rel[1] - pp[1]]
                    tr["z"] = [rel[2] - pp[2]]
            return parts, rel
    return B


def broken_orbit_at_sun():
    class B:
        children_to_draw = staticmethod(REAL.children_to_draw)
        build_point_child_traces = staticmethod(REAL.build_point_child_traces)

        @staticmethod
        def build_child_traces(name, c, p, ps, t, col, lg, n=360):
            parts, rel = REAL.build_child_traces(name, c, p, ps, t, col, lg, n)
            xs, ys, zs = render_orbits.sweep_conic(c, n)
            for role, tr in parts:
                if role == "orbit":
                    tr["x"], tr["y"], tr["z"] = xs, ys, zs
            return parts, rel
    return B


def broken_difference():
    class B:
        children_to_draw = staticmethod(REAL.children_to_draw)
        build_point_child_traces = staticmethod(REAL.build_point_child_traces)

        @staticmethod
        def build_child_traces(name, c, p, ps, t, col, lg, n=360):
            parts, rel = REAL.build_child_traces(name, c, p, ps, t, col, lg, n)
            for _r, tr in parts:
                m = tr.get("meta") or {}
                if m.get("rel_au"):
                    # The retired shape: the small vector as a difference of
                    # two large ones, rounded as a float32 would hold them.
                    import struct
                    f = lambda v: struct.unpack("f", struct.pack("f", v))[0]
                    m["rel_au"] = [f(tr["x"][0]) - f(m["parent_au"][0]),
                                   f(tr["y"][0]) - f(m["parent_au"][1]),
                                   f(tr["z"][0]) - f(m["parent_au"][2])]
            return parts, rel
    return B


def broken_point_subtract():
    """L-297: the parent subtracted from a point, not added."""
    class B(object):
        build_child_traces = staticmethod(REAL.build_child_traces)
        children_to_draw = staticmethod(REAL.children_to_draw)

        @staticmethod
        def build_point_child_traces(name, pay, p, ps, t, col, lg, **kw):
            parts, out = REAL.build_point_child_traces(name, pay, p, ps, t,
                                                       col, lg, **kw)
            pp = render_orbits.propagate_marker(p, t)
            for _r, tr in parts:
                for i, a in enumerate("xyz"):
                    tr[a] = [tr[a][0] - 2 * pp[i]]
            return parts, out
    return B


def real_cases(cc, cfg, cov, positions=None):
    fails, lines = [], []
    cache = CacheReader(cov)
    rows = (((cfg.get("rooms") or {}).get("solar-system") or {})
            .get("drawer") or {}).get("rows") or []
    drawn = set(r.get("slug") for r in rows if isinstance(r, dict) and r.get("slug")
                and r.get("slug") != "sun" and cache.has(r.get("slug"))
                and (cache.record(r.get("slug")) or {}).get("osculating"))
    kids, missing = cc.children_to_draw(cfg.get("objects"), cache, drawn)
    want_kids = [(o["slug"], o["center_slug"]) for o in cfg.get("objects") or []
                 if isinstance(o, dict) and o.get("center_slug") in drawn
                 and o.get("center_slug") != o.get("slug")
                 and cache.has(o["slug"]) and (
                     (cache.record(o["slug"]) or {}).get("osculating")
                     # L-297: a Lagrange point, served positions
                     or ((cache.record(o["slug"]) or {}).get("category")
                         == "lagrange_point"
                         and (cache.record(o["slug"]) or {}).get("positions")))]
    if kids != want_kids:
        fails.append("the children found are not every object fetched around a "
                     "drawn body, in config order: %r against %r" % (kids, want_kids))
    if not kids:
        fails.append("no child is served around a body the root draws")
    jd = (cov.get("served_window") or {}).get("start_jd") or J0
    for slug, parent in kids:
        p_osc = cache.record(parent)["osculating"]
        if cache.record(slug).get("category") == "lagrange_point":
            # L-297: its own served position at the minute, plus Earth's.
            path = os.path.join(ROOT, "data", "solar-system",
                                cache.record(slug)["positions"]["file"])
            pay = json.load(open(path, encoding="utf-8"))
            jdp = (cache.record(slug).get("as_of_today") or {}).get("t") or jd
            parts, (rel, _w) = cc.build_point_child_traces(
                slug, pay, p_osc, parent, jdp, "#fff", slug)
            if rel is None:
                fails.append("%s: not drawn at %s's place at JD %.3f" % (slug, parent, jdp))
                continue
            mk = [t for _r, t in parts if (t.get("meta") or {}).get("rel_au")][0]
            own = [v / 149597870.7 for v in render_spacecraft.position_at(
                render_spacecraft._series(pay), jdp)["km"]]
            pp = render_orbits.propagate_marker(p_osc, jdp)
            off = max(abs(mk[a][0] - (pp[i] + own[i])) for i, a in enumerate("xyz"))
            if off > 1e-12:
                fails.append("%s is not drawn at %s's marker plus its own place: %r AU off"
                             % (slug, parent, off))
            if [float(v) for v in mk["meta"]["rel_au"]] != own:
                fails.append("%s's distance from %s is not read from its own position"
                             % (slug, parent))
            r_km = math.sqrt(sum(v * v for v in own)) * 149597870.7
            lines.append("%s around %s, %s km" % (slug, parent, format(round(r_km), ",")))
            continue
        c_osc = cache.record(slug)["osculating"]
        parts, rel = cc.build_child_traces(slug, c_osc, p_osc, parent, jd, "#fff", slug)
        mk = [t for _r, t in parts if (t.get("meta") or {}).get("rel_au")][0]
        own = render_orbits.propagate_marker(c_osc, jd)
        pp = render_orbits.propagate_marker(p_osc, jd)
        off = max(abs(mk[a][0] - (pp[i] + own[i])) for i, a in enumerate("xyz"))
        if off > 1e-12:
            fails.append("%s is not drawn at %s's marker plus its own place: %r AU off"
                         % (slug, parent, off))
        if [float(v) for v in mk["meta"]["rel_au"]] != list(own):
            fails.append("%s's distance from %s is not read from its own elements"
                         % (slug, parent))
        r_km = math.sqrt(sum(v * v for v in own)) * 149597870.7
        lines.append("%s around %s, %s km" % (slug, parent, format(round(r_km), ",")))
    # A child of a body the root does not draw is not composed.
    none, _m = cc.children_to_draw(cfg.get("objects"), cache, set(["sun"]))
    if any(p != "sun" for _s, p in none):
        fails.append("a child of a body the root does not draw was composed")
    return fails, lines, missing


def body_of(failure, cov):
    """L-525: the slug a failure on the served data opens with ("io: ...",
    "io is ...", "io's ..."), when the served cache serves it; else None."""
    m = re.match(r"([a-z0-9_]+)(?::| is |'s )", failure)
    return m.group(1) if m and m.group(1) in (cov.get("objects") or {}) else None


def main():
    failures = []
    caught = []
    for label, b in (("the parent subtracted, not added", broken_subtract()),
                     ("the child's orbit left around the Sun", broken_orbit_at_sun()),
                     ("the child's distance worked out as a difference of two large vectors",
                      broken_difference()),
                     ("a point's parent subtracted, not added (L-297)",
                      broken_point_subtract())):
        if cases(b):
            caught.append(label)
        else:
            failures.append("SELF-TEST: the cases stayed green with " + label)
    print("Self-test: the cases fail on %s." % "; ".join(caught))
    failures += cases(REAL)
    cfg = json.load(open(os.path.join(ROOT, "data", "objects_config.json"), encoding="utf-8"))
    cov = json.load(open(os.path.join(ROOT, "data", "solar-system", "coverage_index.json"),
                         encoding="utf-8"))
    f2, lines, missing = real_cases(REAL, cfg, cov)
    failures += f2
    print("Composed in the root (%d): %s." % (len(lines), "; ".join(lines) or "none"))
    if missing:
        print("Named, not composed: %s" % "; ".join(missing))
    page = open(os.path.join(ROOT, "interactive.html"), encoding="utf-8").read()
    for needle, what in (("from assembler import compose_children as _cc",
                          "the root's driver does not compose the children by this module"),
                         ('"compose_children.py"',
                          "the page does not load gallery/assembler/compose_children.py")):
        if needle not in page:
            failures.append(what)
    if failures:
        print("COMPOSE CHILDREN: FAIL %d" % len(failures))
        for f in failures:
            print("  - " + f)
        # L-525 (Dec 12, 2026): when every failure is one moon's, on the
        # served data (real_cases), each is printed again as a BODY FAULT
        # line, and the night holds those moons at the cache the swap
        # replaced (gallery_maintenance_run.HOLDABLE_ROWS).
        one = [body_of(f, cov) if f in f2 else None for f in failures]
        if all(one):
            for slug, f in zip(one, failures):
                print("  BODY FAULT %s: %s" % (slug, f))
        return 1
    print("COMPOSE CHILDREN: pass -- each moon is drawn at its planet's place by "
          "adding, its orbit around its planet's marker, its distance its own")
    return 0


if __name__ == "__main__":
    sys.exit(main())
