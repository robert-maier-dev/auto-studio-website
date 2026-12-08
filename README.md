# Auto Studio Website

## Project Overview

Auto Studio Website is a bilingual portfolio demonstration for a modern car-detailing studio. It shows how a localized service site, concept portfolio, interactive price estimator, and company-information pages can fit together. It is a demonstration project, not a live business website.

The project is complete as a GitHub portfolio piece and demonstrates web development skills. A real commercial launch is outside its scope.

## Features

- Russian and Kazakh interfaces with locale-aware routes (`/ru/...` and `/kk/...`).
- Six service pages and a six-project concept portfolio.
- Interactive calculator using clearly marked illustrative values.
- Demonstration request form with local validation and no data submission.
- Responsive layouts, keyboard-accessible navigation, and reduced-motion support.
- Localized metadata, Open Graph assets, `robots.txt`, and `sitemap.xml` with indexing disabled by default.
- GitHub Actions checks for lint, TypeScript, and a production build.

## Screenshots

Full-page screenshots are provided as optimized WebP files. Open an image to view it at full size.

| Locale | Desktop | Mobile |
| --- | --- | --- |
| Russian | [RU desktop screenshot](docs/screenshots/ru-desktop.webp) | [RU mobile screenshot](docs/screenshots/ru-mobile.webp) |
| Kazakh | [KK desktop screenshot](docs/screenshots/kk-desktop.webp) | [KK mobile screenshot](docs/screenshots/kk-mobile.webp) |

## Technology Stack

- Next.js 16.4.6 (App Router)
- React 19.3.0
- TypeScript 5.9.3
- Tailwind CSS 4.3.3
- ESLint 10.16.0
- Node.js 24 for local development and CI

The project uses npm and the committed lockfile for repeatable dependency installation. There are no application API routes, database, CMS, analytics SDK, or submission backend.

## Project Structure

```text
app/[locale]/      Localized App Router pages and layout
app/fonts/         Locally hosted Noto Sans font files and license
components/        Shared page, navigation, and calculator components
data/              Typed RU/KK page content and demonstration data
lib/               Locale, calculator, validation, and SEO helpers
public/images/     Local image assets and Open Graph derivatives
docs/              Image sources, licensing, QA, and screenshots
docs/screenshots/  Optimized RU/KK portfolio screenshots
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for routing and component details, and [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) for the project stages.

## Getting Started

Requirements: Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`; `/` redirects to the Russian locale. The Kazakh version is available at `/kk`.

## Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The workflow is configured to run these checks on pushes and pull requests. It has not yet been run on GitHub and does not publish or deploy the site.

See [Quality Assurance](docs/QUALITY_ASSURANCE.md) for the recorded browser, accessibility, calculator, and build checks.

## Localization

The supported locales are Russian (`ru`) and Kazakh (`kk`). The locale is the first route segment, and the language switcher preserves the current section and content slug when an equivalent route exists. Shared page structures use typed localized data rather than separate duplicated page implementations.

## Demonstration Limitations

- This is a completed portfolio demonstration, not a representation of an operating company or a commercial service.
- Verified company contact details were not provided; the site does not invent a phone number, address, opening hours, or map.
- Calculator values are illustrative and are not commercial prices or a quote.
- The request form validates locally, then clears its fields. It does not send or persist the entered values.
- The Privacy page describes this project’s current demonstration behavior. It is not a final legal policy for a production business.
- No production domain is connected. `SITE_URL` is intentionally empty, and public indexing remains disabled.

## Images and Licensing

Photograph sources, license notes, and the relationship between source images and generated Open Graph crops are documented in [docs/IMAGE_SOURCES.md](docs/IMAGE_SOURCES.md). Portfolio diagrams are original conceptual illustrations; the portfolio does not claim to show completed customer work.

## Optional Hosting

Public hosting is optional and is not required to complete this portfolio project. A commercial launch, custom domain, real company contacts, backend, CRM, payments, and working lead submission are not planned. If the demo is hosted later, its indexing setting can remain disabled.
