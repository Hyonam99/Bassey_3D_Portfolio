# Bassey Hyonam Victor — portfolio

Personal portfolio of a frontend engineer based in Lagos, Nigeria.
Live at <https://www.hyonam-portfolio.com.ng/>.

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS
- Framer Motion for section reveals
- three.js via `@react-three/fiber` and `drei` for the Earth and starfield in the Contact section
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
- **Social preview**: `public/og-image.png` (1200×630).
- **Canonical host** is `www.hyonam-portfolio.com.ng`; the bare domain redirects to it.

## Credits

3D model: "[Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70)"
by [cmzw](https://sketchfab.com/cmzw), licensed under
[CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
