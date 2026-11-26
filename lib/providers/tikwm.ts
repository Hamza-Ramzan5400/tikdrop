import { MediaProvider, ProviderError, ResolvedMedia } from "./types";

// Maps a raw TikWM API payload to our stable internal shape.
// Pure function — unit-tested with fixtures.
export function mapTikwmResponse(json: unknown): ResolvedMedia {
  const root = json as { code?: number; msg?: string; data?: Record<string, unknown> } | null;
  if (!root || root.code !== 0 || !root.data) {
    throw new ProviderError(
      `TikWM error: ${root?.msg ?? "empty response"}`,
      "We couldn't fetch that video. It may be private, deleted, or the service is busy — please try again.",
    );
  }
  const d = root.data;
  const author = (d.author ?? {}) as Record<string, string>;
  const musicInfo = (d.music_info ?? {}) as Record<string, string>;
  const images = Array.isArray(d.images) ? (d.images as string[]) : [];
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    id: String(d.id ?? ""),
    title: str(d.title) || "TikTok video",
    cover: str(d.cover) || str(d.origin_cover),
    author: { name: str(author.nickname), uniqueId: str(author.unique_id), avatar: str(author.avatar) },
    duration: typeof d.duration === "number" ? d.duration : 0,
    playUrl: str(d.play),
    // hdplay is the no-watermark HD file. Never fall back to wmplay (that one HAS a watermark).
    hdPlayUrl: str(d.hdplay),
    wmUrl: str(d.wmplay),
    imageUrl: str(d.origin_cover) || str(d.cover),
    musicUrl: str(d.music) || str(musicInfo.play),
    musicTitle: str(musicInfo.title),
    images,
    isPhoto: images.length > 0,
  };
}

// TikWM's free tier allows ~1 request/second and reports it inside a 200
// response as code !== 0 with a "limit" message. That failure is transient:
// waiting ~1.3s and retrying succeeds. (Previously this was treated as a
// hard error, so any burst — a double-click, two tabs, two visitors on one
// server — failed instantly.)
export function isRateLimitResponse(json: unknown): boolean {
  const root = json as { code?: number; msg?: string } | null;
  if (!root || root.code === 0) return false;
  return /limit|too many|rate/i.test(root.msg ?? "");
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Serialize our own calls to TikWM with a minimum gap so one server process
// never trips the 1 req/sec free limit by itself, no matter how many users
// click at the same moment. Requests queue instead of failing.
const MIN_GAP_MS = 1100;
let queue: Promise<unknown> = Promise.resolve();
let lastCallAt = 0;

function schedule<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const wait = Math.max(0, lastCallAt + MIN_GAP_MS - Date.now());
    if (wait > 0) await sleep(wait);
    lastCallAt = Date.now();
    return fn();
  });
  queue = run.catch(() => undefined);
  return run;
}

export const tikwmProvider: MediaProvider = {
  name: "tikwm",
  async resolve(tiktokUrl: string): Promise<ResolvedMedia> {
    const base = process.env.TIKWM_API_URL || "https://www.tikwm.com/api/";
    const endpoint = `${base}?url=${encodeURIComponent(tiktokUrl)}&hd=1`;
    return schedule(async () => {
      let lastErr: unknown;
      // Up to 4 attempts. Rate-limit replies wait >1s before retrying;
      // transient network/5xx failures use a shorter backoff.
      for (let attempt = 0; attempt < 4; attempt++) {
        try {
          const res = await fetch(endpoint, {
            headers: { "User-Agent": "TikDrop/1.0" },
            signal: AbortSignal.timeout(15000),
          });
          if (res.status === 429 || res.status >= 500) throw new Error(`upstream ${res.status}`);
          if (!res.ok) throw new ProviderError(`upstream ${res.status}`, "The download service is unavailable right now. Please try again in a moment.");
          const json = await res.json();
          if (isRateLimitResponse(json)) {
            lastErr = new Error("tikwm rate limit");
            if (attempt < 3) { await sleep(1300 * (attempt + 1)); continue; }
            throw new ProviderError("TikWM rate limit after retries", "The download service is busy right now. Please wait a few seconds and try again.");
          }
          return mapTikwmResponse(json);
        } catch (err) {
          if (err instanceof ProviderError) throw err;
          lastErr = err;
          if (attempt < 3) await sleep(700 * (attempt + 1));
        }
      }
      console.error("[tikwm] resolve failed", lastErr);
      throw new ProviderError("TikWM unreachable after retries", "The download service is busy right now. Please try again in a few seconds.");
    });
  },
};
