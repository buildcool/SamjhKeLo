import { VISUALS } from '../visuals';

/** What is inside the locked file. The page, its styles and its code are made in the private repo, so this file knows no names. */
export interface Content { html: string; css: string; js: string; data: unknown }
/** What this site lends to the locked page: links to the lessons and their drawings. */
export interface Site { lesson: (id: string) => string; draw: (e: HTMLElement, lesson: string, i: number) => void }

export const start = (box: HTMLElement, c: Content, lessons: Record<string, string>, lesson: (id: string) => string): void => {
  const draw = (e: HTMLElement, id: string, i: number) => {
    const v = VISUALS[lessons[id]!]; if (!v) return;
    e.innerHTML = `<svg class="scene" viewBox="0 0 520 270" aria-hidden="true">${`<g>${v.scene}</g>`.replace(/(id="|url\(#)([a-z]+\d?)/g, `$1q${i}-$2`)}</svg>`;
    const svg = e.firstElementChild as SVGElement; v.paint((n) => svg.querySelector<SVGElement>(`[data-p="${n}"]`)!, v.state); svg.dataset.mood = v.out(v.state).bad ? 'bad' : 'ok';
  };
  const css = document.createElement('style'); css.textContent = c.css; document.head.append(css);
  box.innerHTML = c.html;
  const js = document.createElement('script'); js.textContent = c.js; document.head.append(js); js.remove();
  (globalThis as unknown as { SKLROOM: { start: (box: HTMLElement, data: unknown, site: Site) => void } }).SKLROOM.start(box, c.data, { lesson, draw });
};
