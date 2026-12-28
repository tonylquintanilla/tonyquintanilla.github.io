// smoke_front_page.js -- the front page as a visitor meets it (L-615): the
// order of its parts, and which "Happening now" cards stand on it today.
//
// RUN: node documentation/smoke_front_page.js   (from the gallery root; the
//      gallery run's "Front page" row runs it)
//
// It draws the real front page: index.html's own code, from its schema walk
// to the end of renderLobby, run here on a stand-in for the browser's page,
// with the real gallery/front_cards.js and gallery/first_guide.js and the
// real gallery_config.json and gallery_metadata.json. It reads what was
// drawn, not what the code looks like. It is not the phone: sizes, colours
// and what a tap feels like are Tony's look.
//
// WHAT IT CHECKS
//   1. The parts in Tony's order of Dec 27, 2026, on a first visit: "Show me
//      around", "Happening now", "The solar system today", "What to expect
//      inside", the worlds, comets, spacecraft, "Everything in the orrery",
//      Sources, More to explore, the guest book. On any other visit the
//      same with nothing at the top, "Explore the solar system" at the
//      bottom and the Tutorial row under it.
//   2. The top button goes when the setting is written while the page waits
//      behind Back, and the counts' redrawing keeps "What to expect inside".
//   3. The cards by worked days: shown on the last day itself, gone the day
//      after; none without a last day, not selected, or not checked; newest
//      first; the heading gone with the last; words alone with no picture;
//      no "new" and no "Featured" on one; the visitor's own date.
//   4. The real cards: it prints each one checked, with its last day and
//      whether it shows today. A PAST DAY IS NOT A FAILURE: a card is meant
//      to leave by itself.
//   5. The page loads gallery/front_cards.js, and the live check fetches it.
//
// WHAT MAKES IT FAIL: any of the above, each named, exit 1. A SELF-TEST runs
// first and plants thirteen faults, the brief's seven kinds among them, in
// copies of the real files; each must be caught by the check named for it.
//
// Written December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615; brief
// COORD_L615_front_page_build_brief_20261227.md, in the orrery).
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n");
const PAGE = read("index.html"), CARDS = read("gallery/front_cards.js"), GUIDE = read("gallery/first_guide.js");
const CFG = read("gallery/gallery_config.json"), META = read("gallery/gallery_metadata.json");
const TODAY = "2026-12-28", GUIDE_KEY = "paloma_orrery_guide";

// index.html's own code between two of its lines, each found exactly once.
function cut(page, from, to) {
  const a = page.indexOf(from), b = page.indexOf(to, a);
  if (a < 0 || b < 0 || page.indexOf(from, a + 1) >= 0) { throw new Error("index.html: the code from \"" + from.trim() + "\" was not found once"); }
  return page.slice(a, b);
}

