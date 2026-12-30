# Decisions

- **D1 Static site, no server.** Free, fast on cheap phones, nothing private to leak. Marks and settings stay in the browser.
- **D2 All 4 language styles are in every page.** CSS shows one. Switching is instant, and a missing text fails a test.
- **D3 Teaching only.** The 2025 insurance law sets fines of ₹1 lakh to ₹10 lakh for acting as an insurance intermediary without registration. So: no selling, advice, ranking or lead forms. A lawyer must still confirm how the word "insurance" may be used on the site.
- **D4 No company or policy names in public yet.** Real lines are shown as "paper A, B, C". The names and policy codes are in the owner's private plan page. Reason: the approved plan keeps named policies private until a lawyer agrees.
- **D5 Name and spelling: SamjhKeLo**, as the owner created the repo. No trademark search has been done.
- **D6 Look: Indian school wall chart** by day, blackboard at night. Blue always means "company pays", red always means "you pay".
- **D7 One picture engine.** Each picture has controls, a drawing and a Play list. Lessons, home page and videos all use the same one.
- **D8 `css-what` audit warning accepted.** It is inside a build tool (svgo, through Astro) that only reads our own files. The suggested fix would go back 2 Astro versions. Look again when Astro updates.
- **D9 Videos are made from our own pictures.** `tools/video/make.mjs` films the lesson pictures and the tricks (`tricks` or `trick-<id>`), and `voice.py` adds the free Kokoro voice (Kokoro-82M, Apache-2.0, voice hf_alpha). The model files are not in this repo: get `kokoro.onnx` and `voices.bin` from the kokoro-onnx project, and `pip install kokoro-onnx soundfile`.
- **D10 Automatic work.** A daily scheduled task does the next open item, a Saturday task writes a short report, and a monthly task checks rules and links.
- **D11 The X-ray only finds words.** `src/lib/xray.ts` has 16 word rules. It never says whether a policy is good. The PDF reader (pdf.js, Apache-2.0) runs on the device, and a browser test checks that nothing from the file is sent or saved.
- **D12 Offline copy.** `tools/offline.mjs` writes `sw.js` after each build. A new version replaces the old copy by itself. Videos and link pictures stay online.
- **D13 Link pictures** are made with `node tools/og.mjs [lesson ids]`. Run it for a new or renamed lesson.
- **D16 Icons are drawn by CSS** (`src/styles/icons.css`): one list of pictures, one list of buttons. Screen readers do not hear them, and all 4 languages share them. Light is the default look (owner, 29 December 2026).
- **D15 Search engines.** `tools/sitemap.mjs` writes the list of pages. Google does not read `robots.txt` in a sub-folder, so the owner sends the sitemap in Search Console. The locked page has `noindex`.
- **D14 Real policies are locked.** They are made in a private repo. Only `public/locked/policies.json` (health) and `public/locked/life-policies.json` (term life) come here, and they are encrypted (AES-GCM, one random key per version). Each person's username and password make their own key (PBKDF2-SHA-512, 600,000 rounds). The file holds no names. Nobody can take back a copy that was already opened, so logins stay few. `src/lib/lock.ts` and `src/lib/policies.ts` name no company.
