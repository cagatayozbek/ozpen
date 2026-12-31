beforeEach(() => {
  vi.resetModules();
  localStorage.clear(); sessionStorage.clear();
  document.querySelectorAll('script[src*="googletagmanager"]').forEach((script) => script.remove());
  delete window.dataLayer;
  window.history.replaceState({}, "", "/ankara-pvc-pencere?phone=05550000000&utm_source=google&utm_medium=cpc&gclid=sample");
  process.env.REACT_APP_GA4_ID = "G-TEST123";
  process.env.REACT_APP_ADS_PHONE_CONVERSION = "AW-123456/test-label";
  global.fetch = vi.fn().mockResolvedValue({ok:true});
});
afterEach(() => {
  delete process.env.REACT_APP_GA4_ID;
  delete process.env.REACT_APP_ADS_PHONE_CONVERSION;
  window.history.replaceState({}, "", "/");
});
const commands = () => (window.dataLayer || []).map((args) => Array.from(args));

test("no permission means no Google scripts, attribution persistence or click events", async () => {
  const m = await import("./measurement");
  m.applyConsent(m.readConsent()); m.trackContact("phone_click"); m.trackSavedLead("a".repeat(32),"PVC Pencere");
  expect(m.campaignSource()).toEqual({});
  expect(window.dataLayer).toBeUndefined();
  expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});

test("analytics permission sends sanitized clicks and one saved-lead event; Ads remains blocked", async () => {
  const m = await import("./measurement");
  m.saveConsent({analytics:true,ads:false});
  expect(m.campaignSource()).toEqual({utm_source:"google",utm_medium:"cpc"});
  m.trackPageView(); m.trackPageView();
  m.trackContact("whatsapp_click");
  m.trackSavedLead("b".repeat(32),"PVC Pencere");
  m.trackSavedLead("b".repeat(32),"PVC Pencere");
  const events = commands().filter(([type]) => type === "event");
  expect(events.filter(([,name]) => name === "generate_lead")).toHaveLength(1);
  expect(events.filter(([,name]) => name === "page_view")).toHaveLength(1);
  expect(events.some(([,name]) => name === "conversion")).toBe(false);
  expect(JSON.stringify(events)).not.toMatch(/05550000000|gclid|phone=/);
  const body = JSON.parse(fetch.mock.calls[0][1].body);
  expect(body).toMatchObject({event_name:"whatsapp_click",page_path:"/ankara-pvc-pencere",analytics_consent:true});
  expect(Object.keys(body).sort()).toEqual(["analytics_consent","event_key","event_name","page_path","service"]);
});

test("Ads-only permission measures phone clicks, never forms or WhatsApp; revocation stops events", async () => {
  const m = await import("./measurement");
  m.saveConsent({analytics:false,ads:true});
  expect(m.campaignSource()).toEqual({gclid:"sample"});
  m.trackSavedLead("c".repeat(32),"Cam Balkon");
  m.trackContact("whatsapp_click");
  expect(commands().some(([,name]) => name === "conversion")).toBe(false);
  m.trackContact("phone_click");
  const conversions = commands().filter(([,name]) => name === "conversion");
  expect(conversions).toHaveLength(1);
  expect(conversions[0][2]).toMatchObject({send_to:"AW-123456/test-label",value:1,currency:"TRY"});
  expect(conversions[0][2].transaction_id).toMatch(/^[a-f0-9-]{36}$/);
  expect(JSON.stringify(conversions)).not.toContain("05550000000");
  expect(commands().some(([,name]) => name === "generate_lead")).toBe(false);
  m.saveConsent({analytics:false,ads:false});
  const count = commands().length;
  m.trackContact("phone_click");
  expect(commands()).toHaveLength(count);
  expect(m.campaignSource()).toEqual({});
  expect(fetch).not.toHaveBeenCalled();
});

