import type { Trick } from './schema';
const files = import.meta.glob<{ default: Trick[] }>('../content/life-tricks/*.ts', { eager: true });
/** All tricks about life insurance, in the order of the files. */
export const LIFE_TRICKS: Trick[] = Object.keys(files).sort().flatMap((f) => files[f]!.default);
