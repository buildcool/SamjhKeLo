/**
 * Locks and opens one file with a username and password. Uses only the browser's own crypto (also in Node).
 * The content has one random key. That key is wrapped once for each person, with a key made from their username and password.
 * The file never holds a username or a password.
 */
export interface Person { id: string; wrap: string }
export interface Locked { v: 1; made: string; iter: number; salt: string; people: Record<string, string>; data: string }
export const ITER = 600_000;
type Bytes = Uint8Array<ArrayBuffer>;
const text = new TextEncoder();
export const b64 = (b: Uint8Array): string => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); };
export const unb64 = (s: string): Bytes => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export const random = (n: number): Bytes => crypto.getRandomValues(new Uint8Array(n));
/** Phones add capital letters and spaces on their own, so "Mango tree " and "mango-tree" are the same. */
export const tidy = (s: string): string => s.normalize('NFKC').toLowerCase().trim().replace(/[\s\-‐‑–—_.]+/g, '-').replace(/^-+|-+$/g, '');

/** 64 bytes: the first 16 say which entry is yours, the last 32 open it. */
export const person = async (user: string, pass: string, salt: string, iter: number): Promise<Person> => {
  const base = await crypto.subtle.importKey('raw', text.encode(tidy(pass)), 'PBKDF2', false, ['deriveBits']);
  const s = new Uint8Array([...unb64(salt), ...text.encode(tidy(user))]);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-512', salt: s, iterations: iter }, base, 512));
  return { id: b64(bits.slice(0, 16)), wrap: b64(bits.slice(32)) };
};
const aes = (raw: Bytes, use: 'encrypt' | 'decrypt') => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, [use]);
const close = async (raw: Bytes, plain: Bytes): Promise<string> => { const iv = random(12); return b64(new Uint8Array([...iv, ...new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aes(raw, 'encrypt'), plain))])); };
const unclose = async (raw: Bytes, box: string): Promise<Bytes> => { const b = unb64(box); return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, await aes(raw, 'decrypt'), b.slice(12))); };
const pipe = async (b: Bytes, by: CompressionStream | DecompressionStream): Promise<Bytes> => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(by as unknown as ReadableWritablePair<Uint8Array, Bytes>)).arrayBuffer());

export const lock = async (content: unknown, people: readonly Person[], salt: string, iter: number, made: string): Promise<Locked> => {
  const key = random(32);
  const data = await close(key, await pipe(text.encode(JSON.stringify(content)), new CompressionStream('gzip')));
  return { v: 1, made, iter, salt, people: Object.fromEntries(await Promise.all(people.map(async (p) => [p.id, await close(unb64(p.wrap), key)] as const))), data };
};
/** null = no such person, or the wrong password. There is no way to tell which one. */
export const open = async (f: Locked, p: Person): Promise<unknown> => {
  const mine = Object.hasOwn(f.people, p.id) ? f.people[p.id] : undefined; if (!mine) return null;
  try { const key = await unclose(unb64(p.wrap), mine); return JSON.parse(new TextDecoder().decode(await pipe(await unclose(key, f.data), new DecompressionStream('gzip')))); } catch { return null; }
};
