// Sayfa metadata'sı artık derleme zamanında src/site/routes.js ve
// src/layouts/Layout.astro tarafından üretiliyor. Bu bileşen, sayfalardaki
// mevcut <SEO /> çağrıları bozulmasın diye boş bırakıldı.
export default function SEO() {
  return null;
}
