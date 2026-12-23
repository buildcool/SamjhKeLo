import { VISUALS } from '../visuals';
import { rs } from './engine';

/** What is inside the locked file. The page text is made in the private repo, so this file knows no names. */
export interface Content { html: string; data: { runs: string; places: string[]; zones: Record<string, { kinds: string[]; z: string; copay: Record<string, number> | null }> } }

/** "start.place" pairs in hex: each PIN belongs to the last start at or below it. */
export const readRuns = (s: string): [number, number][] => { let at = 0; return s.split(' ').map((x) => { const [a, b] = x.split('.'); at += parseInt(a!, 16); return [at, parseInt(b!, 16)]; }); };
/* The first 3 digits that exist in India. Without this list a wrong number would still find a district. */
const FIRST3 = '110,121-127,131-136,140-148,151-152,160,171-177,180-182,184-185,190-194,201-212,221-233,241-251,261-263,271-277,281-285,301-307,311-314,321-328,331-335,341-345,360-365,370,380,382-385,387-396,400-403,410-416,421-425,431,440-445,450-458,460-466,470-477,480-488,490-497,500-509,515-518,520-524,530-535,560-563,570-577,580-587,590-591,600-614,620-632,635-639,641-643,670-671,673,676,678-680,682-683,685-686,688-691,695,700,711-713,721-723,731-737,741-744,751-770,781-788,790-805,811-816,821-829,831-835,841-848,851-855'
  .split(',').flatMap((x) => { const [a, b = a] = x.split('-').map(Number); return Array.from({ length: b! - a! + 1 }, (_, i) => a! + i); });
export const placeOfPin = (runs: readonly [number, number][], pin: string): number | null => {
  const p = pin.replace(/\D/g, ''); if (!/^[1-9]\d{5}$/.test(p) || !FIRST3.includes(+p.slice(0, 3))) return null;
  let hit: number | null = null; for (const [a, i] of runs) { if (a > +p) break; hit = i; }
  return hit;
};
/** Percent you pay because of the city. null = not clear, ask. */
export const cut = (copay: Record<string, number> | null, home: string, there: string): number | null => {
  if (!copay) return 0;
  const all = new Set(home.split('/').flatMap((h) => there.split('/').map((x) => copay[`${h}>${x}`] ?? 0)));
  return all.size === 1 ? [...all][0]! : null;
};

