# Off The L

Website for OTL, a Brooklyn party collective. Next.js App Router, TypeScript, Tailwind 4, Three.js. Static, no backend.

```bash
npm ci
npm run dev
```

- Copy, links and media: `lib/content.ts`. Set the next party in `nextStop` there, or `null` between parties; the countdown, board, ticker and RSVP buttons follow.
- Party photos are listed as Pixieset paths in `lib/content.ts`. `npm run build` first runs `scripts/fetch-photos.mjs`, which copies them into `public/media/stops` (1200px WebP, metadata stripped). Anything it cannot fetch stays on its Pixieset URL.
- The OTL mark: `lib/paths.ts`.
- The landing dive is adapted from Glyph Portal by Christian Katzmann (MIT); the notice is kept in `components/logo-portal.tsx`.

## Editing the site

For OTL members (and their Claude Code). Read this section first.

**The look.** The site is the OTL Dispatch newsletter on the web: black ground, MTA station signs, one amber LED accent (`#ffb000`), the cream call button, Anton, Barlow Condensed, Barlow and Share Tech Mono. Light mode is the same site in black on cream (`app/light.css`); it opens dark until someone taps the sun. Check new pieces in both. Keep new pieces in that language. Change the colors, fonts or the logo dive only if Bassey agrees.

**Common jobs, all in `lib/content.ts`:**
- **Announce the next party:** fill in `nextStop` (name, start and end with the New York offset, venue, address, sounds, genres, blurb, note, Posh RSVP link, poster). Put the poster in `public/media/` as WebP, 560 and 880 px wide. The board, countdown, ticker and RSVP buttons all follow.
- **Between parties:** set `nextStop` to `null`. The board reads "Next stop, TBA" and "Catch the next stop" goes to OTL's Partiful (`site.partiful`).
- **After a party:** add it to `pastStops` with an empty `photos` list and it shows placeholders. Once the photos are picked, give it five photos from its Pixieset gallery, and add the gallery's folder number to `galleries` in `next.config.ts`.
- **Rough dates for the year ahead:** edit `comingStops`. Each row shows a name and a month under its year tab.
- **Copy and links:** everything people read or click is in `lib/content.ts`. Don't hard-code text in components.

**House rules.**
- Never use em dashes, in copy, code comments or commit messages.
- Make a branch and open a pull request; never push to `main`. Bassey reviews and merges.
- Before opening the PR, run `npm run lint`, `npm run build` and `npm run test:e2e`, and check the change on a phone-sized screen (390 px wide).
- Photos: real OTL photos only, location data stripped, five per party.
- Never commit secrets or `.env` files. The site has no backend and needs none.

## Tests and auto-merge

Playwright smoke tests in `e2e/` run against the production build at 1440 x 900 and 390 x 844: no console errors, security headers, the footage loads, the dive banks and lands level, every past-party photo loads, no sideways scroll, reduced motion.

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

Every pull request into `main` runs them in GitHub Actions (`.github/workflows/e2e.yml`). When they pass and the Vercel preview for the same commit is ready, the PR merges itself. A test that only passes on retry counts as a failure.

- To hold a PR back, open it as a draft or add the `hold` label.
- PRs that change the tests, the Playwright config or the workflow wait for a human merge.
- If another PR merged while the tests ran, it comments instead of merging. Click **Update branch** to retest on the new `main`.
- Only the repo owner's PRs from branches in this repo auto-merge, never forks or bots. Other members' PRs wait for Bassey.

Live at https://otl.social (www redirects to it). Production is indexed; previews and local builds send noindex. Still to add: the OTL Sessions links when the set is up.
