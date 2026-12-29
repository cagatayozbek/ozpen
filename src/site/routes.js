// Sitenin tek adres ve metadata kaynağı: sayfa başlıkları, açıklamalar,
// breadcrumb ve sitemap buradan üretilir.

export const SITE_URL = "https://ozpenpvc.com.tr";
export const QUOTE_PATH = "/perakende#teklif-formu";

export const BUSINESS = {
  name: "Başkent Özpen PVC | Winsa",
  shortName: "Başkent Özpen PVC",
  phone: "+903123955603",
  phoneDisplay: "0312 395 56 03",
  whatsapp: "+905439035617",
  streetAddress: "İVOKSAN, İvedik OSB, 1332. Sk. No:84-86",
  locality: "Yenimahalle",
  region: "Ankara",
  postalCode: "06374",
  // TODO: GBP iğnesinin koordinatıyla değiştirilecek.
  geo: { latitude: 39.977539853831935, longitude: 32.74253822149987 },
  // Google ve paylaşım önizlemeleri tabeladaki çatılı logoyu kullanır;
  // header'daki düz ÖZPEN yazısı bilinçli olarak farklıdır.
  logo: `${SITE_URL}/ozpen-logo-cati.png`,
  shareImage: `${SITE_URL}/ozpen-paylasim.png`,
  sameAs: ["https://www.instagram.com/baskentozpen_winsa/"],
  foundingDate: "2000",
  // Hafta içi; cumartesi ve pazar kapalı. Değişirse public/llms.txt de güncellenmeli.
  weekdayHours: { opens: "08:15", closes: "18:30" },
};

const P = "Ürünler";
const pencere = ["Pencere ve Kapı Sistemleri", "/urunler/pencere-ve-kapi-sistemleri"];
const surme = ["Sürme Sistemleri", "/urunler/surme-sistemleri"];
const panjur = ["Panjur ve Kepenk Sistemleri", "/urunler/panjur-ve-kepenk-sistemleri"];
const balkon = ["Cam Balkon Sistemleri", "/urunler/cam-balkon-sistemleri"];
const urunler = [P, "/urunler"];

const product = (path, name, parent, title, description) => ({
  path,
  title,
  description,
  crumbs: [urunler, parent, [name, path]],
  product: {
    name: `Winsa ${name}`,
    category: parent[0],
    service: parent === panjur ? null : parent === balkon ? "Cam Balkon" : "PVC Pencere",
  },
});

