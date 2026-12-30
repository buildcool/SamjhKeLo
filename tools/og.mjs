// Makes the pictures that WhatsApp and others show for a link: node tools/og.mjs [ids]. A lesson: its id. A trick: trick-id. Also home and tricks. Needs the built site on SITE.
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? '@playwright/test');
const site = process.env.SITE ?? 'http://localhost:4392/SamjhKeLo/'; const only = process.argv.slice(2);
const tricks = readdirSync('src/content/tricks').flatMap((f) => [...readFileSync(`src/content/tricks/${f}`, 'utf8').matchAll(/^ {4}id: '([a-z-]+)'/gm)].map((m) => `trick-${m[1]}`));
const life = readdirSync('src/content/life').flatMap((f) => [...readFileSync(`src/content/life/${f}`, 'utf8').matchAll(/^ {4}id: '([a-z0-9-]+)'/gm)].map((m) => m[1]));
const ltricks = readdirSync('src/content/life-tricks').flatMap((f) => [...readFileSync(`src/content/life-tricks/${f}`, 'utf8').matchAll(/^ {4}id: '([a-z-]+)'/gm)].map((m) => `ltrick-${m[1]}`));
/** Pages that show their own part. The key is the picture, with l- for life insurance. */
const own2 = { spot: '.scn.chat', help: '.scard ul', cases: '.yr', 'l-spot': '.scn.talk', 'l-cases': '.cpic .scene' };
const ids = ['home', 'l-home', 'tricks', 'l-tricks', ...Object.keys(own2), ...tricks, ...ltricks, ...readdirSync('src/content/terms').map((f) => f.replace(/^\d+-|\.ts$/g, '')), ...life].filter((i) => !only.length || only.includes(i));
mkdirSync('public/og', { recursive: true }); const b = await chromium.launch();
await Promise.all([0, 1, 2, 3].map(async () => { const p = await b.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' }); await p.addInitScript(() => localStorage.setItem('skl-prefs', '{"lang":"bolchaal","view":"still"}'));
  for (let id; (id = ids.shift());) {
    const list = id === 'tricks' || id === 'l-tricks', trick = /^l?trick-/.test(id), area = /^l(-|trick-)/.test(id) ? 'life/' : ''; let own = null;
    if (list) { await p.goto(`${site}${area}safe/tricks/`); own = await p.evaluate(() => ['h1 .bolchaal', 'h1 .en', 'h1 + p .bolchaal'].map((q) => document.querySelector(q).textContent.trim())); }
    await p.goto(id === 'home' ? site : id === 'l-home' ? `${site}life/` : list ? `${site}${area}safe/tricks/${area ? 'old-policy-money' : 'bill-grows'}/` : trick ? `${site}${area}safe/tricks/${id.replace(/^l?trick-/, '')}/` : own2[id] ? `${site}${area}safe/${id.replace(/^l-/, '')}/` : `${site}${life.includes(id) ? 'life/' : ''}learn/${id}/`);
    await p.evaluate(async ({ home, own, trick, el }) => {
      const t = (q) => document.querySelector(q)?.textContent.trim() ?? ''; const svg = document.querySelector(el ?? '.scene').cloneNode(true); svg.hidden = false; svg.querySelectorAll('use').forEach((u) => { const y = document.querySelector(u.getAttribute('href')); u.parentNode.setAttribute('viewBox', y.getAttribute('viewBox')); u.outerHTML = y.innerHTML; }); const sub = el && t('h1 + p .bolchaal');
      const h = own ? own[0] : home ? 'हेल्थ इंश्योरेंस, आसान भाषा में' : t('h1 .bolchaal'), e = own ? own[1] : home ? 'Health insurance in plain words' : t('h1 .en'), l = sub ? sub : own ? own[2] : trick ? `${t('.saybox h2 .bolchaal')}: "${t('.saybox .q .bolchaal')}"` : home ? '47 शब्द, चलती पिक्चर, असली पॉलिसी लाइनें। हम कुछ बेचते नहीं।' : t('.lead .bolchaal');
      document.body.innerHTML = '<div class="og"><div><h1></h1><h2></h2><p></p><b>Samjh<i>Ke</i>Lo</b></div><span></span></div>'; const o = document.querySelector('.og');
      o.querySelector('h1').textContent = h; o.querySelector('h2').textContent = e; o.querySelector('p').textContent = l; const hold = o.querySelector('span'); if (el?.startsWith('.scard')) { const c = document.createElement('div'); c.className = 'scard'; c.style.padding = '0'; c.append(svg); hold.append(c); } else hold.append(svg);
      const s = document.createElement('style'); s.textContent = 'body{margin:0;padding:0!important}.og{width:1200px;height:630px;box-sizing:border-box;padding:44px;background:#ffd02e;color:#1e1a33;display:grid;grid-template-columns:1fr 590px;gap:36px;align-items:center}.og h1{font-size:66px;line-height:1.08;margin:0}.og h2{font:700 32px/1.2 Mukta;margin:10px 0 16px}.og p{font:600 31px/1.35 Mukta;margin:0 0 24px}.og b{font:800 38px "Baloo 2"}.og i{font-style:normal;color:#d01f2e}.og>span{border:8px solid #0a4fb5;display:block;overflow:hidden;max-height:530px}.og>span>:not(svg){max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;zoom:1.2}.og a{text-decoration:none!important}.og>span p{margin:0!important}.og svg{border-radius:0}.og .yr{display:block;background:#fff;padding:0 20px}.og .yr h3{position:static;padding:18px 0 10px}.og .yr .cm{display:none}.og .yr ol{padding-block:0 30px}'; document.head.append(s);
      let n = 66; const h1 = o.querySelector('h1'); while (o.firstChild.scrollHeight > 540 && n > 40) h1.style.fontSize = (n -= 4) + 'px'; await document.fonts.ready;
    }, { home: id === 'home', own, trick, el: own2[id] });
    await p.waitForTimeout(150); await p.screenshot({ path: `public/og/${id}.jpg`, type: 'jpeg', quality: 80 });
  } await p.close(); }));
await b.close(); console.log('pictures done');
