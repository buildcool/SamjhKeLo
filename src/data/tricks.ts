import type { Trick } from './schema';
const files = import.meta.glob<{ default: Trick[] }>('../content/tricks/*.ts', { eager: true });
/** All tricks, group by group. */
export const TRICKS: Trick[] = Object.keys(files).sort().flatMap((f) => files[f]!.default);
