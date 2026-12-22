import type { Term } from './schema';

const files = import.meta.glob<{ default: Term }>('../content/terms/*.ts', { eager: true });
export const TERMS: Term[] = Object.values(files).map((m) => m.default).sort((a, b) => a.level - b.level || a.order - b.order);
