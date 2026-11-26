import { describe, it, expect, beforeEach } from "vitest";
import { rateLimit, rateLimitClear } from "@/lib/rate-limit";

describe("rateLimit", () => {
  beforeEach(() => rateLimitClear());
  it("allows up to the limit then blocks", () => {
    expect(rateLimit("ip1", 3, 60_000).allowed).toBe(true);
    expect(rateLimit("ip1", 3, 60_000).allowed).toBe(true);
    expect(rateLimit("ip1", 3, 60_000).allowed).toBe(true);
    const blocked = rateLimit("ip1", 3, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);
  });
  it("tracks keys independently", () => {
    rateLimit("a", 1, 60_000);
    expect(rateLimit("a", 1, 60_000).allowed).toBe(false);
    expect(rateLimit("b", 1, 60_000).allowed).toBe(true);
  });
});
