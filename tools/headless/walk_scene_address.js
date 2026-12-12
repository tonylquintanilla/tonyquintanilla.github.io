// walk_scene_address.js -- the shared scene link (L-518), walked on the
// real page. Claude-only (L-405): jsdom from a scratch folder,
// NODE_PATH=<scratch>/node_modules.
//
//   node tools/headless/walk_scene_address.js <root> <payload_root> <payload_earth> [planted_page]
//
// The payloads come from run_room_driver.py (any minute inside the
// window; the page is handed it whatever minute it asks for, so the walk
// reads the minute asked from what the page hands Pyodide). Each step is
// held to values worked out here, not by the page's helpers:
//   1. The Solar System room opened plainly: the address gains
//      exhibit, show (the served opening, the highlighted row last) and at (the
//      minute asked), and the tab remembers that minute; no "Tap to
//      update." line.
//   2. Opened from a shared link (ED138 and Pluto at a minute inside the
//      window): that minute asked; exactly those two ticked, the handle
//      naming the last; the line under the title the moment alone, and
//      "Tap to update." under it, its link the address without the
//      minute; the address as shared. Ticking Mars adds it to show and leaves at; Reset puts
//      back the served opening and the address follows.
//   3. A link naming a row the room does not have: the rest drawn, a box
//      naming it, and the i panel's note.
//   4. A minute older than the window's start: now asked, no "Tap to
//      update.", the box saying so, the address at now.
//   5. A minute past the window's end: the window's last minute asked,
//      the freeze's words under the title, no "Tap to update.".
//   6. A minute this tab wrote itself (a reload): now asked, not shared.
//   7. Earth from a shared link (crust and the Moon): only those ticked,
//      "Tap to update.", no view pressed, framed on the Moon's orbit;
//      a plain ?exhibit=earth opens on its first view (World); Reset puts
//      back World, not the link's rows, AT WORLD'S OWN FRAME (Tony's phone
//      look of 2026-11-08, night: "the scene resets but the scale does
//      not"; the views on every Earth visit, L-578, Dec 11).
//   9. The same in the Solar System room: from a link with Ikeya-Seki,
//      and from the ticks kept on a return from Center on, Reset comes
//      back to the plain opening's frame.
//   8. A tap on "Tap to update." asks the browser to go to the address
//      without its minute.
//  10. The Sun's room (L-578, the lobby build's second push, Dec 11): a
//      plain ?exhibit=sun opens on its first served view (World), centred
//      on the Sun, no body ticked, framed on World's shells plus 20
//      percent; a shared Sun link whose rows name a guide (the photosphere
//      and the Sun's rotation axis, Tony's addition of Dec 11) opens with
//      exactly those rows, no view pressed, and no "no longer shows" note,
//      and its address read back opens the same with no note; Measured
//      pressed writes the axis into the address, which reads back with no
//      note; Reset after the link puts back World at its own frame.
// Given a planted copy of the page as its fourth argument it walks that
// page and must fail.
//
// Written November 8, 2026 with Anthropic's Claude Opus 5.5.
// Updated November 8, 2026, night, with Anthropic's Claude Opus 5.5
// (Tony's first phone look: "Tap to update." in place of "as shared";
// Reset's frame, steps 7 and 9).
// Updated November 15, 2026 with Anthropic's Claude Opus 5.5 (L-535: a
// plain ?exhibit=earth opens on Earth's symbol alone, framed on the Moon's
// whole orbit, as a link with the Moon is; step 7).
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's first push: Earth's three views on every ?exhibit=earth.
// Step 7 holds a plain visit to the first served view, read here from
// data/objects_config.json; a shared link to its own rows with no view
// pressed, framed on the Moon's orbit; and Reset to World at its frame.)
// Updated December 11, 2026 with Anthropic's Claude Opus 5.5 (L-578, the
// lobby build's second push: step 10, the Sun's views, and a Sun link
// naming a guide read back with no note. A planted page whose shared link
// cannot tick the Sun's rotation axis must fail step 10.)
// Updated December 12, 2026 with Anthropic's Claude Opus 5.5 (L-578 part
// K: step 11, a Solar System link naming Earth's guides by their names
// reads back ticked with no note; a planted copy that cannot must show it.)
"use strict";
const fs = require("fs"), path = require("path");
const h = require("./page_harness.js");
const [ROOT, P_ROOT, P_EARTH, PLANTED] = process.argv.slice(2);
const PAGE = PLANTED ? { page: PLANTED } : {};

