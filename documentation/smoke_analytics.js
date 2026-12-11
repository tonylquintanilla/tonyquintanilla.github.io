// smoke_analytics.js -- the visitor count with Tony's own visits left out
// (L-578, the lobby build, point 5).
//
// RUN:  node documentation/smoke_analytics.js   (gallery root)
//
// WHAT IT CHECKS
//   It requires the real gallery/analytics.js and:
//   1. Worked cases, each answer worked out here: what the address asks
//      (?me, ?me=on, ?me=1 and a bare ?me= turn it on; ?me=off and ?me=0
//      turn it off; no word, nothing); the address with the word taken
//      out, the rest kept in order; whether a visit is Tony's.
//   2. The page's part, run against a stand-in window: a plain visit is
//      counted (Google's script added once, from the right address, the
//      dataLayer holding gtag('js') and gtag('config') for G-X7HYWBWNG8)
//      and the address left alone; ?me keeps the switch, adds no script,
//      and takes the word out of the address; a later plain visit on the
//      same browser adds no script; ?me=off clears the switch, is
//      counted, and the visit after it is counted too; a browser whose
//      storage refuses is still counted, and with ?me not counted on that
//      page; an address that cannot be rewritten changes nothing else.
//   3. The pages: index.html and interactive.html each load the file in
//      their head, and neither carries Google's tag inline any more;
//      gallery_maintenance_run.py's SERVED_FILES lists the file, so the
//      live pass fetches it.
//
// WHAT MAKES IT FAIL
//   Any of the above, each named. A SELF-TEST runs first and breaks the
//   real file three ways -- the script added even on Tony's browser, the
//   word left in the address, and ?me=off not clearing the switch -- so a
//   green run has shown it can go red.
//
// Written December 11, 2026 with Anthropic's Claude Opus 5.5.

"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }

const SRC = read("gallery/analytics.js");
function load(src, sourceName) {
  const g = {};
  new Function("window", src + "\n//# sourceURL=" + sourceName)(g);
  return g.SiteAnalytics;
}

function fakeStorage(refuse) {
  const m = {};
  if (refuse) {
    return { getItem: () => { throw new Error("refused"); },
             setItem: () => { throw new Error("refused"); },
             removeItem: () => { throw new Error("refused"); }, _m: m };
  }
  return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); },
           removeItem: (k) => { delete m[k]; }, _m: m };
}

// A stand-in window: the address, its history, the storage and a head
// that records what is added to it.
function fakeWindow(search, storage, historyRefuses) {
  const added = [], urls = [];
  const w = {
    location: { pathname: "/interactive.html", search: search, hash: "" },
    history: { state: null, replaceState: function (st, t, url) {
      if (historyRefuses) { throw new Error("refused"); }
      urls.push(url);
    } },
    localStorage: storage,
    document: {
      head: { appendChild: function (n) { added.push(n); } },
      createElement: function (tag) { return { tag: tag }; }
    }
  };
  return { w: w, added: added, urls: urls };
}

