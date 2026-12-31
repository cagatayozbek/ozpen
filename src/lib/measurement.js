import { API_BASE, createRequestKey, safePagePath } from "./leads";

const CONSENT_KEY = "ozpen_measurement_consent_v1";
const SOURCE_KEY = "ozpen_campaign_v1";
const gaId = /^G-[A-Z0-9]+$/.test(process.env.REACT_APP_GA4_ID || "") ? process.env.REACT_APP_GA4_ID : "";
const adsTarget = /^AW-[0-9]+\/[A-Za-z0-9_-]+$/.test(process.env.REACT_APP_ADS_PHONE_CONVERSION || "") ? process.env.REACT_APP_ADS_PHONE_CONVERSION : "";
const metaPixelId = /^[0-9]{10,20}$/.test(process.env.REACT_APP_META_PIXEL_ID || "") ? process.env.REACT_APP_META_PIXEL_ID : "";
let tagReady = false;
let metaReady = false;
let lastMetaPage = null;
let lastPage = null;
const reportedLeads = new Set();

export function readConsent() {
  try {
    const value = JSON.parse(localStorage.getItem(CONSENT_KEY));
    if (value?.version === 1 && Date.now() - value.time < 180 * 86400000) {
      return { analytics: value.analytics === true, ads: value.ads === true, chosen: true };
    }
  } catch {}
  return { analytics: false, ads: false, chosen: false };
}

function gtag(...args) {
  window.dataLayer = window.dataLayer || [];
  // gtag consumes Arguments objects, not custom objects containing form data.
  function command() { window.dataLayer.push(arguments); }
  command(...args);
}

