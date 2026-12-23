# SamjhKeLo: rules for every work session

1. Start with `docs/PROGRESS.md`. Take the first open item. Finish it before starting another.
2. One small piece at a time: build, `npm run check`, commit, push to `main`, tick it in `docs/PROGRESS.md`, add a line to `CHANGELOG.md`. Never leave finished work unpushed.
3. Before pushing, look at screenshots of what changed: 360 px and 1280 px wide, light and dark, at least English and bolchaal.

## Content
- Every visible text has 4 styles, in this order: English, Hindi, bolchaal, Hinglish. Write each one fresh, not word for word. Bolchaal is how people really talk ("पॉलिसी लेते टाइम"), written in Hindi letters.
- Short sentences. One idea at a time. Explain a hard word when it first appears. No scary or pushy wording.
- Every fact needs a source that was opened and read, and the date it was checked. Items marked "recheck" in `docs/RESEARCH.md` may not be used until read in the original.
- A real policy line (`clause.text`) is quoted exactly in English and also given in full in the other 3 styles (`clause.said`). Nothing left out, nothing softened.
- Every rupee sum comes from `src/lib/engine.ts` and has a hand-worked test.
- Every picture must show the idea. No decoration-only animation.

## Legal limits (docs/DECISIONS.md, D3 and D4)
- Teach only. No "buy this", no "best", no price ranking, no phone number form, no money from insurers for showing a policy.
- Do not show company or policy names on the site or in this public repo's lessons until the owner and a lawyer agree.

## Stop and ask the owner before
spending money, showing named policies in public, anything with a legal doubt, deleting something that was not made in the same session, or changing direction.

## Technical
- Astro 7, TypeScript, static files on GitHub Pages at `/SamjhKeLo/`. Use `url()` from `src/lib/url.ts` for every link.
- New lesson: add a file in `src/content/terms/` and a picture in `src/visuals/index.ts`; remove its name from `COMING` in `src/data/ui.ts`.
- Do not write AI model names in commits, code or docs.
