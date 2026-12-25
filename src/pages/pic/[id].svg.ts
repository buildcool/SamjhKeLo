import type { APIRoute } from 'astro';
import { timeline } from '../../data/cases';
import { TRICKS } from '../../data/tricks';
import { picture } from '../../visuals/tricks';
/** One still picture for each case. The page with all cases loads it only when a case is opened, and puts it into the page, so its words follow the language. */
export const getStaticPaths = () => [...new Set(timeline(TRICKS).map((c) => c.pic))].map((id) => ({ params: { id } }));
export const GET: APIRoute = ({ params }) => {
  const [, id, step] = /^(.+)-([012])$/.exec(params.id!)!; const x = TRICKS.find((t) => t.id === id)!;
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" class="scene" viewBox="0 0 520 270" aria-hidden="true">${picture(x, Number(step) as 0 | 1 | 2, false)}</svg>`, { headers: { 'Content-Type': 'image/svg+xml' } });
};
