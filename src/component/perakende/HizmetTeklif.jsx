import React from "react";
import { Link } from "react-router-dom";
import { Box, Button, Container, Grid2 as Grid, Typography } from "@mui/material";
import { Phone } from "@mui/icons-material";
import TeklifFormu from "./TeklifFormu";
import tesis from "../../assets/ozpen-on.jpeg";
import balkon from "../urunler/sistemler/detay/assets/vela-bg.jpg";
import pencere from "../urunler/sistemler/detay/assets/dorado-bg.jpg";
import isKamyon from "./assets/is-pvc-kamyon.webp";
import isTeslimat from "./assets/is-pvc-teslimat.webp";
import isBeyaz from "./assets/is-pvc-beyaz.webp";
import isAntrasit from "./assets/is-pvc-antrasit.webp";
import isApartman from "./assets/is-pvc-apartman.webp";
import isBalkonSiyah from "./assets/is-balkon-siyah.webp";
import isBalkonKose from "./assets/is-balkon-kose.webp";
import isBalkonManzara from "./assets/is-balkon-manzara.webp";

const services = {
  pvc: {
    service: "PVC Pencere",
    title: "Ankara’da PVC Pencere Yenileme",
    description: "Ankara’da Winsa bayisiyiz. Winsa profilli PVC pencere ve kapıyı ölçünüze göre üretip takıyoruz. Ücretsiz keşif için bizi arayın ya da WhatsApp’tan yazın.",
    image: tesis,
    imageAlt: "Başkent Özpen PVC’nin Ankara İvedik’teki binası",
    imageCaption: "Başkent Özpen PVC / İvedik, Ankara",
    catalog: "/urunler/pencere-ve-kapi-sistemleri",
    catalogLabel: "Pencere ve kapı modelleri",
    others: [["/ankara-cam-balkon", "Cam balkon"]],
    selectionTitle: "Pencere değiştirirken",
    details: [
      ["Profil ve cam", "Winsa’nın Dorado 76, Revotech Gold, Revotech ve Safir 76 serileri var. Seçtiğiniz seri ve cam, fiyatı da yalıtımı da etkiler."],
      ["Açılım şekli", "Hangi kanadın açılacağına, açılım yönüne ve havalandırma ihtiyacınıza ölçü sırasında karar verilir."],
      ["Söküm ve montaj", "Eski pencerelerinizi söküyor, yenilerini takıyoruz. Duvarda tamirat gerekiyorsa bunu iş başlamadan konuşuruz."],
      ["Keşif ve montaj bölgeleri", "Etimesgut, Eryaman, Sincan, Batıkent, Yenimahalle, Pursaklar ve Gölbaşı dahil Ankara’da keşfe geliyoruz."],
    ],
    price: "Keşif ücretsiz. Pencerelerinizi yerinde ölçüp fiyat teklifi veriyoruz. Fiyat; pencere sayısına ve ölçüsüne, seçtiğiniz Winsa serisine, cama ve açılan kanat sayısına göre değişir.",
    formIntro: "Ücretsiz keşif için ilçenizi ve kaç pencerenin değişeceğini yazın. Dilerseniz WhatsApp’ta mevcut pencerelerin fotoğrafını da ekleyin.",
    wideJob: [isKamyon, "PVC pencere yüklü Başkent Özpen kamyonu şantiyede"],
    jobs: [
      [isBeyaz, "Beyaz PVC pencere takılan dört katlı apartman"],
      [isAntrasit, "Koyu renk PVC pencere ve balkon kapısı takılan apartman"],
      [isApartman, "Kırmızı cepheli apartmanda yeni takılmış PVC pencereler"],
      [isTeslimat, "Özpen kamyonetinde montaja hazır PVC pencereler"],
    ],
    jobRatio: "4 / 5",
  },
  balkon: {
    service: "Cam Balkon",
    title: "Ankara Cam Balkon",
    description: "Ankara’da Winsa bayisiyiz. Katlanır ve sürgülü cam balkon yapıyoruz. Ücretsiz keşif için arayın; tahmini fiyat için balkonunuzun ölçüsünü ve fotoğrafını WhatsApp’tan gönderin.",
    image: balkon,
    imageAlt: "Vela cam balkon sistemi",
    imageCaption: "Vela / Ürün tanıtım görseli",
    catalog: "/urunler/cam-balkon-sistemleri",
    catalogLabel: "Cam balkon modelleri",
    others: [["/ankara-pvc-pencere", "PVC pencere"]],
    selectionTitle: "Katlanır mı, sürme mi?",
    details: [
      ["Katlanır", "Paneller bir kenarda katlanarak toplanır. Balkonunuzda panellerin toplanacağı alanın uygun olması gerekir."],
      ["Sürme (sürgülü)", "Paneller ray üzerinde yana kayar. Açık kalacak bölüm, ray ve panel düzenine göre değişir."],
      ["Cam seçimi", "Sisteme göre tek cam ya da çift cam (ısıcam) kullanılır. Balkonu kışın da kullanacaksanız bunu baştan söyleyin, camı ona göre seçelim."],
      ["Keşif ve montaj bölgeleri", "Etimesgut, Eryaman, Sincan, Batıkent, Yenimahalle, Pursaklar ve Gölbaşı dahil Ankara’da keşfe geliyoruz."],
    ],
    price: "Cam balkonun m² fiyatı; sisteme, cama ve balkonun şekline göre değişir. Yaklaşık genişliği ve yüksekliği yazarsanız tahmini fiyat veririz. Kesin fiyat için ücretsiz keşifte yerinde ölçü alıyoruz.",
    formIntro: "Ücretsiz keşif için ilçenizi ve balkonunuzun yaklaşık ölçülerini yazın. Fotoğrafınızı WhatsApp’ta mesaja ekleyebilirsiniz.",
    jobs: [
      [isBalkonSiyah, "Siyah profilli cam balkonun içeriden görünümü"],
      [isBalkonKose, "Köşe balkona takılan cam balkon"],
      [isBalkonManzara, "Dağ manzaralı balkonda cam balkon panelleri"],
    ],
    jobRatio: "3 / 4",
  },
};

