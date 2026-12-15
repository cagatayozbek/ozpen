# Talep kaydı ve ölçüm

## Canlıya kurulum

1. Mevcut veritabanını yedekleyin. `migrations/001_leads.sql` dosyasını mevcut MySQL/MariaDB veritabanında bir kez çalıştırın (cPanel/phpMyAdmin içe aktarma da kullanılabilir). Migration yalnızca üç yeni tablo oluşturur; referans tablosunu değiştirmez. PHP 7.4+ (`mysqli`, `mysqlnd`, `mbstring`) ve MySQL 5.7+/MariaDB 10.2+ gerekir.
2. Yeni API dosyalarını ve `admin/leads.php` dosyasını sunucudaki `php-backend` klasörüne yükleyin; güncellenen `admin/dashboard.php` dosyasını da yükleyin. Mevcut `config.php` ve admin şifresini koruyun. Veritabanı bağlantısı bu dosyadan alınır. Üretimde `OZPEN_DEV` tanımlamayın. HTTPS kullanın.
3. `.env.example` içindeki alanları `.env.production.local` dosyasına alın. API aynı sunucudaysa `REACT_APP_API_BASE=/php-backend/api` olarak kalır. Ölçüm kimlikleri yoksa boş bırakılır. Bunlar herkese açık etiket kimlikleridir; API anahtarı veya hesap şifresi eklemeyin.
4. `REACT_APP_GA4_ID=G-...` ve varsa `REACT_APP_ADS_PHONE_CONVERSION=AW-.../etiket` değerlerini girin. `npm run build` ile yeniden derleyip build içeriğini yayınlayın. Ortam değişkeni değişince yeniden derlemek gerekir.
5. Mevcut admin girişinden **Teklif Talepleri** bağlantısını açın. Yeni/nitelikli/keşif/teklif/satış/sonuçlanmadı/spam durumları buradan güncellenir. Bu panel son 30 günde oluşturulmuş taleplerin güncel durumunu sayar; aşama geçmişi raporu değildir. Kayıtlar eski tarihler için sayfalı listede kalır. Yeni talep için e-posta/SMS bildirimi yoktur; panel düzenli kontrol edilmelidir.
6. Örnek bir talebi gönderin; hem tarayıcıdaki kayıt numarasını hem yönetici panelindeki kaydı doğrulayın. Kişisel verileri GA DebugView veya URL'lere taşımayın.

Google kimlikleri boşsa talep kaydı ve izinli telefon/WhatsApp tıklama sayımı kendi veritabanında çalışır. Google'a veri gönderilmez. Canlı veritabanı migration'ı veya dosya yayını bu geliştirme sırasında yapılmadı.

## Olayların anlamı

| Olay | Ne zaman | Dönüşüm rolü |
| --- | --- | --- |
| `generate_lead` | API kayıt kimliği döndürdükten sonra; ölçüm izni varsa | GA4 anahtar etkinliği için aday; talep kalitesi henüz doğrulanmamıştır |
| Google Ads `conversion` | Telefon bağlantısına tıklama ve reklam ölçümü izni; AW kimliği/etiket yapılandırılmışsa | Telefon tıklaması; gerçekleşmiş görüşme değildir. `transaction_id` tıklamanın rastgele kimliğidir |
| `phone_click` | Telefon bağlantısına tıklama ve site ölçüm izni | İkincil; gerçek görüşme değildir |
| `whatsapp_click` | WhatsApp bağlantısına tıklama ve site ölçüm izni | İkincil; gönderilmiş mesaj değildir |
| Nitelikli / keşif / satış | Yönetici tarafından doğrulanır ve kayıtta güncellenir | Panelde iş sonucu; otomatik Google offline conversion aktarımı yapılmaz |

İşletmenin ana müşteri kanalı telefon ve yerinde ziyarettir. Bu kurulumda Ads etiketi yalnızca telefon bağlantısı tıklamalarına bağlıdır. Form kaydı GA4'te `generate_lead` olarak ayrı tutulur; form ve WhatsApp bu Ads dönüşümünü tetiklemez. Aynı telefon tıklamasını GA4'ten ayrıca Ads'e aktarıp iki kere saymayın. Telefon tıklamasını nitelikli görüşme veya satış olarak raporlamayın. Ads hesabındaki birincil/ikincil ayarları burada değiştirilmedi. Etiketteki `value: 1.0, currency: TRY` Google'ın verilen snippet'indeki varsayılan değerdir; gerçekleşmiş satış tutarı değildir. `service` ve `page_path` raporları gerekiyorsa GA4'te olay kapsamlı özel boyut ekleyin.

