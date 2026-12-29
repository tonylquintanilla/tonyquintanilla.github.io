"""
front_page_card.py -- the gallery editor's half of the front page's
"Happening now" cards (L-615): which card may be chosen, until when, and
with which picture.

THE RULE (Tony, 2026-12-27: two triggers, "one being the checkbox and one
being a check that only current dates go on the front page"). A card shows
on the front page while it is a selected exhibit ("featured"), its front
page check is on ("front_page") and its last day ("front_until",
"YYYY-MM-DD") is there and not past, that day included. The page decides
the same thing for itself as it opens (gallery/front_cards.js), so an
expired card leaves with nobody tending the site. No number is set: Tony
chooses how many.

WHAT THIS FILE DECIDES (no window needed, so tools/test_front_page_card.py
can check it; the editor only shows what it says):
  parse_day(text)      the day typed, or why it is not one
  why_not(card, today) why the front page check is grayed out, in words, or
                       '' when the card can be chosen
  as_typed(card, text) the card with the last day being typed, for why_not
                       and problems at each key; the card itself is not touched
  shows(card, today)   whether the card is on the front page that day
  find_picture(text, root)   the picture's place in the website's folder,
                       from a file name or a path, or why it is not found
  problems(card, root) what is wrong with a card's day and picture, in
                       words, said before saving
  checklist(cards, today)   the Front page window's rows: every selected
                       exhibit, those that can be chosen first
  copy_of(card, id, room)   a copy for another room (L-312): not selected,
                       not on the front page, and with no sibling
  is_copy(card), drop_files(card)   a copy that gains a live address drops
                       its files (L-312, part 1)
  second_file(card, slot)   the file a card already has when another is
                       about to be set, or None (L-312, part 2)

Role: devtool
Domain: gallery_pipeline

Written December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615, L-312;
brief COORD_L615_front_page_build_brief_20261227.md, in the orrery).
Updated December 28, 2026, later, with Anthropic's Claude Opus 5.6 (L-615):
as_typed, so the editor grays the check out or frees it while the last day
is being typed, by the same rule.
"""

import copy
import os
import re
from datetime import date

# Where a picture named by its file name alone is looked for, in order.
PICTURE_FOLDERS = ('gallery/pictures', 'earth')
STORAGE_ROOM = 'other'      # the editor's STORAGE_KEY
# What _copy_to_room puts between a card's id and the room it is copied to.
COPY_MARK = '__'


def today_text():
    return date.today().isoformat()


def parse_day(text):
    """(day, problem): the day as typed when it is one, else why not."""
    t = (text or '').strip()
    if not t:
        return '', ''
    m = re.fullmatch(r'(\d{4})-(\d{2})-(\d{2})', t, re.ASCII)
    if m:
        try:
            date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
            return t, ''
        except ValueError:
            return '', '"%s" is not a day the calendar has' % t
    return '', '"%s" is not a date; type it like 2027-04-30' % t


def why_not(card, today):
    """Why the card cannot be chosen for the front page, or ''."""
    if card.get('featured') is not True:
        return 'not a selected exhibit'
    day, problem = parse_day(card.get('front_until'))
    if problem:
        return problem
    if not day:
        return 'no last day'
    if day < today:
        return 'its last day, %s, is past' % day
    return ''


def as_typed(card, text):
    """A copy of the card with this last day, for asking why_not and
    problems before the box is left and the card changed."""
    return dict(card, front_until=(text or '').strip())


def shows(card, today):
    return card.get('front_page') is True and not why_not(card, today)


def find_picture(text, root):
    """(path, problem): the picture's path from the website's top folder,
    with forward slashes, as the page asks for it."""
    t = (text or '').strip().replace('\\', '/')
    if not t:
        return '', ''
    if t.startswith('/') or ':' in t or '..' in t.split('/'):
        return '', '"%s" is outside the website\'s folder' % t
    tried = [t] if '/' in t else [f + '/' + t for f in PICTURE_FOLDERS]
    for p in tried:
        if _is_file(root, p):
            return p, ''
    where = ' or '.join(f + '/' for f in PICTURE_FOLDERS) if '/' not in t else 'the website\'s folder'
    return '', '"%s" is not in %s' % (t, where)


def _is_file(root, rel):
    """The file is there under exactly that name: Windows forgives a
    capital letter that the website's server does not."""
    here = root
    for part in rel.split('/'):
        try:
            if part not in os.listdir(here):
                return False
        except OSError:
            return False
        here = os.path.join(here, part)
    return os.path.isfile(here)


def problems(card, root):
    """What to say about the card before it is saved, one line each."""
    out = []
    _day, bad = parse_day(card.get('front_until'))
    if bad:
        out.append('last day: ' + bad)
    _pic, bad = find_picture(card.get('picture'), root)
    if bad:
        out.append('picture: ' + bad)
    return out


def checklist(cards, today):
    """The Front page window's rows, one for each selected exhibit: those
    that can be chosen first, and in each part the newest first."""
    rows = []
    for c in cards:
        if c.get('featured') is not True:
            continue
        rows.append({
            'id': c['id'],
            'title': c.get('title') or c['id'],
            'checked': c.get('front_page') is True,
            'until': c.get('front_until') or '',
            'picture': bool(c.get('picture')),
            'why_not': why_not(c, today),
            'stored': c.get('room', STORAGE_ROOM) == STORAGE_ROOM,
            'converted': c.get('converted') or '',
        })
    rows.sort(key=lambda r: r['converted'], reverse=True)
    rows.sort(key=lambda r: bool(r['why_not']))
    return rows


def copy_of(card, new_id, room):
    """A second card for the same exhibit, in another room."""
    dup = copy.deepcopy(card)
    dup['id'] = new_id
    dup['room'] = room
    dup['featured'] = False
    dup.pop('front_page', None)
    # The pairing belongs to the card copied: carried over, the page takes
    # the copy for that card's twin and leaves it out (L-291, L-312).
    dup.pop('sibling', None)
    return dup


def is_copy(card, ids):
    """Whether Copy to Room made this card: its id is another card's, the
    mark, and its room when it was copied. The other card must be there,
    so an id with the mark in its own name is not taken for a copy."""
    cid = card['id']
    at = cid.rfind(COPY_MARK)
    return at > 0 and cid[:at] in ids


def drop_files(card):
    """Take a card's files off it; the names taken off."""
    gone = [fn for fn in (card.get('files') or {}).values() if fn]
    card['files'] = {}
    card['size_kb'] = {}
    return gone


def second_file(card, slot):
    """(slot, file name) of a file the card has in its other slot, or None.
    A card holds one file; the other shape is a card of its own (L-303)."""
    for other, fn in (card.get('files') or {}).items():
        if other != slot and fn:
            return other, fn
    return None
