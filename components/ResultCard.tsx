"use client";
import type { ResolvedMedia } from "@/lib/providers/types";

function proxyHref(url: string, name: string, ext: string) {
  return `/api/proxy?url=${encodeURIComponent(url)}&name=${encodeURIComponent(name)}&ext=${ext}`;
}

const btn =
  "block rounded-xl px-4 py-3 text-center text-sm font-bold shadow transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-coral active:translate-y-0 active:scale-[.98]";

export default function ResultCard({ data }: { data: ResolvedMedia }) {
  const baseName = `tikdrop-${data.id || "video"}`;
  return (
    <div className="animate-fadeUp overflow-hidden rounded-2xl bg-white shadow-xl">
      <div className="flex gap-4 p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={data.cover} alt="" className="h-28 w-20 rounded-xl object-cover" />
        <div className="min-w-0">
          <p className="line-clamp-2 font-bold text-emeralddeep [overflow-wrap:anywhere]">{data.title}</p>
          <p className="mt-1 text-sm text-emeralddeep/60">
            {data.author.name} {data.author.uniqueId && <span>@{data.author.uniqueId}</span>}
            {data.duration > 0 && <span> · {data.duration}s</span>}
          </p>
          {data.musicTitle && <p className="mt-1 truncate text-xs text-emeralddeep/50">♪ {data.musicTitle}</p>}
        </div>
      </div>
      <div className="grid gap-2 p-4 pt-0 sm:grid-cols-2">
        {data.hdPlayUrl && (
          <a className={`${btn} bg-gradient-to-r from-emeraldbrand to-limebrand text-white sm:col-span-2`} href={proxyHref(data.hdPlayUrl, baseName + "-hd", "mp4")}>
            Download HD — No Watermark (MP4)
          </a>
        )}
        {data.playUrl && (
          <a className={`${btn} bg-emeralddeep text-cream`} href={proxyHref(data.playUrl, baseName, "mp4")}>
            Download MP4
          </a>
        )}
        {data.musicUrl && (
          <a className={`${btn} bg-coral text-white`} href={proxyHref(data.musicUrl, baseName + "-audio", "mp3")}>
            Download MP3 (Audio)
          </a>
        )}
        {data.wmUrl && (
          <a className={`${btn} bg-white text-emeralddeep ring-1 ring-emeralddeep/25 hover:ring-emeralddeep/50`} href={proxyHref(data.wmUrl, baseName + "-watermark", "mp4")}>
            Download — With Watermark
          </a>
        )}
        {data.imageUrl && (
          <a className={`${btn} bg-white text-emeralddeep ring-1 ring-emeralddeep/25 hover:ring-emeralddeep/50`} href={proxyHref(data.imageUrl, baseName + "-cover", "jpg")}>
            Download Image (Cover)
          </a>
        )}
      </div>
      {data.images.length > 0 && (
        <div className="p-4 pt-0">
          <p className="mb-2 text-sm font-bold text-emeralddeep">Photos ({data.images.length})</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {data.images.map((img, i) => (
              <a key={i} href={proxyHref(img, `${baseName}-photo-${i + 1}`, "jpg")} className="group relative overflow-hidden rounded-lg focus-visible:ring-2 focus-visible:ring-coral">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={`Slide ${i + 1}`} className="aspect-[3/4] w-full object-cover transition group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-emeralddeep/80 py-1 text-center text-[11px] font-bold text-cream">Download</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
