import { MORE, type MoreCase } from '../content/more-cases';
import { TITLES } from '../content/case-titles';
import type { Case, Side, T4, Trick } from './schema';

/** One line of the page with all cases. sides: who did it. go: the page that shows how to stay safe. back: rupees that came back to one person. */
export interface Entry extends Case { sides: readonly Side[]; go: string; title: T4; big: boolean; back?: number; /** trick id and step */ pic: string }
export const HABITS = ['read', 'number', 'bill', 'second', 'card', 'line'] as const;
export type Habit = (typeof HABITS)[number];
/** The one habit that helps most against each trick. */
export const HABIT_OF: Record<string, Habit> = {
  'blank-form': 'read', 'hid-illness': 'read', 'not-written': 'read', 'wrong-selling': 'read', 'leave-old': 'read', 'top-list': 'read', 'no-loan': 'read', 'like-fd': 'read', 'without-asking': 'read', 'loan-money': 'read',
  'cash-agent': 'number', expired: 'number', 'bonus-call': 'number', 'fake-complaint-site': 'number', 'fake-hospital-number': 'number', 'fake-policy': 'number', 'data-leak': 'number',
  'bill-grows': 'bill', 'pay-twice': 'bill', 'costly-medicine': 'bill', 'one-line-bill': 'bill',
  'extra-days': 'second', 'unneeded-operation': 'second', commission: 'second', 'free-camp': 'second',
  'false-names': 'card', 'paper-treatment': 'card', 'free-policy': 'card', 'share-money': 'card', 'boss-policy': 'card',
  'leave-it-out': 'read', 'not-term': 'read', 'swap-policy': 'read', 'pay-once': 'read', 'old-policy-money': 'number', 'claim-helper': 'number', 'secret-policy': 'card', 'hidden-fact': 'line',
  'not-letting-go': 'line', 'slow-discharge': 'line', 'not-needed': 'line', 'silent-cut': 'line', 'yes-then-no': 'line', 'one-more-paper': 'line', 'price-jump': 'line', 'cashless-stops': 'line', 'pay-extra-card': 'line',
};
/** Cases that the person lost. The reason is told next to the chart. */
export const LOST = ['signed-no', 'agents-watch'] as const;

/** All cases, the newest first. Rules are left out: they stand on the trick pages and under "What changed". */
export const timeline = (tricks: readonly Trick[], more: readonly MoreCase[] = MORE): Entry[] => {
  const all = new Map<string, Entry>();
  for (const x of tricks) for (const c of x.cases) {
    if (c.kind === 'rule' || more.some((m) => m.id === c.id)) continue;
    const old = all.get(c.id);
    if (old) { if (!old.sides.includes(x.who)) all.set(c.id, { ...old, sides: [...old.sides, x.who] }); continue; }
    const m = TITLES[c.id]; if (!m) throw new Error(`Case without a title: ${c.id}`);
    all.set(c.id, { ...c, sides: [x.who], go: x.id, title: m.t, big: !!m.big, back: m.back, pic: `${x.id}-1` });
  }
  for (const { who, title, big, back, go, pic, ...c } of more) all.set(c.id, { ...c, sides: [who], go, title, big: !!big, back, pic: pic ?? `${go}-1` });
  // A date with only a year stands before the exact dates of that year.
  const key = (d: string) => (d.length === 4 ? `${d}-99` : d.length === 7 ? `${d}-99` : d);
  return [...all.values()].sort((a, b) => key(b.d).localeCompare(key(a.d)) || a.id.localeCompare(b.id));
};
