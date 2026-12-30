# GymChakra landing page

The marketing site for `gymchakra.co.in`, separate from the GymChakra app.

```bash
npm install
npm run dev
```

The interactive product preview uses fictional data from `src/data/mockWalkthrough.ts`. QR codes are decorative, and reminder and renewal actions do not contact anyone or persist changes. App links go to the signup and login pages on `app.gymchakra.co.in`.

Verify changes with:

```bash
npx tsc --noEmit && npm run lint && npm run build
```

The spotlight, grid and floating navigation are custom, Aceternity-inspired styling; no copied Aceternity components are required.