test("with both permissions one phone click sends one Ads conversion and one first-party event", async () => {
  const m = await import("./measurement");
  m.saveConsent({analytics:true,ads:true});
  m.trackContact("phone_click");
  const conversion = commands().filter(([,name]) => name === "conversion");
  expect(conversion).toHaveLength(1);
  expect(commands().filter(([,name]) => name === "phone_click")).toHaveLength(1);
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(JSON.parse(fetch.mock.calls[0][1].body).event_key).toBe(conversion[0][2].transaction_id);
  m.trackSavedLead("f".repeat(32), "Cam Balkon");
  expect(commands().filter(([,name]) => name === "conversion")).toHaveLength(1);
  expect(commands().filter(([,name]) => name === "generate_lead")).toHaveLength(1);
});

test("GA4 page_location keeps only permitted campaign fields so Ads clicks can be attributed", async () => {
  const locations = () => commands().filter(([type,name]) => (type === "config" && name === "G-TEST123") || (type === "event" && ["page_view","generate_lead"].includes(name))).map((c) => new URL(c[2].page_location));
  const m = await import("./measurement");
  m.saveConsent({analytics:true,ads:true});
  m.trackPageView();
  m.trackSavedLead("e".repeat(32),"PVC Pencere");
  expect(locations()).toHaveLength(3);
  for (const url of locations()) {
    expect(url.pathname).toBe("/ankara-pvc-pencere");
    expect(Object.fromEntries(url.searchParams)).toEqual({utm_source:"google",utm_medium:"cpc",gclid:"sample"});
  }
  window.dataLayer.length = 0;
  m.saveConsent({analytics:true,ads:false});
  expect(Object.fromEntries(locations()[0].searchParams)).toEqual({utm_source:"google",utm_medium:"cpc"});
});

describe("Meta Pixel", () => {
  beforeEach(() => { process.env.REACT_APP_META_PIXEL_ID = "1234567890123"; delete window.fbq; delete window._fbq; document.querySelectorAll('script[src*="fbevents"]').forEach((s) => s.remove()); });
  afterEach(() => { delete process.env.REACT_APP_META_PIXEL_ID; });
  const fbCalls = () => (window.fbq?.queue || []).map((args) => Array.from(args));

  test("analytics-only permission never loads Meta", async () => {
    const m = await import("./measurement");
    m.saveConsent({analytics:true,ads:false});
    m.trackPageView(); m.trackContact("phone_click"); m.trackSavedLead("c".repeat(32),"Cam Balkon");
    expect(window.fbq).toBeUndefined();
    expect(document.querySelector('script[src*="fbevents"]')).toBeNull();
  });

  test("ads permission sends PageView, Contact and one Lead without personal data", async () => {
    const m = await import("./measurement");
    m.saveConsent({analytics:false,ads:true});
    m.trackPageView(); m.trackPageView();
    m.trackContact("whatsapp_click");
    m.trackSavedLead("d".repeat(32),"Cam Balkon"); m.trackSavedLead("d".repeat(32),"Cam Balkon");
    const calls = fbCalls();
    expect(calls).toContainEqual(["set","autoConfig",false,"1234567890123"]);
    const tracked = calls.filter(([type]) => type === "trackSingle").map(([, , name]) => name);
    expect(tracked).toEqual(["PageView","Contact","Lead"]);
    expect(calls.find(([, , name]) => name === "Lead")[4]).toEqual({eventID:"d".repeat(32)});
    expect(JSON.stringify(calls)).not.toMatch(/05550000000|phone=/);
  });

  test("withdrawing ads permission revokes and stops events", async () => {
    const m = await import("./measurement");
    m.saveConsent({analytics:false,ads:true});
    m.saveConsent({analytics:false,ads:false});
    const before = fbCalls().length;
    m.trackContact("phone_click");
    expect(fbCalls()).toContainEqual(["consent","revoke"]);
    expect(fbCalls().length).toBe(before);
  });
});