// The front page drawn on a day, for a visitor whose browser keeps `kept`.
// Its answer: html, and back(value), the page shown again from Back after
// the room wrote the setting.
function draw(src, day, kept, cards) {
  const store = {};
  if (kept) { store[GUIDE_KEY] = kept; }
  const els = {}, listeners = {}, noon = day.split("-").map(Number);
  const el = () => ({ innerHTML: "", hidden: false, style: {}, textContent: "", scrollTop: 0, setAttribute() {}, addEventListener() {},
                      querySelectorAll: () => [], getBoundingClientRect: () => ({ top: 0, bottom: 0 }) });
  const keep = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
  class Day extends Date { constructor(...a) { if (a.length) { super(...a); } else { super(noon[0], noon[1] - 1, noon[2], 12); } } }
  const meta = JSON.parse(META);
  let vizs = meta.visualizations.filter((v) => v.room && v.room !== "other");
  if (cards) { vizs = vizs.map((v) => Object.assign({}, v, { front_page: false })).concat(cards); }
  const lookup = {};
  vizs.forEach((v) => { lookup[v.id] = v; });
  const box = {
    console: console, Date: Day, URLSearchParams: URLSearchParams, setTimeout: () => 0,
    location: { hash: "", pathname: "/", search: "" }, history: { replaceState() {} }, localStorage: keep, sessionStorage: keep,
    document: { getElementById: (id) => els[id] || null }, fetch: () => ({ then: () => ({ then: () => ({ catch() {} }) }) }),
    addEventListener: (k, f) => { (listeners[k] = listeners[k] || []).push(f); }, requestAnimationFrame() {},
    metadata: { visualizations: vizs }, vizLookup: lookup, currentMode: "portrait", currentVizId: null, currentRoom: null,
    welcomeState: el(), updateWelcomeCount() {}, setHeader() {}, fillGuestbook() {}, openAbout() {}, showRoom() {}, openCard() {},
    CATEGORY_COLORS: {}, ROOM_SENTENCES: {}, ROOM_NODES: {}, DOORS: JSON.parse(CFG).doors, __galleryConfig: JSON.parse(CFG)
  };
  box.window = box;
  (function walk(rooms, prefix) {
    rooms.forEach((r) => {
      const p = prefix ? prefix + "/" + r.key : r.key;
      box.ROOM_NODES[p] = { node: r, parent: prefix || null };
      box.ROOM_SENTENCES[p] = r.sentence || "";
      walk(r.rooms || [], p);
    });
  })(box.DOORS, "");
  vm.createContext(box);
  vm.runInContext(src.guide, box); vm.runInContext(src.cards, box);
  vm.runInContext(cut(src.page, "        function escapeHtml(str) {", "        // ---- Go ----") +
                  cut(src.page, "        var LOBBY_DEFAULT_SENTENCE = ", "        // The guest book (L-281). The entries file"), box);
  vm.runInContext("renderLobby();", box);
  const html = box.welcomeState.innerHTML;
  return {
    html: html, lineup: vm.runInContext("lobbyLineupHtml()", box),
    back: function (value) {
      ["lobby-show-ways", "lobby-start-ways"].forEach((id) => { els[id] = el(); els[id].innerHTML = "as it was"; });
      store[GUIDE_KEY] = value;
      (listeners.pageshow || []).forEach((f) => f({ persisted: true }));
      return els;
    }
  };
}

const PARTS = [
  ["the line about Paloma", "class=\"welcome-note lobby-note\""],
  ["Show me around", "data-way=\"show\""],
  ["Happening now", "id=\"lobby-now-title\""],
  ["The solar system today", ">The solar system today</h2>"],
  ["What to expect inside", ">What to expect inside</h2>"],
  ["In true order, not to scale", ">In true order, not to scale<"],
  ["the worlds", "class=\"lobby-world"],
  ["the comets", "data-group=\"comets_all\""],
  ["the spacecraft", "data-group=\"spacecraft_all\""],
  ["Explore the solar system", "data-way=\"again\""],
  ["Everything in the orrery", "data-way=\"all\""],
  ["the Tutorial row", "id=\"lobby-tutorial-box\""],
  ["Sources", "class=\"lobby-sources\""],
  ["More to explore", ">More to explore<"],
  ["the guest book", "id=\"guestbook\""],
];
const card = (id, more) => Object.assign({ id: id, title: "Card " + id, room: "earth_system", files: {}, live: "earth/" + id + ".html",
  featured: true, front_page: true, front_until: "2027-01-31", front_line: "Why " + id, converted: "2026-12-01 10:00" }, more || {});
