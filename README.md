# Başkent Özpen PVC web sitesi

Astro ile üretilen statik site. Sayfalar derleme sırasında HTML olarak üretilir; formlar, menü ve ölçüm tercihleri gibi etkileşimli bölümler React ile tarayıcıda canlanır.

## Komutlar

Projeyi Node.js 24 ile açın ve bağımlılıkları `npm ci` ile kurun.

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusu (http://localhost:4321). `/php-backend` istekleri 127.0.0.1:8080'e yönlenir. |
| `npm run build` | Siteyi `build/` klasörüne üretir. Bu klasörün içeriği Apache sunucusuna yüklenir. |
| `npm run preview` | Üretilen `build/` klasörünü yerelde sunar. |
| `npm test` | Vitest testleri. |

## Yapı

- `src/site/routes.js`: Tüm sayfa adresleri, başlıklar, açıklamalar, breadcrumb ve işletme bilgileri (NAP). Sitemap de buradan üretilir.
- `src/site/schema.js`: JSON-LD yapısal veri (işletme, sayfa, breadcrumb, ürün).
- `src/layouts/Layout.astro`: Ortak `<head>`, header, footer, WhatsApp düğmesi.
- `src/pages/`: Her adres için bir `.astro` dosyası; mevcut React sayfa bileşenini render eder.
- `src/site/router.jsx`: `react-router-dom` yerine geçen küçük uyum katmanı (linkler tam sayfa geçişi yapar).
- `public/.htaccess`: https/www yönlendirmeleri, uzantısız adresler ve 404 sayfası.

Yeni sayfa eklerken: `routes.js`'e kaydı ekleyin, `src/pages/` altına `.astro` dosyasını oluşturun. `npm test` başlık/açıklama uzunluklarını ve sayfa dosyasının varlığını denetler.

Teklif API’si ve veritabanı kurulumu için [PHP kurulum rehberine](./php-backend/LEADS.md) bakın.

## Lisans

[MIT](./LICENSE)
