# Latest task — 3 Dec 2026 strategy in the playbook

## Changed

- Rebuilt the opening of the playbook around the 3 Dec 2026 strategy: the three-goal rule, each named strategy with a goal and status, the agency and studio pilot prices, lead sources, NGO free sites, subcontracting, and emergency offers.
- Pilot prices are landing page ₹55,000 ($850), campaign creative pack ₹45,000 ($700), small UI/UX assignment ₹65,000 ($1,000), and pitch deck $399 or $599. Each has two revision rounds and editable files. Development and copy are extra.
- PixieKat stays the only live client work. The page does not suggest a call. Research chapters stay labelled as research. The route is still unlinked, `noindex, nofollow`, and disallowed in `robots.txt`.

## Relevant files

- `src/app/(site)/playbook/page.tsx`
- `src/components/playbook/PlaybookShowcase.tsx`
- `src/components/playbook/playbook-data.ts`
- `docs/playbook/README.md`
- `memory.md`

## Verification

- ESLint on the playbook files passed.
- `npm run build` passed.
- `next start` on port 3010: `/playbook` returned 200 and included the three goals, the four pilot prices, NGO free sites, subcontracting, PixieKat, and the no-call line. The homepage had no `/playbook` link. `/robots.txt` disallows `/playbook`. `/sitemap.xml` returned 404.

## Current state and next step

- Open a preview pull request. Do not merge it.
