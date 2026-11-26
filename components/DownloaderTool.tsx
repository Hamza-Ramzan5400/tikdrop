"use client";
import { useEffect, useRef, useState } from "react";
import ResultCard from "./ResultCard";
import MiniDemo from "./MiniDemo";
import type { ResolvedMedia } from "@/lib/providers/types";

type Status = "idle" | "loading" | "done" | "error";

// Shown in rotation while fetching so a slow upstream never looks "stuck".
const LOADING_MSGS = [
  "Fetching your video…",
  "Talking to TikTok…",
  "Still working — TikTok can be slow sometimes…",
  "Almost there, preparing your download…",
];

export default function DownloaderTool() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<ResolvedMedia | null>(null);
  const [msgIdx, setMsgIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "loading") return;
    setMsgIdx(0);
    const iv = setInterval(() => setMsgIdx((i) => Math.min(i + 1, LOADING_MSGS.length - 1)), 4000);
    return () => clearInterval(iv);
  }, [status]);

  // Bring the result to the user — never make them hunt for it.
  useEffect(() => {
    if (status === "done") resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [status]);

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setUrl(text);
    } catch {
      inputRef.current?.focus(); // clipboard permission denied — let the user paste manually
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return; // double-click / double-tap guard
    setStatus("loading"); setError(""); setResult(null);
    try {
      const res = await fetch("/api/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setResult(json.data as ResolvedMedia);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="w-full">
      <form id="tool-form" onSubmit={handleSubmit} className="rounded-3xl bg-emeralddeep p-5 shadow-2xl ring-1 ring-white/10 sm:p-6">
        <div className="mb-4 flex gap-2" role="tablist" aria-label="Download type">
          {["Video", "MP3", "Photo"].map((t, i) => (
            <span key={t} className={`rounded-full px-4 py-1.5 text-sm font-bold ${i === 0 ? "bg-limebrand text-emeralddeep" : "bg-white/10 text-cream/80"}`}>{t}</span>
          ))}
        </div>
        <label htmlFor="tiktok-url" className="sr-only">TikTok video link</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="tiktok-url" ref={inputRef} value={url} onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste TikTok link here…"
            inputMode="url" autoComplete="off"
            className="min-w-0 flex-1 rounded-2xl border-2 border-transparent bg-cream px-4 py-3.5 text-emeralddeep placeholder:text-emeralddeep/40 focus:border-limebrand focus:outline-none focus:ring-4 focus:ring-limebrand/30"
          />
          <button type="button" onClick={handlePaste}
            className="rounded-2xl bg-white/10 px-4 py-3 font-bold text-cream transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-limebrand active:scale-95">
            Paste
          </button>
        </div>
        <button type="submit" disabled={status === "loading"} aria-live="polite"
          className="mt-3 w-full rounded-2xl bg-gradient-to-r from-limebrand to-emeraldbrand py-4 text-lg font-black text-white shadow-lg transition hover:brightness-110 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-limebrand/50 active:scale-[.99] disabled:cursor-wait disabled:opacity-70">
          {status === "loading" ? LOADING_MSGS[msgIdx] : "Download"}
        </button>
        {status === "loading" && (
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10" aria-live="polite">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-limebrand to-coral" />
          </div>
        )}
        {status === "error" && (
          <p role="alert" className="mt-4 rounded-xl bg-coral/15 px-4 py-3 text-sm font-medium text-[#FFD9D3]">{error}</p>
        )}
        <p className="mt-3 text-center text-xs text-cream/60">Free · No watermark · No sign-up · HD quality</p>
      </form>
      <MiniDemo />
      {status === "done" && result && <div className="mt-5 scroll-mt-24" ref={resultRef}><ResultCard data={result} /></div>}
    </div>
  );
}