// /perakende sayfası bu içeriği kullanır.
services.ev = {
  service: "Ev ve Daire",
  formService: "",
  title: "Ev ve Daire İçin Pencere, Kapı ve Cam Balkon",
  description: "Evinizin pencere, kapı ve cam balkon ihtiyacı için ölçüye göre üretim ve montaj yapıyoruz. Bizi arayabilir ya da WhatsApp’tan fotoğraf gönderebilirsiniz.",
  image: pencere,
  imageAlt: "Dorado PVC pencere sistemi",
  imageCaption: "Dorado / Ürün tanıtım görseli",
  catalog: "/urunler",
  catalogLabel: "Tüm ürünler",
  others: [["/ankara-pvc-pencere", "PVC pencere"], ["/ankara-cam-balkon", "Cam balkon"]],
  selectionTitle: "Ne yaptırmak istiyorsunuz?",
  details: [
    ["PVC pencere ve kapı", "Eski pencere ve kapıların sökülüp yerine ölçüye göre yenilerinin takılması. Profil serisi ve cam seçimini birlikte yaparız.", "/ankara-pvc-pencere"],
    ["Cam balkon", "Katlanır veya sürme sistemle balkonun kapatılması. Balkonun ölçüsü ve kullanımına göre model önerilir.", "/ankara-cam-balkon"],
    ["Birden fazla iş", "Pencere ve cam balkonu birlikte yaptıracaksanız keşifte hepsine bakılır, tek teklif hazırlanır."],
  ],
  price: "Fiyat; ölçüye, seçilen sisteme, cama ve montaj kapsamına göre değişir. Neler yapılacağını ve yaklaşık ölçüleri yazmanız ilk görüşme için yeterli. Kesin ölçü yerinde alınır.",
  formIntro: "İlçenizi ve ihtiyacınızı yazın. Ücretsiz keşif için sizi arayalım.",
};

const actionStyle = {
  minHeight: 46, borderRadius: 0.5, textTransform: "none", boxShadow: "none", px: 3,
};

