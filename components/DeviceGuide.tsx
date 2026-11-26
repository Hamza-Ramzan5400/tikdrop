"use client";
import { useState } from "react";

const GUIDES: Record<string, string[]> = {
  Android: ["Open TikTok and find the video.", "Tap Share, then Copy link.", "Open TikDrop in Chrome, paste the link and tap Download.", "Choose HD No Watermark — the file saves to your Downloads folder."],
  iPhone: ["Open TikTok and find the video.", "Tap Share, then Copy link.", "Open TikDrop in Safari, paste the link and tap Download.", "Tap Download again in the prompt, then save from Files / Photos."],
  PC: ["Copy the video URL from tiktok.com in your browser.", "Paste it into TikDrop at the top of this page.", "Tap Download and pick MP4 HD or MP3.", "The file downloads to your browser's download folder."],
};

export default function DeviceGuide() {
  const [tab, setTab] = useState<keyof typeof GUIDES>("Android");
  return (
    <div>
      <h4 className="mb-4 mt-10 text-lg font-extrabold">On your device — step by step</h4>
      <div className="mb-5 flex gap-2" role="tablist" aria-label="Device guide">
        {(Object.keys(GUIDES) as (keyof typeof GUIDES)[]).map((d) => (
          <button key={d} role="tab" aria-selected={tab === d} onClick={() => setTab(d)}
            className={`rounded-full px-5 py-2 font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-coral active:scale-95 ${tab === d ? "bg-emeralddeep text-cream shadow" : "bg-white text-emeralddeep hover:bg-sand"}`}>
            {d}
          </button>
        ))}
      </div>
      <ol className="relative space-y-4 border-l-2 border-dashed border-emeraldbrand/30 pl-6">
        {GUIDES[tab].map((step, i) => (
          <li key={i} className="relative animate-fadeUp">
            <span className="absolute -left-[33px] grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-emeraldbrand to-limebrand text-xs font-black text-white">{i + 1}</span>
            <p className="text-emeralddeep/80">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
