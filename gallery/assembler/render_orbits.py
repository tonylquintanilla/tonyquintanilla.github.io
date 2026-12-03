"""
render_orbits.py - Osculating (and mean-elements) conics.

Two distinct jobs, per handoff v0.3 Section 9:

  1. Orbit SHAPE (the polyline). The orrery draws the ellipse by sweeping
     true anomaly geometrically (theta linspace, 360 points) -- a static
     shape, no time dependence. Ported here as sweep_conic().

  2. Position MARKER. The orrery gets this from a live Horizons fetch. The
     web assembler has no Horizons, so it must PROPAGATE: advance mean
     anomaly from M0_deg at epoch_jd to the requested epoch via Kepler's
     equation, then convert to a position. Implemented as propagate_marker().

The propagation engine was validated against Earth's stored as_of_today
cross-check point (served coverage_index.json @ e864fd42): propagating Earth
from its osculating epoch reproduced the stored (x, y, z) to 2.6e-11 AU --
machine precision. as_of_today is the cross-check, never the rendered marker
source itself (manifest v2 Section 3), so marker and orbit cannot disagree.

Elements are ecliptic J2000 heliocentric (confirmed: idealized_orbits.py
states "All osculating elements from JPL Horizons are in ECLIPTIC frame
(J2000.0)"). Positions are computed in AU; hover conversion to km uses the
project AU convention (km = AU * 149597870.7).

Mean-elements conic (Section 5) rides the same sweep_conic() when a `mean`
block is present in the served record -- unconditional draw-if-present, no
accuracy threshold, matching the orrery's ORIGINAL_planetary_params.get()
mechanism. Not exercised by artifact 1 (Earth has no mean block served yet);
first exercised at artifact 4 (Halley).

Module created: July 2026 with Anthropic's Claude Opus 4.8 (Phase 2 artifact 1).
Module updated: October 14, 2026 with Anthropic's Claude Opus 5.5 (L-431,
build 3: drawn_orbit_offset() and build_orbit_traces' offset. A body whose
orbital period is taken around the solar system's barycentre has its
ellipse drawn around the barycentre, from the served "drawn_orbit" block,
moved so its focus sits where the barycentre is seen from the Sun: the
body's position from its Sun-centred elements minus its position from
its barycentric ones, both at their one shared date. The two ellipses then
meet at the body. This is the orrery's method
(horizons-orbital-mechanics, The Drawn Orbit Follows the Period's
Centre). It is not the retired composition of positions: the two vectors
are each a few hundred AU at most and differ by about 0.005 AU, which
double precision holds to about 1e-13 AU, and nothing is sampled.)

Module updated: October 25, 2026 with Anthropic's Claude Opus 5.5 (L-443,
build B: a wrong comment corrected -- scatter3d lines do take a dash. No
code changed.)

Module updated: November 11, 2026 with Anthropic's Claude Opus 5.5 (L-524,
the Kepler solver's start: solve_kepler solves for |M| from E = pi and
gives E the sign of M, which converges for every e below 1 and every M;
a solve that cannot vouch for its answer raises KeplerNotConverged, and
an e outside [0, 1) or a value that is not a number raises ValueError.
Checked by the gallery run's Kepler solver row, tools/test_kepler_solver.py.)

Module updated: December 2, 2026 with Anthropic's Claude Opus 5.5 (L-567,
several orbits a day for fast moons: nearest_orbit(), the one rule for
which served orbit places a body at a minute -- the nearest of a served
orbit list, else the one orbit -- and whether the minute is past the
list's end. The assembler, the moons' composition and the room's driver
all take their orbit from it.)

Role: rendering
Domain: assembler
"""

import math
from typing import Any, Dict, List, Optional, Tuple

AU_KM = 149597870.7
K_GAUSS = 0.01720209895  # sqrt(GM_sun) in AU**1.5 / day -- no longer used
                         # for mean motion (L-168); kept for callers that
                         # import it.


# --- two-body math (validated) --------------------------------------------

class KeplerNotConverged(ArithmeticError):
    """solve_kepler could not reach an answer it can vouch for. Raised, never
    returned: a wrong E drawn as a position is the failure this exists to
    stop (L-524)."""


