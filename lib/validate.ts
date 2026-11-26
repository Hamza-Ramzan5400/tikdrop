// TikTok URL validation — strict, no user input reaches a fetch unchecked.
const TIKTOK_HOSTS = new Set([
  "tiktok.com", "www.tiktok.com", "m.tiktok.com",
  "vm.tiktok.com", "vt.tiktok.com",
]);

export type ValidationResult =
  | { ok: true; url: string }
  | { ok: false; error: string };

export function validateTikTokUrl(input: unknown): ValidationResult {
  if (typeof input !== "string" || !input.trim()) {
    return { ok: false, error: "Please paste a TikTok link first." };
  }
  const trimmed = input.trim();
  if (trimmed.length > 2048) return { ok: false, error: "That link is too long." };
  // Allow a bare pasted link inside surrounding text: take first URL-like token
  const candidate = trimmed.split(/\s+/).find((t) => t.includes("tiktok")) ?? trimmed;
  let parsed: URL;
  try {
    parsed = new URL(candidate.startsWith("http") ? candidate : `https://${candidate}`);
  } catch {
    return { ok: false, error: "That doesn't look like a valid link." };
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return { ok: false, error: "Only http(s) links are supported." };
  }
  if (!TIKTOK_HOSTS.has(parsed.hostname.toLowerCase())) {
    return { ok: false, error: "Please paste a TikTok link (tiktok.com, vm.tiktok.com or vt.tiktok.com)." };
  }
  return { ok: true, url: parsed.toString() };
}

export function isTikTokHost(hostname: string): boolean {
  return TIKTOK_HOSTS.has(hostname.toLowerCase());
}