// Meta Pixel yalnızca reklam ölçümü izniyle yüklenir. Otomatik olay ve form
// alanı toplama (autoConfig) kapalıdır; olaylara kişisel veri eklenmez.
function loadMetaPixel() {
  if (metaReady || !metaPixelId) return;
  if (!window.fbq) {
    const fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
    fbq.push = fbq; fbq.loaded = true; fbq.version = "2.0"; fbq.queue = [];
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  window.fbq("set", "autoConfig", false, metaPixelId);
  window.fbq("init", metaPixelId);
  metaReady = true;
}

function metaTrack(name, parameters = {}, options) {
  if (!metaReady || !readConsent().ads) return;
  window.fbq("trackSingle", metaPixelId, name, parameters, options);
}

// Yalnızca adreste o an bulunan, izin verilmiş ve biçimi doğru kampanya alanları.
function currentCampaign(consent) {
  const keys = [...(consent.analytics ? ["utm_source", "utm_medium", "utm_campaign", "utm_id"] : []), ...(consent.ads ? ["gclid", "gbraid", "wbraid"] : [])];
  const params = new URLSearchParams(window.location.search);
  const current = {};
  for (const key of keys) {
    const value = params.get(key);
    if (value && new RegExp(`^[a-zA-Z0-9_.-]{1,${key.startsWith("utm_") ? 100 : 200}}$`).test(value)) current[key] = value;
  }
  return current;
}

// GA4 reklam tıklamasını page_location içindeki gclid/utm ile eşleştirir; bunlar
// silinirse Ads'e aktarılan dönüşümler reklama bağlanamaz. Diğer sorgu alanları gitmez.
function measuredUrl(consent) {
  const query = new URLSearchParams(currentCampaign(consent)).toString();
  return window.location.origin + safePagePath() + (query ? `?${query}` : "");
}

export function applyConsent(consent) {
  const analytics = consent.analytics === true;
  const ads = consent.ads === true;
  if (ads) {
    loadMetaPixel();
    if (metaReady) window.fbq("consent", "grant");
  } else if (metaReady) {
    window.fbq("consent", "revoke");
    lastMetaPage = null;
  }
  if (gaId) window[`ga-disable-${gaId}`] = !analytics;
  if (!tagReady && ((analytics && gaId) || (ads && adsTarget))) {
    gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("set", "ads_data_redaction", true);
    gtag("js", new Date());
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${analytics && gaId ? gaId : adsTarget.split("/")[0]}`;
    document.head.appendChild(script);
    tagReady = true;
  }
  if (tagReady) {
    gtag("consent", "update", { analytics_storage: analytics ? "granted" : "denied", ad_storage: ads ? "granted" : "denied", ad_user_data: ads ? "granted" : "denied", ad_personalization: "denied" });
    const cleanUrl = measuredUrl({ analytics, ads });
    if (gaId && analytics) gtag("config", gaId, { send_page_view: false, page_location: cleanUrl, page_referrer: "", allow_google_signals: false, allow_ad_personalization_signals: false });
    if (adsTarget && ads) gtag("config", adsTarget.split("/")[0], { send_page_view: false, page_location: cleanUrl, page_referrer: "", allow_ad_personalization_signals: false });
  }
}

export function saveConsent(consent) {
  const value = { version: 1, analytics: consent.analytics === true, ads: consent.ads === true, time: Date.now() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
    if (!value.analytics && !value.ads) {
      sessionStorage.removeItem(SOURCE_KEY);
      sessionStorage.removeItem("ozpen_reported_leads");
    }
    // Clear our campaign fields when the corresponding permission is withdrawn.
    const source = JSON.parse(sessionStorage.getItem(SOURCE_KEY) || "{}");
    for (const key of Object.keys(source)) {
      if ((key.startsWith("utm_") && !value.analytics) || (!key.startsWith("utm_") && !value.ads)) delete source[key];
    }
    sessionStorage.setItem(SOURCE_KEY, JSON.stringify(source));
  } catch {}
  applyConsent(value);
  window.dispatchEvent(new Event("ozpen-consent"));
}

export function campaignSource() {
  const consent = readConsent();
  const keys = [...(consent.analytics ? ["utm_source", "utm_medium", "utm_campaign", "utm_id"] : []), ...(consent.ads ? ["gclid", "gbraid", "wbraid"] : [])];
  if (!keys.length) return {};
  let source = {};
  try { source = JSON.parse(sessionStorage.getItem(SOURCE_KEY) || "{}"); } catch {}
  const current = currentCampaign(consent);
  // A new campaign replaces the old one instead of mixing different visits.
  if (Object.keys(current).length) source = current;
  const safe = Object.fromEntries(keys.filter((key) => typeof source[key] === "string" && /^[a-zA-Z0-9_.-]{1,200}$/.test(source[key])).map((key) => [key, source[key]]));
  try { sessionStorage.setItem(SOURCE_KEY, JSON.stringify(safe)); } catch {}
  return safe;
}

export function pageService() {
  if (window.location.pathname === "/ankara-pvc-pencere") return "PVC Pencere";
  if (window.location.pathname === "/ankara-cam-balkon") return "Cam Balkon";
  return "";
}

function safeEvent(name, parameters = {}) {
  const path = safePagePath();
  const service = ["PVC Pencere", "PVC Kapı", "Cam Balkon", "Hepsi"].includes(parameters.service) ? parameters.service : pageService();
  return { service, page_path: path, page_location: measuredUrl(readConsent()), page_referrer: "", page_title: "Özpen PVC", ...(name === "generate_lead" && /^[a-f0-9]{32}$/.test(parameters.lead_id || "") ? { lead_id: parameters.lead_id } : {}) };
}

export function trackPageView() {
  const metaPath = safePagePath();
  if (readConsent().ads && lastMetaPage !== metaPath) {
    lastMetaPage = metaPath;
    metaTrack("PageView");
  }
  if (!readConsent().analytics) { lastPage = null; return; }
  const path = safePagePath();
  if (lastPage === path) return;
  lastPage = path;
  if (gaId && tagReady) gtag("event", "page_view", { ...safeEvent("page_view"), send_to: gaId });
}

export function trackContact(name) {
  if (!["phone_click", "whatsapp_click"].includes(name)) return;
  const consent = readConsent();
  if (!consent.analytics && !consent.ads) return;
  const parameters = safeEvent(name);
  const eventKey = createRequestKey();
  // This Ads action measures phone-link clicks, never form submissions or WhatsApp.
  if (name === "phone_click" && consent.ads && adsTarget && tagReady) {
    gtag("event", "conversion", {
      ...parameters, send_to: adsTarget, transaction_id: eventKey,
      value: 1.0, currency: "TRY",
    });
  }
  if (consent.ads) metaTrack("Contact", { content_category: parameters.service || undefined, contact_method: name === "phone_click" ? "phone" : "whatsapp" });
  if (!consent.analytics) return;
  if (gaId && tagReady) gtag("event", name, { ...parameters, send_to: gaId });
  // First-party reporting works independently of Google account configuration.
  try {
    fetch(`${API_BASE}/contact-events.php`, {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ event_key: eventKey, event_name: name, service: parameters.service, page_path: parameters.page_path, analytics_consent: true }),
    }).catch(() => {});
  } catch {}
}

export function trackSavedLead(id, service) {
  if (!/^[a-f0-9]{32}$/.test(id) || reportedLeads.has(id)) return;
  const consent = readConsent();
  if (!consent.analytics && !consent.ads) return;
  let seen = [];
  try { seen = JSON.parse(sessionStorage.getItem("ozpen_reported_leads") || "[]"); } catch {}
  if (Array.isArray(seen) && seen.includes(id)) return;
  const params = safeEvent("generate_lead", { service, lead_id: id });
  // eventID, ileride Conversions API eklenirse aynı talebin iki kez sayılmasını önler.
  if (consent.ads) metaTrack("Lead", { content_category: params.service || undefined }, { eventID: id });
  if (consent.analytics && gaId && tagReady) gtag("event", "generate_lead", { ...params, send_to: gaId });
  reportedLeads.add(id);
  try { sessionStorage.setItem("ozpen_reported_leads", JSON.stringify([...(Array.isArray(seen) ? seen : []), id].slice(-100))); } catch {}
}
