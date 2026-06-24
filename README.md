# ozpen

> Corporate marketing website for **Özpen PVC**, a PVC window & door manufacturer — a fast, animated, SEO-optimized single-page React site. **Live:** [ozpenpvc.com.tr](https://ozpenpvc.com.tr)

A production company website with product galleries, animated stats, an embedded location map, and contact section — built as a real client deliverable.

## Features

- **Responsive single-page site** with smooth section navigation
- **Product gallery** / carousel of PVC product photos
- **Animated UI** — scroll-triggered reveals (`framer-motion`, intersection observer), animated counters (`react-countup`), parallax sections
- **Embedded Google Maps** location (`@vis.gl/react-google-maps`)
- **SEO** via `react-helmet-async` (meta tags, social previews)
- **Contact section** and embedded media (YouTube)

## Tech stack

- **React** (Create React App)
- **MUI** + **React-Bootstrap** for UI
- **framer-motion**, `react-parallax`, `react-countup`, `react-owl-carousel` for motion
- `@vis.gl/react-google-maps`, `react-helmet-async`
- Deployed at **ozpenpvc.com.tr** (GitHub Pages build also available)

## Getting started

```bash
git clone https://github.com/cagatayozbek/ozpen.git
cd ozpen
npm install
npm start        # http://localhost:3000
npm run build    # production build
```

## License

[MIT](./LICENSE)