def solve_kepler(mean_anom_rad: float, e: float,
                 tol: float = 1e-12, itmax: int = 100) -> float:
    """Solve M = E - e*sin(E) for the eccentric anomaly E, 0 <= e < 1.

    Returns E in [-pi, pi], with the sign of M folded into [-pi, pi).

    THE METHOD (L-524, 2026-11-11). Kepler's equation is odd in E, so the
    solve is made for |M| on [0, pi] and E takes the sign of M. On [0, pi]
    f(E) = E - e sin E - |M| rises (f' = 1 - e cos E > 0 for e < 1) and is
    convex (f'' = e sin E >= 0), and at E = pi it is pi - |M| >= 0. Newton's
    method started there, on the right of the root of a rising convex
    function, steps down toward the root every time and never passes it,
    so it converges for every e below 1 and every M. Until this date the
    start was E = pi for e of 0.8 or more on M folded into [-pi, pi): for a
    negative M that start is on the wrong side, and for scattered M the
    100 steps ran out and a wrong E was returned with no warning (Halley's
    trust sample of 2026-11-11, 21.6 degrees off, the site's window cut to
    0.3 days).

    NOTHING WRONG IS RETURNED. An e outside [0, 1) or a value that is not a
    number raises ValueError. The only returns are the exact roots at 0
    and pi and an E whose last Newton step was under `tol` and whose
    equation holds to 1e-9 rad; anything else raises KeplerNotConverged.
    """
    if not (math.isfinite(mean_anom_rad) and math.isfinite(e)):
        raise ValueError("solve_kepler: M = %r, e = %r is not a number"
                         % (mean_anom_rad, e))
    if not 0.0 <= e < 1.0:
        raise ValueError("solve_kepler: e = %r; Kepler's equation for an "
                         "ellipse needs 0 <= e < 1" % e)
    m = (mean_anom_rad + math.pi) % (2.0 * math.pi) - math.pi
    sign = -1.0 if m < 0.0 else 1.0
    am = abs(m)                                    # [0, pi]
    if am == 0.0 or am == math.pi:
        return sign * am
    ecc_anom = math.pi
    for _ in range(itmax):
        step = (ecc_anom - e * math.sin(ecc_anom) - am) / (1.0 - e * math.cos(ecc_anom))
        ecc_anom -= step
        if abs(step) < tol:
            resid = ecc_anom - e * math.sin(ecc_anom) - am
            if 0.0 <= ecc_anom <= math.pi and abs(resid) < 1e-9:
                return sign * ecc_anom
            break
    raise KeplerNotConverged(
        "solve_kepler: no answer for M = %r rad, e = %r in %d steps (E = %r)"
        % (mean_anom_rad, e, itmax, ecc_anom))


def _elements_to_xyz_au(a: float, e: float, i: float, node: float,
                        peri: float, nu: float) -> Tuple[float, float, float]:
    """Ecliptic J2000 heliocentric (x, y, z) in AU from elements + true
    anomaly nu (all angles in radians)."""
    r = a * (1.0 - e * e) / (1.0 + e * math.cos(nu))
    u = peri + nu
    c_node, s_node = math.cos(node), math.sin(node)
    c_u, s_u = math.cos(u), math.sin(u)
    c_i, s_i = math.cos(i), math.sin(i)
    x = r * (c_node * c_u - s_node * s_u * c_i)
    y = r * (s_node * c_u + c_node * s_u * c_i)
    z = r * (s_u * s_i)
    return x, y, z


def _osc_radians(osc: Dict[str, Any]):
    return (
        float(osc["a_au"]),
        float(osc["e"]),
        math.radians(float(osc["i_deg"])),
        math.radians(float(osc["node_deg"])),
        math.radians(float(osc["peri_deg"])),
        math.radians(float(osc["M0_deg"])),
        float(osc["epoch_jd"]),
    )


