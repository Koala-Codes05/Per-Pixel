# Latest tasks — Pitch deck is live, and the 3 Dec playbook note

Pitch deck rescue shipped on main as `063c06f` (PR #5). Production `https://www.perpixel.agency/pitch-deck` returned 200, and the homepage cue opened that page.

# Latest task — Full 3 Dec strategy in the playbook

## Changed

- Replaced the short strategy section with the full 3 Dec 2026 note, as of 2:38 PM IST: each strategy’s goal tag, status, and what has been done, plus the recorded numbers and partner details.
- Headline figures are 300 first-touch emails, 13 permanent bounces, 0 won, PixieKat as the only live client project, Bristm as the written referral, and 10 of 18 deck emails sent.
- The route stays unlinked, `noindex, nofollow`, and disallowed in `robots.txt`. Research chapters stay labelled as research.

## Relevant files

- `src/components/playbook/playbook-data.ts`
- `src/components/playbook/PlaybookShowcase.tsx`
- `src/app/(site)/playbook/page.tsx`
- `docs/playbook/README.md`
- `memory.md`

## Verification

- `npm run build` passed.
- `next start` on port 3011: `/playbook` returned 200 and included the cold-outreach counts, Bristm, CartCoders, CodeBulls, Ceptrix, the pilot prices, the deck rush and extra-slide prices, the 42-studio list, the 11 NGO drafts, and the named next steps. The homepage had no `/playbook` link. `/robots.txt` disallows `/playbook`.

## Current state and next step

- Rebased onto main after the pitch deck page landed. `/playbook` stays a direct URL: `noindex, nofollow`, unlinked, and disallowed in `robots.txt`.
- Merge this branch and confirm the production deployment.
