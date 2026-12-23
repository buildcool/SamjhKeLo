import { VISUALS } from '../visuals';
import { spans, type State } from '../visuals/kit';
import { rs } from './engine';
import { drawCard, sendPicture } from './card';
import { pickVoice, pieces, speakable, voiceText } from './speak';
import type { Lang } from '../data/schema';
import { getMarks, getPref, setMark, setPref, type Pref } from './prefs';

const all = <T extends Element>(q: string, r: ParentNode = document) => [...r.querySelectorAll<T>(q)];

/* Settings */
const syncPrefs = () => all<HTMLButtonElement>('[data-pref]').forEach((b) => b.setAttribute('aria-pressed', String(getPref(b.dataset.pref as Pref) === b.dataset.v)));
all<HTMLButtonElement>('[data-pref]').forEach((b) => b.addEventListener('click', () => setPref(b.dataset.pref as Pref, b.dataset.v!)));
document.addEventListener('skl:pref', syncPrefs);
syncPrefs();

/* Moving pictures */
const partsOf = (svg: SVGElement) => { const m = new Map<string, SVGElement>(); return (n: string) => { let e = m.get(n); if (!e) { e = svg.querySelector<SVGElement>(`[data-p="${n}"]`)!; m.set(n, e); } return e; }; };
all<SVGElement>('[data-thumb]').forEach((svg) => { const v = VISUALS[svg.dataset.thumb!]!; v.paint(partsOf(svg), v.state); svg.dataset.mood = v.out(v.state).bad ? 'bad' : 'ok'; });
all<HTMLElement>('.viz').forEach((box) => {
  const v = VISUALS[box.dataset.visual!]!;
  const svg = box.querySelector<SVGElement>('.scene')!;
  const part = partsOf(svg);
  const q = <T extends Element = HTMLElement>(s: string) => box.querySelector<T & HTMLElement>(s)!;
  let s: State = { ...v.state };
  let timer = 0;
  const draw = () => {
    const o = v.out(s);
    v.paint(part, s);
    svg.dataset.mood = o.bad ? 'bad' : 'ok';
    for (const c of v.controls) {
      if (c.kind === 'slider') { q<HTMLInputElement>(`input[data-key="${c.key}"]`).value = String(s[c.key]); q(`[data-show="${c.key}"]`).innerHTML = spans(c.show(s[c.key]!)); }
      else all<HTMLButtonElement>(`button[data-key="${c.key}"]`, box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.bit ? !!(s[c.key]! & (1 << +b.dataset.bit)) : s[c.key] === +b.dataset.v!)));
    }
    q('[data-big]').hidden = !o.big; if (o.big) q('[data-big]').innerHTML = spans(o.big);
    q('[data-money]').hidden = !o.money;
    if (o.money) { q('[data-c]').textContent = rs(o.money.company); q('[data-y]').textContent = rs(o.money.you); const w = o.money.total ? (o.money.company / o.money.total) * 100 : 0; const [a, b] = all<HTMLElement>('.split span', box); a!.style.width = w + '%'; b!.style.width = (o.money.total ? 100 - w : 0) + '%'; }
    q('[data-say]').innerHTML = spans(o.say);
  };
  const stop = () => { clearInterval(timer); timer = 0; q('[data-on]').hidden = true; q('[data-off]').hidden = false; };
  box.addEventListener('input', (e) => { const i = e.target as HTMLInputElement; if (i.dataset.key) { stop(); s = { ...s, [i.dataset.key]: +i.value }; draw(); } });
  box.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLButtonElement>('button[data-key]'); if (!b) return; stop(); const k = b.dataset.key!; s = { ...s, [k]: b.dataset.bit ? s[k]! ^ (1 << +b.dataset.bit) : +b.dataset.v! }; draw(); });
  const play = q<HTMLButtonElement>('[data-play]');
  play.hidden = false;
  play.addEventListener('click', () => {
    if (timer) return stop();
    let i = 0; s = { ...v.demo[0]! }; draw(); q('[data-on]').hidden = false; q('[data-off]').hidden = true;
    timer = window.setInterval(() => { if (++i >= v.demo.length) return stop(); s = { ...v.demo[i]! }; draw(); }, getPref('speed') === 'slow' ? 5200 : 3000);
  });
  /* The video maker (tools/video) shows one Play step at a time. */
  box.addEventListener('skl:step', (e) => { const d = v.demo[(e as CustomEvent<number>).detail]; if (!d) return; stop(); s = { ...d }; draw(); });
  draw();
});

