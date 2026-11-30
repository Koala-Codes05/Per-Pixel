# Christmas checkpoint and hero confetti trial

Local commit 6144f83 saves the original Christmas theme with the cutoff at the start of December 28, 2026 in each visitor's local timezone. The date is evaluated on full page load.

The subsequent working-tree experiment adds cranberry paper strips, gold stars and green pixels to the homepage in src/components/home/Hero.tsx and src/app/globals.css. The pieces settle once and remain static with reduced motion. The experiment is available for local review before deciding whether to commit it.

Production build, TypeScript, repository ESLint, and git diff --check passed. Headless Edge verified 18 pieces at desktop and tablet widths, 9 on mobile, no horizontal overflow and no overlap with the hero metadata. Reduced motion disabled the animation. A December 28 browser load showed zero pieces. Full unrelated interaction and image-failure suites were not rerun.

Preview served at http://localhost:4191. No push or deployment performed.