export default function HizmetTeklif({ type }) {
  const content = services[type];
  return (
    <Box component="main" sx={{ color: "#262626" }}>
      <Container maxWidth="lg">
        <Box sx={{ pt: { xs: 3, md: 6 }, pb: { xs: 4, md: 6 } }}>
          <Typography sx={{ fontSize: 14, color: "#777", mb: 3 }}>
            <Link to="/" style={{ color: "inherit" }}>Ana sayfa</Link> / {content.service}
          </Typography>
          <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography component="h1" sx={{ fontSize: { xs: 32, md: 44 }, lineHeight: 1.15, fontWeight: 700, mb: 2.5 }}>{content.title}</Typography>
              <Typography sx={{ fontSize: 17, lineHeight: 1.8, color: "#555" }}>{content.description}</Typography>
              <Box sx={{ mt: 3, mb: 2, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                <Button href="tel:+903123955603" variant="contained" startIcon={<Phone />} sx={{ ...actionStyle, bgcolor: "#c71920", "&:hover": { bgcolor: "#a9141a", boxShadow: "none" } }}>0312 395 56 03</Button>
                <Button href="#teklif-formu" variant="outlined" sx={{ ...actionStyle, color: "#333", borderColor: "#aaa" }}>Teklif isteyin</Button>
              </Box>
              <Typography sx={{ fontSize: 14, color: "#777" }}>Başkent Özpen PVC · 2000’den beri Ankara’da</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Box component="figure" sx={{ m: 0 }}>
                <Box component="img" src={content.image} alt={content.imageAlt} sx={{ display: "block", width: "100%", height: { xs: 210, md: 360 }, objectFit: "cover" }} />
                <Typography component="figcaption" sx={{ fontSize: 12, color: "#777", mt: 1 }}>{content.imageCaption}</Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ borderTop: "1px solid #ddd", pt: { xs: 4, md: 6 }, pb: 7 }}>
          <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 2, md: 1 } }}>
            <Typography component="h2" sx={{ fontSize: 27, fontWeight: 650, mb: 3 }}>{content.selectionTitle}</Typography>
            {content.details.map(([title, text, href]) => (
              <Box key={title} sx={{ mb: 2.5 }}>
                <Typography component="h3" sx={{ fontSize: 17, fontWeight: 700, mb: 0.5 }}>
                  {href ? <Link to={href} style={{ color: "inherit" }}>{title}</Link> : title}
                </Typography>
                <Typography sx={{ lineHeight: 1.8, color: "#555" }}>{text}</Typography>
              </Box>
            ))}
            <Button component={Link} to={content.catalog} sx={{ color: "#b71920", p: 0, textTransform: "none", minHeight: 44 }}>{content.catalogLabel} →</Button>
            <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid #ddd" }}>
              <Typography component="h2" sx={{ fontSize: 23, fontWeight: 650, mb: 1.5 }}>Fiyat ve ölçü</Typography>
              <Typography sx={{ lineHeight: 1.8, color: "#555" }}>{content.price}</Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 1, md: 2 } }}>
            <TeklifFormu key={type} initialService={content.formService ?? content.service} introduction={content.formIntro} />
          </Grid>
        </Grid>
        {content.jobs && (
          <Box component="section" aria-labelledby="yaptigimiz-isler" sx={{ borderTop: "1px solid #ddd", pt: { xs: 4, md: 6 }, pb: 7 }}>
            <Typography id="yaptigimiz-isler" component="h2" sx={{ fontSize: 27, fontWeight: 650, mb: 3 }}>Yaptığımız işlerden</Typography>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              {content.wideJob && (
                <Grid size={12}>
                  <Box component="img" src={content.wideJob[0]} alt={content.wideJob[1]} loading="lazy" decoding="async" sx={{ display: "block", width: "100%", aspectRatio: { xs: "3 / 2", md: "21 / 9" }, objectFit: "cover", objectPosition: "left bottom" }} />
                </Grid>
              )}
              {content.jobs.map(([src, alt], index) => (
                <Grid key={src} size={{ xs: index === 0 && content.jobs.length % 2 ? 12 : 6, md: 12 / content.jobs.length }}>
                  <Box component="img" src={src} alt={alt} loading="lazy" decoding="async" sx={{ display: "block", width: "100%", aspectRatio: content.jobRatio, objectFit: "cover" }} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
        <Box sx={{ borderTop: "1px solid #ddd", py: 4, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
          <Box>
            <Typography sx={{ fontWeight: 700 }}>Başkent Özpen PVC</Typography>
            <Typography sx={{ color: "#666", fontSize: 14 }}>İvedik OSB, 1332. Sokak No:84/86, Ankara</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 3 }}>
            <Link to="/#tanitim-filmi" style={{ color: "#555" }}>Tanıtım filmi</Link>
            {content.others.map(([path, label]) => (
              <Link key={path} to={path} style={{ color: "#555" }}>{label}</Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
