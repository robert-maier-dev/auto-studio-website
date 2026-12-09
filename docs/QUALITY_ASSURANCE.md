# Quality Assurance

## Project scope

Auto Studio Website is complete as a bilingual GitHub portfolio demonstration. All nine stages, numbered 0–8, have been accepted. The project demonstrates web development skills; it is not a live business site. Commercial launch, real company contacts, a custom domain, backend, CRM, payments, and real lead submission are outside the scope. Public hosting is optional.

## Completed stages

| Stage | Delivered |
| --- | --- |
| 0 | Existing-project audit and architecture foundation |
| 1 | Design system, shared layout, and RU/KK routing |
| 2 | Localized homepage and structured content |
| 3 | Six localized service pages and catalog |
| 4 | Localized concept portfolio with six sample projects |
| 5 | Interactive illustrative calculator and local-only demo form |
| 6 | About, Contacts, and Privacy pages in RU/KK |
| 7 | SEO metadata, accessibility work, responsive and lab-performance checks |
| 8 | Final cross-browser, route, calculator, dependency, and repository preparation checks |

## Automated checks recorded on 2026-12-07

These browser and dependency checks ran against an isolated local production build, not the main working directory.

- Chrome Headless 158.0.8127.37 and Edge Headless 158.0.4370.61 each checked 38 localized routes. All known routes loaded, internal links resolved, page titles and descriptions were unique, and there were no failed requests, console errors, or external requests.
- Each browser ran 190 responsive measurements at 320, 375, 768, 1024, and 1440 pixels. No horizontal overflow was reported.
- axe-core ran on all 38 pages in each browser and reported zero automated violations for its WCAG 2.2 A/AA tagged checks. Some contrast checks were incomplete and need human review; this is not a full WCAG audit or certification.
- Route checks confirmed the 307 redirect from `/` to `/ru`, HTTP 200 for the 38 known localized routes, and HTTP 404 for unknown RU/KK service and project slugs.
- A separate calculator boundary check covered 312 combinations across six services, four vehicle types, three conditions, and valid extras. Range, rounding, and invalid-input fallbacks passed.
- Chrome keyboard checks confirmed that the native FAQ summary opens and closes with Space on both `/ru` and `/kk`.
- The demo form was checked for local validation and clearing of entered fields. It did not submit data or change cookies, LocalStorage, or SessionStorage.
- The isolated-copy `npm ci`, ESLint, TypeScript check, and production build passed with Node.js 24.19.0 and ESLint 10.16.0. Full and production npm audits reported zero vulnerabilities. npm emitted peer-range warnings for three plugins; the standard install completed.
- The GitHub Actions workflow is prepared to run install, lint, TypeScript, and production build with Node.js 24 and read-only contents permission. It has not been run on GitHub.

## Visual and manual review

The accepted stage records include visual review of RU/KK pages at desktop and mobile sizes; the four screenshots linked from the README are visual references. The automated axe results do not replace a full manual accessibility review. No complete screen-reader audit or native Kazakh-language editorial review is recorded.

## Performance and limits

Local headless lab runs used no CPU or network throttling. Recorded LCP ranges were 120–248 ms in Chrome and 104–284 ms in Edge, with CLS 0. These are not field Core Web Vitals or p75 results. Field data was unavailable; INP was not measured, and Lighthouse was not installed.

Calculator amounts are illustrative, not commercial prices. Portfolio projects and photographs are demonstration material, not customer work. The form has no submission backend. Privacy describes the demo implementation and is not a production legal policy.

## Main-workspace dependency check on 2026-12-08

The npm registry setting points to `https://registry.npmjs.org/`, but the TCP check to port 443 failed and `npm ping` did not complete. A main-workspace `npm ci` attempt ended with `EACCES` while requesting ESLint from the registry. The installed main-workspace ESLint remains 9.39.5 while the manifest and lockfile specify 10.16.0. No fresh lint, TypeScript, build, or audit result is claimed for the main workspace in this check. The successful results above belong to the earlier isolated-copy run.

## GitHub Actions CI correction (2026-12-09)

The first workflow run after the initial push failed at TypeScript checking because the clean runner did not have generated Next.js route types, producing missing global PageProps and LayoutProps errors in localized pages and layouts. The workflow now runs `npx next typegen` before `npx tsc --noEmit`, then runs `npm run build`. This follows the installed Next.js 16.4.6 CLI documentation. A new GitHub Actions run for the corrected workflow has not yet been confirmed.
