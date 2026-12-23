import { describe, expect, it } from 'vitest';
import { b64, ITER, lock, open, person, random, tidy } from '../src/lib/lock';

describe('lock', () => {
  const salt = b64(random(16)), content = { html: '<p>Secret name</p>', n: 'हिंदी' };
  it('opens for each invited person and for nobody else', async () => {
    const a = await person('Asha', 'mango tree', salt, 1000), b = await person('ravi', 'river-stone', salt, 1000);
    const f = await lock(content, [a, b], salt, 1000, '2026-12-23');
    expect(await open(f, a)).toEqual(content); expect(await open(f, b)).toEqual(content);
    for (const [u, p] of [['asha', 'river-stone'], ['asha', 'mango'], ['', ''], ['someone', 'mango tree'], ['constructor', '']]) expect(await open(f, await person(u!, p!, salt, 1000))).toBeNull();
    expect(await open(f, { id: a.id, wrap: b.wrap })).toBeNull(); expect(await open(f, { id: '__proto__', wrap: a.wrap })).toBeNull();
  });
  it('shows no content, username, password or key in the file', async () => {
    const a = await person('asha', 'mango tree', salt, 1000); const s = JSON.stringify(await lock(content, [a], salt, 1000, '2026-12-23'));
    for (const x of ['Secret', 'asha', 'mango', a.wrap]) expect(s).not.toContain(x);
  });
  it('a removed person cannot open a new version', async () => {
    const a = await person('asha', 'x', salt, 1000), b = await person('ravi', 'y', salt, 1000);
    expect(await open(await lock(content, [b], salt, 1000, ''), a)).toBeNull();
  });
  it('forgives capital letters, spaces and dashes', () => { for (const x of ['Mango Tree ', 'mango-tree', ' MANGO  tree', 'mango–tree']) expect(tidy(x)).toBe('mango-tree'); });
  it('makes guessing slow', () => expect(ITER).toBeGreaterThanOrEqual(210_000));
});
