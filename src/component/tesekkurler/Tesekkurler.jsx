import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import { WhatsApp, ArrowBack } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../../site/motion.js";
import SEO from "../SEO";

export default function Tesekkurler() {
  return (
    <>
      <SEO
        title="WhatsApp ile Teklif"
        description="Teklif talebinizi iletmek için WhatsApp üzerinden mesaj gönderin."
        robots="noindex, nofollow"
      />
      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f5f7fa 0%, #ffffff 100%)",
          py: 10,
        }}
      >
        <Container maxWidth="sm">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Box
              sx={{
                textAlign: "center",
                p: 6,
                borderRadius: 4,
                bgcolor: "white",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
            >
              <WhatsApp
                sx={{ fontSize: 100, color: "#4CAF50", mb: 3 }}
              />
              <Typography
                variant="h3"
                gutterBottom
                sx={{ fontWeight: 800, color: "#263238" }}
              >
                Teklif İçin İletişime Geçin
              </Typography>
              <Typography
                variant="h5"
                gutterBottom
                sx={{ color: "#d71920", mb: 3, fontWeight: 600 }}
              >
                Mesajınızı WhatsApp’ta Gönderin
              </Typography>
              <Typography
                variant="body1"
                paragraph
                sx={{ color: "#546E7A", mb: 4, fontSize: "1.1rem" }}
              >
                Bu sayfa, talebinizin alındığını veya mesajınızın gönderildiğini doğrulamaz.
                <br /><br />
                Teklif formunda mesajınızı hazırlayın ve WhatsApp’ta gönder düğmesine basın.
              </Typography>

              <Button component={Link} to="/perakende" variant="contained" sx={{ mb: 2 }}>
                Teklif Formuna Git
              </Button>
              <Button
                component={Link}
                to="/"
                variant="contained"
                startIcon={<ArrowBack />}
                size="large"
                sx={{
                  bgcolor: "#263238",
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "#37474F",
                  },
                }}
              >
                Anasayfaya Dön
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </>
  );
}