/* Questions and marks */
const showMarks = () => {
  const m = getMarks();
  all<HTMLElement>('[data-done]').forEach((e) => { const ks = Object.keys(m).filter((k) => k.startsWith(e.dataset.done + ':')); e.hidden = ks.length < 2; e.querySelector('[data-m]')!.textContent = `${ks.reduce((a, k) => a + (m[k] ? 1 : 0), 0)}/2`; });
  all<HTMLElement>('[data-score]').forEach((e) => { e.textContent = `${[0, 1].reduce((a, n) => a + (m[`${e.dataset.score}:${n}`] ? 1 : 0), 0)}/2`; });
  const next = document.querySelector<HTMLAnchorElement>('[data-continue]');
  if (next && Object.keys(m).length) { const ids: string[] = JSON.parse(next.dataset.continue!); const id = ids.find((x) => !(`${x}:1` in m)) ?? ids[0]!; next.href = next.dataset.root + id + '/'; next.querySelector('[data-first]')!.toggleAttribute('hidden', true); next.querySelector('[data-more]')!.toggleAttribute('hidden', false); }
};
all<HTMLElement>('[data-quiz]').forEach((f) => {
  const bs = all<HTMLButtonElement>('[data-a]', f); const right = +f.dataset.right!;
  bs.forEach((b, i) => b.addEventListener('click', () => {
    if (f.dataset.answered) return;
    f.dataset.answered = i === right ? '1' : '0';
    bs.forEach((x, j) => { x.setAttribute('aria-disabled', 'true'); x.classList.toggle('yes', j === right); x.classList.toggle('no', j === i && i !== right); });
    const w = f.querySelector<HTMLElement>('[data-why]')!; w.hidden = false; w.querySelector<HTMLElement>('[data-ok]')!.hidden = i !== right; w.querySelector<HTMLElement>('[data-bad]')!.hidden = i === right;
    setMark(`${f.dataset.term}:${f.dataset.n}`, i === right ? 1 : 0); showMarks();
    f.dispatchEvent(new CustomEvent('skl:answer', { bubbles: true }));
  }));
});
export const resetQuiz = (f: HTMLElement) => { delete f.dataset.answered; all<HTMLButtonElement>('[data-a]', f).forEach((b) => { b.removeAttribute('aria-disabled'); b.classList.remove('yes', 'no'); }); f.querySelector<HTMLElement>('[data-why]')!.hidden = true; };
showMarks();

/* One step at a time */
const lesson = document.querySelector<HTMLElement>('.lesson');
if (lesson) {
  const secs = all<HTMLElement>('section', lesson); const dots = all('.dots i', lesson); const [back, next] = all<HTMLButtonElement>('.bar button', lesson); let i = 0;
  const go = (n: number, focus = true) => { i = Math.max(0, Math.min(secs.length - 1, n)); secs.forEach((x, j) => x.classList.toggle('on', j === i)); dots.forEach((x, j) => x.classList.toggle('on', j <= i)); back!.disabled = i === 0; next!.disabled = i === secs.length - 1; lesson.dispatchEvent(new Event('skl:go')); if (focus) { scrollTo(0, 0); secs[i]!.focus({ preventScroll: true }); } };
  back!.addEventListener('click', () => go(i - 1)); next!.addEventListener('click', () => go(i + 1));
  lesson.querySelector('[data-again]')!.addEventListener('click', () => { all<HTMLElement>('[data-quiz]', lesson).forEach(resetQuiz); const k = secs.findIndex((x) => x.querySelector('[data-quiz]')); if (getPref('layout') === 'steps') go(k); else secs[k]!.scrollIntoView(); });
  go(0, false);
}
all<HTMLAnchorElement>('[data-wa]').forEach((a) => a.addEventListener('click', () => { const l = a.closest('.askit')!.querySelector<HTMLElement>(`.q .${getPref('lang')}`)!; a.href = 'https://wa.me/?text=' + encodeURIComponent(l.textContent!.trim()); }));

