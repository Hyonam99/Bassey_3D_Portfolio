# Bassey Hyonam Victor: portfolio

Personal portfolio of a frontend engineer based in Lagos, Nigeria.
Live at <https://www.hyonam-portfolio.com.ng/>.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS, with colours as CSS variables for light and dark mode
- Framer Motion for the certificate panels
- three.js via `@react-three/fiber` and `drei` for the Earth in the Contact section
- Hosted on Vercel

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
npm run lint
```

## Notes

- **Content** lives in `src/constants/mocked-data.ts`. `index.html` also has a plain-HTML
  summary inside `#root` for crawlers, link previews and visitors without JavaScript;
  React replaces it on load. Update both when experience or projects change.
- **3D scene**: `src/components/canvas/LazyCanvas.tsx` loads three.js in its own chunk, only
  when the Contact section nears the viewport, so the first load stays small. The scene
  stops rotating when the visitor prefers reduced motion.
- **Images** are WebP, sized for how they are displayed (project screenshots 720px wide).
- **Social preview**: `public/og-image.png` (1200×630), in the same type and colours as the site.
- **Canonical host** is `www.hyonam-portfolio.com.ng`; the bare domain redirects to it.

## Design

Editorial and typography-led: EB Garamond for headings, Geist for text, an off-white
page (near-black in dark mode, following the visitor's system setting) and one violet
accent used sparingly, for project numbers, link hovers and focus rings. Tokens live in
`src/index.css` and `tailwind.config.js`. Buttons are pills; images and panels have 4px
corners. Content shows at once: there are no scroll-triggered reveals.

Sections: hero, selected work (three case studies), more projects, experience, how I
work (with tools), certifications, contact. Anchor ids (`#projects`, `#work`, `#about`,
`#certifications`, `#contact`) are kept from the earlier design so old links still work.

## Architecture decisions and trade-offs

**Stay on Vite + React for now.** The site is a single page with no data fetching,
so a static Vite build already gives it fast hosting on Vercel. A move to Next.js
static generation is planned for when each case study gets its own page and
metadata; until then it would add a framework without changing what visitors see.

**Content is HTML first.** `index.html` carries a plain-HTML summary of the hero,
work and experience inside `#root`. Crawlers, link previews and visitors without
JavaScript get real content; React replaces it on load. The cost is keeping two
copies of the copy in step (see Notes).

**The first screen loads on its own.** `App.tsx` renders the navbar and hero straight
away and lazy-loads everything else from `components/BelowFold.tsx`.
Links such as `/#certifications` still work: the scroll retries until the section
has loaded. Trade-off: on a slow connection, the lower sections can appear a
moment after the hero.

**three.js only when it's needed.** The Earth is the largest code on the site (about
260 KB gzipped), so it loads in its own chunk when the Contact
section comes within 400px of the screen. Visitors who never scroll that far never
download them. Visitors who prefer reduced motion see a still scene.

**Fonts are self-hosted.** EB Garamond and Geist (variable, Latin only) are served
from `public/fonts` with `font-display: swap` and preloaded. Loading fonts from Google
Fonts blocked the first paint for about a second on mobile.

**Images are sized for their slot.** Project screenshots are WebP at 720px wide with
`loading="lazy"` and explicit width and height, so they don't shift the layout.
Certificates sit in a fixed-height frame with `object-contain`, so portrait and
landscape images take the same space.

**Accessibility is built in, not bolted on.** Every icon link has a label, the menu and
certificate rows are buttons, there is a skip link, and every colour pair meets WCAG AA
contrast in both light and dark mode (body text 16.5:1, muted text 6.4:1, accent 6.9:1).

**No numbers without a source.** Metrics appear on the site and CV only when the owner
can explain how they were measured.

### Measured

Lighthouse 13.9 (mobile, simulated throttling), 24 Dec 2026:

| Build | Performance | Accessibility | Best practices | SEO | First load |
|---|---|---|---|---|---|
| Live, before self-hosted fonts and split | 84 | 96 | 100 | 100 | 283 KB |
| Local build, after self-hosted fonts and split | 95 | 100 | 100 | 100 | 301 KB |
| Local build, editorial redesign (light and dark) | 98 | 100 | 100 | 100 | 414 KB |

The last two rows were measured locally, without Vercel's network or compression, so live
figures will differ. Re-run on the live site after each deploy:

```sh
npx lighthouse https://www.hyonam-portfolio.com.ng/ --view
```

## Credits

3D model: "[Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70)"
by [cmzw](https://sketchfab.com/cmzw), licensed under
[CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).

Fonts: [EB Garamond](https://fonts.google.com/specimen/EB+Garamond) and
[Geist](https://fonts.google.com/specimen/Geist), SIL Open Font License 1.1.
