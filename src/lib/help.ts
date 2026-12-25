import type { Lang } from '../data/schema';
import { aloud } from './aloud';
import { drawSafety, sendPicture } from './card';
import { getPref } from './prefs';
const all = <E extends HTMLElement = HTMLElement>(q: string, r: ParentNode = document) => [...r.querySelectorAll<E>(q)];
const say = (e: ParentNode, l = getPref('lang')) => all(`.${l}`, e).map((x) => x.textContent!.trim()).join(' ');
const box = document.getElementById('help')!, bs = all<HTMLButtonElement>('[data-t]', box), panels = all('[data-panel]', box); let now = panels[0]!;
const hush = aloud(box.querySelector<HTMLElement>('[data-aloud]')!, (l: Lang) => all('.rail li', now).map((li) => ({ s: [li.querySelector('h3')!, li.querySelector('[data-d]')!].map((e) => say(e, l)).join('. '), at: () => { all('.rail li', now).forEach((x) => x.classList.toggle('on', x === li)); li.scrollIntoView({ block: 'nearest' }); } })));
const show = (id: string) => { hush(); bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === id))); panels.forEach((p) => { p.hidden = p.dataset.panel !== id; if (!p.hidden) now = p; }); all('.rail li.on').forEach((x) => x.classList.remove('on')); };
bs.forEach((b) => b.addEventListener('click', () => { show(b.dataset.t!); history.replaceState(null, '', `#${b.dataset.t}`); const h = now.querySelector<HTMLElement>('h2')!; h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start', behavior: document.documentElement.dataset.view === 'motion' ? 'smooth' : 'auto' }); }));
const from = () => { const id = location.hash.slice(1); if (bs.some((b) => b.dataset.t === id)) { show(id); now.querySelector('h2')!.scrollIntoView({ block: 'start' }); } };
addEventListener('hashchange', from); from();
const card = document.querySelector<HTMLElement>('.scard')!;
document.querySelector<HTMLButtonElement>('[data-save]')!.addEventListener('click', async (e) => {
  const b = e.currentTarget as HTMLButtonElement; b.disabled = true; const [h1, h2] = all('h3', card);
  try { await sendPicture(await drawSafety({ h: say(card.querySelector('.sch')!), numbers: all('ul li', card).map((li) => [li.querySelector('b')!.textContent!, say(li)] as const), rulesTitle: say(h1!), rules: all('ol li', card).map((li) => say(li)), fill: say(h2!), blanks: all('dt', card).map((d) => say(d)), site: `${location.host}${location.pathname.replace(/safe\/.*$/, '')}` }), 'samjhkelo-safety-card.jpg'); } finally { b.disabled = false; }
});
document.querySelector('[data-print]')!.addEventListener('click', () => { document.documentElement.dataset.print = 'card'; print(); });
addEventListener('afterprint', () => { delete document.documentElement.dataset.print; });
