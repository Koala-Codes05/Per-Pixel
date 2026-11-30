<<<<<<< HEAD
# Christmas checkpoint and hero confetti trial
=======
# Latest task — Public direct URL for the playbook
>>>>>>> 0fda2d9d96e02d7e751627795e8a724a6cdeffed

Local commit 6144f83 saves the original Christmas theme with the cutoff at the start of December 28, 2026 in each visitor's local timezone. The date is evaluated on full page load.

<<<<<<< HEAD
The subsequent working-tree experiment adds cranberry paper strips, gold stars and green pixels to the homepage in src/components/home/Hero.tsx and src/app/globals.css. The pieces settle once and remain static with reduced motion. The experiment is available for local review before deciding whether to commit it.
=======
- `/playbook` is served on production builds again. The development-only `notFound()` gate is gone.
- The page is still unlinked. Its metadata stays `noindex, nofollow`. `src/app/robots.ts` disallows `/playbook`. There is no sitemap route, so the page is not listed in one.
- Playbook copy and layout were not edited.
>>>>>>> 0fda2d9d96e02d7e751627795e8a724a6cdeffed

Production build, TypeScript, repository ESLint, and git diff --check passed. Headless Edge verified 18 pieces at desktop and tablet widths, 9 on mobile, no horizontal overflow and no overlap with the hero metadata. Reduced motion disabled the animation. A December 28 browser load showed zero pieces. Full unrelated interaction and image-failure suites were not rerun.

<<<<<<< HEAD
Preview served at http://localhost:4191. No push or deployment performed.
=======
- `src/app/(site)/playbook/page.tsx`
- `src/app/robots.ts`
- `tests/playbook-access.test.mjs`
- `docs/playbook/README.md`
- `memory.md`

## Verification

- `node --experimental-strip-types --test tests/playbook-access.test.mjs` passed.
- ESLint on the page and `robots.ts` passed.
- `npm run build` passed and lists `/playbook` and `/robots.txt`.
- `next start` on port 3010: `/playbook` returned 200 with `noindex, nofollow` and the existing heading. `/robots.txt` disallows `/playbook`. `/sitemap.xml` returned 404 and did not contain `/playbook`. Home, projects, offers, about, contact, and journal returned 200 with no `/playbook` links.

## Current state and next step

- Deploy this to production and confirm `https://www.perpixel.agency/playbook` returns 200.
>>>>>>> 0fda2d9d96e02d7e751627795e8a724a6cdeffed
