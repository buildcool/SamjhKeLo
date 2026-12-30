import type { Lang } from '../data/schema';
import { aloud } from './aloud';
import { drawCard, sendPicture } from './card';
import { getPref, getTicks, setTicks } from './prefs';
const all = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => [...r.querySelectorAll<T>(q)];
const say = (e: ParentNode, l = getPref('lang')) => all(`.${l}`, e).map((x) => x.textContent!.trim()).join(' ');
/** Each subject has its own ticks. */
const KEY = document.querySelector<HTMLElement>('[data-ticks]')?.dataset.ticks || 'tricks';

/* The list */
const list = document.getElementById('tricks');
if (list) {
  const known = getTicks(KEY); const items = all('.chats>li', list); const bs = all<HTMLButtonElement>('[data-g]', list);
  items.forEach((l) => l.classList.toggle('done', known.includes(l.dataset.id!)));
  const out = list.querySelector('[data-known]')!; out.textContent = `${items.filter((l) => l.classList.contains('done')).length}/${items.length}`;
  const show = (g: string) => { bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === g))); items.forEach((l) => { l.hidden = !!g && l.dataset.in !== g; }); };
  bs.forEach((b) => b.addEventListener('click', () => { show(b.dataset.g!); history.replaceState(null, '', b.dataset.g ? `#${b.dataset.g}` : location.pathname); }));
  const g = location.hash.slice(1); if (bs.some((b) => b.dataset.g === g)) show(g);
}

/* One trick */
const page = document.querySelector<HTMLElement>('[data-trick]');
if (page) {
  const box = page.querySelector<HTMLElement>('[data-story]')!; const svg = box.querySelector<SVGElement>('.strip')!; const tabs = all<HTMLButtonElement>('[data-to]', box), tx = all('[data-tx]', box); const next = box.querySelector<HTMLButtonElement>('[data-next]')!; let i = 0;
  const show = (n: number) => { i = n; svg.dataset.step = String(n); tabs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === n))); tx.forEach((e, j) => e.classList.toggle('on', j === n)); next.querySelector<HTMLElement>('[data-n0]')!.hidden = n === 2; next.querySelector<HTMLElement>('[data-n1]')!.hidden = n !== 2; };
  const hush = aloud(page.querySelector<HTMLElement>('[data-aloud]')!, (l: Lang) => tx.flatMap((e, n) => all('p', e).map((p) => ({ s: say(p, l), at: () => show(n) }))));
  const go = (n: number) => { hush(); show(n % 3); };
  box.classList.add('js'); next.hidden = false;
  tabs.forEach((b, n) => b.addEventListener('click', () => go(n))); next.addEventListener('click', () => go(i + 1)); svg.addEventListener('click', () => go(i + 1));
  box.addEventListener('skl:step', (e) => show((e as CustomEvent<number>).detail));
  const know = page.querySelector<HTMLInputElement>('[data-know]')!; const id = page.dataset.trick!; know.checked = getTicks(KEY).includes(id);
  know.addEventListener('change', () => setTicks(KEY, know.checked ? [...new Set([...getTicks(KEY), id])] : getTicks(KEY).filter((x) => x !== id)));
  const h1 = () => say(page.querySelector('h1')!); const [hear, tell] = all('.q', box); const here = location.origin + location.pathname;
  page.querySelector<HTMLAnchorElement>('[data-send]')!.addEventListener('click', (e) => { (e.currentTarget as HTMLAnchorElement).href = 'https://wa.me/?text=' + encodeURIComponent(`*${h1()}*\n\n${say(tabs[0]!)}: ${say(hear!)}\n${say(page.querySelector('.askit h2')!)}: ${say(tell!)}\n\n${here}`); });
  page.querySelector<HTMLButtonElement>('[data-pic]')!.addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLButtonElement; b.disabled = true; const off = document.createElement('div'); off.style.cssText = 'position:fixed;left:-2000px;top:0;width:520px'; const still = svg.cloneNode(true) as SVGElement; still.classList.add('now'); still.dataset.step = '0'; still.style.display = 'block'; off.append(still); document.body.append(off);
    try { await sendPicture(await drawCard(still, { name: h1(), line: say(page.querySelector('.marks.no li')!), ask: say(page.querySelector('.askit .q')!), askTitle: say(page.querySelector('.askit h2')!), more: say(tx[2]!.querySelector('p:last-child')!), site: here.replace(/^https?:\/\//, '').replace(/(life\/)?safe\/.*$/, '') }), `samjhkelo-${id}.jpg`); } finally { off.remove(); b.disabled = false; }
  });
}
