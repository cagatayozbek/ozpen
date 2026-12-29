import React from "react";
import hero from "../../assets/ozpen-on.jpeg";
import "./Contact.css";
import { BUSINESS } from "../../site/routes";
import {
  Container,
  Grid2 as Grid,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import {
  FaEnvelope,
  FaClock,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa6";
import Hero from "../hero/Hero";
import BusinessMap, { MAP_DIRECTIONS_URL } from "../../site/BusinessMap";

export default function Contact() {
  const contactInfo = [
    {
      icon: FaLocationDot,
      title: "Adres",
      content: `${BUSINESS.streetAddress}, ${BUSINESS.postalCode} ${BUSINESS.locality}/${BUSINESS.region}`,
      link: MAP_DIRECTIONS_URL,
      color: "#d71920",
    },
    {
      icon: FaPhone,
      title: "Telefon",
      content: BUSINESS.phoneDisplay,
      link: `tel:${BUSINESS.phone}`,
      color: "#28a745",
    },
    {
      icon: FaClock,
      title: "Çalışma Saatleri",
      content: <>Hafta içi {BUSINESS.weekdayHours.opens}–{BUSINESS.weekdayHours.closes}<br />Hafta sonu kapalı</>,
      link: null,
      color: "#6c757d",
    },
    {
      icon: FaEnvelope,
      title: "E-posta",
      content: "proje@ozpenpvc.com.tr",
      link: "mailto:proje@ozpenpvc.com.tr",
      color: "#dc3545",
    },
  ];

  const socialLinks = [
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      link: "https://wa.me/905439035617",
      color: "#25D366",
    },
    {
      icon: FaInstagram,
      title: "Instagram",
      link: "https://www.instagram.com/baskentozpen_winsa/",
      color: "#E4405F",
    },
  ];

  return (
    <main>
      <Hero hero={hero} title="Bize Ulaşın" as="h1" isBright height="clamp(160px, 28vh, 280px)" />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box>
          <Grid container spacing={3} sx={{ mb: 6 }}>
            {contactInfo.map((item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Box sx={{ height: "100%" }}>
                  <Card
                    sx={{
                      height: "100%",
                      transition: "transform 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-8px)",
                      },
                    }}
                    elevation={0}
                  >
                    <CardContent
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        p: 3,
                      }}
                    >
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "12px",
                          backgroundColor: `${item.color}15`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 2,
                        }}
                      >
                        <item.icon size={24} style={{ color: item.color }} />
                      </Box>
                      <Typography variant="h6" component="h2" sx={{ mb: 1, fontWeight: 600 }}>
                        {item.title}
                      </Typography>
                      {item.link ? (
                        <Typography
                          component="a"
                          href={item.link}
                          sx={{
                            color: "#666",
                            textDecoration: "underline",
                            textUnderlineOffset: "3px",
                            "&:hover": { color: item.color },
                          }}
                        >
                          {item.content}
                          {item.link === MAP_DIRECTIONS_URL && (
                            <Box component="span" sx={{ display: "block", mt: 1, fontWeight: 600, color: "#b71920" }}>
                              Yol tarifi al
                            </Box>
                          )}
                        </Typography>
                      ) : (
                        <Typography sx={{ color: "#666" }}>
                          {item.content}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              component="h2"
              sx={{
                textAlign: "center",
                mb: 4,
                fontWeight: 600,
                color: "#1a1a1a",
              }}
            >
              Sosyal Medya
            </Typography>
            <Grid container spacing={2} justifyContent="center">
              {socialLinks.map((item, index) => (
                <Grid size={{ xs: 6, sm: 3 }} key={index}>
                  <Box>
                    <Button
                      variant="contained"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<item.icon />}
                      fullWidth
                      sx={{
                        backgroundColor: item.color,
                        "&:hover": {
                          backgroundColor: item.color,
                          filter: "brightness(0.9)",
                        },
                        py: 1.5,
                      }}
                    >
                      {item.title}
                    </Button>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          <BusinessMap rounded />
          <Typography sx={{ mt: 2, color: "#666" }}>Faks 0312 395 46 72</Typography>
        </Box>
      </Container>
    </main>
  );
}
