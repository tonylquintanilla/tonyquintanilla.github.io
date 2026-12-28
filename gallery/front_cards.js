// gallery/front_cards.js -- "Happening now", the front page's cards (L-615):
// which cards show there today, in what order, and how each is drawn.
//
// WHY IT EXISTS. Tony, 2026-12-26 and 27: current exhibits get a card on the
// front page, each with a picture and an end date, and "only current dates
// go on the front page". The page decides as it opens, by the visitor's own
// date, so a card whose last day has passed goes with nobody tending the
// site; its exhibit stays where it is.
//
// ONE HOME FOR EACH FACT: the card's own record in
// gallery/gallery_metadata.json, written by tools/gallery_editor.py.
//   featured      true: a selected exhibit
//   front_page    true: chosen for the front page
//   front_until   "YYYY-MM-DD", the last day it shows, that day included
//   front_line    the line saying why now
//   picture, picture_alt, title, live, converted: as on any card
//
// WHAT IT HOLDS, none of it needing a browser:
//   dayOf(date)          the date's own day, "YYYY-MM-DD", on its own clock
//   isDay(text)          whether a text is a real day written that way
//   shows(card, today)   the rule: featured, front_page, and a last day that
//                        is there and not past
//   pick(cards, today)   the cards that show, newest "converted" first. No
//                        number is set: Tony chooses how many in the editor
//   html(cards, today, title, escapeHtml)   the heading and the cards, or
//                        "" when none shows, so the heading goes too
//
// The editor's half of the same rule is tools/front_page_card.py. The checks
// are the gallery run's rows "Front page" (documentation/smoke_front_page.js)
// and "Front page editor" (tools/test_front_page_card.py).
//
// Written December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615; brief
// COORD_L615_front_page_build_brief_20261227.md, in the orrery).
(function (root) {
    "use strict";

    function two(n) { return (n < 10 ? "0" : "") + n; }

    function dayOf(date) {
        return date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate());
    }

    function isDay(text) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof text === "string" ? text : "");
        if (!m) return false;
        // A day the calendar does not have (February 30) rolls over, and
        // then no longer reads as it was written.
        return dayOf(new Date(+m[1], +m[2] - 1, +m[3])) === text;
    }

    function shows(card, today) {
        return !!card && card.featured === true && card.front_page === true &&
               isDay(card.front_until) && card.front_until >= today;
    }

    function pick(cards, today) {
        return (cards || []).filter(function (c) { return shows(c, today); })
            .map(function (c, i) { return { card: c, at: i }; })
            .sort(function (a, b) {
                var x = String(a.card.converted || ""), y = String(b.card.converted || "");
                return x === y ? a.at - b.at : (x < y ? 1 : -1);
            })
            .map(function (e) { return e.card; });
    }

    function cardHtml(card, esc) {
        // The whole card is one link; the page's own handler opens it as
        // any card is opened (openCard), so Back returns to the front page.
        var h = '<a class="lobby-now-card" href="' + esc(card.live || "#" + card.id) +
                '" data-viz-id="' + esc(card.id) + '">';
        // A card with no picture shows its words alone, and so does one
        // whose picture fails to load.
        if (card.picture) {
            h += '<span class="lobby-now-frame"><img class="lobby-now-picture" src="' + esc(card.picture) +
                 '" alt="' + esc(card.picture_alt || "") +
                 '" onerror="this.parentNode.style.display=\'none\'"></span>';
        }
        h += '<span class="lobby-now-words"><span class="lobby-now-name">' + esc(card.title || "Untitled") + '</span>';
        if (card.front_line) h += '<span class="lobby-now-line">' + esc(card.front_line) + '</span>';
        return h + '</span></a>';
    }

    function html(cards, today, title, esc) {
        var now = pick(cards, today);
        if (!now.length) return "";
        return '<section class="lobby-now" aria-labelledby="lobby-now-title">' +
               '<h2 class="lobby-now-title" id="lobby-now-title">' + esc(title) + '</h2>' +
               '<div class="lobby-now-cards' + (now.length > 1 ? ' lobby-now-several' : '') + '">' +
               now.map(function (c) { return cardHtml(c, esc); }).join("") + '</div></section>';
    }

    var api = { dayOf: dayOf, isDay: isDay, shows: shows, pick: pick, html: html };
    if (typeof module !== "undefined" && module.exports) { module.exports = api; }
    else { root.FrontCards = api; }
})(typeof window !== "undefined" ? window : this);
