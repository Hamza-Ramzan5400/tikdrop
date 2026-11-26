export interface ResolvedMedia {
  id: string;
  title: string;
  cover: string;
  author: { name: string; uniqueId: string; avatar: string };
  duration: number;
  playUrl: string;       // no-watermark standard MP4 (may be empty)
  hdPlayUrl: string;     // no-watermark HD MP4 (may be empty)
  wmUrl: string;         // WITH watermark MP4 — TikTok's watermark carries the @username (may be empty)
  imageUrl: string;      // full-size cover image (origin_cover), may be empty
  musicUrl: string;
  musicTitle: string;
  images: string[];      // slideshow photos, empty for videos
  isPhoto: boolean;
}

export interface MediaProvider {
  name: string;
  resolve(tiktokUrl: string): Promise<ResolvedMedia>;
}

export class ProviderError extends Error {
  constructor(message: string, public userMessage: string, public status = 502) {
    super(message);
    this.name = "ProviderError";
  }
}