const drawnIds = (html) => (html.match(/class="lobby-now-card"[^>]*data-viz-id="[^"]*"/g) || []).map((t) => /data-viz-id="([^"]*)"/.exec(t)[1]);

// Every finding, by name; src is the page's three files, real or planted.
function faults(src) {
  const f = [];
  const want = (good, what) => { if (!good) { f.push(what); } };
  const order = function (html, absent, visit) {
    let last = -1, before = "the top";
    PARTS.forEach(function (p) {
      const at = html.indexOf(p[1]);
      if (absent.indexOf(p[0]) >= 0) { want(at < 0, visit + ": " + p[0] + " is there and should not be"); return; }
      if (at < 0) { f.push(visit + ": " + p[0] + " is missing"); return; }
      if (at < last) { f.push("the order, " + visit + ": " + p[0] + " stands above " + before); return; }
      last = at; before = p[0];
    });
  };
  const one = [card("one")];
  const first = draw(src, TODAY, null, one);
  order(first.html, ["Explore the solar system"], "a first visit");
  ["on", "off"].forEach((v) => order(draw(src, TODAY, v, one).html, ["Show me around"], "a return visit"));
  want(first.html.split("data-way=\"show\"").length === 2, "a first visit: Show me around is not drawn once");
  want(/>What to expect inside</.test(first.lineup), "the lineup drawn again when the counts arrive loses What to expect inside");
  const els = first.back("off");
  want(els["lobby-show-ways"].innerHTML === "" && els["lobby-show-ways"].hidden, "back from the room: the top button stays");
  want(els["lobby-start-ways"].innerHTML.indexOf("data-way=\"again\"") >= 0, "back from the room: Explore the solar system is not at the bottom");

  const on = (cards, day) => drawnIds(draw(src, day || TODAY, null, cards).html).join(" ");
  want(on([card("a", { front_until: TODAY })]) === "a", "a card whose last day is today is hidden");
  want(on([card("a", { front_until: "2026-12-27" })]) === "", "a card with a past last day is shown");
  want(on([card("a")], "2027-02-01") === "", "a card is still shown the day after its last");
  want(on([card("a", { front_until: undefined })]) === "", "a card with no last day is shown");
  ["soon", "2027-02-30", "2027-1-31", 20270131].forEach((d) => want(on([card("a", { front_until: d })]) === "", "a card whose last day is not a day (" + d + ") is shown"));
  want(on([card("a", { featured: false })]) === "", "a card not featured is shown");
  want(on([card("a", { front_page: false })]) === "" && on([card("a", { front_page: undefined })]) === "", "a card not checked is shown");
  want(on([card("a"), card("c", { converted: "2026-12-20 09:00" }), card("b", { converted: "2026-12-10 09:00" }), card("d", { converted: "2026-01-01 09:00" })]) === "c b a d",
       "four cards are not all shown, newest first");
  const none = draw(src, TODAY, null, [card("a", { front_until: "2026-12-27" })]).html;
  want(none.indexOf("Happening now") < 0 && none.indexOf("lobby-now") < 0, "the heading stands over nothing");
  const plain = draw(src, TODAY, null, [card("a")]).html, withPicture = draw(src, TODAY, null, [card("a", { picture: "earth/a.png", picture_alt: "A \"map\"" })]).html;
  const section = (h) => h.slice(h.indexOf("<section class=\"lobby-now\""), h.indexOf("</section>", h.indexOf("<section class=\"lobby-now\"")));
  want(section(plain).indexOf("<img") < 0 && /Card a/.test(section(plain)) && /Why a/.test(section(plain)), "a card with no picture is not its words alone");
  want(/<img[^>]*src="earth\/a\.png"[^>]*alt="A &quot;map&quot;"/.test(section(withPicture)), "a card's picture or its alt text is not drawn");
  want(/<a class="lobby-now-card" href="earth\/a\.html"/.test(section(plain)), "a card is not a link to its exhibit");
  want(!/featured|\bnew\b/i.test(section(withPicture)), "a card says new or Featured");
  return f;
}

const REAL = { page: PAGE, cards: CARDS, guide: GUIDE };
const TOP = "            html += '<div class=\"lobby-ways lobby-ways-top\"", LINEUP = "            html += '<div class=\"lobby-lineup-box\"";
const PLANTS = [
  ["a past date shown", "cards", " && card.front_until >= today", "", "past last day is shown"],
  ["no date shown", "cards", "isDay(card.front_until) && card.front_until >= today", "!(card.front_until < today)", "no last day is shown"],
  ["a card not featured shown", "cards", "card.featured === true && ", "", "not featured is shown"],
  ["a card not checked shown", "cards", "card.front_page === true &&", "", "not checked is shown"],
  ["today's date hidden", "cards", "card.front_until >= today", "card.front_until > today", "last day is today is hidden"],
  ["the heading standing over nothing", "cards", "if (!now.length) return \"\";", "", "the heading stands over nothing"],
  ["the oldest card first", "cards", "(x < y ? 1 : -1)", "(x < y ? -1 : 1)", "newest first"],
  ["the top button on a return visit", "page", "if (!G || G.frontView(guideValue()) !== 'first') return '';", "if (!G) return '';", "a return visit: Show me around is there"],
  ["the top button left when the page is shown from Back", "page", "if (top) { top.innerHTML = showWaysHtml(); top.hidden = !top.innerHTML; }", "", "the top button stays"],
  ["the cards under the worlds", "page", [["            html += lobbyNowHtml(vizs);\n", ""], ["            html += tutorialHtml();\n", "            html += lobbyNowHtml(vizs);\n            html += tutorialHtml();\n"]], null, "the order, a first visit"],
  ["What to expect inside above the heading", "page", [["            h += lobbyExpectHtml();\n", ""], [LINEUP, "            html += lobbyExpectHtml();\n" + LINEUP]], null, "stands above"],
  ["Show me around back at the bottom", "page", [["            var h = '';\n            if (G.frontView", "            var h = showWaysHtml();\n            if (G.frontView"], [TOP, "            showWays = '';\n" + TOP]], null, "the order, a first visit"],
  ["the page without the cards", "page", "            html += lobbyNowHtml(vizs);\n", "", "Happening now is missing"],
];
const failures = [];
PLANTS.forEach(function (p) {
  const src = Object.assign({}, REAL);
  const edits = Array.isArray(p[2]) ? p[2] : [[p[2], p[3]]];
  for (const e of edits) {
    if (src[p[1]].split(e[0]).length !== 2) { failures.push("self-test: " + p[0] + " could not be planted"); return; }
    src[p[1]] = src[p[1]].replace(e[0], () => e[1]);
  }
  let found;
  try { found = faults(src); } catch (e) { found = ["(the planted page did not run: " + e.message + ")"]; }
  if (!found.some((x) => x.indexOf(p[4]) >= 0)) { failures.push("self-test: " + p[0] + " was not caught by its own check (" + (found.join("; ") || "nothing found") + ")"); }
});
console.log("Self-test: " + PLANTS.length + " faults planted (" + PLANTS.map((p) => p[0]).join("; ") + ")." + (failures.length ? "" : " All caught."));

try { failures.push.apply(failures, faults(REAL)); } catch (e) { failures.push("the front page did not draw: " + e.message); }

// The real cards, today, by this computer's own date.
const F = require(path.join(ROOT, "gallery/front_cards.js"));
const now = F.dayOf(new Date()), real = JSON.parse(META).visualizations.filter((v) => v.front_page === true);
const showing = drawnIds(draw(REAL, now, null, null).html);
real.forEach(function (v) {
  const should = v.room && v.room !== "other" && F.shows(v, now);
  if (!!should !== (showing.indexOf(v.id) >= 0)) { failures.push(v.id + ": the front page and the rule disagree today"); }
  if (!v.live) { failures.push(v.id + ": a front page card with no address to open"); }
});
console.log("On " + now + ", checked for the front page: " +
            (real.map((v) => v.title + " (last day " + (v.front_until || "none") + ", " + (showing.indexOf(v.id) >= 0 ? "shows" : "does not show") + ")").join("; ") || "none") + ".");
if (PAGE.indexOf('<script src="gallery/front_cards.js"></script>') < 0) { failures.push("index.html does not load gallery/front_cards.js"); }
if (read("gallery_maintenance_run.py").indexOf('"gallery/front_cards.js",') < 0) { failures.push("the live check: gallery/front_cards.js is not on SERVED_FILES"); }

if (failures.length) {
  failures.forEach((x) => console.log("  FAIL " + x));
  console.log("=== FRONT PAGE: FAIL -- " + failures.length + " finding(s)");
  process.exit(1);
}
console.log("=== FRONT PAGE: ok -- the " + PARTS.length + " parts in order on a first visit and a return; the top button only on the first; " +
            "a card shows through its last day and no longer; " + showing.length + " showing today");
