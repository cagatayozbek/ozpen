import React, { useEffect, useRef, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Box, Button, Dialog, Divider, IconButton, Switch, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { applyConsent, campaignSource, readConsent, saveConsent, trackContact, trackPageView } from "../lib/measurement";

export default function Measurement() {
  const location = useLocation();
  const [choice, setChoice] = useState(readConsent);
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(choice.analytics);
  const [ads, setAds] = useState(choice.ads);

  useEffect(() => {
    const start = () => { applyConsent(readConsent()); campaignSource(); trackPageView(); };
    start();
    window.addEventListener("ozpen-consent", start);
    const contact = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (/^tel:/i.test(href)) trackContact("phone_click");
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)(\/|$)/i.test(href)) trackContact("whatsapp_click");
    };
    document.addEventListener("click", contact, true);
    return () => { window.removeEventListener("ozpen-consent", start); document.removeEventListener("click", contact, true); };
  }, [location.pathname, location.search]);

  // Footer'daki "Çerez tercihleri" bağlantısı (statik HTML) tercih penceresini açar.
  useEffect(() => {
    const openFromLink = (event) => {
      if (!event.target.closest?.("[data-consent-open]")) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", openFromLink);
    if (window.location.hash === "#cerez-tercihleri") setOpen(true);
    return () => document.removeEventListener("click", openFromLink);
  }, []);

  const choose = (next) => { saveConsent(next); setChoice({ ...next, chosen: true }); setAnalytics(next.analytics); setAds(next.ads); setOpen(false); };
  const acceptAll = () => choose({ analytics: true, ads: true });
  const necessaryOnly = () => choose({ analytics: false, ads: false });
  const openPrefs = () => { setAnalytics(choice.analytics); setAds(choice.ads); setOpen(true); };

  const categories = [
    { key: "necessary", title: "Zorunlu çerezler", text: "Sitenin düzgün çalışması için gereklidir ve kapatılamaz. Çerez tercihiniz gibi temel bilgileri saklar." },
    { key: "analytics", title: "Analitik çerezler", text: "Ziyaretçilerin siteyi nasıl kullandığını anlamamıza yardımcı olur. (Google Analytics)", checked: analytics, set: setAnalytics },
    { key: "ads", title: "Pazarlama çerezleri", text: "Reklamlarımızın performansını ölçmek için kullanılır. (Google Ads, Meta)", checked: ads, set: setAds },
  ];

  // Şerit yüksekliği ana sayfa ve sabit WhatsApp düğmesi için ortak.
  const barRef = useRef(null);
  const showBar = !choice.chosen && !open;
  useEffect(() => {
    const root = document.documentElement;
    if (!showBar || !barRef.current) { root.style.removeProperty("--cookie-bar-h"); return undefined; }
    const set = () => root.style.setProperty("--cookie-bar-h", `${barRef.current.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(barRef.current);
    return () => { ro.disconnect(); root.style.removeProperty("--cookie-bar-h"); };
  }, [showBar]);

  return (
    <>
      {showBar && (
        <Box ref={barRef} role="region" aria-label="Çerez bildirimi" sx={{ position: "fixed", zIndex: 1400, left: 0, right: 0, bottom: 0, bgcolor: "#fff", borderTop: "1px solid #e3e5e9", boxShadow: "0 -6px 24px rgba(20, 27, 38, 0.10)", pb: "env(safe-area-inset-bottom)" }}>
          <Box sx={{ maxWidth: 1280, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 1.5, md: 1.75 }, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, gap: { xs: 1.25, md: 3 } }}>
            <Typography variant="body2" sx={{ flex: 1, color: "#4a505c", fontSize: { xs: "0.82rem", md: "0.9rem" }, lineHeight: 1.5 }}>
              Size daha iyi bir deneyim sunmak için çerezler kullanıyoruz. Detaylı bilgi için <Link to="/gizlilik" style={{ color: "#20242c", fontWeight: 600 }}>Gizlilik Politikamızı</Link> inceleyebilirsiniz.
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexShrink: 0, flexWrap: { xs: "wrap", sm: "nowrap" }, "& button": { whiteSpace: "normal", minHeight: 44 } }}>
              <Button onClick={openPrefs} sx={{ ...btn.text, ...btn.compact, order: { xs: 3, md: 0 }, flex: { xs: "1 1 100%", sm: "0 0 auto" } }}>Çerez Ayarları</Button>
              <Button onClick={necessaryOnly} variant="contained" disableElevation sx={{ ...btn.choice, ...btn.compact, flex: { xs: 1, sm: "0 0 auto" }, minWidth: { sm: 210 } }}>Sadece Gerekli Olanlar</Button>
              <Button onClick={acceptAll} variant="contained" disableElevation sx={{ ...btn.choice, ...btn.compact, flex: { xs: 1, sm: "0 0 auto" }, minWidth: { sm: 210 } }}>Tümünü Kabul Et</Button>
            </Box>
          </Box>
        </Box>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth aria-labelledby="cookie-prefs-title" PaperProps={{ sx: { borderRadius: 0, m: { xs: 1.5, sm: 4 }, width: { xs: "calc(100% - 24px)", sm: undefined } } }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 3, pt: 2.5, pb: 2 }}>
          <Typography id="cookie-prefs-title" component="h2" sx={{ fontWeight: 700, fontSize: "1.2rem", color: "#20242c" }}>Çerez Ayarları</Typography>
          <IconButton onClick={() => setOpen(false)} aria-label="Kapat" size="small" sx={{ color: "#5a606b" }}><CloseIcon fontSize="small" /></IconButton>
        </Box>
        <Divider />
        <Box sx={{ px: 3, py: 2.5, overflowY: "auto" }}>
          <Typography variant="body2" sx={{ color: "#5a606b", lineHeight: 1.6, mb: 1 }}>
            Sitemizde kullanılan çerezleri aşağıdan kategorilere göre yönetebilirsiniz. Detaylı bilgi için <Link to="/gizlilik" onClick={() => setOpen(false)} style={{ color: "#20242c", fontWeight: 600 }}>Gizlilik Politikamızı</Link> inceleyebilirsiniz.
          </Typography>
          {categories.map((c) => (
            <Box key={c.key} sx={{ py: 2, borderBottom: "1px solid #eceef1", "&:last-of-type": { borderBottom: 0, pb: 0 } }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                <Typography component="label" htmlFor={`cookie-${c.key}`} sx={{ fontWeight: 700, color: "#20242c", fontSize: "0.98rem" }}>{c.title}</Typography>
                {c.set ? (
                  <Switch id={`cookie-${c.key}`} checked={c.checked} onChange={(e) => c.set(e.target.checked)} inputProps={{ "aria-describedby": `cookie-${c.key}-text` }} sx={switchSx} />
                ) : (
                  <Typography variant="body2" sx={{ color: "#1f7a3d", fontWeight: 600, whiteSpace: "nowrap" }}>Her zaman aktif</Typography>
                )}
              </Box>
              <Typography id={`cookie-${c.key}-text`} variant="body2" sx={{ color: "#5a606b", lineHeight: 1.55, mt: 0.5, pr: { sm: 8 } }}>{c.text}</Typography>
            </Box>
          ))}
        </Box>
        <Divider />
        <Box sx={{ display: "flex", flexDirection: { xs: "column-reverse", sm: "row" }, gap: 1, px: 3, py: 2 }}>
          <Button onClick={necessaryOnly} variant="contained" disableElevation sx={{ ...btn.choice, flex: { sm: "1 1 0" } }}>Sadece Gerekli Olanlar</Button>
          <Button onClick={() => choose({ analytics, ads })} variant="contained" disableElevation sx={{ ...btn.choice, flex: { sm: "1 1 0" } }}>Seçimleri Kaydet</Button>
          <Button onClick={acceptAll} variant="contained" disableElevation sx={{ ...btn.choice, flex: { sm: "1 1 0" } }}>Tümünü Kabul Et</Button>
        </Box>
      </Dialog>
    </>
  );
}

const base = { textTransform: "none", fontWeight: 600, fontSize: "0.9rem", borderRadius: 0, py: 1.1, px: 2, lineHeight: 1.25, whiteSpace: "nowrap" };
const btn = {
  // Kabul ve ret aynı görünümde: KVKK rehberi, birini öne çıkarmayı yönlendirme sayıyor.
  choice: { ...base, bgcolor: "#20242c", color: "#fff", "&:hover": { bgcolor: "#3a404c" } },
  compact: { py: { xs: 0.85, md: 0.9 }, px: { xs: 1, sm: 2.25 }, fontSize: { xs: "0.85rem", md: "0.88rem" } },
  text: { ...base, color: "#5a606b", py: 0.75, "&:hover": { bgcolor: "#f6f7f9", color: "#20242c" } },
};
const switchSx = {
  "& .MuiSwitch-switchBase.Mui-checked": { color: "#fff" },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: "#d71920", opacity: 1 },
};
