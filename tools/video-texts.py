#!/usr/bin/env python3
"""Writes docs/VIDEO-TEXTS.md: a title and a text to paste for every video. Run after a build: python3 tools/video-texts.py"""
import html, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SITE = 'https://buildcool.github.io/SamjhKeLo/'
def style(block, l):
    m = re.search(rf'<span class="l {l}"[^>]*>(.*?)</span>', block, re.S); return html.unescape(re.sub(r'<[^>]+>', '', m[1])).strip()
def page(path):
    s = open(f'{R}/dist/{path}index.html', encoding='utf8').read(); s = s[s.index('<main'):]
    h = re.search(r'<h1[^>]*>.*?</h1>', s, re.S)[0]; lead = re.search(r'<p class="lead"[^>]*>.*?</p>', s, re.S); return h, lead and lead[0]
out = ['# Texts for the videos', '', 'For YouTube Shorts, Instagram Reels and the WhatsApp channel. The files are in `public/video/`.', 'Each one: the file, a title, and a text to paste. Made by `tools/video-texts.py`.', '']
v = sorted(f[:-4] for f in os.listdir(f'{R}/public/video') if f.endswith('.mp4'))
def where(i):
    """The page of a video, and if it is about term life."""
    p = f'safe/tricks/{i[6:]}/' if i.startswith('trick-') else f'learn/{i}/'
    return (f'life/{p}', True) if os.path.exists(f'{R}/dist/life/{p}index.html') else (p, False)
trick = lambda i: i.startswith('trick-')
for head, ids in (('Health: words', [x for x in v if not trick(x) and not where(x)[1]]), ('Health: tricks and scams', [x for x in v if trick(x) and not where(x)[1]]), ('Term life: words', [x for x in v if not trick(x) and where(x)[1]]), ('Term life: tricks', [x for x in v if trick(x) and where(x)[1]])):
    out += [f'## {head}', '']
    for i in ids:
        path, life = where(i); h, lead = page(path)
        a, b = style(h, 'hinglish'), style(h, 'en'); say = style(lead, 'hinglish') if lead else ''
        out += [f'**{i}.mp4**', '```text', a if a == b else f'{a} | {b}', '', *([say, ''] if say else []), f'Poora samjho, photo aur example ke saath: {SITE}{path}', 'Sirf seekhne ke liye. Hum koi policy nahi bechte.', f"#{'TermInsurance' if life else 'HealthInsurance'} #Hindi #SamjhKeLo", '```', '']
open(f'{R}/docs/VIDEO-TEXTS.md', 'w', encoding='utf8').write('\n'.join(out)); print(len(v), 'videos')
