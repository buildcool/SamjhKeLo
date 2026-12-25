import { ROUND } from '../data/pages/spot';
import { getPref } from './prefs';
const box = document.getElementById('spot')!;
const $ = <E extends HTMLElement = HTMLElement>(q: string) => box.querySelector<E>(q)!; const all = <E extends HTMLElement = HTMLElement>(q: string, r: ParentNode = box) => [...r.querySelectorAll<E>(q)];
const mix = <X,>(a: X[]): X[] => { const b = [...a]; for (let k = b.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [b[k], b[r]] = [b[r]!, b[k]!]; } return b; };
const scenes = all('[data-spot]'), pips = all('.pips i'), ask = $('[data-ask]'), next = $<HTMLButtonElement>('[data-next]'), grid = $('.spotg');
let set: HTMLElement[] = [], i = 0, marks = 0, got = 0; let miss: string[] = [];
const say = (k: string, more = '') => { all('[data-p]').forEach((e) => { e.hidden = e.dataset.p !== k; }); all('[data-p2]').forEach((e) => { e.hidden = e.dataset.p2 !== more; }); };
const show = () => {
  scenes.forEach((s) => { s.hidden = s !== set[i]; s.classList.remove('open', 'in'); all<HTMLButtonElement>('.ln', s).forEach((b) => { b.disabled = true; b.classList.remove('hit', 'miss'); }); });
  void set[i]!.offsetWidth; set[i]!.classList.add('in'); all('[data-why]').forEach((w) => { w.hidden = true; });
  got = 0; say('q'); grid.dataset.state = 'q'; $('[data-yn]').hidden = false; next.hidden = true; $('[data-at]').textContent = String(i + 1); $('[data-marks]').textContent = String(marks); pips.forEach((p, n) => p.classList.toggle('now', n === i));
};
const start = () => {
  set = mix([...mix(scenes.filter((s) => s.dataset.trick === '1')).slice(0, ROUND.tricks), ...mix(scenes.filter((s) => s.dataset.trick === '0')).slice(0, ROUND.normal)]);
  i = 0; marks = 0; miss = []; pips.forEach((p) => { delete p.dataset.m; }); $('[data-result]').hidden = true; $('[data-game]').hidden = false; show();
};
let head = '';
all('[data-say]').forEach((b) => b.addEventListener('click', () => {
  const s = set[i]!, trick = s.dataset.trick === '1', ok = (b.dataset.say === '1') === trick; got = +ok; head = `${ok ? 'r' : 'w'}${trick ? 't' : 'n'}`;
  say(head, 'tap'); grid.dataset.state = 'tap'; $('[data-yn]').hidden = true; s.classList.add('open'); all<HTMLButtonElement>('.ln', s).forEach((l) => { l.disabled = false; }); ask.focus({ preventScroll: true });
}));
scenes.forEach((s) => s.addEventListener('click', (e) => {
  const l = (e.target as HTMLElement).closest<HTMLButtonElement>('.ln'); if (!l || l.disabled) return;
  const right = s.dataset.show!.split(','), ok = right.includes(l.dataset.ln!); got += +ok; marks += got; if (got < 2) miss.push(s.dataset.spot!);
  s.classList.remove('open'); all<HTMLButtonElement>('.ln', s).forEach((x) => { x.disabled = true; x.classList.toggle('hit', right.includes(x.dataset.ln!)); }); if (!ok) l.classList.add('miss');
  say(head, ok ? 'hit' : 'miss'); grid.dataset.state = 'done'; pips[i]!.dataset.m = String(got); $('[data-marks]').textContent = String(marks); $(`[data-why="${s.dataset.spot}"]`).hidden = false;
  next.hidden = false; const last = i === set.length - 1; $('[data-n0]').hidden = last; $('[data-n1]').hidden = !last; next.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest' });
}));
next.addEventListener('click', () => {
  if (++i < set.length) { show(); $('.pips').scrollIntoView({ block: 'start' }); return; }
  $('[data-game]').hidden = true; const r = $('[data-result]'); r.hidden = false; $('[data-total]').textContent = `${marks}/20`; const links = all('[data-link]'); links.forEach((l) => { l.hidden = !miss.includes(l.dataset.link!); });
  const read = links.some((l) => !l.hidden); const k = !read ? 'top' : marks >= 12 ? 'mid' : 'low'; all('[data-r]').forEach((e) => { e.hidden = e.dataset.r !== k; }); r.focus({ preventScroll: true }); r.scrollIntoView({ block: 'nearest' });
});
$('[data-again]').addEventListener('click', start);
$<HTMLAnchorElement>('[data-dare]').addEventListener('click', (e) => { (e.currentTarget as HTMLAnchorElement).href = 'https://wa.me/?text=' + encodeURIComponent(`${$(`[data-text] .${getPref('lang')}`).textContent!.replace('{n}', String(marks))}\n${location.origin}${location.pathname}`); });
start();
