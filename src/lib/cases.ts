const box = document.getElementById('cases')!;
const all = <T extends HTMLElement = HTMLElement>(q: string, r: ParentNode = box) => [...r.querySelectorAll<T>(q)];
const items = all('.yr li'), years = all('.yr'), who = all('[data-w]'), sure = all('.cfl [data-k]'); const field = box.querySelector<HTMLInputElement>('[data-q]')!;
const words = new Map(items.map((l) => [l, l.textContent!.toLowerCase()]));
let w = 'big', k = '0';
const show = () => {
  const q = field.value.trim().toLowerCase(); let n = 0;
  for (const l of items) { const on = (w === 'all' || (w === 'big' ? l.dataset.big !== undefined : l.dataset.s!.split(' ').includes(w))) && (k === '0' || l.dataset.k === k) && (!q || words.get(l)!.includes(q)); l.hidden = !on; n += +on; }
  for (const y of years) y.hidden = !y.querySelector('li:not([hidden])');
  who.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.w === w))); sure.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
  box.querySelector('[data-n]')!.textContent = String(n); box.querySelector<HTMLElement>('[data-none]')!.hidden = n > 0;
};
who.forEach((b) => b.addEventListener('click', () => { w = b.dataset.w!; show(); })); sure.forEach((b) => b.addEventListener('click', () => { k = b.dataset.k!; show(); }));
// A word is searched in all cases, not only in the big ones.
field.addEventListener('input', () => { if (field.value.trim() && w === 'big') w = 'all'; show(); });

/* The picture of a case comes when the case is opened. */
const draw = async (p: HTMLElement) => { const u = p.dataset.pic; if (!u) return; delete p.dataset.pic; try { const r = await fetch(u); if (!r.ok) throw new Error(u); p.innerHTML = await r.text(); } catch { p.remove(); } };
all<HTMLDetailsElement>('.yr details').forEach((d) => d.addEventListener('toggle', () => { const p = d.querySelector<HTMLElement>('.cpic'); if (d.open && p) void draw(p); }));

/* #hospital shows one group, #kerala-bill opens one case. */
const jump = () => {
  const h = decodeURIComponent(location.hash.slice(1)); if (!h) return;
  if (who.some((b) => b.dataset.w === h)) { w = h; show(); return; }
  const l = items.find((x) => x.id === h); if (!l) return;
  if (l.hidden) { w = 'all'; k = '0'; field.value = ''; show(); }
  l.querySelector('details')!.open = true; items.forEach((x) => x.classList.toggle('on', x === l)); l.scrollIntoView({ block: 'start' }); l.querySelector<HTMLElement>('summary')!.focus({ preventScroll: true });
};
addEventListener('hashchange', jump); jump();
// The same link again: the address does not change, so there is no hashchange.
box.addEventListener('click', (e) => { const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); jump(); } });
