import type { Term } from './schema';

/** Term life insurance. A file holds a few lessons, so that a level can be read in one go. */
const files = import.meta.glob<{ default: Term[] }>('../content/life/*.ts', { eager: true });
export const LIFE: Term[] = Object.values(files).flatMap((m) => m.default).sort((a, b) => a.level - b.level || a.order - b.order);
