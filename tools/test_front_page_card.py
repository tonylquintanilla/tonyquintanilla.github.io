"""
test_front_page_card.py -- checks tools/front_page_card.py, the logic behind
the gallery editor's front page boxes and checklist (L-615), without opening
the window.

RUN: python tools/test_front_page_card.py   (gallery root; the gallery run's
     "Front page editor" row runs it)

WHAT IT CHECKS
  1. Worked cases: a day typed as it should be, and four that are not days;
     the check grayed out, with its reason, for a card not selected, with no
     last day, with a past one and with one that is not a date, and free on
     the last day itself; a picture found by its file name alone, one not
     there, one with a capital letter the website's server would refuse, one
     outside the folder; the checklist's rows, those that can be chosen
     first; a copy with no front page check and no sibling; a copy told from
     an id that only has the copy's mark in it; a second file named.
  2. The real file: every card in gallery/gallery_metadata.json with a last
     day has a real one; every picture named is in its folder; every card
     with the front page check on has a line and a picture's alt text.
     It prints each card on the front page's list with its last day.
  3. The editor's wiring: gallery_editor.py asks this file.
  4. A last day typed a key at a time (Tony, 2026-12-28): the editor's own
     code for a key in that box, run with stand-ins for its window, keeps
     the check grayed out until the last character, frees it there, grays
     it out again as the day is taken off, and does not touch the card.

WHAT MAKES IT FAIL
  Any of the above, each named. A SELF-TEST runs first and breaks
  front_page_card.py five ways, each of which must be caught by name, and
  the editor's code for a key two ways (the saved day asked, as before
  December 28, 2026; the card changed at each key).

A PAST LAST DAY IS NOT A FAILURE: a card is meant to expire by itself.

Role: devtool
Domain: gallery_pipeline

Written December 28, 2026 with Anthropic's Claude Opus 5.6 (L-615, L-312).
Updated the same night (L-615): part 4.
"""

import ast
import json
import os
import sys
import types

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)

import front_page_card  # noqa: E402

TODAY = '2026-12-28'


def worked_cases(fp):
    bad = []

    def want(got, expected, what):
        if got != expected:
            bad.append('%s: %r, not %r' % (what, got, expected))

    want(fp.parse_day(' 2027-04-30 ')[0], '2027-04-30', 'a day typed as it should be')
    want(fp.parse_day(''), ('', ''), 'an empty box is no day and no fault')
    for t in ('April 30', '2027-4-30', '2027-02-30', '20270430'):
        day, why = fp.parse_day(t)
        want((day, bool(why)), ('', True), 'not a day, "%s"' % t)

    card = {'id': 'a', 'title': 'A', 'featured': True, 'front_page': True, 'front_until': '2027-01-01'}
    want(fp.why_not(card, TODAY), '', 'a selected exhibit with a coming last day')
    want(fp.why_not(dict(card, front_until=TODAY), TODAY), '', 'the last day itself')
    for change, word, what in (
            ({'featured': False}, 'selected exhibit', 'a card not selected'),
            ({'front_until': None}, 'no last day', 'a card with no last day'),
            ({'front_until': '2026-12-27'}, 'past', 'a card with a past last day'),
            ({'front_until': 'soon'}, 'not a date', 'a last day that is not a date')):
        want(word in fp.why_not(dict(card, **change), TODAY), True, what + ' is grayed out')
        want(fp.shows(dict(card, **change), TODAY), False, what + ' does not show')
    want(fp.shows(dict(card, front_page=False), TODAY), False, 'a card not checked does not show')

    want(fp.find_picture('el_nino.png', ROOT)[0], 'earth/el_nino.png', 'a picture by its file name')
    for t in ('no_such.png', 'gallery/pictures/no_such.png', 'EL_NINO.PNG', '../secret.png', 'C:/x.png'):
        path, why = fp.find_picture(t, ROOT)
        want((path, bool(why)), ('', True), 'a picture not there, "%s"' % t)
    want(len(fp.problems({'front_until': 'soon', 'picture': 'no_such.png'}, ROOT)), 2,
         'a bad day and a missing picture are both said')

    rows = fp.checklist([
        dict(card, id='past', front_until='2026-01-01', converted='2026-12-20'),
        dict(card, id='old', converted='2026-10-01'),
        dict(card, id='off', featured=False),
        dict(card, id='new', converted='2026-12-01')], TODAY)
    want([r['id'] for r in rows], ['new', 'old', 'past'], 'the checklist, those that can be chosen first')

    full = dict(card, sibling='b', files={'portrait': 'a.json'}, size_kb={'portrait': 3})
    dup = fp.copy_of(full, 'a__earth', 'earth_system')
    want(('front_page' in dup, 'sibling' in dup, dup['featured'], dup['files']),
         (False, False, False, {'portrait': 'a.json'}), 'a copy: no front page check, no sibling, not selected, its files')
    want(full.get('sibling'), 'b', 'the card copied keeps its sibling')
    want(fp.is_copy(dup, {'a', 'a__earth'}), True, 'a copy is known')
    want(fp.is_copy({'id': 'flyby__2007'}, {'flyby__2007'}), False, 'an id with the mark in its own name is no copy')
    want((fp.drop_files(dup), dup['files'], full['files']), (['a.json'], {}, {'portrait': 'a.json'}),
         'a copy loses its files, the card copied keeps them')
    want(fp.second_file(full, 'landscape'), ('portrait', 'a.json'), 'a second file names the first')
    want(fp.second_file(full, 'portrait'), None, 'replacing a file is not a second one')
    return bad


