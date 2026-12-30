import type { APIRoute } from 'astro';
import { timeline } from '../../data/cases';
import { MORE_LIFE } from '../../content/more-life-cases';
import { LIFE_TRICKS } from '../../data/life-tricks';
import { TRICKS } from '../../data/tricks';
import { picture } from '../../visuals/tricks';
/** One still picture for each case. The page with all cases loads it only when a case is opened, and puts it into the page, so its words follow the language. */
export const getStaticPaths = () => [...new Set([...timeline(TRICKS), ...timeline(LIFE_TRICKS, MORE_LIFE)].map((c) => c.pic))].map((id) => ({ params: { id } }));
/** A trick tells a made-up story with its own sums. A real case has other sums, so its picture shows only ₹ signs: three for the big sum, one for the small one. */
const noSums = (svg: string) => {
  const all = svg.match(/₹\d[\d,]*/g) ?? []; const n = (x: string) => +x.replace(/\D/g, ''); const most = Math.max(...all.map(n)), two = new Set(all.map(n)).size > 1;
  return svg.replace(/₹\d[\d,]*/g, (x) => (!two ? '₹₹' : n(x) === most ? '₹₹₹' : '₹'));
};
export const GET: APIRoute = ({ params }) => {
  const [, id, step] = /^(.+)-([012])$/.exec(params.id!)!; const x = [...TRICKS, ...LIFE_TRICKS].find((t) => t.id === id)!;
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" class="scene" viewBox="0 0 520 270" aria-hidden="true">${noSums(picture(x, Number(step) as 0 | 1 | 2, false))}</svg>`, { headers: { 'Content-Type': 'image/svg+xml' } });
};