def propagate_marker(osc: Dict[str, Any], t_jd: float) -> Tuple[float, float, float]:
    """Position (AU) at Julian date t_jd, propagated from the snapshot.

    Mean motion is the SERVED one, `n_deg_per_day` -- Horizons' own value
    for this object about its own centre (fetched, not recalled). Until
    2026-09-09 this line derived n from solar GM, K_GAUSS / a**1.5, which
    is right for a heliocentric body and wrong by three orders of magnitude
    for a moon about its planet (L-168, FLAG-2: the Moon's implied month
    came out at 68 minutes). The first moon to render, in the Earth room,
    drew its trusted arc as 23 orbits of lattice and put its marker
    anywhere on the orbit between 00:00 UTC and the nightly. A block with
    no served n is REFUSED, never quietly given solar GM: the served cache
    carries n on every osculating block (builder M2, sec 5.3), so a
    missing one is a builder fault to surface, not a case to paper over.
    """
    a, e, i, node, peri, m0, epoch_jd = _osc_radians(osc)
    n_deg = osc.get("n_deg_per_day")
    if not isinstance(n_deg, (int, float)) or not n_deg > 0:
        raise ValueError(
            "propagate_marker: osculating block carries no n_deg_per_day "
            "(centre %r, a = %r AU). The served mean motion is required; "
            "deriving it from solar GM is wrong for anything not "
            "heliocentric (L-168). Rebuild the cache or fix the builder."
            % (osc.get("center"), osc.get("a_au")))
    n = math.radians(float(n_deg))                 # rad/day
    mean_anom = m0 + n * (t_jd - epoch_jd)
    ecc_anom = solve_kepler(mean_anom, e)
    nu = 2.0 * math.atan2(
        math.sqrt(1.0 + e) * math.sin(ecc_anom / 2.0),
        math.sqrt(1.0 - e) * math.cos(ecc_anom / 2.0),
    )
    return _elements_to_xyz_au(a, e, i, node, peri, nu)


def nearest_orbit(rec: Optional[Dict[str, Any]], t_jd: float
                  ) -> Tuple[Optional[Dict[str, Any]], Dict[str, Any]]:
    """L-567 (several orbits a day; the build brief's Part 2, item 1): ONE
    RULE FOR WHICH ORBIT. For a served record and a minute (JPL's clock),
    the served orbit nearest that minute: from the record's
    `osculating_series` where the night served one (a fast moon, several
    orbits a day), else its `osculating` (tonight's one orbit). Every
    place that places a body goes through it, and so does its drawn ring,
    so a dot sits on its ring, and a box describes the orbit its dot is
    drawn from.

    Returns (osc, info). osc is None when the record serves no orbit.
    info: basis ("one_orbit" or "orbit_list"), count (orbits served),
    index (which), spacing_hours (None for one orbit), orbit_epoch_jd (the
    chosen orbit's date) and past_end: True when the minute is later than
    the list's last orbit by more than half its spacing -- the page then
    treats it as an orbit older than two days, since the list's last orbit
    may be only hours old and its age alone would not catch it. A tie, a
    minute exactly half-way, takes the earlier orbit; the night measured
    both there (gallery_cache_builder.judge_spacing)."""
    rec = rec or {}
    osc = rec.get("osculating")
    ser = rec.get("osculating_series")
    orbits = (ser or {}).get("orbits") if isinstance(ser, dict) else None
    spacing = (ser or {}).get("spacing_hours") if isinstance(ser, dict) else None
    if (not isinstance(orbits, list) or not orbits
            or not isinstance(spacing, (int, float)) or not spacing > 0):
        return osc, {"basis": "one_orbit", "count": 1 if osc else 0,
                     "index": 0, "spacing_hours": None, "past_end": False,
                     "orbit_epoch_jd": (osc or {}).get("epoch_jd")}
    t = float(t_jd)
    best = 0
    for k in range(1, len(orbits)):
        if (abs(t - float(orbits[k]["epoch_jd"]))
                < abs(t - float(orbits[best]["epoch_jd"]))):
            best = k
    last = float(orbits[-1]["epoch_jd"])
    return orbits[best], {
        "basis": "orbit_list", "count": len(orbits), "index": best,
        "spacing_hours": spacing,
        "past_end": t - last > spacing / 48.0 + 1e-9,
        "orbit_epoch_jd": float(orbits[best]["epoch_jd"])}


