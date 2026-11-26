"use client";
import { useEffect, useRef, useState } from "react";

const LINK_TEXT = "tiktok.com/@creator/video/729314…";
const STEP_MS = 3000;

const STEPS = [
  { title: "Copy the link", desc: "In TikTok, tap Share → Copy link on the video you want." },
  { title: "Paste it in TikDrop", desc: "Paste the link into the box at the top of this page." },
  { title: "Tap Download", desc: "One tap — TikDrop fetches the video in seconds." },
  { title: "Pick a format & save", desc: "Choose HD MP4 (no watermark), MP4 or MP3. Done!" },
];

export default function HowItWorksDemo() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Play only while the demo is on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setRunning(entry.isIntersecting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Advance steps on a loop
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, running]);

  // Typing effect while on the "paste" step
  useEffect(() => {
    setTyped(0);
    if (step !== 1) return;
    const iv = setInterval(() => {
      setTyped((n) => {
        if (n >= LINK_TEXT.length) { clearInterval(iv); return n; }
        return n + 1;
      });
    }, 55);
    return () => clearInterval(iv);
  }, [step]);

  // Progress bar while on the "download" step
  useEffect(() => {
    setProgress(0);
    if (step !== 2) return;
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(iv); return 100; }
        return p + 4;
      });
    }, 90);
    return () => clearInterval(iv);
  }, [step]);

  return (
    <div ref={rootRef} className="mb-10 grid items-center gap-6 lg:grid-cols-[1fr_1.1fr]">
      {/* Step captions — click to jump, highlight follows the animation */}
      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => setStep(i)}
              aria-current={step === i ? "step" : undefined}
              className={`flex w-full items-start gap-3 rounded-2xl p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-coral active:scale-[.99] ${
                step === i ? "bg-emeralddeep text-cream shadow-lg" : "bg-white hover:bg-sand"
              }`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-black transition ${
                step === i ? "bg-limebrand text-emeralddeep scale-110" : "bg-emeralddeep/10 text-emeralddeep"
              }`}>
                {step > i || (step === 3 && i === 3) ? "✓" : i + 1}
              </span>
              <span>
                <span className="block font-bold">{s.title}</span>
                <span className={`mt-0.5 block text-sm ${step === i ? "text-cream/80" : "text-emeralddeep/70"}`}>{s.desc}</span>
                {step === i && (
                  <span className="mt-3 block h-1 overflow-hidden rounded-full bg-white/20">
                    <span key={step} className="block h-full rounded-full bg-limebrand animate-stepbar" style={{ animationDuration: `${STEP_MS}ms` }} />
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {/* Animated stage — a mini phone showing the tool working */}
      <div className="relative mx-auto w-full max-w-sm" aria-hidden>
        {/* iPhone 16 Pro frame: titanium rails, thin bezel, Dynamic Island, side buttons */}
        <div className="relative rounded-[3rem] bg-[linear-gradient(145deg,#d8bfa3,#8a6f52_30%,#e6cfb2_55%,#77593c_80%,#c9ab84)] p-[6px] shadow-2xl">
          <span className="absolute -left-[2px] top-[118px] h-[26px] w-[3.5px] rounded bg-[#8a6f52]" />
          <span className="absolute -left-[2px] top-[156px] h-[46px] w-[3.5px] rounded bg-[#8a6f52]" />
          <span className="absolute -left-[2px] top-[210px] h-[46px] w-[3.5px] rounded bg-[#8a6f52]" />
          <span className="absolute -right-[2px] top-[168px] h-[66px] w-[3.5px] rounded bg-[#8a6f52]" />
          <span className="absolute -right-[2px] top-[248px] h-[46px] w-[3.5px] rounded bg-[#8a6f52]" />
          <div className="overflow-hidden rounded-[2.6rem] border-[3px] border-black bg-cream">
            <div className="relative flex items-center justify-between px-6 pb-1 pt-[11px] text-xs font-extrabold text-emeralddeep">
              <span>9:41</span>
              <span className="absolute left-1/2 top-2 flex h-[27px] w-24 -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[9px]"><span className="h-2 w-2 rounded-full bg-[#16283a] shadow-[inset_0_0_2px_1px_rgba(90,150,210,.8)]" /></span>
              <span className="flex items-center gap-1.5 text-[11px]">5G<span className="relative inline-block h-[11px] w-[22px] rounded-[3.5px] border-[1.5px] border-emeralddeep/45"><span className="absolute bottom-[1.5px] left-[1.5px] top-[1.5px] right-[5px] rounded-[1.5px] bg-emeralddeep" /></span></span>
            </div>

            <div className="relative h-72 p-4">
              {/* STEP 1 — TikTok card + Share */}
              <div className={`absolute inset-4 transition-all duration-500 ${step === 0 ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"}`}>
                <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-emeralddeep via-emeraldbrand to-limebrand p-4 text-white">
                  <p className="text-xs font-bold opacity-80">♪ original sound — creator</p>
                  <p className="mt-1 font-black">@creator</p>
                  <p className="text-sm opacity-90">Wait for the drop… 😲 #viral</p>
                  <div className="absolute bottom-4 right-4 flex flex-col items-center gap-1">
                    <span className={`grid h-12 w-12 place-items-center rounded-full bg-coral text-xl shadow-lg ${step === 0 ? "animate-ping-slow" : ""}`}>↗</span>
                    <span className="text-[11px] font-bold">Share</span>
                  </div>
                  <div key={`toast-${step}`} className={`absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/80 px-3 py-1.5 text-xs font-bold text-white ${step === 0 ? "animate-toast" : "opacity-0"}`}>
                    ✓ Link copied
                  </div>
                </div>
              </div>

              {/* STEP 2 — Paste into TikDrop */}
              <div className={`absolute inset-4 transition-all duration-500 ${step === 1 ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"}`}>
                <div className="rounded-2xl bg-emeralddeep p-4 shadow-xl">
                  <p className="mb-2 text-sm font-black text-cream">TikDrop</p>
                  <div className="flex items-center gap-2 rounded-xl bg-cream px-3 py-3 text-[13px] font-medium text-emeralddeep">
                    <span className="truncate">{LINK_TEXT.slice(0, typed)}</span>
                    <span className="h-4 w-0.5 shrink-0 animate-caret bg-coral" />
                  </div>
                  <div className="mt-3 rounded-xl bg-gradient-to-r from-limebrand to-emeraldbrand py-3 text-center font-black text-white">Download</div>
                </div>
                <p className="mt-3 text-center text-xs font-bold text-emeralddeep/60">No sign-up · Free · HD</p>
              </div>

              {/* STEP 3 — Fetching / progress */}
              <div className={`absolute inset-4 transition-all duration-500 ${step === 2 ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"}`}>
                <div className="rounded-2xl bg-emeralddeep p-4 shadow-xl">
                  <p className="text-sm font-black text-cream">Fetching your video…</p>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full rounded-full bg-gradient-to-r from-limebrand to-coral transition-[width] duration-100" style={{ width: `${progress}%` }} />
                  </div>
                  <p className="mt-2 text-right text-xs font-bold text-limebrand">{progress}%</p>
                  <div className="mt-2 flex items-center gap-3 rounded-xl bg-white/10 p-2">
                    <span className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-gradient-to-br from-limebrand to-coral" />
                    <span className="space-y-1.5">
                      <span className="block h-2 w-32 animate-pulse rounded bg-white/30" />
                      <span className="block h-2 w-20 animate-pulse rounded bg-white/20" />
                    </span>
                  </div>
                </div>
              </div>

              {/* STEP 4 — Result / save */}
              <div className={`absolute inset-4 transition-all duration-500 ${step === 3 ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"}`}>
                <div className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-emeralddeep/10">
                  <div className="flex items-center gap-3">
                    <span className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-emeraldbrand to-limebrand" />
                    <span>
                      <span className="block text-sm font-bold text-emeralddeep">Wait for the drop… 😲</span>
                      <span className="block text-xs text-emeralddeep/60">@creator · 0:23</span>
                    </span>
                  </div>
                  <div className={`relative mt-3 rounded-xl bg-gradient-to-r from-emeraldbrand to-limebrand py-2.5 text-center text-sm font-black text-white ${step === 3 ? "animate-press" : ""}`} style={step === 3 ? { animationDelay: ".75s" } : undefined}>
                    ⬇ HD — No Watermark
                    {step === 3 && <span className="animate-tapmove pointer-events-none absolute right-9 top-1/2 z-[3] -mt-[15px] h-[30px] w-[30px] rounded-full border-[3px] border-coral bg-coral/25" style={{ animationDelay: ".1s" }} />}
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-center text-sm font-black">
                    <span className="rounded-xl bg-emeralddeep py-2.5 text-cream">⬇ MP4</span>
                    <span className={`relative rounded-xl bg-coral py-2.5 text-white ${step === 3 ? "animate-press" : ""}`} style={step === 3 ? { animationDelay: "2s" } : undefined}>
                      ⬇ MP3
                      {step === 3 && <span className="animate-tapmove pointer-events-none absolute right-3 top-1/2 z-[3] -mt-[15px] h-[30px] w-[30px] rounded-full border-[3px] border-coral bg-coral/25" style={{ animationDelay: "1.5s" }} />}
                    </span>
                  </div>
                  <p className={`mt-3 text-center text-sm font-black text-emeraldbrand ${step === 3 ? "animate-fadeUp" : "opacity-0"}`} style={step === 3 ? { animationDelay: "2.35s" } : undefined}>✓ Saved to your device</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-3 -top-3 rotate-6 rounded-full bg-coral px-3 py-1 text-xs font-black text-white shadow-lg">LIVE DEMO</div>
      </div>
    </div>
  );
}
