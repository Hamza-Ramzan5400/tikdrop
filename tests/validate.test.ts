import { describe, it, expect } from "vitest";
import { validateTikTokUrl } from "@/lib/validate";

describe("validateTikTokUrl", () => {
  it("accepts a standard tiktok.com video URL", () => {
    const r = validateTikTokUrl("https://www.tiktok.com/@user/video/7340000000000000000");
    expect(r.ok).toBe(true);
  });
  it("accepts vm.tiktok.com and vt.tiktok.com short links", () => {
    expect(validateTikTokUrl("https://vm.tiktok.com/ABC123/").ok).toBe(true);
    expect(validateTikTokUrl("https://vt.tiktok.com/XYZ789/").ok).toBe(true);
  });
  it("rejects empty input", () => {
    expect(validateTikTokUrl("").ok).toBe(false);
    expect(validateTikTokUrl("   ").ok).toBe(false);
    expect(validateTikTokUrl(null).ok).toBe(false);
    expect(validateTikTokUrl(undefined).ok).toBe(false);
  });
  it("rejects non-TikTok hosts", () => {
    expect(validateTikTokUrl("https://www.youtube.com/watch?v=1").ok).toBe(false);
    expect(validateTikTokUrl("https://tiktok.com.evil.com/@u/video/1").ok).toBe(false);
  });
  it("rejects garbage and non-http schemes", () => {
    expect(validateTikTokUrl("not a url at all").ok).toBe(false);
    expect(validateTikTokUrl("javascript://tiktok.com/%0aalert(1)").ok).toBe(false);
  });
  it("rejects over-long input", () => {
    expect(validateTikTokUrl("https://www.tiktok.com/" + "a".repeat(3000)).ok).toBe(false);
  });
});
