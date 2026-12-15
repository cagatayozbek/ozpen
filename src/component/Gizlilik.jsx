import React from "react";
import { Container, Typography, Box } from "@mui/material";
import SEO from "./SEO";

export default function Gizlilik() {
  return (
    <Container component="main" maxWidth="md" sx={{ py: 6 }}>
      <SEO title="Talep ve Ölçüm Bilgileri" description="Özpen teklif formunda kullanılan bilgiler ve isteğe bağlı ölçüm tercihleri." />
      <Typography component="h1" variant="h4" sx={{ mb: 4 }}>Talep ve ölçüm bilgileri</Typography>
      <Box sx={{ "& p": { mb: 3, lineHeight: 1.8 } }}>
        <Typography>Teklif formuna yazdığınız ad, telefon, ilçe/mahalle, hizmet seçimi ve notunuz Başkent Özpen PVC’nin talebinizi değerlendirmesi ve sizinle iletişime geçmesi için sunucuda kaydedilir. Kayıtlara yönetici girişiyle erişilir. Form alanlarına kimlik numarası, ödeme bilgisi veya sağlık bilgisi yazmayın.</Typography>
        <Typography>Telefon ve WhatsApp bağlantıları farklı işlemlerdir. Telefon bağlantısı cihazınızın arama ekranını, WhatsApp bağlantısı ise WhatsApp’ı açar. Bir bağlantıya tıklanması aramanın yapıldığı veya mesajın gönderildiği anlamına gelmez. WhatsApp’a ayrıca yazmayı seçerseniz bilgileriniz WhatsApp üzerinden de paylaşılır.</Typography>
        <Typography>Sayfa içindeki Google Haritalar yalnızca “Google Haritalar’ı göster” düğmesine bastığınızda yüklenir. Haritayı açtığınızda veya yol tarifi bağlantısını kullandığınızda tarayıcınız Google’a bağlanır.</Typography>
        <Typography>Ölçüm isteğe bağlıdır. Site kullanım ölçümüne izin verirseniz telefon/WhatsApp tıklamaları ve kampanya kaynağı kaydedilir; GA4 yapılandırılmışsa Google’a sayfa ve olay bilgisi gönderilir. Reklam ölçümüne ayrıca izin verirseniz reklam tıklama kimliği talebe eklenebilir ve Google Ads yapılandırılmışsa telefon bağlantısına tıkladığınızda dönüşüm olayı gönderilir. Bu olay gerçekleşmiş bir görüşmeyi doğrulamaz. Meta Pixel yapılandırılmışsa aynı izinle Meta’ya (Facebook/Instagram) sayfa görüntüleme, telefon/WhatsApp tıklaması ve teklif talebi oluşturulduğu bilgisi gönderilir; Meta’nın otomatik form alanı toplaması kapalıdır. Adınız, telefonunuz, ilçe/mahalle ve notunuz bu ölçüm olaylarına eklenmez.</Typography>
        <Typography>Ölçüm tercihleri tarayıcıda en fazla 180 gün saklanır. Kampanya bilgisi ve tekrar ölçümü önleyen kayıt kimlikleri izin verdiğiniz tarayıcı oturumunda tutulur. Tercihinizi sayfa altındaki “Çerez Ayarları” bağlantısından değiştirebilirsiniz. İznin geri alınması, daha önce kaydedilmiş veriyi kendiliğinden silmez.</Typography>
        <Typography>Bilgilerinizle ilgili sorularınız ve kayıt silme talepleriniz için 0312 395 56 03 numarasından Başkent Özpen PVC’ye ulaşabilirsiniz. Adres: İvedik OSB, 1332. Sokak No:84/86, Ankara.</Typography>
        <Typography variant="body2">Güncelleme: 16 Kasım 2026</Typography>
      </Box>
    </Container>
  );
}