def drawn_orbit_offset(osc_sun: Dict[str, Any],
                       osc_drawn: Dict[str, Any]) -> Tuple[float, float, float]:
    """(dx, dy, dz) in AU: where the drawn orbit's centre sits seen from the
    Sun, from the body's two element sets at their one shared date.

    Raises ValueError when the two sets are not at the same date: a set
    from another date is never paired (horizons-orbital-mechanics 1.4)."""
    t_sun = float(osc_sun["epoch_jd"])
    t_drawn = float(osc_drawn["epoch_jd"])
    if abs(t_sun - t_drawn) > 1e-6:
        raise ValueError("the drawn orbit's elements are at JD %.6f and the "
                         "Sun-centred ones at JD %.6f; not paired"
                         % (t_drawn, t_sun))
    hx, hy, hz = propagate_marker(osc_sun, t_sun)
    bx, by, bz = propagate_marker(osc_drawn, t_drawn)
    return (hx - bx, hy - by, hz - bz)


def sweep_conic(osc: Dict[str, Any], n_points: int = 360):
    """Geometric orbit-shape polyline: sweep true anomaly 0..2pi. Returns
    (xs, ys, zs) in AU. No time dependence -- this is the static ellipse."""
    a, e, i, node, peri, _m0, _epoch = _osc_radians(osc)
    xs: List[float] = []
    ys: List[float] = []
    zs: List[float] = []
    for k in range(n_points + 1):
        nu = 2.0 * math.pi * k / n_points
        x, y, z = _elements_to_xyz_au(a, e, i, node, peri, nu)
        xs.append(x)
        ys.append(y)
        zs.append(z)
    return xs, ys, zs


# --- trace construction ----------------------------------------------------

def _au_km_hover(name: str, x: float, y: float, z: float, kind: str) -> str:
    r_au = math.sqrt(x * x + y * y + z * z)
    r_km = r_au * AU_KM
    return (
        "%s (%s)<br>"
        "r = %.6f AU (%.3e km)<br>"
        "x = %.6f AU, y = %.6f AU, z = %.6f AU"
        % (name, kind, r_au, r_km, x, y, z)
    )


def build_orbit_traces(name: str, osc: Dict[str, Any], color: str,
                       n_points: int, legendgroup: str,
                       is_mean: bool = False,
                       offset: Tuple[float, float, float] = (0.0, 0.0, 0.0)
                       ) -> List[Dict[str, Any]]:
    """Build the conic polyline plus its single info marker (project's
    single-info-marker pattern: geometry hoverinfo='skip', one cross marker
    carrying the full hover text, in the same legendgroup).

    offset (L-431 build 3) moves the drawn ellipse, in AU, so that an orbit
    around another centre has its focus where that centre sits; both
    traces then carry meta.drawn_center, the centre's served slug, so the
    page can say what the ellipse is drawn around."""
    xs, ys, zs = sweep_conic(osc, n_points)
    dx, dy, dz = offset
    if dx or dy or dz:
        xs = [x + dx for x in xs]
        ys = [y + dy for y in ys]
        zs = [z + dz for z in zs]
    kind = "mean orbit" if is_mean else "osculating orbit"
    # The mean conic is told apart by width. (Corrected 2026-10-25, L-443:
    # this said scatter3d lines have no 'dash'; they do -- Plotly 2.35.2's
    # schema lists dash, dashdot, dot, longdash, longdashdot and solid for
    # scatter3d line.dash, read from the shipped bundle on 2026-10-23, and
    # render_spacecraft draws a path's predicted part dashed. Whether the
    # mean conic should be dashed instead is a Mode 5 choice, at artifact 4.)
    width = 1.5 if is_mean else 2

    polyline = {
        "type": "scatter3d",
        "mode": "lines",
        "x": xs, "y": ys, "z": zs,
        "line": {"color": color, "width": width},
        "name": "%s %s" % (name, kind),
        "legendgroup": legendgroup,
        "hoverinfo": "skip",
    }

    # One info marker at an uncluttered swept index (segment 10, outbound arc).
    idx = min(10, len(xs) - 1)
    info = {
        "type": "scatter3d",
        "mode": "markers",
        "x": [xs[idx]], "y": [ys[idx]], "z": [zs[idx]],
        "marker": {"symbol": "cross", "size": 3, "color": color},
        "name": "%s %s info" % (name, kind),
        "legendgroup": legendgroup,
        "showlegend": False,
        "text": [_au_km_hover(name, xs[idx], ys[idx], zs[idx], kind)],
        "hovertemplate": "%{text}<extra></extra>",
    }
    centre = osc.get("center")
    if centre is not None:
        polyline["meta"] = {"drawn_center": centre}
        info["meta"] = {"drawn_center": centre}
    return [polyline, info]
