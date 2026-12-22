# Decisions

- **D1 Static site, no server.** Free, fast on cheap phones, nothing private to leak. Marks and settings stay in the browser.
- **D2 All 4 language styles are in every page.** CSS shows one. Switching is instant, and a missing text fails a test.
- **D3 Teaching only.** The 2025 insurance law sets fines of ₹1 lakh to ₹10 lakh for acting as an insurance intermediary without registration. So: no selling, advice, ranking or lead forms. A lawyer must still confirm how the word "insurance" may be used on the site.
- **D4 No company or policy names in public yet.** Real lines are shown as "paper A, B, C". The names and policy codes are in the owner's private plan page. Reason: the approved plan keeps named policies private until a lawyer agrees.
- **D5 Name and spelling: SamjhKeLo**, as the owner created the repo. No trademark search has been done.
- **D6 Look: Indian school wall chart** by day, blackboard at night. Blue always means "company pays", red always means "you pay".
- **D7 One picture engine.** Each picture has controls, a drawing and a Play list. Lessons, home page and videos all use the same one.
- **D8 `css-what` audit warning accepted.** It is inside a build tool (svgo, through Astro) that only reads our own files. The suggested fix would go back 2 Astro versions. Look again when Astro updates.
- **D9 Videos are made from our own pictures.** `tools/video/make.mjs` films the lesson pictures and `voice.py` adds the free Kokoro voice (Kokoro-82M, Apache-2.0, voice hf_alpha). The model files are not in this repo: get `kokoro.onnx` and `voices.bin` from the kokoro-onnx project, and `pip install kokoro-onnx soundfile`.
- **D10 Automatic work.** A daily scheduled task does the next open item, a Saturday task writes a short report, and a monthly task checks rules and links.