export const routes = [
  {
    path: "/",
    title: "Ankara PVC Pencere, Kapı ve Cam Balkon | Başkent Özpen PVC",
    description:
      "Ankara İvedik'te Winsa bayisi Başkent Özpen PVC: PVC pencere, kapı, cam balkon, sürme ve panjur sistemlerinde üretim, montaj ve yerinde ölçü ile teklif.",
    priority: 1.0,
  },
  {
    path: "/ankara-pvc-pencere",
    title: "Ankara PVC Pencere Değişimi ve Teklif | Başkent Özpen PVC",
    description:
      "Ankara'da PVC pencere ve kapı yenileme: profil serisi, cam seçimi, açılım ve montaj kapsamı. Yaklaşık ölçünüzü gönderin, kesin fiyat için yerinde ölçü alalım.",
    crumbs: [["PVC Pencere", "/ankara-pvc-pencere"]],
    priority: 0.9,
  },
  {
    path: "/ankara-cam-balkon",
    title: "Ankara Cam Balkon: Katlanır ve Sürme | Başkent Özpen PVC",
    description:
      "Ankara'da katlanır ve sürme cam balkon sistemleri. Balkon ölçüsü, cam tipi ve sistem seçimine göre teklif; fotoğrafla başlayıp yerinde ölçüyle netleştiriyoruz.",
    crumbs: [["Cam Balkon", "/ankara-cam-balkon"]],
    priority: 0.9,
  },
  {
    path: "/perakende",
    title: "Ev ve Daire İçin PVC Pencere, Kapı, Cam Balkon | Özpen",
    description:
      "Evinizin pencere, kapı ve cam balkon ihtiyacı için Ankara'da keşif ve teklif. Profil, cam ve montaj seçeneklerini WhatsApp ya da telefonla konuşalım.",
    crumbs: [["Ev ve Daire", "/perakende"]],
    priority: 0.9,
  },
  {
    path: "/kurumsal",
    title: "Hakkımızda: 2000'den Beri Ankara'da | Başkent Özpen PVC",
    description:
      "Başkent Özpen PVC, 2000'den beri Ankara İvedik OSB'de Winsa profilleriyle PVC pencere, kapı ve cam balkon üretiyor ve monte ediyor. Bizi yakından tanıyın.",
    crumbs: [["Kurumsal", "/kurumsal"]],
    priority: 0.7,
  },
  {
    path: "/referanslar",
    title: "Referanslar ve Projeler | Başkent Özpen PVC Ankara",
    description:
      "Başkent Özpen PVC'nin çalıştığı inşaat firmaları ve projeler: Salihoğulları İnşaat, YDA, Özoğuz İnşaat, MK Çetin Yapı, Gintek ve diğer kurumsal referanslarımız.",
    crumbs: [["Referanslar", "/referanslar"]],
    priority: 0.7,
  },
  {
    path: "/iletisim",
    title: "İletişim ve Adres: İvedik OSB, Ankara | Başkent Özpen PVC",
    description:
      "Başkent Özpen PVC iletişim: 0312 395 56 03, WhatsApp ve İVOKSAN İvedik OSB 1332. Sk. No:84-86 Yenimahalle/Ankara adresi. Yol tarifi ve çalışma saatleri.",
    crumbs: [["İletişim", "/iletisim"]],
    priority: 0.8,
  },
  {
    path: "/gizlilik",
    title: "Talep ve Ölçüm Bilgileri | Başkent Özpen PVC",
    description:
      "Başkent Özpen PVC teklif formunda hangi bilgilerin neden alındığı, nasıl saklandığı ve site ölçüm tercihlerinizi nasıl değiştirebileceğiniz hakkında bilgi.",
    crumbs: [["Gizlilik", "/gizlilik"]],
    priority: 0.3,
  },
  {
    path: "/tesekkurler",
    title: "WhatsApp ile Teklif | Başkent Özpen PVC",
    description: "Teklif talebinizi iletmek için WhatsApp üzerinden mesaj gönderin.",
    noindex: true,
  },
  {
    path: "/urunler",
    title: "Winsa PVC Ürünleri ve Sistemleri | Başkent Özpen PVC",
    description:
      "Winsa pencere ve kapı, sürme, cam balkon, panjur ve kepenk ile donanım sistemleri. Ankara'da Başkent Özpen PVC üretimi ve montajıyla tüm ürün grupları.",
    crumbs: [urunler],
    priority: 0.9,
  },
  {
    path: pencere[1],
    title: "Winsa PVC Pencere ve Kapı Sistemleri | Başkent Özpen PVC",
    description:
      "Winsa Dorado 76, Revotech Gold, Revotech ve Safir 76 pencere ve kapı serilerini karşılaştırın; profil genişliği, yalıtım ve renk seçeneklerini inceleyin.",
    crumbs: [urunler, pencere],
    priority: 0.9,
  },
  product(pencere[1] + "/dorado-76", "Dorado 76", pencere,
    "Winsa Dorado 76 PVC Pencere Serisi | Başkent Özpen PVC",
    "Winsa Dorado 76 pencere ve kapı serisinin teknik özellikleri, ısı ve ses yalıtımı ile renk seçenekleri. Ankara'da üretim ve montaj için teklif isteyin."),
  product(pencere[1] + "/revotech-gold", "Revotech Gold", pencere,
    "Winsa Revotech Gold PVC Pencere | Başkent Özpen PVC",
    "Winsa Revotech Gold pencere ve kapı serisi: teknik veriler, yalıtım değerleri ve renk seçenekleri. Ankara'da ölçü, üretim ve montaj için bize ulaşın."),
  product(pencere[1] + "/revotech", "Revotech", pencere,
    "Winsa Revotech PVC Pencere (84 mm) | Başkent Özpen PVC",
    "Winsa Revotech serisi 84 mm profil genişliği ve 7 odacıklı yapısıyla yüksek yalıtım sağlar. Teknik özellikler, renkler ve Ankara'da montaj için teklif."),
  product(pencere[1] + "/safir-76", "Safir 76", pencere,
    "Winsa Safir 76 PVC Pencere Serisi | Başkent Özpen PVC",
    "Winsa Safir 76 pencere ve kapı serisinin teknik özellikleri ve renk seçenekleri. Ekonomik bir PVC pencere arayanlar için Ankara'da ölçü ve montaj teklifi."),
  {
    path: surme[1],
    title: "Winsa Sürme Sistemleri: HS 76, Lotus | Başkent Özpen PVC",
    description:
      "Winsa Comfort Slide Plus, Comfort Slide, Panorama HS 76 ve Lotus sürme sistemleri. Geniş açıklıklar için kayar kapı ve pencere çözümleri, Ankara'da montaj.",
    crumbs: [urunler, surme],
    priority: 0.9,
  },
  product(surme[1] + "/comfort-slide-plus", "Comfort Slide Plus", surme,
    "Winsa Comfort Slide Plus Sürme Sistem | Başkent Özpen PVC",
    "Winsa Comfort Slide Plus sürme sisteminin teknik özellikleri, yalıtım ve kullanım avantajları ile renk seçenekleri. Ankara'da ölçü ve montaj için teklif alın."),
  product(surme[1] + "/comfort-slide", "Comfort Slide", surme,
    "Winsa Comfort Slide Sürme Sistem | Başkent Özpen PVC",
    "Winsa Comfort Slide sürme pencere ve kapı sistemi: teknik veriler, açılım şekli ve renk seçenekleri. Ankara'da Başkent Özpen PVC ile ölçü ve montaj."),
  product(surme[1] + "/panorama-hs-76", "Panorama HS 76", surme,
    "Winsa Panorama HS 76 Kaldır-Sür Sistem | Başkent Özpen PVC",
    "Winsa Panorama HS 76 kaldır-sür (Hebe-Schiebe) sistemiyle geniş açıklıklarda kesintisiz manzara. Teknik özellikler ve Ankara'da montaj için teklif."),
  product(surme[1] + "/lotus", "Lotus", surme,
    "Winsa Lotus Sürme Pencere Sistemi | Başkent Özpen PVC",
    "Winsa Lotus sürme pencere ve kapı sisteminin teknik özellikleri ve renk seçenekleri. Ankara'da yerinde ölçü, üretim ve montaj için Başkent Özpen PVC."),
  {
    path: panjur[1],
    title: "Winsa Panjur ve Kepenk Sistemleri | Başkent Özpen PVC",
    description:
      "Winsa Winstor panjur ve Winkepenk kepenk sistemleri: motorlu ve manuel seçenekler, yalıtım ve güvenlik. Ankara'da ölçü, üretim ve montaj için teklif alın.",
    crumbs: [urunler, panjur],
    priority: 0.9,
  },
  product(panjur[1] + "/winstor", "Winstor", panjur,
    "Winsa Winstor Panjur Sistemi | Başkent Özpen PVC Ankara",
    "Winsa Winstor panjur sisteminin teknik özellikleri, ısı ve ses yalıtımına katkısı ile motorlu ve manuel kullanım seçenekleri. Ankara'da montaj için teklif."),
  product(panjur[1] + "/winkepenk", "Winkepenk", panjur,
    "Winsa Winkepenk Kepenk Sistemi | Başkent Özpen PVC Ankara",
    "Winsa Winkepenk kepenk sistemi: teknik özellikler, güvenlik ve kullanım seçenekleri. Dükkân ve konutlar için Ankara'da ölçü, üretim ve montaj teklifi."),
  {
    path: "/urunler/donanim-sistemleri",
    title: "Winsa Pencere Donanım ve Açılım Sistemleri | Özpen PVC",
    description:
      "Winsa pencere ve kapı donanım sistemleri ile açılım seçenekleri: çift açılım, vasistas, kilit ve menteşe çözümleri. Ankara'da doğru donanımı birlikte seçelim.",
    crumbs: [urunler, ["Donanım Sistemleri", "/urunler/donanim-sistemleri"]],
    priority: 0.7,
  },
  {
    path: balkon[1],
    title: "Winsa Cam Balkon Sistemleri: Katlanır, Sürme | Özpen PVC",
    description:
      "Winsa katlanır ve sürme cam balkon, ısıcamlı sistemler ve küpeşte: Vela, Vela Gold, Veranda, Camekan, Teras. Ankara'da ölçü, üretim ve montaj için teklif.",
    crumbs: [urunler, balkon],
    priority: 0.9,
  },
  product(balkon[1] + "/vela", "Vela", balkon,
    "Winsa Vela Katlanır Cam Balkon | Başkent Özpen PVC",
    "Winsa Vela cam balkon sisteminin teknik özellikleri, panel ve cam seçenekleri. Balkonunuzu dört mevsim kullanmak için Ankara'da ölçü ve montaj teklifi alın."),
  product(balkon[1] + "/vela-gold", "Vela Gold", balkon,
    "Winsa Vela Gold Cam Balkon Sistemi | Başkent Özpen PVC",
    "Winsa Vela Gold cam balkon sistemi: teknik özellikler, panel yapısı ve cam seçenekleri. Ankara'da balkon ölçüsüne göre üretim ve montaj için teklif isteyin."),
  product(balkon[1] + "/veranda", "Veranda", balkon,
    "Winsa Veranda Cam Balkon ve Kış Bahçesi | Özpen PVC",
    "Winsa Veranda cam balkon sistemiyle teras ve bahçeleri her mevsim kullanılabilir alana dönüştürün. Teknik özellikler ve Ankara'da montaj için teklif."),
  product(balkon[1] + "/camekan", "Camekan", balkon,
    "Winsa Camekan Sürme Cam Balkon | Başkent Özpen PVC",
    "Winsa Camekan sürme cam sistemi: balkon ve vitrinler için teknik özellikler, panel ve cam seçenekleri. Ankara'da ölçü, üretim ve montaj için teklif alın."),
  product(balkon[1] + "/camekan-konfor", "Camekan Konfor", balkon,
    "Winsa Camekan Konfor Isıcamlı Sürme | Başkent Özpen PVC",
    "Winsa Camekan Konfor ısıcamlı sürme cam balkon sistemi: teknik özellikler ve yalıtım avantajları. Ankara'da yerinde ölçü ve montaj için teklif isteyin."),
  product(balkon[1] + "/teras", "Teras", balkon,
    "Winsa Teras Cam Balkon Sistemi | Başkent Özpen PVC",
    "Winsa Teras cam balkon sistemiyle açık alanlarınızı kapatın. Teknik özellikler, panel ve cam seçenekleri; Ankara'da ölçü, üretim ve montaj için teklif."),
  product(balkon[1] + "/teras-konfor", "Teras Konfor", balkon,
    "Winsa Teras Konfor Isıcamlı Cam Balkon | Özpen PVC",
    "Winsa Teras Konfor ısıcamlı cam balkon sistemiyle kış bahçesi konforu. Teknik özellikler ve yalıtım değerleri; Ankara'da ölçü ve montaj için teklif alın."),
  product(balkon[1] + "/teras-kuartet", "Teras Kuartet", balkon,
    "Winsa Teras Kuartet Cam Balkon | Başkent Özpen PVC",
    "Winsa Teras Kuartet cam balkon sisteminin teknik özellikleri, panel ve cam seçenekleri. Ankara'da balkon ölçüsüne göre üretim ve montaj için teklif isteyin."),
  product(balkon[1] + "/hareketli-kupeste-sistemleri", "Giyotin Hareketli Küpeşte", balkon,
    "Winsa Giyotin Hareketli Küpeşte Sistemi | Özpen PVC",
    "Winsa giyotin hareketli küpeşte sistemi: dikey açılan cam paneller, teknik özellikler ve kullanım alanları. Ankara'da ölçü ve montaj için teklif alın."),
  product(balkon[1] + "/dis-mekan-perde-sistemleri", "Dış Mekan Perde", balkon,
    "Winsa Dış Mekan Perde Sistemleri | Başkent Özpen PVC",
    "Winsa dış mekan perde sistemleriyle balkon ve terasta güneş ve rüzgâr kontrolü. Teknik özellikler ve Ankara'da ölçü, üretim ve montaj için teklif alın."),
];

export const routeByPath = Object.fromEntries(routes.map((r) => [r.path, r]));

export const NOT_FOUND = {
  path: "/404",
  title: "Sayfa Bulunamadı | Başkent Özpen PVC",
  description: "Aradığınız sayfa bulunamadı. Ürünlerimize ya da iletişim sayfamıza göz atabilirsiniz.",
  noindex: true,
};
