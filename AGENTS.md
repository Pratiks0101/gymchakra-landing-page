<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Rules — gymchakra-landing

- **Domain & Repo Separation:** Marketing site for `gymchakra.co.in` lives in `gymchakra-landing-page` (separate from the SaaS app at `app.gymchakra.co.in`). Never add Supabase, auth, RLS, API routes, or PII.
- **CTAs:** Route primary actions to `https://app.gymchakra.co.in/signup` and `https://app.gymchakra.co.in/login`.
- **Visual System:** Match the GymChakra Fitness dark/light operational aesthetic (obsidian/slate dark cards, crisp light mode toggle, emerald primary accents, left icon rail, KPI cards, area chart, calendar widget) elevated with Vibrant.design mood references and selective Aceternity UI framing.
- **Interactive Fake UI:** Keep `src/components/walkthrough/GymChakraWalkthrough.tsx` 100% client-side with mock data in `src/data/mockWalkthrough.ts`. Support dark/light preview toggle, `layoutId` tabs, `AnimatePresence` feeds, and `useReducedMotion()`. Keep heavy 3D/shader layers out of the mockup.
- **Verification:** Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` before finishing.
