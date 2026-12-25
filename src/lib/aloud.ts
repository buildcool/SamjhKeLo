import type { Lang } from '../data/schema';
import { getPref } from './prefs';
import { pickVoice, pieces, speakable, voiceText } from './speak';
/** One text to read. at: runs when it starts, for example to move a picture. */
export interface Part { s: string; at?: () => void }
/** The Listen button: reads texts with the phone's own voice. Gives back a function that stops it. */
export const aloud = (box: HTMLElement, list: (l: Lang) => Part[]): (() => void) => {
  if (!('speechSynthesis' in window)) return () => { /* no voice here */ };
  const syn = speechSynthesis; const btn = box.querySelector('button')!; const none = box.querySelector<HTMLElement>('[data-novoice]')!; let turn = 0;
  box.hidden = false; syn.getVoices();
  const face = (on: boolean) => { btn.setAttribute('aria-pressed', String(on)); box.querySelector<HTMLElement>('[data-a0]')!.hidden = on; box.querySelector<HTMLElement>('[data-a1]')!.hidden = !on; };
  const stop = () => { turn++; syn.cancel(); face(false); };
  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-pressed') === 'true') return stop();
    const l = voiceText(getPref('lang') as Lang), hindi = l !== 'en'; const voice = pickVoice(syn.getVoices(), hindi); none.hidden = !!voice; if (!voice) return;
    stop(); const me = turn; const parts = list(l).flatMap((p) => pieces(speakable(p.s.replace(/([^.।?!:])$/, '$1.'), hindi)).map((s, i) => ({ s, at: i ? undefined : p.at }))); face(true);
    const next = (i: number) => { if (me !== turn) return; const p = parts[i]; if (!p) return face(false); p.at?.(); const u = new SpeechSynthesisUtterance(p.s); u.voice = voice; u.lang = voice.lang; u.rate = getPref('speed') === 'slow' ? 0.75 : 0.95; u.onend = () => next(i + 1); u.onerror = () => { if (me === turn) face(false); }; syn.speak(u); };
    next(0);
  });
  document.addEventListener('skl:pref', stop); addEventListener('pagehide', stop);
  return stop;
};
