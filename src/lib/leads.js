export const PRIVACY_VERSION = "2026-11-16";
export const API_BASE = (process.env.REACT_APP_API_BASE || "/php-backend/api").replace(/\/$/, "");

export function createRequestKey() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  const bytes = window.crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function safePagePath(path = window.location.pathname) {
  const paths = ["/", "/perakende", "/ev-pencere-kapi", "/ankara-pvc-pencere", "/ankara-cam-balkon", "/iletisim", "/kurumsal", "/referanslar"];
  if (paths.includes(path)) return path;
  return path.startsWith("/urunler") ? "/urunler" : "/";
}

export async function saveLead(payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`${API_BASE}/leads.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const result = await response.json();
    if (!response.ok || result.success !== true || !/^[a-f0-9]{32}$/.test(result.id || "")) {
      throw new Error(response.status === 422 || response.status === 429 ? result.message : "Kayıt yapılamadı. Tekrar deneyin veya 0312 395 56 03 numarasından bizi arayın.");
    }
    return result;
  } catch (error) {
    if (error.name === "AbortError" || error instanceof TypeError || error instanceof SyntaxError) {
      throw new Error("Bağlantı kurulamadı. Bilgileriniz formda duruyor; tekrar deneyebilir veya bizi arayabilirsiniz.");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
