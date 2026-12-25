/** Draws a lesson as one picture (1080 x 1350) on the device, to send on WhatsApp. */
const wrap = (c: CanvasRenderingContext2D, s: string, w: number): string[] => { const out: string[] = []; let line = ''; for (const x of s.split(' ')) { const n = line ? `${line} ${x}` : x; if (line && c.measureText(n).width > w) { out.push(line); line = x; } else line = n; } return [...out, line]; };
const put = (c: CanvasRenderingContext2D, s: string, font: string, x: number, y: number, w: number, h: number, most: number, colour: string): number => { let size = +/(\d+)px/.exec(font)![1]!; let lines: string[] = []; for (; size > 24; size -= 3) { c.font = font.replace(/\d+px/, `${size}px`); lines = wrap(c, s, w); if (lines.length <= most) break; } c.fillStyle = colour; const step = size * h; lines.forEach((l, i) => c.fillText(l, x, y + size + i * step)); return y + size * 0.35 + lines.length * step; };
/** The drawing as a picture. Hidden parts (other languages, other moods) are left out. */
export const sceneImage = async (svg: SVGElement): Promise<HTMLImageElement> => {
  const copy = svg.cloneNode(true) as SVGElement; const a = [...svg.querySelectorAll<SVGElement>('*')], b = [...copy.querySelectorAll<SVGElement>('*')];
  a.forEach((e, i) => { const s = getComputedStyle(e); if ((s.display === 'none' && e.tagName !== 'defs' && !e.closest('defs')) || e.matches('.talk')) b[i]!.setAttribute('display', 'none'); else if (e.matches('.k')) { b[i]!.style.cssText = `transform:${s.transform};opacity:${s.opacity}`; } else if (e.hasAttribute('data-p') || e.style.length) { b[i]!.style.transition = 'none'; b[i]!.style.opacity = s.opacity; } });
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); copy.setAttribute('width', '960'); copy.setAttribute('height', '498'); copy.setAttribute('font-family', 'Mukta, Noto Sans Devanagari, sans-serif');
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy)); await img.decode(); return img;
};
/** Speech bubbles are written on the canvas, because a picture inside a picture cannot use the page's own letters. */
const talk = (c: CanvasRenderingContext2D, svg: SVGElement, x: number, y: number, z: number): void => {
  c.save(); c.textAlign = 'center'; c.fillStyle = '#1e1a33';
  for (const e of svg.querySelectorAll<SVGElement>('.talk')) if (getComputedStyle(e.closest('.l')!).display !== 'none' && +getComputedStyle(e.closest('.k')!).opacity > 0.5) { c.font = `700 ${+e.getAttribute('font-size')! * z}px Mukta, "Noto Sans Devanagari", sans-serif`; for (const s of e.children) c.fillText(s.textContent!, x + +s.getAttribute('x')! * z, y + +s.getAttribute('y')! * z); }
  c.restore();
};
export interface CardText { name: string; line: string; ask: string; askTitle: string; site: string; /** smaller words under the question */ more?: string }
export const drawCard = async (svg: SVGElement, t: CardText): Promise<Blob> => {
  const head = '800 84px "Baloo 2", Mukta, sans-serif', body = '600 42px Mukta, "Noto Sans Devanagari", sans-serif';
  await Promise.all([document.fonts.load(head, t.name), document.fonts.load(body, t.line + t.ask)]); const img = await sceneImage(svg);
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350; const c = cv.getContext('2d')!;
  c.fillStyle = '#ffd02e'; c.fillRect(0, 0, 1080, 1350);
  let y = put(c, t.name, head, 60, 36, 960, 1.05, 2, '#1e1a33'); y = put(c, t.line, body, 60, y + 4, 960, 1.35, 3, '#1e1a33') + 18;
  c.fillStyle = '#0a4fb5'; c.fillRect(52, y, 976, 514); c.drawImage(img, 60, y + 8, 960, 498); talk(c, svg, 60, y + 8, 960 / 520); y += 514 + 30;
  c.fillStyle = '#fff'; c.fillRect(52, y, 976, 1276 - y); c.fillStyle = '#0a4fb5'; c.fillRect(52, y, 976, 10);
  const z = put(c, t.askTitle, '700 36px Mukta, sans-serif', 84, y + 14, 912, 1.3, 1, '#0a4fb5'); const q = put(c, t.ask, body.replace('42px', '50px'), 84, z - 6, 912, 1.3, t.more ? 2 : 1276 - z > 200 ? 4 : 3, '#1e1a33'); if (t.more) put(c, t.more, body.replace('42px', '36px'), 84, q + 2, 912, 1.35, Math.floor((1262 - q) / 49), '#57526f');
  c.font = '800 38px "Baloo 2", sans-serif'; c.fillStyle = '#1e1a33'; c.fillText('SamjhKeLo', 60, 1322); c.font = '600 28px Mukta, sans-serif'; c.textAlign = 'right'; c.fillText(t.site, 1020, 1320);
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('no picture'))), 'image/jpeg', 0.9));
};
export interface SafetyText { h: string; numbers: readonly (readonly [string, string])[]; rulesTitle: string; rules: readonly string[]; fill: string; blanks: readonly string[]; site: string }
/** The safety card: phone numbers, 5 rules, and lines to fill in by pen. */
export const drawSafety = async (t: SafetyText): Promise<Blob> => {
  const head = '800 84px "Baloo 2", Mukta, sans-serif', body = '600 40px Mukta, "Noto Sans Devanagari", sans-serif', small = body.replace('600 40px', '700 34px'), ink = '#1e1a33', blue = '#0a4fb5';
  await Promise.all([document.fonts.load(head, t.h + '0123456789'), document.fonts.load(body, t.rules.join('')), document.fonts.load(small, t.fill)]);
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350; const c = cv.getContext('2d')!; c.fillStyle = '#ffd02e'; c.fillRect(0, 0, 1080, 1350);
  let y = put(c, t.h, head, 60, 34, 960, 1.05, 1, ink) + 4; const rowH = 92; c.fillStyle = blue; c.fillRect(44, y - 8, 992, t.numbers.length * rowH + 16); c.fillStyle = '#fff'; c.fillRect(52, y, 976, t.numbers.length * rowH);
  t.numbers.forEach(([no, n], i) => { const top = y + i * rowH; if (i) { c.fillStyle = '#dcd8ea'; c.fillRect(76, top - 1, 928, 2); } put(c, no, head.replace('84px', '66px'), 78, top + 4, 280, 1, 1, blue); c.font = body; const two = c.measureText(n).width > 610; put(c, n, body.replace('40px', two ? '32px' : '40px'), 370, top + (two ? 4 : 17), 630, 1.15, 2, ink); });
  y += t.numbers.length * rowH + 22; y = put(c, t.rulesTitle, small, 60, y, 960, 1.3, 1, ink);
  t.rules.forEach((r, i) => { c.beginPath(); c.arc(84, y + 27, 22, 0, 7); c.fillStyle = '#1d6b35'; c.fill(); c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '800 30px "Baloo 2", sans-serif'; c.fillText(String(i + 1), 84, y + 38); c.textAlign = 'left'; put(c, r, body, 124, y - 2, 900, 1.2, 1, ink); y += 57; });
  y += 10; y = put(c, t.fill, small, 60, y, 960, 1.3, 1, ink) - 4;
  t.blanks.forEach((b) => { put(c, b, body.replace('40px', '34px'), 60, y + 12, 330, 1.2, 1, ink); c.fillStyle = '#fff'; c.fillRect(400, y + 4, 628, 54); c.fillStyle = ink; c.fillRect(400, y + 56, 628, 3); y += 68; });
  c.font = '800 38px "Baloo 2", sans-serif'; c.fillStyle = ink; c.fillText('SamjhKeLo', 60, 1322); c.font = '600 28px Mukta, sans-serif'; c.textAlign = 'right'; c.fillText(t.site, 1020, 1320);
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('no picture'))), 'image/jpeg', 0.92));
};
/** Opens the phone's share sheet when it can take a picture. If not, saves the picture. */
export const sendPicture = async (blob: Blob, name: string): Promise<void> => {
  const file = new File([blob], name, { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch { /* closed by the person */ } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
