// SSRF guard for /api/proxy: only TikTok CDN / TikWM media hosts may be proxied.
const SUFFIXES = [".tiktokcdn.com", ".tiktokcdn-us.com", ".tikwm.com", ".ibyteimg.com"];
const EXACT = new Set(["www.tikwm.com", "api.tikwm.com", "tikwm.com"]);

export function isAllowedProxyUrl(raw: unknown): { ok: true; url: URL } | { ok: false; error: string } {
  if (typeof raw !== "string" || !raw) return { ok: false, error: "Missing url." };
  let url: URL;
  try { url = new URL(raw); } catch { return { ok: false, error: "Invalid url." }; }
  if (url.protocol !== "https:") return { ok: false, error: "Only https media URLs are allowed." };
  const host = url.hostname.toLowerCase();
  const allowed = EXACT.has(host) || SUFFIXES.some((s) => host.endsWith(s));
  if (!allowed) return { ok: false, error: "Host not allowed." };
  if (url.username || url.password) return { ok: false, error: "Credentials in URL are not allowed." };
  return { ok: true, url };
}

export function safeFilename(input: string, ext: string): string {
  const clean = input.replace(/[^a-zA-Z0-9-_]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "tikdrop";
  const cleanExt = ext.replace(/[^a-z0-9]/gi, "").slice(0, 5) || "mp4";
  return `${clean}.${cleanExt}`;
}
