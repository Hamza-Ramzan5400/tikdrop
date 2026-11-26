import { NextResponse } from "next/server";
import { validateTikTokUrl } from "@/lib/validate";
import { provider, ProviderError } from "@/lib/providers";
import { cacheGet, cacheSet } from "@/lib/cache";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import type { ResolvedMedia } from "@/lib/providers/types";

export const runtime = "nodejs";

// In-flight dedupe: simultaneous requests for the same URL (double-clicks,
// two tabs) share one upstream call instead of bursting the free API.
const pending = new Map<string, Promise<ResolvedMedia>>();
function resolveShared(url: string): Promise<ResolvedMedia> {
  const existing = pending.get(url);
  if (existing) return existing;
  const p = provider.resolve(url).finally(() => pending.delete(url));
  pending.set(url, p);
  return p;
}

// 20 resolves / minute / IP — generous for users, blocks scrapers abusing the free API.
const LIMIT = 20;
const WINDOW_MS = 60_000;

export async function POST(req: Request) {
  const ip = clientIp(req);
  const rl = rateLimit(`resolve:${ip}`, LIMIT, WINDOW_MS);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few seconds and try again." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  let body: unknown;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const input = (body as { url?: unknown })?.url;
  const validation = validateTikTokUrl(input);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const cached = cacheGet<ResolvedMedia>(validation.url);
  if (cached) return NextResponse.json({ data: cached, cached: true });

  try {
    const data = await resolveShared(validation.url);
    if (!data.hdPlayUrl && !data.playUrl && !data.isPhoto) {
      return NextResponse.json(
        { error: "No downloadable video was found for that link. It may be private or deleted." },
        { status: 404 },
      );
    }
    cacheSet(validation.url, data);
    return NextResponse.json({ data });
  } catch (err) {
    if (err instanceof ProviderError) {
      console.error("[api/resolve]", err.message);
      return NextResponse.json({ error: err.userMessage }, { status: err.status });
    }
    console.error("[api/resolve] unexpected", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
