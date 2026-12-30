# Progress

Take the first open item. Tick it when it is tested and pushed.

## Step 1: base
- [x] Project, tested money engine, content checks
- [x] 4 language styles, view settings (motion, pictures, text), speed, text size, step or full page
- [x] Browser tests on phone and computer sizes
- [x] Live link on GitHub Pages: https://buildcool.github.io/SamjhKeLo/

## Step 2: must-know words
- [x] 14 lessons with moving pictures, real lines, traps, questions, marks
- [x] Hospital bill machine
- [x] Hospital timeline with 4 stories
- [x] Practice test
- [x] First 3 short videos with Hindi voice: room rent, co-pay, waiting period (a person must still listen to the voice)
- [x] Videos for the other 11 words (a person must still listen to the voice)

## Step 3: choose well
- [x] Deductible, top-up, super top-up (words 1-3) with one shared picture, questions and Hindi videos
- [x] Refill of cover, yearly bonus with 10x/50x/100x slider and its cap
- [x] Smaller limits, day care, treatment at home, OPD
- [x] Maternity and newborn (the birth story is a month slider inside the lesson, because the 60/180-day bill rule does not work the same way for a birth)
- [x] AYUSH, riders and add-ons, city zone
- [x] Office or own cover, free look, moving company, grace period
- [x] "Same cover, less money" page (real prices for 4 ages, 6 good ways, savings that hurt)
- [x] Question sheet for the agent, to print or send on WhatsApp

## Step 4: expert and help
- [x] 15 expert words with moving pictures, questions and Hindi videos: all 46 words are done
- [x] Trap finder: 15 real lines, tick yours, send only those questions
- [x] Claim help: steps for a planned stay and an emergency, last dates, where to complain, a letter made on the device
- [x] What changed: dated list with a clear mark for "started" and "only being discussed"

## Step 5: policies near you (owner said yes on 23 December 2026)
- [x] Real policies are built in the private repo `samjhkelo-policies` next to this one. Its own `docs/PROGRESS.md` says how to publish a change
- [x] `/policies/`: opens the locked file with a username and password, on the device only
- [x] List by question, one part per policy, compare 2 or 3, help by PIN code or district
- [ ] Take off the lock (waits for the owner, after a lawyer agrees)

## Step 6: personal
- [x] Policy X-ray: reads your own PDF on the device only, 16 things, page number, line and question. Checked on 8 real papers
- [x] Works without internet after the first visit (about 2 MB, videos stay online)
- [x] Listen button in all lessons, with the phone's own voice
- [x] Send a lesson as one picture, and link previews with a picture

## Step 7: tricks, scams and health check-ups (owner's request of 25 December 2026)
- [x] Research with sources (kept in the private repo, `docs/SCAMS-RESEARCH.md`, because it has names)
- [x] Section "Tricks and scams" under Stay safe: 39 tricks in 7 groups (hospital 11, company 8, agent 5, bank 4, phone and internet 5, government card 3, other people 3). No names. 4 styles, a 3-step picture, what to say, signs, real cases with their source, and what to do if it has already happened
- [x] Game "Can you spot the trick?" (`/safe/spot/`): 14 situations, 10 in a round, 20 marks, WhatsApp challenge
- [x] First-hour help (`/safe/help/`): 5 troubles, steps from "now" to "this week", numbers to tap, a sentence to say. Safety card to save as a picture or print. Linked from each trick
- [x] New lesson: health check-up (word 47), with video. Also on the question sheet, in the Policy X-ray (17 things now) and in the tax lesson
- [x] Page with all real cases (`/safe/cases/`): 95 cases from 2010 to 2026 in one line of time, 26 of them big. Choices by side and by "how sure is it", search in all 4 styles, a picture for each case, money that had to go back, 6 habits, and the two questions "Does the bill grow when you have insurance?" and "Can a bank take the money of your claim?". New cases: add them to `src/content/more-cases.ts`, or to a trick and `src/content/case-titles.ts`
- [x] Hindi videos with captions for all 39 tricks (a person must still listen to the voice)
- [x] "What changed": 9 more items, and a mark for rules that start on a later day

## Step 8: open for everyone (owner's request of 29 December 2026)
- [x] Needs on the home page, languages on the first visit, about and privacy page, error page, sharing, sitemap, video information for Google
- [x] Light (default), dark or same as the device: button on top and in the settings
- [x] Icons on all buttons: `src/styles/icons.css`. The locked part names its own buttons at the end of its `style.css`
- [x] Launch guide `docs/LAUNCH.md`, and a text for each video (`python3 tools/video-texts.py` after a build)
- [x] Reporting a mistake: the owner chose to keep only the GitHub form (29 December 2026). To add an email later, put it in `MAIL` in `src/data/pages/about.ts`
- [ ] Google Search Console tag (waits for the owner)

## Step 9: term life insurance (owner's request of 30 December 2026)
Same look and same rules as health. Pages under `/life/`, switch on top. A new part goes into `LIFE_TABS` in `src/data/pages/life.ts` when it is ready. Papers and which paper is "life paper A to G": private repo, `docs/LIFE.md`.
- [x] 12 must-know lessons with moving pictures, a real line, trap, 2 questions, practice test
- [x] 14 level 2 lessons (money back, ways to pay, payout, extra covers, office, loan, tobacco, smart exit)
- [x] Level 3 lessons
- [x] Try: how much cover, the money tank year by year, 5 years of one policy month by month
- [x] Choose: same cover less money (prices of paper G worked out in `coverPrice`), money back or own saving, question sheet
- [x] Stay safe 1: trap finder, claim help for the family, what changed. Shared parts `Traps.astro`, `Claim.astro`, `News.astro`; texts in `src/data/pages/life-safe.ts`. A health rule change that also counts for life gets `both` in `NEWS`
- [x] Stay safe 2: 8 tricks (`src/content/life-tricks`, pictures `src/visuals/tricks/life.ts`), 15 real cases, own game. Shared parts `TrickPage`, `TrickList`, `CaseYears`, `CaseHabits`, `SpotGame`. Ticks have the key `ltricks`. Link pictures: `node tools/og.mjs l-home l-tricks l-spot l-cases ltrick-<id>`
- [x] Stay safe 3: X-ray for a term plan (`LIFE_RULES` in `src/lib/xray.ts`, shared part `Xray.astro`; tried on 7 real papers in the private repo)
- [x] (30 December 2026) Locked real term plans: `/life/policies/` opens `public/locked/life-policies.json` with the same login. Made in the private repo. The login part is shared: `src/components/Locked.astro`.
- [x] Hindi videos (44) and launch texts

## Waiting for the owner
- A real person should read the Hindi and bolchaal texts.
- A lawyer should check the site, and the locked policies, before anything is unlocked or shared widely.