export const start = (box: HTMLElement, c: Content, lessons: Record<string, string>, lessonUrl: (id: string) => string): void => {
  box.innerHTML = c.html;
  const $ = <E extends HTMLElement = HTMLElement>(s: string, r: ParentNode = box) => r.querySelector<E>(s)!;
  const $$ = <E extends HTMLElement = HTMLElement>(s: string, r: ParentNode = box) => [...r.querySelectorAll<E>(s)];
  const runs = readRuns(c.data.runs);
  $$<HTMLAnchorElement>('[data-learn]').forEach((a) => { a.href = lessonUrl(a.dataset.learn!); });
  $$('[data-pic]').forEach((e, i) => { const v = VISUALS[lessons[e.dataset.pic!]!]; if (!v) return; e.innerHTML = `<svg class="scene" viewBox="0 0 520 270" aria-hidden="true">${`<g>${v.scene}</g>`.replace(/(id="|url\(#)([a-z]+\d?)/g, `$1q${i}-$2`)}</svg>`; const svg = e.firstElementChild as SVGElement; v.paint((n) => svg.querySelector<SVGElement>(`[data-p="${n}"]`)!, v.state); svg.dataset.mood = v.out(v.state).bad ? 'bad' : 'ok'; });

  const cell = (p: string, f: string) => $(`[data-v="one"][data-p="${p}"] .cell[data-f="${f}"]`).cloneNode(true) as HTMLElement;
  const names = new Map($$('[data-v="list"] li[data-p]').map((l) => [l.dataset.p!, $('h3', l).textContent!]));

  /* Which part is open. The address keeps it, so Back works. */
  const go = (v: string, p = '', move = true) => {
    $$('section[data-v]').forEach((s) => { s.hidden = !(s.dataset.v === v && (v !== 'one' || s.dataset.p === p)); });
    $$('.three [data-go]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.go === (v === 'one' ? 'list' : v))));
    if (move) { box.scrollIntoView(); $('section[data-v]:not([hidden])').focus({ preventScroll: true }); }
  };
  const fromHash = (move = true) => { const [v = 'list', p = ''] = location.hash.slice(1).split('='); if (v === 'one' && names.has(p)) go('one', p, move); else go(v === 'compare' || v === 'city' ? v : 'list', '', move); };
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => { location.hash = b.dataset.go!; }));
  $$('[data-open]').forEach((b) => b.addEventListener('click', () => { location.hash = `one=${b.dataset.open}`; }));
  addEventListener('hashchange', () => { if (/^#(list|compare|city|one=)/.test(location.hash) || !location.hash) fromHash(); });

  /* One question, all answers */
  const ask = (f: string) => {
    $$('[data-q]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.q === f))); $$('[data-w]').forEach((w) => { w.hidden = w.dataset.w !== f; });
    $$('[data-v="list"] li[data-p]').forEach((l) => $('[data-slot]', l).replaceChildren(cell(l.dataset.p!, f)));
  };
  $$('[data-q]').forEach((b) => b.addEventListener('click', () => ask(b.dataset.q!)));

  /* Compare */
  const sels = $$<HTMLSelectElement>('[data-sel]'), ticks = $$<HTMLInputElement>('[data-cmp]'), diff = $<HTMLInputElement>('[data-diff]');
  const compare = () => {
    const on = [...new Set(sels.map((s) => s.value).filter(Boolean))];
    ticks.forEach((x) => { x.checked = on.includes(x.dataset.cmp!); x.disabled = !x.checked && on.length === 3; });
    $('[data-pick2]').hidden = on.length > 1;
    $$('.cf').forEach((r) => {
      const cells = on.map((p) => cell(p, r.dataset.f!)); const same = new Set(cells.map((x) => $('.val', x).textContent)).size < 2;
      r.hidden = on.length < 2 || (diff.checked && same);
      const cols = $('.cols', r); cols.style.setProperty('--n', String(on.length));
      cols.replaceChildren(...cells.map((x, i) => { const d = document.createElement('div'); const b = document.createElement('b'); b.className = 'cn'; b.textContent = names.get(on[i]!)!; d.append(b, x); return d; }));
    });
  };
  sels.forEach((s) => s.addEventListener('change', () => { sels.forEach((o) => { if (o !== s && o.value === s.value) o.value = ''; }); compare(); })); diff.addEventListener('change', compare);
  ticks.forEach((x) => x.addEventListener('change', () => { const id = x.dataset.cmp!; if (x.checked) { const free = sels.find((s) => !s.value); if (free) free.value = id; } else sels.forEach((s) => { if (s.value === id) s.value = ''; }); compare(); }));

  /* City */
  const pin = $<HTMLInputElement>('[data-pin]'), place = $<HTMLSelectElement>('[data-place]'), treat = $<HTMLSelectElement>('[data-treat]'), bill = $<HTMLInputElement>('[data-bill]');
  const city = () => {
    const i = place.value; $('[data-cityout]').hidden = !i; $('[data-billv]').textContent = rs(+bill.value); if (!i) return;
    const there = treat.value || i; $('[data-where]').textContent = c.data.places[+i]!;
    $$('.zones>li').forEach((l) => {
      const z = c.data.zones[l.dataset.p!]; if (!z) return;
      const kind = (n: string) => z.kinds[parseInt(z.z[+n]!, 36)]!; const home = kind(i), pct = there === i ? 0 : cut(z.copay, home, kind(there));
      $('[data-z]', l).textContent = home.replace('/', ' / ');
      const unsure = pct === null || (pct === 0 && home.includes('/')); $('[data-s=ask]', l).hidden = !unsure; $('[data-s=no]', l).hidden = pct !== 0; $('[data-s=cut]', l).hidden = !pct;
      if (pct) { $('[data-pct]', l).textContent = String(pct); $('[data-amt]', l).textContent = rs((+bill.value * pct) / 100); $('[data-a]', l).style.width = `${100 - pct}%`; $('[data-b]', l).style.width = `${pct}%`; }
    });
  };
  pin.addEventListener('input', () => { const d = pin.value.replace(/\D/g, ''); const bad = $('[data-badpin]'); bad.hidden = true; if (d.length < 6) return; const p = placeOfPin(runs, d); bad.hidden = p !== null; place.value = p === null ? '' : String(p); city(); });
  place.addEventListener('change', () => { pin.value = ''; $('[data-badpin]').hidden = true; city(); }); treat.addEventListener('change', city); bill.addEventListener('input', city);

  ask('room'); compare(); city(); fromHash(false);
};
