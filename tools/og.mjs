// Makes the pictures that WhatsApp and others show for a link: node tools/og.mjs [lesson ids]. Needs the built site on SITE.
import { mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? '@playwright/test');
const site = process.env.SITE ?? 'http://localhost:4392/SamjhKeLo/'; const only = process.argv.slice(2);
const ids = ['home', ...readdirSync('src/content/terms').map((f) => f.replace(/^\d+-|\.ts$/g, ''))].filter((i) => !only.length || only.includes(i));
mkdirSync('public/og', { recursive: true }); const b = await chromium.launch();
await Promise.all([0, 1, 2, 3].map(async () => { const p = await b.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' }); await p.addInitScript(() => localStorage.setItem('skl-prefs', '{"lang":"bolchaal","view":"still"}'));
  for (let id; (id = ids.shift());) {
    await p.goto(id === 'home' ? site : `${site}learn/${id}/`);
    await p.evaluate(async (home) => {
      const t = (q) => document.querySelector(q)?.textContent.trim() ?? ''; const svg = document.querySelector('.scene').cloneNode(true);
      const h = home ? 'हेल्थ इंश्योरेंस, आसान भाषा में' : t('h1 .bolchaal'), e = home ? 'Health insurance in plain words' : t('h1 .en'), l = home ? '46 शब्द, चलती पिक्चर, असली पॉलिसी लाइनें। हम कुछ बेचते नहीं।' : t('.lead .bolchaal');
      document.body.innerHTML = '<div class="og"><div><h1></h1><h2></h2><p></p><b>Samjh<i>Ke</i>Lo</b></div><span></span></div>'; const o = document.querySelector('.og');
      o.querySelector('h1').textContent = h; o.querySelector('h2').textContent = e; o.querySelector('p').textContent = l; o.querySelector('span').append(svg);
      const s = document.createElement('style'); s.textContent = 'body{margin:0;padding:0!important}.og{width:1200px;height:630px;box-sizing:border-box;padding:44px;background:#ffd02e;color:#1e1a33;display:grid;grid-template-columns:1fr 590px;gap:36px;align-items:center}.og h1{font-size:66px;line-height:1.08;margin:0}.og h2{font:700 32px/1.2 Mukta;margin:10px 0 16px}.og p{font:600 31px/1.35 Mukta;margin:0 0 24px}.og b{font:800 38px "Baloo 2"}.og i{font-style:normal;color:#d01f2e}.og span{border:8px solid #0a4fb5;display:block}.og svg{border-radius:0}'; document.head.append(s);
      let n = 66; const h1 = o.querySelector('h1'); while (o.firstChild.scrollHeight > 540 && n > 40) h1.style.fontSize = (n -= 4) + 'px'; await document.fonts.ready;
    }, id === 'home');
    await p.waitForTimeout(150); await p.screenshot({ path: `public/og/${id}.jpg`, type: 'jpeg', quality: 80 });
  } await p.close(); }));
await b.close(); console.log('pictures done');
