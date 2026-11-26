import { describe, it, expect } from "vitest";
import { mapTikwmResponse } from "@/lib/providers/tikwm";
import { ProviderError } from "@/lib/providers/types";
import videoFixture from "./fixtures/tikwm-video.json";
import photoFixture from "./fixtures/tikwm-photo.json";

describe("mapTikwmResponse", () => {
  it("maps a video response", () => {
    const m = mapTikwmResponse(videoFixture);
    expect(m.id).toBe("7340000000000000000");
    expect(m.hdPlayUrl).toContain("hd.mp4");
    expect(m.playUrl).toContain("play.mp4");
    expect(m.musicUrl).toContain(".mp3");
    expect(m.wmUrl).toContain("wm.mp4");
    expect(m.imageUrl).toContain("origin.jpg");
    expect(m.author.uniqueId).toBe("creator");
    expect(m.isPhoto).toBe(false);
    expect(m.images).toEqual([]);
  });
  it("maps a photo slideshow response", () => {
    const m = mapTikwmResponse(photoFixture);
    expect(m.isPhoto).toBe(true);
    expect(m.images).toHaveLength(2);
  });
  it("throws ProviderError on failure code (private/deleted)", () => {
    expect(() => mapTikwmResponse({ code: -1, msg: "Url parsing is failed" })).toThrow(ProviderError);
  });
  it("throws ProviderError on null / empty payloads", () => {
    expect(() => mapTikwmResponse(null)).toThrow(ProviderError);
    expect(() => mapTikwmResponse({})).toThrow(ProviderError);
    expect(() => mapTikwmResponse({ code: 0 })).toThrow(ProviderError);
  });
});

import { isRateLimitResponse } from "@/lib/providers/tikwm";

describe("isRateLimitResponse", () => {
  it("detects TikWM free-limit payloads", () => {
    expect(isRateLimitResponse({ code: -1, msg: "Free Api Limit: 1 request/second." })).toBe(true);
    expect(isRateLimitResponse({ code: 429, msg: "Too many requests" })).toBe(true);
  });
  it("ignores success and unrelated errors", () => {
    expect(isRateLimitResponse({ code: 0, msg: "success" })).toBe(false);
    expect(isRateLimitResponse({ code: -1, msg: "Video not found" })).toBe(false);
    expect(isRateLimitResponse(null)).toBe(false);
  });
});