GA4 veri akışındaki **Enhanced measurement / otomatik form ve dış bağlantı ölçümlerini kapatın**; bu uygulama olayları kendisi gönderir. Otomatik sayfa/history ölçümünü de kapatın; SPA sayfa görüntüleme uygulama tarafından gönderilir. Google Ads otomatik gelişmiş dönüşümleri bu kurulumun parçası değildir. Tag Assistant / DebugView ile izin öncesi istek olmamasını, izin sonrası olayları ve izin geri alındığında yeni olay üretilmemesini doğrulayın. Bu hesap kontrolleri kimlikler ve hesap erişimi olmadan doğrulanamaz.

## Veri ve izin

- Form bilgileri yalnızca talep API'sine gider. Analitik parametreler sabit izin listesiyle sınırlıdır: hizmet, temiz sayfa yolu, rastgele kayıt kimliği. Formdaki ad, telefon, ilçe/mahalle, not, tam URL ve WhatsApp mesaj metni ölçüm olaylarına eklenmez.
- Site ölçümü izni UTM source/medium/campaign/id alanlarına; reklam ölçümü izni gclid/gbraid/wbraid alanlarına izin verir. Bu alanlar da biçim ve uzunluk sınırıyla doğrulanır. Serbest metin olabilen utm_term ve utm_content kaydedilmez. İzin vermeyen kullanıcıların talebine kampanya kimliği eklenmez.
- Varsayılan izinler kapalıdır. GA/Ads betiği ilgili izin ve etiket kimliği olmadan yüklenmez. Ret halinde geçmiş etkinlikler sonradan gönderilmez. Tercihler 180 gün, izinli kampanya kaynağı tarayıcı oturumu boyunca saklanır.
- Kayıt güncellemesi admin oturumu ve CSRF anahtarı ister. Form girişleri sunucuda doğrulanır, SQL parametreli, yönetici ekranı HTML kaçışlıdır. Tekrar deneme anahtarı aynı talebin tekrar oluşmasını önler. Yeni form verisi yeni anahtar üretir.
- IP adresi talep veya olay kaydına yazılmaz. Kısa ömürlü hız sınırı için IP'nin HMAC özeti kullanılır. Ters proxy kullanılıyorsa güvenilir proxy ayarı ayrıca yapılmalıdır; rastgele X-Forwarded-For başlığına güvenilmez.
- Talep ve olay tablolarında otomatik silme yoktur. İşletme, saklama süresini ve yedeklerin silme düzenini belirlemeli; silme taleplerini kayıt kimliği/telefon üzerinden yetkili kişi işlemelidir. Sayfadaki açıklama uygulamanın teknik işleyişini anlatır; işletmenin güncel aydınlatma metniyle eşleştirilmelidir.

## Yerelde çalıştırma

Canlı veritabanına bağlanmadan ayrı bir MySQL/MariaDB veritabanı kullanın. Bu geliştirmede `/tmp/ozpen-leads-dev-db` ve port `3307` kullanıldı. PHP ve MariaDB Homebrew üzerinden kuruldu; başlangıç servisi eklenmedi.

```sh
# Boş yerel veritabanı oluşturulduktan sonra:
mariadb --socket=/tmp/ozpen-leads-dev.sock -u root ozpen_leads_dev < php-backend/migrations/001_leads.sql
# Proje kökünden:
OZPEN_DB_HOST=127.0.0.1 OZPEN_DB_PORT=3307 OZPEN_DB_NAME=ozpen_leads_dev OZPEN_DB_USER=root OZPEN_DEV=1 php -d session.save_path=/tmp -S 127.0.0.1:8080 -t .
BROWSER=none npm start
```

CRA geliştirme sunucusu `/php-backend` isteklerini yerel PHP sunucusuna yönlendirir (`src/setupProxy.js`). Bu proxy üretim build'ine dahil değildir. Yerel MySQL/PHP işlemleri durdurulursa form hata verir, başarı göstermez.

```sh
CI=true npm test -- --watchAll=false --runInBand
python3 php-backend/tests/leads_integration.py
npm run build
```

Entegrasyon testi yalnızca `127.0.0.1:8080`, `/tmp/ozpen-leads-dev.sock` ve `ozpen_leads_dev` veritabanını kullanır. Sahte test kayıtlarını temizler. Yönetici oturum testi CLI ile yerel oturum dosyası oluşturur; uygulamaya bir test girişi veya kimlik doğrulama atlama yolu eklenmez. Canlıya `tests` klasörünü yüklemek gerekmez.

Kaynaklar: [GA4 önerilen olaylar](https://developers.google.com/analytics/devguides/collection/ga4/reference/events), [Google consent mode](https://developers.google.com/tag-platform/security/guides/consent), [Google Ads dönüşümleri](https://developers.google.com/tag-platform/devguides/conversions).
