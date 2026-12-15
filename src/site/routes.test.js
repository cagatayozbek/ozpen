import fs from "node:fs";
import path from "node:path";
import { routes } from "./routes";

const pagesDir = path.resolve(__dirname, "../pages");
const pageFile = (p) => path.join(pagesDir, p === "/" ? "index.astro" : `${p.slice(1)}.astro`);

test.each(routes.map((r) => [r.path, r]))("%s has an Astro page and valid metadata", (p, route) => {
  expect(fs.existsSync(pageFile(p))).toBe(true);
  if (route.noindex) return;
  expect(route.title.length).toBeGreaterThanOrEqual(40);
  expect(route.title.length).toBeLessThanOrEqual(60);
  expect(route.description.length).toBeGreaterThanOrEqual(120);
  expect(route.description.length).toBeLessThanOrEqual(160);
  expect(route.description).not.toMatch(/en büyük|lider/i);
});

test("indexable titles and descriptions are unique", () => {
  const indexable = routes.filter((r) => !r.noindex && !r.canonical);
  expect(new Set(indexable.map((r) => r.title)).size).toBe(indexable.length);
  expect(new Set(indexable.map((r) => r.description)).size).toBe(indexable.length);
});
