// gallery/analytics.js -- the site's visitor count (Google Analytics),
// with Tony's own visits left out.
//
// WHAT IT IS. L-578, the lobby build, point 5 (the orrery's
// BRIEF_L578_lobby_build_20261209.md; the plan of the Dec 8 survey):
// "Leave Tony's own visits out of the analytics, and nothing more." One
// small file both counted pages load (index.html and interactive.html), in
// place of the inline Google tag each carried. On a browser where Tony has
// opened any page once with ?me, Google's script is never added, so his
// visits are not counted; ?me=off on any page turns that off again. The
// choice is kept in the browser's own storage (localStorage), on that one
// browser only. Every step is inside try and catch: a browser that keeps
// nothing still counts the visit, and nothing here can stop a page.
//
// THE ADDRESS. ?me (or ?me=on, ?me=1) turns the switch on; ?me=off (or
// ?me=0) turns it off. The word is then taken out of the address at once
// (history.replaceState), so a link copied or shared afterwards never
// carries it, and a room that writes its own address (the shared scene
// link) never sees it.
//
// THE TAG. The same property and the same three lines Google gives,
// G-X7HYWBWNG8: the dataLayer, gtag('js'), gtag('config'), and the
// script from googletagmanager.com, added to the page's head. Nothing
// else is sent: the Dec 9 brief dropped the extra events for now.
//
// WHY ITS OWN FILE. The decision needs no browser, so a check reaches it
// as a file (L-338): documentation/smoke_analytics.js, the gallery run's
// Analytics row.
//
// Written December 11, 2026 with Anthropic's Claude Opus 5.5.

(function (root) {
    "use strict";

    var ID = "G-X7HYWBWNG8";
    var SRC = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    // The one key this file keeps, on this browser only.
    var KEY = "palomas_orrery_me";
    var ON = "on";

    function params(search) {
        var s = String(search || "");
        return new URLSearchParams(s.charAt(0) === "?" ? s.slice(1) : s);
    }

    // What the address asks: "on", "off", or "" when it says nothing.
    function asked(search) {
        var p = params(search);
        if (!p.has("me")) { return ""; }
        var v = String(p.get("me") || "").toLowerCase();
        return (v === "off" || v === "0") ? "off" : "on";
    }

    // The query with the word taken out ("" when nothing is left).
    function withoutMe(search) {
        var p = params(search);
        if (!p.has("me")) { return String(search || ""); }
        p.delete("me");
        var s = p.toString();
        return s ? "?" + s : "";
    }

    // Is this visit Tony's? What the address asks wins; with nothing
    // asked, what the browser kept (stored is the kept text, or null).
    function isMe(how, stored) {
        if (how === "on") { return true; }
        if (how === "off") { return false; }
        return stored === ON;
    }

    // The page's part: read, keep, tidy the address, then count or not.
    // win is the window; it returns what it decided, for the check.
    function start(win) {
        var how = "", stored = null, me = false;
        try { how = asked(win.location.search); } catch (e) { how = ""; }
        try {
            var store = win.localStorage;
            if (how === "on") { store.setItem(KEY, ON); }
            else if (how === "off") { store.removeItem(KEY); }
            stored = store.getItem(KEY);
        } catch (e) { stored = null; }
        me = isMe(how, stored);
        if (how) {
            try {
                var loc = win.location;
                win.history.replaceState(win.history.state, "",
                    loc.pathname + withoutMe(loc.search) + loc.hash);
            } catch (e) { /* the address keeps the word; nothing else reads it */ }
        }
        if (me) { return { me: true, counted: false }; }
        try {
            win.dataLayer = win.dataLayer || [];
            var gtag = function () { win.dataLayer.push(arguments); };
            win.gtag = gtag;
            gtag("js", new Date());
            gtag("config", ID);
            var doc = win.document;
            var s = doc.createElement("script");
            s.async = true;
            s.src = SRC;
            (doc.head || doc.getElementsByTagName("head")[0] || doc.documentElement).appendChild(s);
            return { me: false, counted: true };
        } catch (e) {
            return { me: false, counted: false };
        }
    }

    var api = { ID: ID, SRC: SRC, KEY: KEY, asked: asked, withoutMe: withoutMe,
                isMe: isMe, start: start };
    root.SiteAnalytics = api;
    // In a page, run at once; a check loads the file with no document.
    if (root.document && root.location) { start(root); }
})(typeof window !== "undefined" ? window : this);