def real_file():
    bad, listed = [], []
    with open(os.path.join(ROOT, 'gallery', 'gallery_metadata.json'), encoding='utf-8') as f:
        cards = json.load(f)['visualizations']
    for c in cards:
        for line in front_page_card.problems(c, ROOT):
            bad.append('%s: %s' % (c['id'], line))
        if c.get('front_page') is True:
            listed.append('%s until %s' % (c['id'], c.get('front_until') or 'no day'))
            if not c.get('front_line'):
                bad.append('%s: on the front page with no line' % c['id'])
            if c.get('picture') and not c.get('picture_alt'):
                bad.append('%s: its picture has no alt text' % c['id'])
    if not cards:
        bad.append('gallery_metadata.json holds no card')
    return bad, listed, len(cards)


def wiring():
    with open(os.path.join(HERE, 'gallery_editor.py'), encoding='utf-8') as f:
        text = f.read()
    need = ('front_page_card.why_not(', 'front_page_card.problems(', 'front_page_card.checklist(',
            'front_page_card.copy_of(', 'front_page_card.drop_files(', 'front_page_card.second_file(',
            'text="Selected exhibit"', 'front_page_card.as_typed(',
            "self.form_vars['front_until'].trace_add('write', self._front_page_typed)")
    return ['gallery_editor.py: %s not found' % n for n in need if n not in text], len(need)


class _Var:
    def __init__(self, text=''):
        self.text = text

    def get(self):
        return self.text


class _Widget:
    """The check, its reason or the note: remembers what it was told."""
    said, grayed = '', None

    def winfo_exists(self):
        return True

    def state(self, words):
        self.grayed = words == ['disabled']

    def configure(self, text='', **_other):
        self.said = text