const cov = JSON.parse(fs.readFileSync(path.join(ROOT, "data/solar-system/coverage_index.json"), "utf8"));
const UNIX_JD = 2440587.5;
const msOfJd = (jd) => (jd - UNIX_JD) * 86400000;
const START = msOfJd(cov.served_window.start_jd), END = msOfJd(cov.served_window.end_jd);
const pad = (n) => String(n).padStart(2, "0");
const atOf = (ms) => { const d = new Date(ms); return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" +
  pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + "Z"; };
const isoOf = (ms) => new Date(Math.floor(ms / 60000) * 60000).toISOString().slice(0, 16) + ":00Z";
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "data/objects_config.json"), "utf8"));
const OPENING = cfg.rooms["solar-system"].arrival.drawn;
// The opening's tick order: the highlighted row is the last ticked, so the
// closed drawer's handle names it (Home's order).
const HIGHLIGHT = cfg.rooms["solar-system"].arrival.highlight;
// Earth's first served view (L-578), what a plain ?exhibit=earth opens on.
const EARTH_WORLD = ((cfg.objects.filter((o) => o.name === "Earth")[0] || {}).views || { steps: [{}] }).steps[0];
// The Sun's served steps (L-578, Dec 11), what a plain ?exhibit=sun opens on.
const SUN_STEPS = ((cfg.objects.filter((o) => o.slug === "sun")[0] || {}).views || { steps: [{}] }).steps;
const SUN_WORLD = SUN_STEPS[0];
const OPENING_ORDER = OPENING.filter((k) => k !== HIGHLIGHT).concat(OPENING.indexOf(HIGHLIGHT) >= 0 ? [HIGHLIGHT] : []);

const fails = [];
let checks = 0;
function ok(cond, what) { checks++; if (!cond) { fails.push(what); } }

function q(w) { return new w.URLSearchParams(w.location.search); }
function ticked(w) { return w.eval("sunGroups.filter(function (g) { return g.shown && g.key !== 'center'; }).map(function (g) { return g.key; })"); }
function subtitle(w) {
  const gd = w.document.getElementById("plotly-container");
  const t = (gd.layout && gd.layout.title) || {};
  return (t.subtitle && t.subtitle.text) || "";
}
function frameR(w) { return w.document.getElementById("plotly-container").layout.scene.xaxis.range[1]; }
async function reset(w) { w.document.getElementById("sun-drawer-all").click(); await new Promise((r) => setTimeout(r, 400)); }
function upd(w) { return w.document.getElementById("scene-update"); }
function note(w) { const n = w.document.getElementById("scene-note"); return n ? n.textContent : null; }
function panelNote(w) { const n = w.document.getElementById("scene-shared-note"); return n ? n.textContent : null; }
async function click(w, el) { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); await h.done(); }
function rowOf(w, key) {
  const i = w.eval("ssIndex(" + JSON.stringify(key) + ")");
  return w.document.querySelector('#sun-drawer-list .sun-row[data-k="' + i + '"]');
}
const same = (a, b) => JSON.stringify(a.slice().sort()) === JSON.stringify(b.slice().sort());

