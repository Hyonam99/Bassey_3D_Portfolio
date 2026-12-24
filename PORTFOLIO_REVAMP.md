# Portfolio revamp brief

Site: https://www.hyonam-portfolio.com.ng/
Owner: Bassey Hyonam Victor, Frontend Engineer, Lagos
Audited: 23 Dec 2026, from the live site only. The source code has not been reviewed.

## Goal

Win interviews for remote and international product-focused frontend roles.
The site should prove performance, accessibility, SEO and mobile skills, not just claim them.

Positioning to lead with (draft):

> Product-minded frontend engineer. I build supply-chain and health platforms for web and mobile, including GS1 and NAFDAC traceability.

## Rules for Claude Code

- Read the repo first, then propose a plan. Wait for approval before large changes.
- Work on a new branch, in small commits, one phase at a time.
- Never invent metrics, dates, users, testimonials or project details. Write `TODO(owner)` and ask.
- Do not publish Sproxil screenshots, code or internal details unless the owner confirms permission.
- Do not deploy or push without being asked.

## What the audit found

| # | Finding | Evidence |
|---|---|---|
| 1 | Two project links look dead | carmpus.io and thefxfactor.com did not open in a browser; thefxfactor.com did not resolve in DNS. Recheck both. |
| 2 | Page body is empty without JavaScript | Fetching the HTML returns metadata only |
| 3 | Social image is an SVG | `og:image` and `twitter:image` point to `/logo.svg` |
| 4 | About 7 MB loaded | Visionwell image 1.8 MB, Malaria Data 1.4 MB, Fx-Factor 0.55 MB, planet assets about 2.4 MB, JS about 448 KB compressed |
| 5 | Sections can appear blank | Jumping to Projects and Contact on desktop showed empty areas 2-3 seconds later |
| 6 | 13 links have no text, aria-label or title | Includes the project GitHub and external-link icons |
| 7 | GitHub icons on project cards go to the profile | None opens a specific repo |
| 8 | Design closely resembles a common Three.js portfolio tutorial | Dark theme, violet line in hero, "Introduction / Experience / Projects" headings, 3D planet |
| 9 | No mobile project shown | React Native and Expo are claimed; Tour Mobile is live on both stores but missing |
| 10 | Claims that will not survive an interview | "Zero-latency market data"; "45% fewer bugs" and "98.9% stability" have no baseline or method |
| 11 | Malaria Data card is oversold | The public site is a landing page linking to a Power BI dashboard |

## Target structure

1. **Hero:** positioning line, location and remote availability, links to work, CV, GitHub and LinkedIn
2. **Three case studies:** Track & Trace, survey builder, Tour Mobile
3. **Other work:** short text list, working links only
4. **Experience:** concise, matching the CV and LinkedIn
5. **How I work:** testing, accessibility, and how AI output is used and verified
6. **Contact:** email, LinkedIn, GitHub
7. **Certifications:** one line

Case study template: problem, users, my role, constraints, one hard decision, trade-off, result, what I would change.

## Phases

### Phase 1: Quick repairs on the current site
- Remove or replace dead links
- Label every icon link; point GitHub icons to real repos or remove them
- Compress images to AVIF or WebP at display size, with lazy loading
- Remove the planet and any 3D code left unused
- Replace the social image with a 1200x630 PNG or JPG
- Correct or remove the claims in findings 10 and 11

### Phase 2: Rebuild
- Suggested: Next.js with static generation and TypeScript, since the site advertises Next.js. Confirm after reading the repo.
- New visual direction: typography-led and original, with no 3D scene and no tutorial headings. Show the owner two or three directions before building.
- Content must be visible without waiting for animation. Respect `prefers-reduced-motion`.
- One page per case study, each with its own metadata
- Canonical URL, sitemap, robots.txt and Person JSON-LD

### Phase 3: Proof
- Playwright smoke tests, axe accessibility checks and a link checker in CI
- README covering architecture decisions and trade-offs
- Later, as a separate repo: a small conditional-logic survey builder using invented data

## Done when

- [ ] Main content is present in the HTML with JavaScript disabled
- [ ] Home page transfers under 500 KB on first load
- [ ] Lighthouse mobile is 95+ in all four categories
- [ ] axe reports no serious or critical issues
- [ ] The whole site works by keyboard
- [ ] No broken links
- [ ] Social preview displays correctly
- [ ] Site, CV and LinkedIn dates match

## Owner must supply

- [ ] Correct employment dates. The site says Sproxil from Jan 2025; 31 Aug 2026 was also given as the start date at the current company.
- [ ] What Sproxil permits: names, screenshots, metrics
- [ ] How the 45% and 98.9% figures were measured, or approval to remove them
- [ ] Tour Mobile: store links, screenshots, own role, any numbers that can be shared
- [ ] Notes on Track & Trace: problem, hardest decision, result
- [ ] Status of Carmpus and Fx-Factor, plus any screenshots or recordings
- [ ] Updated CV PDF