def typed_cases(old=None, new=None):
    """The editor's own _front_page_typed and _front_page_state, taken out
    of its file so no window is needed, on a day typed a key at a time."""
    with open(os.path.join(HERE, 'gallery_editor.py'), encoding='utf-8') as f:
        text = f.read()
    want = ('_front_page_typed', '_front_page_state')
    found = [ast.get_source_segment(text, n, padded=True) for n in ast.walk(ast.parse(text))
             if isinstance(n, ast.FunctionDef) and n.name in want]
    if len(found) != len(want):
        return ['typing a last day: %s not both found in gallery_editor.py' % ' and '.join(want)]
    body = 'class Form:\n' + '\n'.join(found)
    if old:
        if body.count(old) != 1:
            return []
        body = body.replace(old, new)

    class Today:                # the rule itself, on a fixed day
        def __getattr__(self, name):
            return (lambda: TODAY) if name == 'today_text' else getattr(front_page_card, name)
    space = {'front_page_card': Today(), 'STORAGE_KEY': front_page_card.STORAGE_ROOM}
    exec(compile(body, 'gallery_editor.py (typed)', 'exec'), space)
    form = space['Form']()
    card = {'id': 'a', 'featured': True, 'room': 'earth_system'}
    form.form_vars = {'front_page': _Var(), 'front_until': _Var()}
    form.front_check, form.front_why, form.front_note = _Widget(), _Widget(), _Widget()
    form._current_card, form._site_root = (lambda: card), (lambda: ROOT)
    bad, day = [], '2027-04-30'
    keys = [day[:n] for n in range(1, 11)] + [day[:9], '']
    for t in keys:
        form.form_vars['front_until'].text = t
        try:
            form._front_page_typed()
        except Exception as exc:  # said by name, not a crash of the check
            return ['typing a last day: "%s" stopped the editor (%r)' % (t, exc)]
        if form.front_check.grayed is not (t != day):
            bad.append('typing a last day: at "%s" the check is %s'
                       % (t, 'grayed out' if form.front_check.grayed else 'free'))
        if bool(form.front_why.said) is not (t != day):
            bad.append('typing a last day: at "%s" the reason reads "%s"' % (t, form.front_why.said))
        if 'front_until' in card:
            bad.append('typing a last day: the card changed before the box was left')
            break
    return bad


TYPED_BREAKS = (
    ('the saved day asked, not the typed one',
     "front_page_card.as_typed(c, self.form_vars['front_until'].get())", 'c', 'at "2027-04-30" the check is grayed out'),
    ('the card changed at each key',
     "        if c is not None and 'front_until' in self.form_vars:\n",
     "        c['front_until'] = self.form_vars['front_until'].get()\n        if True:\n", 'the card changed'),
)


BREAKS = (
    ('a past last day let through', 'if day < today:', 'if False:', 'past last day'),
    ('the last day itself taken for past', 'if day < today:', 'if day <= today:', 'the last day itself'),
    ('a card not selected let through', "if card.get('featured') is not True:\n        return 'not", "if False:\n        return 'not",
     'a card not selected'),
    ("a copy that keeps its sibling", "dup.pop('sibling', None)", 'pass', 'a copy:'),
    ('a missing picture not said', "return '', '\"%s\" is not in %s' % (t, where)", "return t, ''", 'a picture not there'),
)


def self_test():
    with open(os.path.join(HERE, 'front_page_card.py'), encoding='utf-8') as f:
        source = f.read()
    missed = []
    for name, old, new, said in BREAKS:
        if source.count(old) != 1:
            missed.append('%s: could not be planted' % name)
            continue
        broken = types.ModuleType('broken')
        exec(compile(source.replace(old, new), 'broken', 'exec'), broken.__dict__)
        if not any(said in b for b in worked_cases(broken)):
            missed.append('%s: not caught' % name)
    for name, old, new, said in TYPED_BREAKS:
        if not any(said in b for b in typed_cases(old, new)):
            missed.append('%s: not caught' % name)
    return missed


def main():
    missed = self_test()
    print('Self-test: front_page_card.py broken %d ways (%s), the editor\'s typing %d (%s).%s' % (
        len(BREAKS), '; '.join(b[0] for b in BREAKS), len(TYPED_BREAKS),
        '; '.join(b[0] for b in TYPED_BREAKS), '' if missed else ' All caught.'))
    bad = ['self-test: ' + m for m in missed] + worked_cases(front_page_card) + typed_cases()
    more, listed, n = real_file()
    bad += more
    print('Read %d cards. Checked for the front page: %s.' % (n, '; '.join(listed) or 'none'))
    more, places = wiring()
    bad += more
    print("Read the editor's wiring (%d places)." % places)
    for b in bad:
        print('  FAIL ' + b)
    if bad:
        print('=== FRONT PAGE EDITOR: FAIL -- %d finding(s)' % len(bad))
        return 1
    print('=== FRONT PAGE EDITOR: ok -- the check is grayed out with its reason, as the day is typed; a date and a picture are held; '
          'a copy starts clean; %d card(s) chosen' % len(listed))
    return 0


if __name__ == '__main__':
    sys.exit(main())
