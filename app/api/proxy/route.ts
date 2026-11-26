import { NextResponse } from "next/server";
import { isAllowedProxyUrl, safeFilename } from "@/lib/proxy-allowlist";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

// TikTok's CDN can be slow to send headers (10-20s from some regions), and a
// multi-MB video takes far longer than that to stream. So the timeout must
// cover ONLY the wait for headers — never the body transfer. The previous
// version used one 30s AbortSignal for the whole fetch, which aborted slow
// downloads mid-stream and made the tool look broken.
const HEADER_TIMEOUT_MS = 60_000;
const FETCH_ATTEMPTS = 2;

async function fetchUpstream(url: string): Promise<Response> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < FETCH_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), HEADER_TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": BROWSER_UA, Referer: "https://www.tiktok.com/" },
        signal: controller.signal,
      });
      // Headers are in — the body may stream for as long as it needs.
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
    }
  }
  throw lastErr;
}

// Streams an allowed TikTok CDN file back as an attachment (forces download, avoids CORS).
export async function GET(req: Request) {
  const ip = clientIp(req);
  const rl = rateLimit(`proxy:${ip}`, 30, 60_000);
  if (!rl.allowed) return NextResponse.json({ error: "Too many downloads. Please wait a moment." }, { status: 429 });

  const params = new URL(req.url).searchParams;
  const check = isAllowedProxyUrl(params.get("url"));
  if (!check.ok) return NextResponse.json({ error: check.error }, { status: 400 });

  const name = safeFilename(params.get("name") ?? "tikdrop-video", params.get("ext") ?? "mp4");

  let upstream: Response;
  try {
    upstream = await fetchUpstream(String(check.url));
  } catch (err) {
    console.error("[api/proxy] fetch failed", err);
    return NextResponse.json({ error: "Could not fetch that file. The link may have expired — fetch it again from the tool." }, { status: 502 });
  }
  if (!upstream.ok || !upstream.body) {
    return NextResponse.json({ error: "That download link has expired. Please run the tool again." }, { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Disposition", `attachment; filename="${name}"`);
  headers.set("Content-Type", upstream.headers.get("content-type") ?? "application/octet-stream");
  const len = upstream.headers.get("content-length");
  if (len) headers.set("Content-Length", len);
  return new NextResponse(upstream.body, { status: 200, headers });
}