function cases(A) {
  const f = [];
  const eq = (got, want, what) => {
    const a = JSON.stringify(got), b = JSON.stringify(want);
    if (a !== b) { f.push(what + ": got " + a + ", want " + b); }
  };
  if (!A) { f.push("gallery/analytics.js did not attach SiteAnalytics"); return f; }

  // -- what the address asks --
  eq(A.asked("?exhibit=earth"), "", "no word asks nothing");
  eq(A.asked(""), "", "an empty address asks nothing");
  eq(A.asked("?me"), "on", "?me turns it on");
  eq(A.asked("?me="), "on", "a bare ?me= turns it on");
  eq(A.asked("?me=on"), "on", "?me=on turns it on");
  eq(A.asked("?me=1"), "on", "?me=1 turns it on");
  eq(A.asked("?exhibit=earth&me"), "on", "?me after another word turns it on");
  eq(A.asked("?me=off"), "off", "?me=off turns it off");
  eq(A.asked("?me=OFF"), "off", "?me=OFF turns it off");
  eq(A.asked("?me=0"), "off", "?me=0 turns it off");
  eq(A.asked("?home=1"), "", "a word that only contains me is not me");

  // -- the address with the word taken out --
  eq(A.withoutMe("?me"), "", "?me alone leaves no query");
  eq(A.withoutMe("?exhibit=earth&me&show=crust"), "?exhibit=earth&show=crust",
     "the word out, the rest kept in order");
  eq(A.withoutMe("?me=off&exhibit=sun"), "?exhibit=sun", "?me=off taken out");
  eq(A.withoutMe("?exhibit=earth"), "?exhibit=earth", "an address with no word is left as it is");
  eq(A.withoutMe(""), "", "an empty address stays empty");

  // -- whose visit --
  eq(A.isMe("on", null), true, "asked on is Tony's, whatever is kept");
  eq(A.isMe("off", "on"), false, "asked off is not, whatever is kept");
  eq(A.isMe("", "on"), true, "nothing asked, the switch kept: Tony's");
  eq(A.isMe("", null), false, "nothing asked, nothing kept: a visitor");
  eq(A.isMe("", "yes"), false, "only the file's own value counts as kept");

  // -- the page's part --
  const store = fakeStorage(false);
  // A plain visit.
  let v = fakeWindow("?exhibit=earth", store);
  let r = A.start(v.w);
  eq([r.me, r.counted], [false, true], "a plain visit is counted");
  eq(v.added.length, 1, "a plain visit adds Google's script once");
  eq(v.added[0] && [v.added[0].tag, v.added[0].src, v.added[0].async],
     ["script", "https://www.googletagmanager.com/gtag/js?id=G-X7HYWBWNG8", true],
     "the script is Google's, from its own address, async");
  const dl = (v.w.dataLayer || []).map((a) => Array.prototype.slice.call(a));
  eq(dl.length === 2 && dl[0][0] === "js" && dl[0][1] instanceof Date, true,
     "the dataLayer holds gtag('js', a date) first");
  eq(dl[1], ["config", "G-X7HYWBWNG8"], "the dataLayer holds gtag('config') for the property");
  eq(typeof v.w.gtag, "function", "window.gtag is defined, as Google's snippet defines it");
  eq(v.urls, [], "a plain visit leaves the address alone");
  // Tony's ?me.
  v = fakeWindow("?exhibit=earth&me&show=crust", store);
  r = A.start(v.w);
  eq([r.me, r.counted], [true, false], "?me is not counted");
  eq(v.added.length, 0, "?me adds no script");
  eq(v.w.dataLayer, undefined, "?me makes no dataLayer");
  eq(store._m[A.KEY], "on", "?me keeps the switch on this browser");
  eq(v.urls, ["/interactive.html?exhibit=earth&show=crust"], "?me is taken out of the address");
  // His next plain visit.
  v = fakeWindow("", store);
  r = A.start(v.w);
  eq([r.me, v.added.length], [true, 0], "a later plain visit on his browser is not counted");
  // ?me=off.
  v = fakeWindow("?me=off", store);
  r = A.start(v.w);
  eq([r.me, r.counted, v.added.length], [false, true, 1], "?me=off is counted");
  eq(A.KEY in store._m, false, "?me=off clears the switch");
  eq(v.urls, ["/interactive.html"], "?me=off is taken out of the address");
  v = fakeWindow("", store);
  r = A.start(v.w);
  eq([r.me, v.added.length], [false, 1], "the visit after ?me=off is counted");
  // A browser whose storage refuses.
  v = fakeWindow("", fakeStorage(true));
  r = A.start(v.w);
  eq([r.me, v.added.length], [false, 1], "a browser that keeps nothing is still counted");
  v = fakeWindow("?me", fakeStorage(true));
  r = A.start(v.w);
  eq([r.me, v.added.length], [true, 0], "?me on a browser that keeps nothing is not counted on that page");
  // An address that cannot be rewritten.
  const s2 = fakeStorage(false);
  v = fakeWindow("?me", s2, true);
  r = A.start(v.w);
  eq([r.me, v.added.length, s2._m[A.KEY]], [true, 0, "on"],
     "an address that cannot be rewritten changes nothing else");
  return f;
}

// ---- self-test: the real file broken three ways must fail ----
const BREAKS = [
  ["the script added even on Tony's browser",
   "if (me) { return { me: true, counted: false }; }", "if (false) { return { me: true, counted: false }; }"],
  ["the word left in the address",
   "if (how) {\n            try {", "if (false) {\n            try {"],
  ["?me=off not clearing the switch",
   "else if (how === \"off\") { store.removeItem(KEY); }", "else if (false) { store.removeItem(KEY); }"]
];
const selfFails = [];
for (const [what, from, to] of BREAKS) {
  if (SRC.indexOf(from) < 0) { selfFails.push("self-test: the text to break for \"" + what + "\" is gone from the file"); continue; }
  const broken = load(SRC.split(from).join(to), "analytics_broken.js");
  if (!cases(broken).length) { selfFails.push("self-test: the file with " + what + " passed"); }
}
console.log("Self-test: the real file broken " + BREAKS.length + " ways" +
            (selfFails.length ? ", NOT all caught." : ", each caught."));

const A = load(SRC, "analytics.js");
const failures = selfFails.concat(cases(A));
console.log("Worked the cases on the real gallery/analytics.js.");

// ---- the pages ----
const TAG = '<script src="gallery/analytics.js"></script>';
["index.html", "interactive.html"].forEach(function (name) {
  const page = read(name);
  const head = page.slice(0, page.indexOf("</head>"));
  if (page.indexOf("</head>") < 0 || head.indexOf(TAG) < 0) {
    failures.push(name + " does not load gallery/analytics.js in its head");
  }
  if (page.split(TAG).length - 1 > 1) { failures.push(name + " loads gallery/analytics.js more than once"); }
  if (/googletagmanager\.com/.test(page) || /function gtag\(/.test(page) || /G-X7HYWBWNG8/.test(page)) {
    failures.push(name + " still carries Google's tag inline, which counts every visit");
  }
});
const run = read("gallery_maintenance_run.py");
const served = /SERVED_FILES = \[([\s\S]*?)\n\]/.exec(run);
if (!served || served[1].indexOf('"gallery/analytics.js"') < 0) {
  failures.push("gallery_maintenance_run.py's SERVED_FILES does not list gallery/analytics.js");
}
console.log("Checked index.html, interactive.html and the served-files list.");

if (failures.length) {
  console.log("FAIL " + failures.length + ":\n  " + failures.join("\n  "));
  process.exit(1);
}
console.log("=== PASS: a visit is counted unless this browser was marked with ?me; the word leaves the address; both pages load the one file ===");
