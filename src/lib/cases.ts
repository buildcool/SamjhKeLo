/** The list with all cases: groups, "how sure is it", search, and a picture when a case is opened.
 *  The locked page borrows this list from the open page, and gives one more filter in `also`. */
export const cases = (box: ParentNode, also: (l: HTMLElement) => boolean = () => true) => {
  const all = <T extends HTMLElement = HTMLElement>(q: string) => [...box.querySelectorAll<T>(q)];
  const items = all('.yr li'), years = all('.yr'), who = all('[data-w]'), sure = all('.cfl [data-k]'), field = box.querySelector<HTMLInputElement>('[data-q]')!;
  const words = new Map(items.map((l) => [l, l.textContent!.toLowerCase()]));
  let w = box.querySelector<HTMLElement>('[data-caselist]')?.dataset.caselist || 'big', k = '0';
  const show = () => {
    const q = field.value.trim().toLowerCase(); let n = 0;
    for (const l of items) { const on = (w === 'all' || (w === 'big' ? l.dataset.big !== undefined : l.dataset.s!.split(' ').includes(w))) && (k === '0' || l.dataset.k === k) && (!q || words.get(l)!.includes(q)) && also(l); l.hidden = !on; n += +on; }
    for (const y of years) y.hidden = !y.querySelector('li:not([hidden])');
    who.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.w === w))); sure.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    box.querySelector('[data-n]')!.textContent = String(n); box.querySelector<HTMLElement>('[data-none]')!.hidden = n > 0;
  };
  /** A word or a name is looked for in all cases, not only in the big ones. */
  const wide = () => { if (w === 'big') w = 'all'; show(); };
  who.forEach((b) => b.addEventListener('click', () => { w = b.dataset.w!; show(); })); sure.forEach((b) => b.addEventListener('click', () => { k = b.dataset.k!; show(); }));
  field.addEventListener('input', () => { if (field.value.trim()) wide(); else show(); });

  /* The picture of a case comes when the case is opened. */
  const draw = async (p: HTMLElement) => { const u = p.dataset.pic; if (!u) return; delete p.dataset.pic; try { const r = await fetch(u); if (!r.ok) throw new Error(u); p.innerHTML = await r.text(); } catch { p.remove(); } };
  all<HTMLDetailsElement>('.yr details').forEach((d) => d.addEventListener('toggle', () => { const p = d.querySelector<HTMLElement>('.cpic'); if (d.open && p) void draw(p); }));

  /** "hospital" shows one group, "kerala-bill" opens one case. */
  const jump = (h: string) => {
    if (!h) return; if (who.some((b) => b.dataset.w === h)) { w = h; show(); return; }
    const l = items.find((x) => x.id === h); if (!l) return;
    if (l.hidden) { w = 'all'; k = '0'; field.value = ''; show(); }
    l.querySelector('details')!.open = true; items.forEach((x) => x.classList.toggle('on', x === l)); l.scrollIntoView({ block: 'start' }); l.querySelector<HTMLElement>('summary')!.focus({ preventScroll: true });
  };
  return { show, wide, jump };
};
