import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { fileURLToPath } from "node:url";

// CRA'dan kalan REACT_APP_* değişkenlerini derleme zamanında koda göm.
// Öncelik: .env.production.local > .env.local > .env.production > .env
for (const file of [".env.production.local", ".env.local", ".env.production", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    /* dosya yoksa atla */
  }
}
const define = Object.fromEntries(
  Object.entries(process.env)
    .filter(([key]) => key.startsWith("REACT_APP_"))
    .map(([key, value]) => [`process.env.${key}`, JSON.stringify(value)])
);
for (const key of ["REACT_APP_API_BASE", "REACT_APP_GA4_ID", "REACT_APP_ADS_PHONE_CONVERSION", "REACT_APP_META_PIXEL_ID"]) {
  define[`process.env.${key}`] ??= JSON.stringify("");
}

// Astro, bileşenlerdeki görsel importlarını nesneye çevirir; mevcut React kodu
// ise doğrudan URL bekliyor. src/ altındaki görsel importlarına ?url ekle.
function imageUrlImports() {
  const srcDir = fileURLToPath(new URL("./src/", import.meta.url));
  const pattern = /(from\s+["'])([^"'?]+\.(?:png|jpe?g|webp|avif|gif|svg))(["'])/gi;
  return {
    name: "ozpen-image-url-imports",
    enforce: "pre",
    transform(code, id) {
      if (!id.startsWith(srcDir) || !/\.(jsx?|tsx?)$/.test(id)) return null;
      if (!pattern.test(code)) return null;
      pattern.lastIndex = 0;
      return { code: code.replace(pattern, "$1$2?url$3"), map: null };
    },
  };
}

const SSR_BUNDLED_ALL = ["cookie", /^@mui\//, "react-bootstrap", /^@restart\//, "react-icons", "react-countup", "react-parallax", "react-owl-carousel", "react-youtube"];
// Yalnızca CJS yayınlanan paketler. Build'de Rolldown bunları paketleyebiliyor,
// ama `astro dev`de Vite paketlenen modülü ESM gibi çalıştırdığı için
// "exports is not defined" hatası veriyor; dev'de Node'a bırak.
const SSR_CJS_ONLY = ["react-countup", "react-parallax", "react-owl-carousel"];
const isDev = process.argv.includes("dev");
const SSR_BUNDLED = isDev
  ? SSR_BUNDLED_ALL.filter((dep) => !SSR_CJS_ONLY.includes(dep))
  : SSR_BUNDLED_ALL;

export default defineConfig({
  site: "https://ozpenpvc.com.tr",
  outDir: "./build",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react()],
  vite: {
    define,
    plugins: [imageUrlImports()],
    resolve: {
      alias: {
        "react-router-dom": fileURLToPath(new URL("./src/site/router.jsx", import.meta.url)),
      },
    },
    // MUI ve react-bootstrap CJS/ESM karışık; sunucu tarafında Vite ile paketlensin.
    ssr: { noExternal: SSR_BUNDLED },
    environments: {
      ssr: { resolve: { noExternal: SSR_BUNDLED } },
      prerender: { resolve: { noExternal: SSR_BUNDLED } },
    },
    server: {
      proxy: { "/php-backend": { target: "http://127.0.0.1:8080", changeOrigin: false } },
    },
  },
});