(async function () {
  // 1. Plain.
  const t0 = Date.now();
  let w = await h.boot(ROOT, "solar-system", P_ROOT, PAGE);
  const t1 = Date.now();
  let asked = w.__pyGlobals.EPOCH_ISO;
  ok(asked >= isoOf(t0) && asked <= isoOf(t1), "1: opened plainly, the minute asked is not now: " + asked);
  ok(q(w).get("exhibit") === "solar-system", "1: the address does not name the room");
  ok(q(w).get("show") === OPENING_ORDER.join(","), "1: show is not the served opening in its order: " + q(w).get("show"));
  ok(q(w).get("at") === asked.slice(0, 16) + "Z", "1: at is not the minute asked: " + q(w).get("at"));
  ok((w.sessionStorage.getItem("po_scene_at_written") || "").indexOf(q(w).get("at")) >= 0,
     "1: the tab does not remember the minute it wrote");
  ok(!upd(w), "1: a plain opening shows \"Tap to update.\"");

  // 2. Shared: ED138 and Pluto.
  const shared = Math.floor((START + (END - START) * 0.3) / 60000) * 60000;
  w = await h.boot(ROOT, "solar-system", P_ROOT, Object.assign({
    query: "&show=tno_2026_ed138,pluto_barycenter&at=" + atOf(shared) }, PAGE));
  ok(w.__pyGlobals.EPOCH_ISO === isoOf(shared), "2: the shared minute is not the one asked: " + w.__pyGlobals.EPOCH_ISO);
  ok(same(ticked(w), ["tno_2026_ed138", "pluto_barycenter"]), "2: the link's two bodies are not exactly what is ticked: " + ticked(w));
  ok(/Pluto/.test(w.document.getElementById("sun-drawer-label").textContent), "2: the handle does not name the last body in the link");
  ok(/^\d{1,2} [A-Z][a-z]{2} \d{4}, \d\d:\d\d UTC$/.test(subtitle(w)), "2: the line under the title is not the moment alone: " + subtitle(w));
  ok(!!upd(w) && upd(w).textContent === "Tap to update.", "2: no \"Tap to update.\" line");
  if (upd(w)) {
    const href = new w.URL(upd(w).href);
    ok(!href.searchParams.has("at") && href.searchParams.get("show") === "tno_2026_ed138,pluto_barycenter" &&
       href.searchParams.get("exhibit") === "solar-system",
       "2: \"Tap to update.\" does not open the scene without its minute: " + upd(w).href);
  }
  ok(q(w).get("show") === "tno_2026_ed138,pluto_barycenter" && q(w).get("at") === atOf(shared),
     "2: the address is not the shared scene: " + w.location.search);
  ok(note(w) === null, "2: a link met in full shows a note");
  const mars = rowOf(w, "mars");
  ok(!!mars, "2: no Mars row");
  if (mars) {
    await click(w, mars.querySelector(".box") || mars);
    ok(q(w).get("show") === "tno_2026_ed138,pluto_barycenter,mars", "2: ticking Mars does not add it to the address: " + q(w).get("show"));
    ok(q(w).get("at") === atOf(shared), "2: ticking moved the minute in the address");
  }
  await click(w, w.document.getElementById("sun-drawer-all"));
  await h.done();
  ok(same(ticked(w), OPENING), "2: Reset does not put back the served opening: " + ticked(w));
  ok(q(w).get("show") === OPENING_ORDER.join(","), "2: after Reset the address is not the opening: " + q(w).get("show"));

  // 8. "Tap to update.": the browser is asked to leave for the address
  // without its minute (jsdom reports the navigation it cannot do).
  const before = h.errors.length;
  if (upd(w)) { await click(w, upd(w)); }
  ok(!!upd(w) && h.errors.slice(before).some((e) => /navigation/i.test(e)), "8: \"Tap to update.\" does not ask for the room at now");

  // 3. A row the room does not have.
  w = await h.boot(ROOT, "solar-system", P_ROOT, Object.assign({
    query: "&show=mars,planet9&at=" + atOf(shared) }, PAGE));
  ok(same(ticked(w), ["mars"]), "3: the rest of the link is not drawn: " + ticked(w));
  ok(/planet9/.test(note(w) || ""), "3: the box does not name the missing row: " + note(w));
  ok(/planet9/.test(panelNote(w) || ""), "3: the i panel does not name the missing row");

  // 4. Older than the data.
  const tooOld = START - 30 * 86400000;
  const t2 = Date.now();
  w = await h.boot(ROOT, "solar-system", P_ROOT, Object.assign({
    query: "&show=earth&at=" + atOf(tooOld) }, PAGE));
  const t3 = Date.now();
  asked = w.__pyGlobals.EPOCH_ISO;
  ok(asked >= isoOf(t2) && asked <= isoOf(t3), "4: a minute older than the data does not open at now: " + asked);
  ok(!upd(w), "4: an old minute shown at now offers \"Tap to update.\"");
  ok(/older than the days our data covers/.test(note(w) || ""), "4: the box does not say the link is older than the data: " + note(w));
  ok(q(w).get("at") === asked.slice(0, 16) + "Z", "4: the address's minute is not now");
  ok(same(ticked(w), ["earth"]), "4: the link's rows are not drawn at now");

  // 5. Past the window's end.
  const late = END + 3 * 86400000;
  w = await h.boot(ROOT, "solar-system", P_ROOT, Object.assign({
    query: "&show=earth&at=" + atOf(late) }, PAGE));
  asked = Date.parse(w.__pyGlobals.EPOCH_ISO);
  ok(asked <= END && asked > END - 61000, "5: a minute past the window does not freeze at its last minute: " + w.__pyGlobals.EPOCH_ISO);
  ok(/the last day our data covers/.test(subtitle(w)), "5: the frozen room does not say so in the freeze's words: " + subtitle(w));
  ok(!upd(w), "5: a frozen room offers \"Tap to update.\"");

  // 6. A minute this tab wrote (a reload).
  const t4 = Date.now();
  w = await h.boot(ROOT, "solar-system", P_ROOT, Object.assign({
    query: "&show=earth&at=" + atOf(shared),
    session: { po_scene_at_written: JSON.stringify([atOf(shared)]) } }, PAGE));
  const t5 = Date.now();
  asked = w.__pyGlobals.EPOCH_ISO;
  ok(asked >= isoOf(t4) && asked <= isoOf(t5), "6: a minute this tab wrote does not open at now: " + asked);
  ok(!upd(w), "6: a reload offers \"Tap to update.\"");
  ok(same(ticked(w), ["earth"]), "6: a reload does not keep the rows in its address");

  // 7. Earth from a shared link. Since L-515 step 2b, part 3, ?exhibit=earth
  // opens the root centred on Earth (its payload is the root's), its fold
  // drawn at the opening; an Earth room link's bare keys are Earth's, and
  // the page writes them back as the root keys them ("earth.crust"). Reset
  // returns to the Sun's view on the root's served opening (ruling 16).
  const settle = async () => { for (let i = 0; i < 6; i++) { await h.done(); } };
  w = await h.boot(ROOT, "earth", P_ROOT, Object.assign({
    query: "&show=crust,moon&at=" + atOf(shared) }, PAGE));
  await settle();
  const openTicked = ticked(w);
  const shellOf = (key) => w.eval("(function(){var g=sunGroups.filter(function(x){return x.key===" + JSON.stringify(key) +
    "})[0];return g?sceneShellKeyOf(g):null;})()");
  const asAddr = openTicked.map((k) => shellOf(k) || k);
  ok(same(asAddr, ["earth.crust", "moon", "earth"]), "7: Earth from a link does not tick exactly Earth, its crust and the Moon: " + asAddr);
  ok(!!upd(w), "7: Earth from a link offers no \"Tap to update.\"");
  ok(q(w).get("exhibit") === "earth" && same((q(w).get("show") || "").split(","), ["earth.crust", "moon", "earth"]),
     "7: Earth's address is not the shared scene, as the root keys it: " + w.location.search);
  // The link keeps its rows: the views' control is there with no view
  // pressed (L-578, Dec 11).
  ok(w.eval("roomViewKey") === null && !w.document.getElementById("room-views").hidden &&
     !w.document.querySelector('#room-views [aria-pressed="true"]'),
     "7: Earth from a link does not keep its rows with no view pressed: " + w.eval("roomViewKey"));
  // Earth's own opening, read from a plain boot: centred on Earth, on its
  // first served view since L-578 (Dec 11), World: its shells, its guides
  // and the Moon, as data/objects_config.json serves them.
  const plain = await h.boot(ROOT, "earth", P_ROOT, PAGE);
  await settle();
  const ownR = frameR(plain);
  const shellOfP = (key) => plain.eval("(function(){var g=sunGroups.filter(function(x){return x.key===" + JSON.stringify(key) +
    "})[0];return g?sceneShellKeyOf(g):null;})()");
  const plainShells = ticked(plain).map(shellOfP).filter((k) => k && k.indexOf("earth.") === 0);
  const plainGuides = ticked(plain).filter((k) => /^Earth: /.test(k) && !shellOfP(k));
  ok(plain.eval("viewMid.key") === "earth" && plain.eval("roomViewKey") === EARTH_WORLD.key &&
     ticked(plain).indexOf("earth") >= 0 && (ticked(plain).indexOf("moon") >= 0) === !!EARTH_WORLD.moon &&
     same(plainShells, (EARTH_WORLD.drawn || []).map((k) => "earth." + k)) &&
     plainGuides.length === (EARTH_WORLD.guides || []).length &&
     ticked(plain).indexOf("mercury") < 0,
     "7: a plain ?exhibit=earth does not open centred on Earth, on its first view (" + EARTH_WORLD.key + "): " +
     plain.eval("roomViewKey") + " | " + ticked(plain));
  w = await h.boot(ROOT, "earth", P_ROOT, Object.assign({
    query: "&show=crust,moon&at=" + atOf(shared) }, PAGE));
  await settle();
  // The link ticks the Moon, so it frames on the Moon's whole orbit plus
  // 20 percent: the Moon's distance runs about 0.0024 to 0.0027 AU, so the
  // half-range over 1.2 lies between 0.0023 and 0.0028 AU. World frames
  // wider (the Sun line's cross, L-578), the crust far narrower.
  ok(frameR(w) / 1.2 > 0.0023 && frameR(w) / 1.2 < 0.0028,
     "7: Earth from a link with the Moon does not open framed on the Moon: " + frameR(w));
  await reset(w);
  ok(w.eval("viewMid.key") === "earth" && w.eval("roomViewKey") === EARTH_WORLD.key &&
     same(ticked(w), ticked(plain)) && Math.abs(frameR(w) - ownR) <= 1e-6 * ownR,
     "7: Earth's Reset after a link does not put back World at its own frame: " + w.eval("roomViewKey") +
     " | " + ticked(w) + " | " + frameR(w) + " vs " + ownR);

  // 10. The Sun's room (L-578, Dec 11).
  {
    const sunOf = (ww) => (key) => ww.eval("(function(){var g=sunGroups.filter(function(x){return x.key===" +
      JSON.stringify(key) + "})[0];return g?SceneAddress.rowKey(g.key, sceneShellKeyOf(g)):null;})()");
    const sunPlain = await h.boot(ROOT, "sun", P_ROOT, PAGE);
    await settle();
    const addrOf = sunOf(sunPlain);
    const onKeys = ticked(sunPlain).map(addrOf).sort();
    const reach = sunPlain.eval("(function(){var r=0;sunGroups.forEach(function(g,i){var k=SceneAddress.rowKey(g.key,sceneShellKeyOf(g));" +
      "if(" + JSON.stringify(SUN_WORLD.drawn || []) + ".indexOf(k)>=0){r=Math.max(r,sunGroupRadius(i));}});return r;})()");
    const sunR = frameR(sunPlain);
    ok(sunPlain.eval("viewMid.key") === "center" && sunPlain.eval("roomViewKey") === SUN_WORLD.key &&
       same(onKeys, (SUN_WORLD.drawn || []).concat(SUN_WORLD.guides || []).slice().sort()) &&
       ticked(sunPlain).every((k) => /^Sun: /.test(k)) && q(sunPlain).get("exhibit") === "sun",
       "10: a plain ?exhibit=sun does not open on the Sun's first view (" + SUN_WORLD.key + "), its rows alone: " +
       sunPlain.eval("roomViewKey") + " | " + onKeys);
    ok(reach > 0 && sunR >= reach * 1.2 * (1 - 1e-9) && sunR < reach * 1.2 * 3,
       "10: the Sun's World is not framed on its shells plus 20 percent: " + sunR + " vs " + reach * 1.2);
    // Tony's addition 1: a Sun link whose rows name a guide.
    const LINK = ["photosphere", "sun-rotation-axis"];
    w = await h.boot(ROOT, "sun", P_ROOT, Object.assign({
      query: "&show=" + LINK.join(",") + "&at=" + atOf(shared) }, PAGE));
    await settle();
    const linkKeys = ticked(w).map(sunOf(w)).sort();
    ok(same(linkKeys, LINK.slice().sort()) && note(w) === null && !/no longer shows/.test(panelNote(w) || ""),
       "10: the Sun link naming the rotation axis does not open with exactly its rows and no note: " +
       linkKeys + " | " + note(w));
    ok(w.eval("roomViewKey") === null && !w.document.getElementById("room-views").hidden &&
       !w.document.querySelector('#room-views [aria-pressed="true"]'),
       "10: the Sun link does not keep its rows with no view pressed: " + w.eval("roomViewKey"));
    const written = q(w).get("show") || "";
    ok(same(written.split(",").sort(), LINK.slice().sort()), "10: the Sun link's address is not its rows: " + written);
    const again = await h.boot(ROOT, "sun", P_ROOT, Object.assign({
      query: "&show=" + written + "&at=" + atOf(shared) }, PAGE));
    await settle();
    ok(same(ticked(again).map(sunOf(again)).sort(), LINK.slice().sort()) && note(again) === null,
       "10: the Sun link's address, read back, does not open the same rows with no note: " + note(again));
    // Reset after the link: World at its own frame.
    await reset(w);
    await settle();
    ok(w.eval("roomViewKey") === SUN_WORLD.key && same(ticked(w).map(sunOf(w)).sort(), onKeys) &&
       Math.abs(frameR(w) - sunR) <= 1e-6 * sunR,
       "10: the Sun's Reset after a link does not put back World at its own frame: " + w.eval("roomViewKey") +
       " | " + ticked(w) + " | " + frameR(w) + " vs " + sunR);
    // Measured pressed: its rows, the axis among them, written to the
    // address, which reads back with no note.
    const meas = SUN_STEPS[1];
    const btn = sunPlain.document.querySelector('#room-views [data-view="' + meas.key + '"]');
    ok(!!btn, "10: no " + meas.label + " button in the Sun's room");
    if (btn) {
      await click(sunPlain, btn);
      await settle();
      const mShow = (q(sunPlain).get("show") || "").split(",").sort();
      ok(sunPlain.eval("roomViewKey") === meas.key &&
         same(mShow, meas.drawn.concat(meas.guides).slice().sort()),
         "10: " + meas.label + " does not write its rows, the axis among them, to the address: " + mShow);
      const back = await h.boot(ROOT, "sun", P_ROOT, Object.assign({
        query: "&show=" + mShow.join(",") + "&at=" + atOf(shared) }, PAGE));
      await settle();
      ok(same(ticked(back).map(sunOf(back)).sort(), mShow) && note(back) === null,
         "10: " + meas.label + "'s address, read back, does not open the same rows with no note: " + note(back));
    }
  }

  // 11. L-578 part K (Tony's phone, Dec 11): the Solar System room writes
  // Earth's guides by their names ("earth-rotation-axis-and-equator"), as
  // they have no shell key; a link naming them so must read back, with
  // Earth's shell beside them, ticked and with no "no longer shows" note.
  // A planted copy that reads only "<centre>.<key>" must show the note.
  {
    const guides = ["earth-rotation-axis-and-equator", "earth-terminator-day-night-line"];
    const show = ["earth", "earth.crust"].concat(guides);
    const look = async (opts) => {
      const ww = await h.boot(ROOT, "solar-system", P_ROOT, Object.assign({
        query: "&show=" + show.join(",") + "&at=" + atOf(shared) }, opts));
      for (let i = 0; i < 8; i++) { await h.done(); }
      return ww;
    };
    w = await look(PAGE);
    const asAddr = ticked(w).map((k) => w.eval("(function(){var g=sunGroups.filter(function(x){return x.key===" +
      JSON.stringify(k) + "})[0];return g?SceneAddress.rowKey(g.key,sceneShellKeyOf(g)):null;})()"));
    ok(same(asAddr.filter((k) => k !== "center").sort(), show.slice().sort()) && note(w) === null &&
       same((q(w).get("show") || "").split(",").sort(), show.slice().sort()),
       "11: a Solar System link naming Earth's guides by their names does not tick them with no note: " +
       asAddr + " | " + note(w) + " | " + w.location.search);
    if (!PLANTED) {
      const src = fs.readFileSync(path.join(ROOT, "interactive.html"), "utf8");
      const cut = "    m = /^([a-z0-9_]+)-/.exec(k);\n";
      const tmp = path.join(require("os").tmpdir(), "walk_scene_k_" + process.pid + ".html");
      let caught = false;
      if (src.split(cut).length === 2) {
        fs.writeFileSync(tmp, src.replace(cut, "    m = null;\n"));
        try {
          const pw = await look({ page: tmp });
          caught = /no longer shows/.test(note(pw) || "") && guides.every((g) => (note(pw) || "").indexOf(g) >= 0);
        } finally { try { fs.unlinkSync(tmp); } catch (e) { /* gone */ } }
      }
      ok(caught, "11: a planted page that reads Earth's guides only as earth.<key> was not caught");
    }
  }

  // 9. The Solar System room's Reset frame.
  const rootPlain = await h.boot(ROOT, "solar-system", P_ROOT, PAGE);
  const rootR = frameR(rootPlain);
  for (const [what, o] of [
      ["a link with Ikeya-Seki", { query: "&show=ikeya_seki&at=" + atOf(shared) }],
      ["the ticks kept on a return from Center on",
       { session: { po_root_ticks: JSON.stringify({ ticked: ["ikeya_seki"], order: ["ikeya_seki"] }) } }]]) {
    w = await h.boot(ROOT, "solar-system", P_ROOT, Object.assign(o, PAGE));
    ok(frameR(w) > rootR * 10, "9: " + what + " does not open framed on Ikeya-Seki");
    await reset(w);
    ok(Math.abs(frameR(w) - rootR) < rootR * 1e-9, "9: after " + what + ", Reset keeps that frame: " + frameR(w) + " vs " + rootR);
  }

  console.log("walk_scene_address: " + checks + " checks" + (PLANTED ? " on the planted page " + PLANTED : ""));
  if (fails.length) { console.log("FAIL " + fails.length + ":\n  " + fails.join("\n  ")); process.exit(1); }
  console.log("PASS");
})().catch(function (e) { console.log("WALK FAILED: " + e.message); console.log(h.errors.join("\n").slice(0, 2000)); process.exit(1); });
