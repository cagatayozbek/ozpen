# Ozpen project guidance

The site uses Astro for static pages and React for interactive components. The PHP backend provides lead and reference APIs and an admin panel.

## Project structure

- `src/pages/` contains Astro page entry points.
- `src/site/routes.js` holds page metadata and sitemap entries.
- `src/layouts/Layout.astro` supplies the shared page layout and metadata.
- `src/component/` contains React components and their styles.
- `src/site/router.jsx` provides the navigation adapter used by the Astro build.
- `php-backend/` contains the PHP APIs, admin panel and database migration.

## Commands

- `npm run dev` starts the Astro development server.
- `npm test` runs the Vitest suite.
- `npm run build` generates the static site in `build/`.

See `php-backend/LEADS.md` for local backend setup and integration tests. Keep production credentials in the server's `php-backend/config.php` and local environment files out of version control.
