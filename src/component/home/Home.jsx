import React, { useEffect, useRef } from "react";
import bg from "../../assets/ozpen-on.jpeg";
import introVideo from "./assets/intro.mp4";
import heroVideo from "./assets/hero-loop.mp4";
import heroVideoMobile from "./assets/hero-loop-mobile.mp4";
import heroPoster from "./assets/hero-poster.jpg";
import quotePencere from "../urunler/sistemler/detay/assets/dorado-bg.jpg";
import quoteCamBalkon from "../urunler/sistemler/detay/assets/camekan-bg.jpg";
import { ArrowForward, CheckCircleOutline } from "@mui/icons-material";
import "./Home.css";
import Grids from "./Grids";
import {
  Typography,
  Box,
  Container,
  Button,
  Grid2 as Grid,
} from "@mui/material";
import { motion } from "framer-motion";
import "../../site/motion.js";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { AiOutlineFieldTime } from "react-icons/ai";
import { Link } from "react-router-dom";
import SEO from "../SEO";

export default function Home() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const heroVideoRef = useRef(null);

  // Hareket azaltma tercihi açıksa video oynamasın, ilk karede kalsın.
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      video.pause();
    } else {
      video.play?.()?.catch?.(() => {});
    }
  }, []);

  const kurulusYili = 2000;
  const deneyimYili = new Date().getFullYear() - kurulusYili;

  return (
    <>
      <SEO
        title="PVC Pencere, Kapı ve Cam Balkon | Ankara Winsa Bayi"
        description="Ankara’da PVC pencere, kapı ve cam balkon sistemleri. Başkent Özpen PVC ile pencere yenileme, üretim ve montaj seçeneklerini değerlendirin; keşif ve teklif için iletişime geçin."
        keywords="ankara pvc pencere, ankara pimapen, ankara cam balkon, pvc fiyatları, cam balkon fiyatları, ev penceresi, daire penceresi, cam balkon ankara, winsa pencere fiyat, uygun pvc pencere"
      />
      {/* Hero (LCP alanı) sunucu HTML'inde görünür gelmeli; opacity:0 ile başlatmak LCP'yi hidrasyona kadar geciktirir. */}
      <div>
        <Box className="simple-hero">
          <div className="hero-background">
            <video
              ref={heroVideoRef}
              className="home-hero-video"
              poster={heroPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            >
              <source src={heroVideoMobile} type="video/mp4" media="(max-width: 768px)" />
              <source src={heroVideo} type="video/mp4" />
            </video>
          </div>
          <Container maxWidth="lg" className="hero-container">
            <Box className="hero-content">
              <motion.div
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7 }}
              >
                <Typography variant="h1" className="main-title">
                  Ankara’da PVC Pencere ve Cam Balkon
                </Typography>
                <Typography component="p" className="sub-title">
                  2000’den beri Winsa profil ile PVC pencere ve kapı üretiyor,
                  cam balkon montajı yapıyoruz.
                </Typography>
                <Box className="hero-actions">
                  <Button
                    variant="contained"
                    component={Link}
                    to="/perakende"
                    className="main-button hero-button-primary"
                  >
                    Ücretsiz Keşif İste
                  </Button>
                  <Button
                    variant="contained"
                    component="a"
                    href="tel:+903123955603"
                    className="main-button hero-button-phone"
                  >
                    0312 395 56 03
                  </Button>
                </Box>
              </motion.div>
            </Box>
          </Container>
        </Box>

        <Box component="section" className="quote-section">
          <Container maxWidth="lg">
            <Box className="quote-head">
              <Box>
                <Typography className="quote-kicker">Ücretsiz keşif ve teklif</Typography>
                <Typography component="h2" className="quote-title">
                  İhtiyacınıza göre teklif alın
                </Typography>
              </Box>
              <Typography className="quote-lead">
                Ölçü, profil ve cam seçeneklerini yerinde birlikte belirleyelim;
                size özel teklifinizi hazırlayalım.
              </Typography>
            </Box>
            <Grid container spacing={3}>
              {[
                {
                  title: "PVC Pencere Yenileme",
                  description: "Profil, cam ve montaj seçeneklerini birlikte değerlendirin.",
                  points: ["Winsa profil, kendi üretimimiz", "Isıcam ve yalıtım seçenekleri", "Söküm ve temiz montaj"],
                  path: "/ankara-pvc-pencere",
                  image: quotePencere,
                },
                {
                  title: "Cam Balkon",
                  description: "Katlanır ve sürme sistemleri karşılaştırın, balkonunuz için teklif isteyin.",
                  points: ["Katlanır ve sürme sistemler", "Sinerji cam seçenekleri", "Ölçüye özel üretim"],
                  path: "/ankara-cam-balkon",
                  image: quoteCamBalkon,
                },
              ].map((card) => (
                <Grid size={{ xs: 12, md: 6 }} key={card.path}>
                  <Box component={Link} to={card.path} className="quote-card">
                    <Box
                      className="quote-card-image"
                      style={{ backgroundImage: `url(${card.image?.src ?? card.image})` }}
                      aria-hidden="true"
                    />
                    <Box className="quote-card-body">
                      <Typography component="h3" className="quote-card-title">
                        {card.title}
                      </Typography>
                      <Typography className="quote-card-desc">{card.description}</Typography>
                      <Box component="ul" className="quote-card-points">
                        {card.points.map((point) => (
                          <li key={point}>
                            <CheckCircleOutline fontSize="small" />
                            {point}
                          </li>
                        ))}
                      </Box>
                      <span className="quote-card-cta">
                        Seçenekleri gör ve teklif al
                        <ArrowForward fontSize="small" />
                      </span>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
        <Box id="tanitim-filmi" className="brand-film-section">
          <Container maxWidth="lg">
            <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
              <Grid size={{ xs: 12, md: 5 }}>
                <Typography className="brand-film-kicker">
                  Başkent Özpen PVC
                </Typography>
                <Typography variant="h3" className="brand-film-title">
                  Kaliteyi Atölyeden Montaja Kadar Görün
                </Typography>
                <Typography className="brand-film-copy">
                  Başkent Özpen'i, çalışma alanlarımızı ve şirket içi
                  atmosferimizi yakından tanıyın.
                </Typography>
                <Button
                  variant="contained"
                  component={Link}
                  to="/iletisim"
                  className="brand-film-button"
                >
                  Keşif İçin İletişime Geç
                </Button>
              </Grid>
              <Grid size={{ xs: 12, md: 7 }}>
                <Box className="brand-film-frame">
                  <video
                    className="brand-film-video"
                    controls
                    preload="metadata"
                    poster={bg}
                  >
                    <source src={introVideo} type="video/mp4" />
                    Tarayıcınız video oynatmayı desteklemiyor.
                  </video>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        <Grids deneyimYili={deneyimYili} />



        {/* İstatistikler Bölümü */}
        <Box sx={{ py: 6, backgroundColor: "#f5f5f5" }} ref={statsRef}>
          <Container maxWidth="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Grid
                container
                spacing={3}
                justifyContent="center"
                sx={{ marginTop: 2 }}
              >
                {[
                  {
                    number: deneyimYili,
                    label: "Yıllık Deneyim",
                    icon: AiOutlineFieldTime,
                  },
                ].map((stat, index) => (
                  <Grid size={{ xs: 6, md: 3 }} key={index}>
                    <Box sx={{ textAlign: "center", p: 2 }}>
                      <stat.icon
                        size={40}
                        style={{ marginBottom: "1rem", color: "#333" }}
                      />
                      <Typography
                        variant="h3"
                        component="div"
                        sx={{
                          fontWeight: "bold",
                          mb: 1,
                          fontSize: { xs: "2rem", md: "2.5rem" },
                        }}
                      >
                        {statsInView && (
                          <CountUp end={stat.number} duration={2.5} />
                        )}
                        {stat.suffix}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        color="text.secondary"
                        sx={{
                          fontSize: { xs: "0.9rem", md: "1rem" },
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Container>
        </Box>

        <Container maxWidth="lg" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Box sx={{ py: 8, textAlign: "center" }}>
              <Typography variant="h4" component="h2" gutterBottom>
                Bize Ulaşın
              </Typography>
              <Typography variant="subtitle1" sx={{ mb: 4, color: "#666" }}>
                Ankara'nın merkezinde, sizlere hizmet vermekten mutluluk
                duyuyoruz
              </Typography>
              <Box
                sx={{ position: "relative", width: "100%", height: "500px" }}
              >
                <iframe
                  title="Başkent Özpen"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d33252.626023460936!2d32.74253822149987!3d39.977539853831935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34988ac52cd5d%3A0x948ebc434c04eca2!2zQkHFnytFTlQgw5ZaUEVOIFBWQw!5e0!3m2!1str!2str!4v1730127193232!5m2!1str!2str"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Box>
            </Box>
          </motion.div>
        </Container>
      </div>
    </>
  );
}
