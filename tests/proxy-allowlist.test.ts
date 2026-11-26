import { describe, it, expect } from "vitest";
import { isAllowedProxyUrl, safeFilename } from "@/lib/proxy-allowlist";

describe("isAllowedProxyUrl (SSRF guard)", () => {
  it("allows tiktokcdn and tikwm https URLs", () => {
    expect(isAllowedProxyUrl("https://v16.tiktokcdn.com/video.mp4").ok).toBe(true);
    expect(isAllowedProxyUrl("https://www.tikwm.com/api/").ok).toBe(true);
  });
  it("blocks internal / arbitrary hosts", () => {
    expect(isAllowedProxyUrl("https://169.254.169.254/latest/meta-data/").ok).toBe(false);
    expect(isAllowedProxyUrl("https://localhost/admin").ok).toBe(false);
    expect(isAllowedProxyUrl("https://evil-tiktokcdn.com/x.mp4").ok).toBe(false);
    expect(isAllowedProxyUrl("https://tiktokcdn.com.evil.com/x.mp4").ok).toBe(false);
  });
  it("blocks http and credential URLs and garbage", () => {
    expect(isAllowedProxyUrl("http://v16.tiktokcdn.com/x.mp4").ok).toBe(false);
    expect(isAllowedProxyUrl("https://user:pass@v16.tiktokcdn.com/x.mp4").ok).toBe(false);
    expect(isAllowedProxyUrl("not-a-url").ok).toBe(false);
    expect(isAllowedProxyUrl("").ok).toBe(false);
  });
});

describe("safeFilename", () => {
  it("strips unsafe characters", () => {
    expect(safeFilename("../../etc/passwd", "mp4")).toBe("etc-passwd.mp4");
    expect(safeFilename("My Video!! 2024", "mp3")).toBe("My-Video-2024.mp3");
  });
});
