# Shri Veman Co-op. Credit Society Ltd.

Next.js App Router project for the public society website. The entry point is app/page.tsx. The current application runs from this directory. The legacy directory contains the previous standalone website and is excluded from version control and deployment.

## Run

Use Node.js 24 and npm. On a fresh checkout run `npm ci`. Dependencies are already installed in the current workspace.

- `npm run dev` starts local development at http://localhost:3000.
- `npm run typecheck` checks the TypeScript project.
- `npm run build` generates the optimized Next.js application.
- `npm start` serves the production build on port 3000 by default.

Stop the dev server before building in the same folder. Use `npm start -- --port 3100` to run the production site for the browser checks. Run `python tests/browser.py` from another terminal with Python Playwright and Chrome installed. BASE_URL can point to another local server. Screenshots are written to tests.

## Deploy

Use the project root with a Next.js host or a Node.js server. Keep package-lock.json in source control. Install with `npm ci`, build with `npm run build`, and use the host's Next.js integration or `npm start`. Leave the host's output directory at its Next.js default. No database, backend secrets or payment credentials are required. Exclude local caches, test screenshots and legacy files. Publish over HTTPS.

## Maintain

- lib/society.ts contains bilingual announcements, rates, branch contacts and historical figures. Each text pair is ordered English then Kannada. Percentages are entered as numbers, fixed and cumulative durations in years.
- lib/finance.ts computes illustrative returns and EMIs. Fixed deposits use simple interest, cumulative deposits assume annual compounding and EMI estimates assume monthly reducing balances. Concessions are mutually exclusive.
- components/Website.tsx holds navigation, the gallery, FAQs, branch finder and contact links.
- components/Journey.tsx holds the passbook and Kannada annual report excerpts.
- components/Products.tsx renders the rate tables, estimates and print sheet.
- components/Model.tsx is a lazy-loaded Three.js illustration. Keep the supplied building views in public. Update public/mark.svg and app/icon.svg with the approved artwork.
- app/globals.css contains the responsive design, Tailwind imports, book animation, reduced motion support and print styles.

Before launch, confirm the V emblem, announcement, branch spellings, public report photos and calculator conventions with the society. Yaragatti routes to the head office until its number is verified. Maps links perform searches. Calls open the user's dialler. No account, transaction, application or message data is collected.