/* The lesson as one picture */
all<HTMLButtonElement>('[data-card]').forEach((b) => b.addEventListener('click', async () => {
  const l = getPref('lang'); const s = (q: string) => document.querySelector(`${q} .${l}`)!.textContent!.trim(); b.disabled = true;
  try { await sendPicture(await drawCard(document.querySelector<SVGElement>('.lesson1 .scene')!, { name: s('h1'), line: s('.lesson .lead'), ask: s('.askit .q'), askTitle: s('.askit h2'), site: (location.host + location.pathname).replace(/learn\/.*$/, '') }), `samjhkelo-${b.dataset.card}.jpg`); } finally { b.disabled = false; }
}));

/* Read the open part of the lesson aloud, with the phone's own voice */
const aloud = document.querySelector<HTMLElement>('[data-aloud]');
if (aloud && lesson && 'speechSynthesis' in window) {
  const syn = speechSynthesis; const btn = aloud.querySelector('button')!; const none = aloud.querySelector<HTMLElement>('[data-novoice]')!; let turn = 0;
  aloud.hidden = false; syn.getVoices();
  const face = (on: boolean) => { btn.setAttribute('aria-pressed', String(on)); aloud.querySelector<HTMLElement>('[data-a0]')!.hidden = on; aloud.querySelector<HTMLElement>('[data-a1]')!.hidden = !on; };
  const stop = () => { turn++; syn.cancel(); face(false); };
  const text = (l: Lang) => { const parts = all<HTMLElement>(getPref('layout') === 'steps' ? 'section.on' : 'section', lesson); return parts.flatMap((p) => all<HTMLElement>('h1,h2,h3,p,blockquote,legend,.opts button', p)).filter((e) => !e.closest('.viz,.orig,.small,[hidden]') && !e.matches('.small')).map((e) => all<HTMLElement>(`.${l}`, e).map((x) => x.textContent!.trim()).join(' ').replace(/([^.।?!:])$/, '$1.')).filter(Boolean); };
  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-pressed') === 'true') return stop();
    const l = voiceText(getPref('lang') as Lang), hindi = l !== 'en'; const voice = pickVoice(syn.getVoices(), hindi); none.hidden = !!voice; if (!voice) return;
    stop(); const me = turn; const list = text(l).flatMap((x) => pieces(speakable(x, hindi))); face(true);
    const next = (i: number) => { if (me !== turn) return; if (i >= list.length) return face(false); const u = new SpeechSynthesisUtterance(list[i]); u.voice = voice; u.lang = voice.lang; u.rate = getPref('speed') === 'slow' ? 0.75 : 0.95; u.onend = () => next(i + 1); u.onerror = () => { if (me === turn) face(false); }; syn.speak(u); };
    next(0);
  });
  document.addEventListener('skl:pref', stop); addEventListener('pagehide', stop); lesson.addEventListener('skl:go', stop);
}

/* Offline copy */
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const tell = () => all<HTMLElement>('[data-saved]').forEach((e) => { e.hidden = false; });
  addEventListener('load', () => { navigator.serviceWorker.register(import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'sw.js').then(() => navigator.serviceWorker.ready).then(tell).catch(() => { /* private window */ }); });
}
