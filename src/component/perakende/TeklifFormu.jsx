import React, { useEffect, useRef, useState } from "react";
import { Paper, Typography, TextField, Button, Alert, Checkbox, FormControlLabel, Box } from "@mui/material";
import { WhatsApp } from "@mui/icons-material";

import { Link } from "react-router-dom";
import { createRequestKey, PRIVACY_VERSION, safePagePath, saveLead } from "../../lib/leads";
import { campaignSource, readConsent, trackSavedLead } from "../../lib/measurement";
import { BUSINESS, routes } from "../../site/routes";

export default function TeklifFormu({ initialService = "", introduction }) {
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const requestKey = useRef(null);
  const submitting = useRef(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [model, setModel] = useState(null);
  const [service, setService] = useState(initialService);
  const modelNote = model ? `Model: ${model.name}\n` : "";

  useEffect(() => {
    // Sadece katalogdaki modelleri kabul et, URL'den serbest metin kaydetme.
    const slug = new URLSearchParams(window.location.search).get("model");
    if (slug && window.location.pathname === "/perakende") {
      const match = routes.find((route) => route.product?.service && route.path.split("/").pop() === slug);
      if (match) {
        setModel(match.product);
        setService(match.product.service);
      }
    }
    setReady(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ready || submitting.current || result) return;
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    if (data.privacy !== "on") return;
    submitting.current = true;
    setPending(true);
    setError("");
    try {
      if (!requestKey.current) requestKey.current = createRequestKey();
      const consent = readConsent();
      const saved = await saveLead({
        request_key: requestKey.current,
        name: data.ad.trim(), phone: data.telefon.trim(), district: data.adres.trim(),
        service: data.hizmet, note: (modelNote + data.not.trim()).trim(), website: data.website,
        page_path: safePagePath(), privacy_version: PRIVACY_VERSION,
        analytics_consent: consent.analytics, ads_consent: consent.ads,
        attribution: campaignSource(),
      });
      setResult(saved);
      const subject = model ? `${model.name} (${data.hizmet})` : data.hizmet;
      setWhatsappUrl(`https://wa.me/${BUSINESS.whatsapp.slice(1)}?text=${encodeURIComponent(`Merhaba, ${subject} için siteden teklif talebi oluşturdum. Kayıt numaram: ${saved.id}`)}`);
      // Analytics failure must never turn a saved lead into a form error.
      try { trackSavedLead(saved.id, data.hizmet); } catch {}
    } catch (failure) {
      setError(failure.message || "Kayıt yapılamadı. Lütfen tekrar deneyin veya bizi arayın.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  };

  return (
    <Paper
      component="form"
      id="teklif-formu"
      method="post"
      onSubmit={handleSubmit}
      onChange={() => { if (!submitting.current && !result) { requestKey.current = null; setError(""); } }}
      aria-label="Teklif talep formu"
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 3 },
        scrollMarginTop: { xs: "84px", sm: "110px" },
        borderRadius: 0,
        borderTop: "3px solid #c71920",
        boxShadow: "none",
        background: "#f5f5f3",
        "@media (max-width: 599px)": {
          "& .MuiTextField-root": { mb: 1.5 },
          "& .MuiOutlinedInput-root": { minHeight: 48 },
          "& .MuiOutlinedInput-input:not(textarea)": { py: 1.5 },
          "& .MuiInputBase-multiline": { py: 1.5 },
          // Çerez şeridi açıkken WhatsApp düğmesiyle aynı hizada kalabilir.
          "& button[type=submit]": { width: "calc(100% - min(36px, var(--cookie-bar-h, 0px)))" },
        },
      }}
    >
      <Typography
        variant="h5"
        component="h2"
        sx={{ fontWeight: 700, mb: 1, color: "#263238" }}
      >
        {model ? `${model.name} için teklif isteyin` : "Teklif isteyin"}
      </Typography>
      <Typography variant="body2" sx={{ mb: { xs: 2, sm: 3 }, color: "#546E7A" }}>
        {introduction || "Bilgilerinizi bırakın, teklif için sizi arayalım."}
      </Typography>
      <noscript>
        <p>Teklif almak için <a href="tel:+903123955603">0312 395 56 03</a> numarasından bizi arayabilirsiniz.</p>
      </noscript>
      <Box component="fieldset" disabled={!ready || pending || Boolean(result)} sx={{ border: 0, p: 0, m: 0, minWidth: 0 }}>
      <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1 }} />
      <TextField
        fullWidth
        required
        name="ad"
        inputProps={{ maxLength: 120 }}
        autoComplete="name"
        InputLabelProps={{ shrink: true }}
        label="Adınız Soyadınız"
        variant="outlined"
        sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: 0.5 } }}
      />
      <TextField
        fullWidth
        required
        name="telefon"
        inputProps={{ maxLength: 20, minLength: 10 }}
        autoComplete="tel"
        InputLabelProps={{ shrink: true }}
        label="Telefon Numaranız"
        variant="outlined"
        type="tel"
        sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: 0.5 } }}
      />
      <TextField
        fullWidth
        required
        name="adres"
        inputProps={{ maxLength: 160 }}
        InputLabelProps={{ shrink: true }}
        label="Adresiniz (İlçe/Mahalle)"
        variant="outlined"
        sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: 0.5 } }}
      />
      <TextField
        fullWidth
        required
        select
        name="hizmet"
        value={service}
        onChange={(event) => setService(event.target.value)}
        InputLabelProps={{ shrink: true }}
        label="Hangi Hizmeti İstiyorsunuz?"
        variant="outlined"
        SelectProps={{ native: true }}
        sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: 0.5 } }}
      >
        <option value=""></option>
        <option value="PVC Pencere">PVC Pencere</option>
        <option value="PVC Kapı">PVC Kapı</option>
        <option value="Cam Balkon">Cam Balkon</option>
        <option value="Hepsi">Birden fazla hizmet</option>
      </TextField>
      <TextField
        fullWidth
        multiline
        minRows={2}
        name="not"
        inputProps={{ maxLength: 2000 - modelNote.length }}
        label="Notunuz (isteğe bağlı)"
        InputLabelProps={{ shrink: true }}
        sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: 0.5 } }}
      />
      <FormControlLabel
        sx={{ alignItems: "flex-start", mb: { xs: 1.5, sm: 2 }, "& .MuiFormControlLabel-asterisk": { display: "none" } }}
        control={<Checkbox required name="privacy" size="small" />}
        label={<Typography variant="body2" sx={{ pt: 1 }}><Link to="/gizlilik" target="_blank" rel="noopener noreferrer">Talep ve ölçüm bilgilerini</Link> okudum. Bilgilerimin teklif görüşmesi için kullanılacağını biliyorum. *</Typography>}
      />
      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        sx={{
          bgcolor: "#263238",
          py: { xs: 1.5, sm: 2 },
          fontWeight: 700,
          fontSize: "1rem",
          textTransform: "none",
          boxShadow: "none",
          borderRadius: 0.5,
          "&:hover": {
            bgcolor: "#1a1a1a",
          },
        }}
        disabled={pending || Boolean(result)}
      >
        {pending ? "Kaydediliyor…" : result ? "Talebiniz kaydedildi" : "Teklif Talebini Gönder"}
      </Button>
      </Box>
      {error && <Alert severity="error" role="alert" sx={{ mt: 2 }}>{error}</Alert>}
      {result && (
        <Alert severity="success" role="status" sx={{ mt: 2 }}>
          Talebiniz kaydedildi. Teklif görüşmesi için sizinle iletişime geçeceğiz.
          <Typography variant="body2" sx={{ mt: 1, overflowWrap: "anywhere" }}>Kayıt numaranız: {result.id}</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>İsterseniz fotoğrafınızı WhatsApp’tan da gönderebilirsiniz.</Typography>
          <Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" startIcon={<WhatsApp />} sx={{ mt: 1, minHeight: 44 }}>
            WhatsApp’ı Aç
          </Button>
        </Alert>
      )}
    </Paper>
  );
}
