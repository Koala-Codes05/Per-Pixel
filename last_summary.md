# Pitch deck rescue — 2026-12-03

Added a public `/pitch-deck` page for the fixed-fee deck redesign, linked from the homepage offers scene and the offers page. The three existing engagements are unchanged.

The page uses the offers intro, the pinned `OfferScene`, and the contact email row. Starter is $399 for up to 10 slides in 72 hours. Standard is $599 for up to 15 slides in 72 hours. A 48-hour rush is +$200. Extra slides are $35 each. Editable files are included. The sample Figma file is labelled concept work. The only action is email to create@perpixel.agency.

Files: `src/lib/pitch-deck.ts`, `src/app/(site)/pitch-deck/page.tsx`, `src/components/home/PitchDeckCue.tsx`, `src/components/home/Offers.tsx`, `src/app/(site)/offers/page.tsx`, `src/app/globals.css`.

`npm run build` passed, including the new route. ESLint on the changed TypeScript files passed with a separate cache. Headless Chromium checked 1440×900, 390×844, and 320×700, plus reduced motion on the first pass. Desktop and phone motion stayed on where the frames fit; the 360×640 pass stacked. No horizontal overflow. The address stays on one line. The homepage cue wraps and keeps word spaces on a phone.

Not merged and not deployed to production. A Vercel preview depends on the pull request.
