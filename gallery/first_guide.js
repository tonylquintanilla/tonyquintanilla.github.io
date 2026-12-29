// gallery/first_guide.js -- a first visit's guide in the Solar System room
// (L-527): five steps, each asking for one action and waiting for it.
//
// WHY IT EXISTS. Tony, 2026-11-11, 22:42 Chicago: a friend on a phone
// closed the room's first-visit note unread, turned the picture with a
// thumb, and then: "now what?!" Most visitors do not know what an orrery
// is. His rulings of that night and of 2026-11-12 (L-527, in the orrery's
// ledger) settled a story of steps -- home, the Moon, Halley's comet
// -- each card asking for one action, the next card shown only when that
// action is done, "Skip the guide" on every card. The cards give
// instructions only: every fact stays in the boxes, which carry their
// sources, so the guide adds no claim to source.
//
// WHAT IT HOLDS, all of it logic that needs no browser:
//   STEPS and WORDS  the cards in order, each with what ends it, and every
//                    word a card prints, typed once here (the words are
//                    instructions, not facts about a feature).
//   create()         the guide's place in STEPS; signal() moves it on only
//                    when the signal is the current card's own action, so
//                    anything else leaves the card as it is.
//   doneBy()         a card whose action is already done when it comes up
//                    moves on at once (Earth's box already open, say).
//   the setting      one value in the visitor's browser, KEY, "on" or
//                    "off"; none counts as on. shouldRun() decides from
//                    the address and the setting: only the room's plain
//                    opening runs it; ?guide=1 runs it whatever the
//                    setting (the front page's "Show me around", and the
//                    test address), ?guide=0 never (its "Everything in
//                    the orrery"; "Explore on my own" until Dec 12,
//                    2026). withoutGuide() takes guide out of the address,
//                    so a link shared later never carries it.
//   turned()         whether the camera has turned, for step 1: Plotly
//                    sends no event while a finger turns a 3D scene.
//   screenOf()       where a point of the scene sits on the screen, by
//                    Plotly 2.35.2's own sum (src/plots/gl3d/project.js
//                    and the placement in gl3d/scene.js), for the ring.
//   place()          where a card goes, given the page's own pieces
//                    measured, so it never covers its target.
//   SIDEWAYS         the test for a phone held sideways, the same words
//                    as the page's CSS @media. The room is built and used
//                    upright (Tony's ruling of 2026-11-12, 13:18 and
//                    13:44): held sideways the room shows one line,
//                    WORDS.sideways, and the guide pauses on
//                    WORDS.upright, going on at the same step upright.
//   faceOn() and     Take me there's view of Halley (Tony's phone look of
//   cameraFor()      2026-11-12, evening: "the view swings so Halley's
//                    elliptical orbit can be seen"): from the drawn orbit
//                    alone, its plane, long axis and middle; then a camera
//                    looking straight down on that plane, the long axis up
//                    the screen, the far end at the top, the whole orbit
//                    in the picture above the card.
//   NOTE_KEY         the room's i note's first-visit mark, cleared by the
//                    front page's Tutorial switch turned on (clearNote).
//   FRONT            the front page's ways in and Tutorial row:
//                    frontView() (a first visit's Show me around, or the
//                    one returning button; Everything for both), keeps()
//                    (what a way in writes), roomAddress() (the room's
//                    address, the choice in it). Updated December 12,
//                    2026 with Anthropic's Claude Opus 5.5 (L-578, design
//                    A3, and finding A: plain() is no longer a centre's
//                    or the list's opening); and again December 12, 2026
//                    (L-578 push 4: nor a front-page line's scene,
//                    scene=).
//
// WHY IT IS ITS OWN FILE. Tony's ruling of 2026-09-18 (L-338): logic that
// needs no browser lives in its own file, so a check can reach it. Its
// check is the gallery run's "First guide" row,
// documentation/smoke_first_guide.js, which breaks this file first.
//
// Written November 12, 2026 with Anthropic's Claude Opus 5.5 (L-527).
// Updated December 13, 2026 with Anthropic's Claude Opus 5.5 (L-578, push
// 7): step 4's views card (WORDS.views, a "view" signal, the "views" place),
// Tony's words of Dec 13.
// Updated December 19, 2026 with Anthropic's Claude Opus 5.5 (L-597, brief
// COORD_L597_press_and_guide_brief_20261219.md): step 4 in Tony's order of
// Dec 19 -- the views card first ("Tap Measured."), then a tick of Earth's
// Hill Sphere (WORDS.hill, the "hill" card, keyed earth.hill_sphere), then
// Take me there (WORDS.comet); the Moon's card is gone.
// Updated December 19, 2026, night, with Anthropic's Claude Opus 5.5
// (L-597, after Tony's phone look; his "Otherwise approved" of 21:56): a
// card asks for one action, so Go To has its own card after the tick
// (WORDS.goto, the "goto" card, waiting for the Hill Sphere's box), and
// the comet card is "Next, a comet."
// Updated December 21, 2026 with Anthropic's Claude Opus 5.6 (L-595, brief
// COORD_L595_guide_and_front_page_brief_20261221.md, Tony's rulings of
// Dec 18): the end card's button is "Take me where we started"
// (WORDS.explore, its name from when it read "Explore"), back to the front
// page's two buttons, with the link "Stay here" (WORDS.stay) where the
// other cards have "Skip the guide"; the Tutorial row's two lines name the
// button that runs the guide (FRONT.tutorialOn, FRONT.tutorialOff).
// Updated December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615, brief
// COORD_L615_repairs_brief_20261228.md, Tony's words of that day): after Go
// To, a card that waits for the Hill Sphere's box to be closed (WORDS.close,
// the "closed" signal, the "box" place); the comet card names the sphere and
// keeps clear of it (sight); place() gives up the frame row, then the title,
// and an open box last.
(function (root) {
    "use strict";

    var KEY = "paloma_orrery_guide";
    var STEPS_COUNTED = 5;
    // The version of Plotly the ring's sum was read from and checked
    // against. The gallery run's First guide row is red if the page loads
    // another (the coordinating session's change of 2026-11-12).
    var PLOTLY_VERSION = "2.35.2";
    // A phone held sideways: wider than tall, and short. The page's CSS
    // uses these same words for the sideways line and the narrower card.
    var SIDEWAYS = "(orientation: landscape) and (max-height: 500px)";

    var WORDS = {
        stepOf: function (n) { return "Step " + n + " of " + STEPS_COUNTED; },
        theEnd: "The end",
        skip: "Skip the guide",
        turn: "This is the inner solar system today, seen from above. Drag with one finger to turn it.",
        earth: "Find our home planet: tap Earth, the blue dot in the ring.",
        menu: "Open the menu, bottom left.",
        centre: "This is the menu. On Earth's row, tap Center on Earth to fly in.",
        // L-578 push 7 (Tony's "Yes, build it with those words", Dec 13):
        // with the Moon, the three views of the Earth room's bar.
        views: "These three buttons show Earth three ways: World, Measured and Everything. Tap Measured.",
        // L-597 (Tony's "Approved", Dec 19, 14:06, after "These cards are
        // supposed to be short and easy to grasp ... And people have no idea
        // what a hill sphere is."): step 4 is the views card, then a tick of
        // Earth's Hill Sphere, which puts the buttons away by the room's own
        // rule, then Take me there. The Hill Sphere card glosses the term in
        // his approved words; the box's served words carry the source.
        // L-615 (Tony's approval of Dec 28, 2026, 21:08, to the letter): what
        // the sphere is, in the words of the box it opens.
        hill: "Now tick Earth's Hill Sphere: about as far out as Earth's gravity can hold a moon.",
        // L-597 (Tony's "Otherwise approved", Dec 19, 21:56): Go To, a card
        // of its own, and the comet card shortened. GO TO is the row's own
        // button as the screen shows it.
        goto: "Your tick put the buttons away. Now tap GO TO on the same row to see it and read about it.",
        // L-615 (the same approval): the box had hidden the sphere, and the
        // guide had moved on ("we never see the hill sphere"), so a card
        // waits for the box to be closed, and the next one names the sphere.
        close: "To close a text box, tap the picture beside it.",
        comet: "That's Earth's Hill Sphere. Next, a comet.",
        go: "Take me there",
        halley: "That long orbit is Halley's comet. Tap Halley, in the ring, to see where it is today.",
        end: "That's the orrery: the solar system as it is today, drawn from JPL's (NASA) data, updated every night. Explore on your own, or turn on Tutorial on the front page to see this again.",
        // L-595 (Tony, Dec 18): the end card's button and its link.
        explore: "Take me where we started",
        stay: "Stay here",
        // Held sideways (Tony's ruling of 2026-11-12): the room's one line,
        // and the guide's card while it waits.
        sideways: "This room works best with your phone upright.",
        upright: "Turn your phone upright to continue."
    };

    // The room's i note's first-visit mark (interactive.html,
    // INFO_HINT_KEY, L-494). The Tutorial switch turned on clears it, so
    // the note shows again after the guide's end card (Tony's phone look
    // of 2026-11-12, evening). The First guide check holds the two equal.
    var NOTE_KEY = "paloma_orrery_info_hint_seen";
    function clearNote(storage) {
        try { storage.removeItem(NOTE_KEY); return true; } catch (e) { return false; }
    }

    // ---- Take me there: Halley's orbit, seen face-on ----
    // points: the drawn orbit, [x, y, z] in the scene's data units, the Sun
    // at the origin (null gaps skipped). Its plane's normal is the sum of
    // p[i] x p[i+1] (the way the body goes round, whatever the orbit's
    // tilt), turned to point north (z >= 0), so the view is from above the
    // ecliptic; its long axis points from the Sun to the farthest point
    // drawn, laid in the plane; its middle is the middle of the points'
    // extent along the long axis and across it. Returns null for fewer
    // than three points or a degenerate plane.
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function unit(a) {
        var l = Math.sqrt(dot(a, a));
        return l > 0 ? [a[0] / l, a[1] / l, a[2] / l] : null;
    }
    function faceOn(points) {
        var p = (points || []).filter(function (q) {
            return q && isFinite(q[0]) && isFinite(q[1]) && isFinite(q[2]) &&
                q[0] !== null && q[1] !== null && q[2] !== null;
        });
        if (p.length < 3) { return null; }
        var h = [0, 0, 0], far = p[0];
        for (var i = 0; i < p.length; i++) {
            if (i + 1 < p.length) {
                var c = cross(p[i], p[i + 1]);
                h = [h[0] + c[0], h[1] + c[1], h[2] + c[2]];
            }
            if (dot(p[i], p[i]) > dot(far, far)) { far = p[i]; }
        }
        var n = unit(h);
        if (!n) { return null; }
        if (n[2] < 0) { n = [-n[0], -n[1], -n[2]]; }
        var u = unit(sub(far, [n[0] * dot(far, n), n[1] * dot(far, n), n[2] * dot(far, n)]));
        if (!u) { return null; }
        var v = cross(n, u);
        var a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
        p.forEach(function (q) {
            var a = dot(q, u), b = dot(q, v);
            a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b);
        });
        var ma = (a0 + a1) / 2, mb = (b0 + b1) / 2;
        return { normal: n, up: u, across: v,
                 mid: [u[0] * ma + v[0] * mb, u[1] * ma + v[1] * mb, u[2] * ma + v[2] * mb],
                 halfLong: (a1 - a0) / 2, halfAcross: (b1 - b0) / 2 };
    }
    // The camera, in Plotly's camera units, for a face: scale turns a data
    // point into those units ({mid: the ranges' middles, k: aspect ratio
    // over span, per axis}, read from the scene); f5 and f0 are the
    // projection's 1 / tan(half the field of view) up the screen and
    // across it (its [5] and [0]). The long axis fills FACE_FIT.long of the
    // picture's height, its middle FACE_FIT.at from the top: the top of the
    // picture under the title and the bottom left to the card. Across, at
    // most FACE_FIT.across of the width. So the orbit runs from 14 to 50
    // percent of the height: the card, placed away from Halley's ring near
    // the top, began at 54 percent on the smaller phone of the walk
    // (375 x 667).
    var FACE_FIT = { long: 0.36, at: 0.32, across: 0.85 };
    function cameraFor(face, scale, f5, f0) {
        if (!face || !scale || !(f5 > 0) || !(f0 > 0)) { return null; }
        var k = scale.k, m = scale.mid;
        var cu = function (q) { return [(q[0] - m[0]) * k[0], (q[1] - m[1]) * k[1], (q[2] - m[2]) * k[2]]; };
        // The face's lengths in camera units (k equal on the three axes
        // when the aspect ratio is 1:1:1, as the room's is; the smallest
        // keeps the fit safe otherwise).
        var kk = Math.min(Math.abs(k[0]), Math.abs(k[1]), Math.abs(k[2]));
        var L = face.halfLong * kk, W = face.halfAcross * kk;
        var d = Math.max(L * f5 / FACE_FIT.long, W * f0 / FACE_FIT.across);
        if (!(d > 0)) { return null; }
        // The middle drawn FACE_FIT.at from the top: in screen terms y =
        // 1 - 2 * at, which the camera's centre, moved down the up axis,
        // puts it at.
        var shift = (1 - 2 * FACE_FIT.at) * d / f5;
        var mid = cu(face.mid);
        var c = [mid[0] - face.up[0] * shift, mid[1] - face.up[1] * shift, mid[2] - face.up[2] * shift];
        return { eye: { x: c[0] + face.normal[0] * d, y: c[1] + face.normal[1] * d, z: c[2] + face.normal[2] * d },
                 center: { x: c[0], y: c[1], z: c[2] },
                 up: { x: face.up[0], y: face.up[1], z: face.up[2] } };
    }

    // The front page's way in (Part 3 of L-527): the start card's buttons
    // and the Tutorial row, the same setting seen from the front page.
    // The two lines under the name are served (gallery_config.json), and
    // the card's title and sentence are the card's own
    // (gallery_metadata.json); these are the page's controls.
    // L-578 (design A3, Tony's approval of Dec 11, 2026): under "Show me
    // around" its note; then, for every visitor, "Everything in the
    // orrery" and its line, the list opened (open=list) with no guide.
    // "Explore on my own" went with A3: a world's row, or Everything,
    // is the way in alone.
    var FRONT = {
        show: "Show me around",
        showNote: "Opens the Solar System with a short guided tour.",
        all: "Everything in the orrery",
        allNote: "The full list of every body in the orrery.",
        again: "Explore the solar system",
        tutorial: "Tutorial",
        // L-595 (Tony, Dec 18): the row names the button above it.
        tutorialOn: "On. The short guide runs the next time you tap Explore the solar system.",
        tutorialOff: "Off. Turn it on to see the short guide again the next time you tap Explore the solar system."
    };
    // What the front page offers: a first visit (no choice yet) "Show me
    // around" and its note; once a choice is kept, the returning button
    // and the Tutorial row. "Everything in the orrery" is offered to both
    // (L-578, A3).
    function frontView(value) {
        return (value === "on" || value === "off") ? "returning" : "first";
    }
    // What a way in keeps: "Show me around" on; Everything and the
    // returning button nothing.
    function keeps(how) {
        return how === "show" ? "on" : null;
    }
    // The room's address for a way in. Every way carries the choice in the
    // address -- "Show me around" guide=1, Everything guide=0 with the
    // list open (open=list), the returning button the setting's own
    // value -- so a browser that keeps nothing opens the room as its
    // front page showed it. The room takes guide and open out of the
    // address as it opens (withoutGuide; interactive.html, OPEN_ASKED).
    function roomAddress(live, how, value) {
        var run = how === "show" ? true : (how === "all" ? false : isOn(value));
        var at = String(live || "").split("#")[0];
        var p = at.indexOf("?") < 0 ? new URLSearchParams("") : new URLSearchParams(at.slice(at.indexOf("?") + 1));
        if (how === "all") { p.set("open", "list"); }
        p.set("guide", run ? "1" : "0");
        return (at.indexOf("?") < 0 ? at : at.slice(0, at.indexOf("?"))) + "?" + p.toString();
    }

    // Each card: its step number (6 is the end card; Tony's phone look of
    // 2026-11-12, evening: Halley a step of its own, five in all), its words, what ends
    // it (wait, and for some a key), and where it sits (place): "top",
    // "away" (the half of the screen its ring is not in), "menu" (just
    // above the menu button), "drawer" (just above the open menu), "views"
    // (just above the views bar, L-578 push 7), "box" (clear of the open text
    // box, L-615).
    var STEPS = [
        { id: "turn",   step: 1, words: "turn",   wait: "turn",    place: "top" },
        { id: "earth",  step: 2, words: "earth",  wait: "box",     key: "earth",  ring: "earth",  place: "away" },
        { id: "menu",   step: 3, words: "menu",   wait: "drawer",  place: "menu" },
        { id: "centre", step: 3, words: "centre", wait: "centre",  key: "earth",  row: "earth",   place: "drawer" },
        { id: "views",  step: 4, words: "views",  wait: "view",    place: "views" },
        // L-597: a row of a fold's shells is named by its address key
        // (the page's guideGroupKey finds its row).
        { id: "hill",   step: 4, words: "hill",   wait: "tick",    key: "earth.hill_sphere", row: "earth.hill_sphere", place: "drawer" },
        // L-597: Go To on the same row opens its box, which ends the card.
        { id: "goto",   step: 4, words: "goto",   wait: "box",     key: "earth.hill_sphere", row: "earth.hill_sphere", place: "drawer" },
        // L-615: the box closed, however it closes, ends the card.
        { id: "close",  step: 4, words: "close",  wait: "closed",  place: "box" },
        // sight: a shell the card must not cover, its box closed at last.
        { id: "comet",  step: 4, words: "comet",  wait: "go",      button: "go",  place: "top", sight: "earth.hill_sphere" },
        { id: "halley", step: 5, words: "halley", wait: "box",     key: "halley", ring: "halley", place: "away" },
        { id: "end",    step: 6, words: "end",    wait: "explore", button: "explore", place: "top" }
    ];

    // Does this signal end this card? signal: "turn", "box" (a box opened,
    // key its row), "drawer" (on true when it opened), "centre" (key the
    // centre), "tick" (key, on), "view" (on true for a view other than the
    // room's first, L-578 push 7), "closed" (the text box closed, L-615),
    // "go" and "explore" (the card's buttons).
    function ends(card, signal, key, on) {
        if (!card || card.wait !== signal) { return false; }
        if (card.key && card.key !== key) { return false; }
        if ((signal === "drawer" || signal === "tick" || signal === "view") && on !== true) { return false; }
        return true;
    }

    // Is this card's action already done? snap: {box, drawer, mid, ticked,
    // viewed (a view other than the room's first is pressed)}.
    function doneBy(card, snap) {
        if (!card || !snap) { return false; }
        if (card.wait === "box") { return snap.box === card.key; }
        if (card.wait === "closed") { return snap.box === null; }
        if (card.wait === "drawer") { return snap.drawer === true; }
        if (card.wait === "centre") { return snap.mid === card.key; }
        if (card.wait === "tick") { return !!(snap.ticked && snap.ticked[card.key]); }
        if (card.wait === "view") { return snap.viewed === true; }
        return false;
    }

    function create() {
        var g = { index: 0 };
        g.card = function () { return STEPS[g.index] || null; };
        g.finished = function () { return g.index >= STEPS.length; };
        // Moves on only on the current card's own action; returns whether
        // it moved. Anything else leaves the card where it is.
        g.signal = function (signal, key, on) {
            if (!ends(g.card(), signal, key, on)) { return false; }
            g.index += 1;
            return true;
        };
        // A card that comes up already done moves on at once; returns how
        // many it passed.
        g.settle = function (snap) {
            var n = 0;
            while (!g.finished() && doneBy(g.card(), snap)) { g.index += 1; n += 1; }
            return n;
        };
        // Passes a card the page cannot show (its ring names a body the
        // room does not draw).
        g.next = function () { if (!g.finished()) { g.index += 1; } };
        return g;
    }

    // The label over a card's words and how many of its five dots are lit.
    function label(card) {
        if (!card) { return ""; }
        return card.step > STEPS_COUNTED ? WORDS.theEnd : WORDS.stepOf(card.step);
    }
    function dots(card) {
        return card ? Math.min(card.step, STEPS_COUNTED) : 0;
    }

    // ---- the setting ----
    function read(storage) {
        var v = null;
        try { v = storage ? storage.getItem(KEY) : null; } catch (e) { v = null; }
        return (v === "on" || v === "off") ? v : null;
    }
    function write(storage, value) {
        if (value !== "on" && value !== "off") { return false; }
        try { storage.setItem(KEY, value); return true; } catch (e) { return false; }
    }
    // None yet counts as on: every browser meets the guide once.
    function isOn(value) { return value !== "off"; }

    function params(search) {
        return new URLSearchParams(String(search || "").replace(/^\?/, ""));
    }
    // The room's plain opening: the Solar System room by its own address
    // (or none), not opened on a shared scene (show, at). Mode 5 knobs
    // (freeze, hold, ...) do not count against it. L-578 (finding A of
    // the lobby survey, Dec 11, 2026): nor on a body (centre=, a world's
    // row on the front page) or the list (open=), so a first visitor who
    // taps Mars meets Mars, not the guide's first card. L-578 push 4 (Dec
    // 12): nor on a front-page line's scene (scene=), which every line of
    // the front page opens now.
    function plain(search) {
        var p = params(search);
        var ex = (p.get("exhibit") || "solar-system").toLowerCase();
        return ex === "solar-system" && !p.has("show") && !p.has("at") &&
            !p.has("centre") && !p.has("open") && !p.has("scene");
    }
    function asked(search) {
        var v = params(search).get("guide");
        return v === "1" ? "run" : (v === "0" ? "skip" : "");
    }
    function shouldRun(search, value) {
        if (!plain(search)) { return false; }
        var a = asked(search);
        if (a === "run") { return true; }
        if (a === "skip") { return false; }
        return isOn(value);
    }
    function withoutGuide(search) {
        var p = params(search);
        if (!p.has("guide")) { return String(search || ""); }
        p.delete("guide");
        var s = p.toString();
        return s ? "?" + s : "";
    }

    // ---- step 1: has the camera turned? ----
    // The eye's direction from the centre, before and now; a zoom alone
    // (the eye's distance) is not a turn.
    function turned(cam0, cam1, minDeg) {
        if (!cam0 || !cam1 || !cam0.eye || !cam1.eye) { return false; }
        var c0 = cam0.center || { x: 0, y: 0, z: 0 }, c1 = cam1.center || { x: 0, y: 0, z: 0 };
        var a = [cam0.eye.x - c0.x, cam0.eye.y - c0.y, cam0.eye.z - c0.z];
        var b = [cam1.eye.x - c1.x, cam1.eye.y - c1.y, cam1.eye.z - c1.z];
        var la = Math.hypot(a[0], a[1], a[2]), lb = Math.hypot(b[0], b[1], b[2]);
        if (!(la > 0) || !(lb > 0)) { return false; }
        var cos = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb);
        cos = Math.max(-1, Math.min(1, cos));
        return Math.acos(cos) * 180 / Math.PI > minDeg;
    }

    // ---- the ring: a point of the scene on the screen ----
    // Plotly 2.35.2, src/plots/gl3d/project.js: the point, scaled by the
    // scene's dataScale, through the camera's model, view and projection
    // matrices (column-major, 4 x 4); then gl3d/scene.js's placement of a
    // picked point: x = (0.5 + 0.5 p0/p3) width, y = (0.5 - 0.5 p1/p3)
    // height, in the scene's own box. Returns null behind the camera.
    function xform(m, v) {
        var out = [0, 0, 0, 0];
        for (var i = 0; i < 4; i++) {
            for (var j = 0; j < 4; j++) { out[j] += m[4 * i + j] * v[i]; }
        }
        return out;
    }
    function screenOf(cameraParams, dataScale, point, width, height) {
        if (!cameraParams || !cameraParams.model || !cameraParams.view ||
            !cameraParams.projection || !dataScale || !point) { return null; }
        var v = [point[0] * dataScale[0], point[1] * dataScale[1], point[2] * dataScale[2], 1];
        var p = xform(cameraParams.projection, xform(cameraParams.view, xform(cameraParams.model, v)));
        if (!(p[3] > 0)) { return null; }
        return { x: (0.5 + 0.5 * p[0] / p[3]) * width, y: (0.5 - 0.5 * p[1] / p[3]) * height };
    }
    // A point outside the scene's box is clipped by Plotly; no ring then.
    function inBox(point, ranges) {
        if (!point || !ranges) { return false; }
        for (var i = 0; i < 3; i++) {
            var r = ranges[i];
            if (!r || point[i] < Math.min(r[0], r[1]) || point[i] > Math.max(r[0], r[1])) { return false; }
        }
        return true;
    }

    // ---- where a card goes ----
    // view {w, h}; size {w, h}; blockers: rects {left, top, right, bottom}
    // the card must not cover; target: a rect it must not cover either
    // (the ring, a row), or null; how: the card's place. Upright the card
    // is centred; sideways (wider than tall) it sits at the right, else at
    // the left. In each column a blocker counts for the band it sits in --
    // under its bottom in the top band, above its top in the bottom band --
    // and only if it reaches into that column. A blocker marked soft (the
    // frame row, the count line) is given up only when no place clears
    // them all -- a sideways phone's picture is about 315 px tall, its frame
    // row 90 of them (measured in the walk, 2026-11-12) -- never the target.
    // They go in order, soft 1 first (true counts as 1): the frame row, then
    // the picture's title, and an open text box last (L-615, Dec 28, 2026:
    // at 375 x 667 the Hill Sphere's card had covered the crust's box while
    // the title's place stood free).
    // Returns {left, top, ok, at}; ok false when no place clears even the
    // hard ones (it then takes the first, kept on screen).
    var GUTTER = 16, GAP = 8;
    var OVER = ["frame row", "title", "box"];   // what gives way to a card, in order
    function overlaps(a, b) {
        return !!(a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom);
    }
    function place(view, size, blockers, target, how) {
        var all = (blockers || []).filter(Boolean);
        var p = placeAmong(view, size, all, target, how);
        if (p.ok) { return p; }
        var kept = all;
        for (var tier = 1; tier <= OVER.length; tier++) {
            var left = kept.filter(function (b) { return Number(b.soft || 0) !== tier; });
            if (left.length === kept.length) { continue; }
            kept = left;
            var q = placeAmong(view, size, kept, target, how);
            if (q.ok) { q.at += " (over the " + OVER[tier - 1] + ")"; return q; }
        }
        return p;
    }
    function placeAmong(view, size, blockers, target, how) {
        var sideways = view.w > view.h;
        var xs = sideways ? [view.w - GUTTER - size.w, GUTTER] : [Math.max(GUTTER, (view.w - size.w) / 2)];
        var order;
        if (how === "menu" || how === "drawer" || how === "views") { order = ["bottom", "top"]; }
        else if (how === "away" && target) {
            order = (target.top + target.bottom) / 2 < view.h / 2 ? ["bottom", "top"] : ["top", "bottom"];
        } else { order = ["top", "bottom"]; }
        var first = null;
        for (var i = 0; i < order.length; i++) {
            for (var j = 0; j < xs.length; j++) {
                var x = xs[j], topEdge = GAP, bottomEdge = view.h - GAP;
                (blockers || []).forEach(function (b) {
                    if (!b || b.right <= x || b.left >= x + size.w) { return; }
                    if ((b.top + b.bottom) / 2 < view.h / 2) { topEdge = Math.max(topEdge, b.bottom + GAP); }
                    else { bottomEdge = Math.min(bottomEdge, b.top - GAP); }
                });
                var y = order[i] === "top" ? topEdge : bottomEdge - size.h;
                var at = order[i] + (j > 0 ? " left" : "");
                var r = { left: x, top: y, right: x + size.w, bottom: y + size.h };
                var clear = r.top >= 0 && r.bottom <= view.h && !overlaps(r, target) &&
                    !(blockers || []).some(function (b) { return overlaps(r, b); });
                if (clear) { return { left: x, top: y, ok: true, at: at }; }
                if (!first) {
                    first = { left: x, top: Math.max(0, Math.min(y, view.h - size.h)), ok: false, at: at };
                }
            }
        }
        return first;
    }

    root.GalleryGuide = {
        KEY: KEY, COUNTED: STEPS_COUNTED, PLOTLY_VERSION: PLOTLY_VERSION, SIDEWAYS: SIDEWAYS,
        WORDS: WORDS, STEPS: STEPS, FRONT: FRONT, NOTE_KEY: NOTE_KEY, FACE_FIT: FACE_FIT,
        clearNote: clearNote, faceOn: faceOn, cameraFor: cameraFor,
        frontView: frontView, keeps: keeps, roomAddress: roomAddress,
        ends: ends, doneBy: doneBy, create: create, label: label, dots: dots,
        read: read, write: write, isOn: isOn, plain: plain, asked: asked,
        shouldRun: shouldRun, withoutGuide: withoutGuide,
        turned: turned, screenOf: screenOf, inBox: inBox,
        overlaps: overlaps, place: place
    };
})(typeof window !== "undefined" ? window : this);
