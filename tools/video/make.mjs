// Makes the short lesson and trick videos from the moving pictures on the site. A trick is called trick-<id>; "tricks" means all of them, "life" all term life ones.
// 1) node tools/video/make.mjs lines <work> [lesson ids]  2) python tools/video/voice.py <model> <work>   3) node tools/video/make.mjs film <work> [lesson ids]
// Needs: npm run build, node tools/serve.mjs 4392, ffmpeg.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
// Lesson id -> steps of its Play button to show (steps that would repeat the same sentence are left out).
const ALL = {
  'sum-insured': [0, 1, 2, 3], premium: [0, 2, 3], renewal: [0, 1, 2], floater: [0, 1, 2], cashless: [0, 1, 2, 3, 4], reimbursement: [2, 4], 'network-hospital': [0, 1],
  'waiting-period': [0, 1, 2, 3], 'old-illness': [0, 2], disclosure: [0, 1, 2, 3], 'room-rent': [0, 1, 3], 'co-pay': [0, 2, 3], 'not-covered': [1, 4], 'before-after': [0, 1, 4, 5],
  deductible: [0, 1, 2], 'top-up': [0, 1], 'super-top-up': [0, 1, 3],
  refill: [0, 1, 2, 3], bonus: [0, 2, 3], 'small-limits': [0, 1, 3], 'day-care': [0, 1, 2, 3], 'home-treatment': [0, 1, 2], opd: [0, 1, 2],
  maternity: [0, 1, 3], ayush: [0, 1, 2, 3], riders: [0, 1, 2], 'city-zone': [0, 1, 2], 'office-or-own': [0, 1, 2, 3], 'free-look': [0, 2], 'moving-company': [0, 1], 'grace-period': [0, 1, 2],
  'claim-ratio': [0, 1, 3], 'money-ratio': [0, 1, 2], tpa: [0, 1, 2], 'five-year-rule': [1, 2, 3], loading: [0, 1], underwriting: [0, 1, 2, 3], 'fixed-or-bill': [0, 1, 2], 'fair-charges': [0, 2],
  'needed-treatment': [0, 1, 2], 'new-treatments': [0, 1, 2], 'two-policies': [0, 1, 3], 'change-plan': [0, 1], complain: [0, 1, 2, 3], 'summary-sheet': [0, 2, 3, 4], tax: [0, 1, 2], 'health-check': [0, 1, 2],
};
// Term life lessons.
const LIFE = {
  'term-plan': [0, 1], 'who-needs': [0, 1, 2, 3], 'life-cover': [0, 3], 'age-price': [0], 'till-when': [0, 1, 3], nominee: [0, 1, 2, 3], 'tell-truth': [0, 1], 'three-years': [0, 1, 3], 'medical-test': [0, 1, 2], 'missed-payment': [0, 3], 'not-paid': [0, 1, 2, 3], 'family-claim': [0, 3, 4],
  'return-premium': [0, 2], 'pay-short': [0, 1, 2], payout: [0, 1], 'rising-cover': [0, 2, 3], 'life-stage': [0, 1], 'accident-cover': [0, 1, 2], 'serious-illness': [0, 1, 2], 'terminal-illness': [0, 3], 'premium-waiver': [0, 1], 'spouse-cover': [0, 1, 2], 'office-cover': [0, 1, 2], 'loan-cover': [0, 2], 'smoker-price': [0, 1, 2, 3], 'smart-exit': [0, 1, 4],
  'wife-protection': [0, 1, 2], assignment: [0, 1, 2, 3], 'claim-records': [0, 1, 2], 'return-days': [0, 3], 'life-tax': [0, 2], revival: [0, 1, 3, 4], 'split-policies': [0, 1, 2], 'stop-early': [0, 2], 'how-much-allowed': [0], 'term-or-saving': [0, 1, 2],
};
Object.assign(ALL, LIFE); const lifeTricks = readdirSync('dist/life/safe/tricks', { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name); for (const id of lifeTricks) ALL[`trick-${id}`] = [0, 1, 2];
const isLife = (id) => id in LIFE || lifeTricks.includes(id.slice(6));
for (const id of readdirSync('dist/safe/tricks', { withFileTypes: true })) if (id.isDirectory()) ALL[`trick-${id.name}`] = [0, 1, 2];
const isTrick = (id) => id.startsWith('trick-');
/** These pictures are only clear with the slider's day or month on screen. */
const LABEL = ['before-after', 'waiting-period', 'premium', 'renewal'];
const [, , mode, work, ...only] = process.argv;
const FILMS = Object.fromEntries(Object.entries(ALL).filter(([id]) => !only.length || only.includes(id) || (only.includes('tricks') && isTrick(id)) || (only.includes('life') && isLife(id))));
mkdirSync(work, { recursive: true });
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const TRICK = `body>*:not(main),article>section~section,.from,[data-aloud],.askit,.seg,[data-next],.film,.tx>div:not(.on){display:none!important}
    body{background:#ffd02e;padding:0}main{height:900px;display:flex;align-items:center}article{width:720px}.band{padding:0!important;background:none!important}.band .in{display:block!important;padding:0 24px!important}
    h1{font-size:50px;line-height:1.15;color:#211800;margin:0 0 16px!important}.tx{min-height:318px;margin:14px 0 0!important}.tx>div{visibility:visible!important;margin:0!important}.tx h2{position:static!important;font-size:28px!important;margin:0 0 6px}.tx .q{font-size:36px!important;line-height:1.3}.tx p{font-size:32px;line-height:1.36}`;
const open = async (id) => {
  const p = await b.newPage({ viewport: { width: 720, height: 900 }, colorScheme: 'light' });
  await p.addInitScript(() => localStorage.setItem('skl-prefs', '{"lang":"bolchaal"}'));
  await p.goto(`${process.env.SITE ?? 'http://localhost:4392/SamjhKeLo/'}${isLife(id) ? 'life/' : ''}${isTrick(id) ? `safe/tricks/${id.slice(6)}` : `learn/${id}`}/`);
  await p.addStyleTag({ content: isTrick(id) ? TRICK : `body>*:not(main),.lesson section:not(.on),.bar,.film,.ctl,.viz>button,.lesson1>div:first-child p:not(.lead),[data-aloud]{display:none!important}
    body{background:#ffd02e;padding:0}main{height:900px;display:flex;align-items:center}.lesson{width:720px;padding:0 24px!important}.lesson section{padding:0}.two{display:block!important}
    h1{font-size:54px;color:#211800}.lead{font-size:27px!important;color:#211800;margin:8px 0 14px!important}.viz .say{font-size:29px;line-height:1.4;min-height:186px;margin-bottom:0}.who span{font-size:22px}.who b{font-size:44px}.split{height:34px}
    ${LABEL.includes(id) ? '.viz .ctl:first-of-type{display:block!important;font-size:25px}.viz .ctl:first-of-type .t b{font-size:32px}.viz .ctl input{display:none}.viz .bignum{font-size:42px}' : ''}` });
  await p.evaluate(() => document.fonts.ready);
  return p;
};
const sayText = (p, l) => p.evaluate((x) => document.querySelector(`.viz [data-say] .${x}`).textContent, l);
const step = (p, i) => p.evaluate((n) => document.querySelector('.viz,[data-story]').dispatchEvent(new CustomEvent('skl:step', { detail: n })), i);
if (mode === 'lines') {
  const out = {};
  for (const [id, steps] of Object.entries(FILMS)) {
    if (isTrick(id)) {
      const p = await open(id); out[id] = await p.evaluate(() => { const w = (e) => e.querySelector('.bolchaal').textContent.replace(/"/g, '').trim(), end = (x) => (/[।?!]$/.test(x) ? x : `${x.replace(/[.:]$/, "")}।`);
        return [end(w(document.querySelector('h1'))), ...[...document.querySelectorAll('.tx>div')].map((d) => [...d.children].map((e) => end(w(e))).join(' '))]; });
      await p.close(); continue;
    }
    const p = await open(id); const t = (s) => p.evaluate((q) => document.querySelector(q).textContent, s);
    out[id] = [`${await t('h1 .bolchaal')}. ${await t('.lead .bolchaal')}`];
    for (const i of steps) { await step(p, i); out[id].push(await sayText(p, 'bolchaal')); }
    out[id].push(`एजेंट से ये ज़रूर पूछिए। ${await t('.askit .q .bolchaal')}`);
    await p.close();
  }
  writeFileSync(`${work}/lines.json`, JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
} else {
  const lines = JSON.parse(readFileSync(`${work}/lines.json`, 'utf8'));
  const len = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));
  const todo = Object.entries(FILMS), worker = async () => { while (todo.length) await film(...todo.shift()); };
  const film = async (id, steps) => {
    const dir = `${work}/${id}`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir);
    const p = await open(id); const list = []; let n = 0, clock = 0; const trick = isTrick(id); const cues = { en: [], hinglish: [] };
    const shot = async (sec) => { const f = `${dir}/${String(n++).padStart(4, '0')}.png`; await p.screenshot({ path: f }); list.push(`file '${f}'`, `duration ${sec.toFixed(4)}`); };
    const time = (s) => new Date(s * 1000).toISOString().slice(11, 23);
    const texts = async (q) => p.evaluate((x) => ['en', 'hinglish'].map((l) => x.map((s) => document.querySelector(`${s} .${l}`).textContent.trim()).reduce((o, y) => o + (/[.?!]"?$/.test(o) ? ' ' : '. ') + y)), q);
    for (let i = 0; i < lines[id].length; i++) {
      const dur = len(`${work}/${id}-${i}.wav`) + 0.45; const last = !trick && i === lines[id].length - 1; let used = 0;
      if (i > 0 && !last) {
        await step(p, steps[i - 1]);
        const high = await p.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return r.height; }, trick ? '.band .in' : '.lesson'); if (high > 900) throw new Error(`${id}: step ${i} is ${high}px high, the frame is 900px`);
        await p.evaluate(() => { document.body.offsetWidth; document.getAnimations().forEach((a) => a.pause()); });
        for (let t = 0; t <= 800; t += 50) { await p.evaluate((x) => document.getAnimations().forEach((a) => { a.currentTime = x; }), t); await shot(0.05); used += 0.05; }
        await p.evaluate(() => document.getAnimations().forEach((a) => { if (a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }));
      } else {
        await p.evaluate((end) => { const q = document.querySelector('.viz [data-say],.tx'); if (end) q.innerHTML = document.querySelector('.askit .q').innerHTML; else for (const e of document.querySelectorAll('.viz [data-say],.viz [data-money],.tx')) e.style.opacity = 0; document.getAnimations().forEach((a) => { if (a.effect.getComputedTiming().iterations !== Infinity) a.finish(); else a.pause(); }); }, last);
      }
      await shot(dur - used);
      if (i === 0) await p.evaluate(() => { for (const e of document.querySelectorAll('.viz [data-say],.viz [data-money],.tx')) e.style.opacity = ''; });
      const [en, hing] = await texts(i === 0 ? (trick ? ['h1'] : ['h1', '.lead']) : last ? ['.askit .q'] : trick ? await p.evaluate(() => [...document.querySelectorAll('.tx>.on>p')].map((_, k) => `.tx>.on>p:nth-of-type(${k + 1})`)) : ['.viz [data-say]']);
      cues.en.push(`${time(clock)} --> ${time(clock + dur)}\n${en}`); cues.hinglish.push(`${time(clock)} --> ${time(clock + dur)}\n${hing}`); clock += dur;
    }
    writeFileSync(`${dir}/list.txt`, list.concat(list.at(-2)).join('\n'));
    const wavs = lines[id].map((_, i) => `${work}/${id}-${i}.wav`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${dir}/list.txt`, ...wavs.flatMap((w) => ['-i', w]), '-filter_complex', '[0:v]fps=20,tpad=stop=-1:stop_mode=clone[v];' + wavs.map((_, i) => `[${i + 1}:a]apad=pad_dur=0.45[a${i}]`).join(';') + ';' + wavs.map((_, i) => `[a${i}]`).join('') + `concat=n=${wavs.length}:v=0:a=1,loudnorm=I=-16[a]`, '-map', '[v]', '-map', '[a]', '-r', '20', '-c:v', 'libx264', '-preset', 'medium', '-crf', '25', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '80k', '-ar', '44100', '-movflags', '+faststart', '-t', String(clock), `public/video/${id}.mp4`]);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', `${dir}/0000.png`, '-q:v', '5', `public/video/${id}.jpg`]);
    for (const l of ['en', 'hinglish']) writeFileSync(`public/video/${id}.${l}.vtt`, `WEBVTT\n\n${cues[l].join('\n\n')}\n`);
    const v = Number(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=duration', '-of', 'csv=p=0', `public/video/${id}.mp4`]));
    if (Math.abs(v - clock) > 0.2) throw new Error(`${id}: picture ${v}s, voice ${clock}s`);
    console.log(id, clock.toFixed(1) + 's'); await p.close();
  };
  await Promise.all([1, 2, 3, 4].map(worker));
}
await b.close();
