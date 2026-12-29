import { BUSINESS, SITE_URL } from "./routes";

const businessId = `${SITE_URL}/#isletme`;

export function businessSchema() {
  return {
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    url: `${SITE_URL}/`,
    logo: BUSINESS.logo,
    image: BUSINESS.shareImage,
    telephone: BUSINESS.phone,
    foundingDate: BUSINESS.foundingDate,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: "TR",
    },
    geo: { "@type": "GeoCoordinates", ...BUSINESS.geo },
    areaServed: { "@type": "City", name: "Ankara" },
    contactPoint: [
      { "@type": "ContactPoint", telephone: BUSINESS.phone, contactType: "customer service", availableLanguage: "tr" },
      { "@type": "ContactPoint", telephone: BUSINESS.whatsapp, contactType: "sales", availableLanguage: "tr", description: "WhatsApp" },
    ],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], ...BUSINESS.weekdayHours },
    ],
    brand: { "@type": "Brand", name: "Winsa" },
    sameAs: BUSINESS.sameAs,
    description:
      "Ankara İvedik OSB'de Winsa profilleriyle PVC pencere, kapı, cam balkon, sürme ve panjur sistemleri üretimi ve montajı.",
  };
}

/** Sayfaya özel JSON-LD @graph'ı. */
export function pageSchema(route) {
  const url = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
  const graph = [businessSchema()];

  graph.push({
    "@type": "WebPage",
    "@id": `${url}#sayfa`,
    url,
    name: route.title,
    description: route.description,
    inLanguage: "tr-TR",
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: BUSINESS.shortName },
    about: { "@id": businessId },
  });

  if (route.crumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [["Ana sayfa", "/"], ...route.crumbs].map(([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: `${SITE_URL}${path}`,
      })),
    });
  }

  // Product değil Service: Google, Product için fiyat (offers) ya da sitede
  // toplanmış yorum/puan ister. Fiyat ölçüye göre verildiği için ikisi de yok.
  if (route.product) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#urun`,
      name: route.product.name,
      serviceType: route.product.category,
      brand: { "@type": "Brand", name: "Winsa" },
      provider: { "@id": businessId },
      areaServed: { "@type": "City", name: "Ankara" },
      description: route.description,
      url,
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
