"use client";
import { useEffect, useState } from "react";

// Compact auto-playing demo strip that sits directly under the tool, above
// the fold. Built for visitors who won't read instructions: three steps,
// icons + numbers only, looping every ~1.5s per step.
export default function MiniDemo() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const iv = setInterval(() => setActive((a) => (a + 1) % 3), 1500);
    return () => clearInterval(iv);
  }, []);

  const stepCls = (i: number) =>
    `flex flex-1 flex-col items-center gap-1.5 text-center transition-all duration-300 ${
      active === i ? "-translate-y-0.5 opacity-100" : "opacity-45"
    }`;
  const num =
    "absolute -right-1.5 -top-1.5 grid h-[17px] w-[17px] place-items-center rounded-full border-2 border-white bg-coral text-[10px] font-black text-white";

  return (
    <div className="mt-4 flex items-stretch justify-between gap-1 rounded-2xl bg-white p-3 shadow-lg" aria-hidden>
      {/* Step 1 — copy */}
      <div className={stepCls(0)}>
        <span className={`relative grid h-11 w-11 place-items-center rounded-full bg-coral text-lg font-black text-white transition ${active === 0 ? "scale-110 shadow-lg" : ""}`}>
          ↗<span className={num}>1</span>
        </span>
        <span className="text-[11px] font-extrabold">Copy link</span>
        <span className="text-[10px] font-semibold leading-tight text-emeralddeep/55">TikTok me<br />Share dabao</span>
      </div>
      <span className="self-center text-sm font-black text-emeralddeep/30">→</span>

      {/* Step 2 — paste */}
      <div className={stepCls(1)}>
        <span className={`relative grid h-11 w-11 place-items-center rounded-full bg-emeralddeep text-lg font-black text-cream transition ${active === 1 ? "scale-110 shadow-lg" : ""}`}>
          ⎘<span className={num}>2</span>
        </span>
        <span className="text-[11px] font-extrabold">Paste here</span>
        <span className="relative h-3.5 w-[52px] overflow-hidden rounded bg-sand">
          {active === 1 && <span key={active} className="absolute inset-y-0 left-0 animate-fillin rounded bg-gradient-to-r from-limebrand to-emeraldbrand" />}
        </span>
      </div>
      <span className="self-center text-sm font-black text-emeralddeep/30">→</span>

      {/* Step 3 — download */}
      <div className={stepCls(2)}>
        <span className={`relative grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-emeraldbrand to-limebrand text-lg font-black text-white transition ${active === 2 ? "scale-110 shadow-lg" : ""}`}>
          <span className={active === 2 ? "animate-bounce inline-block" : "inline-block"}>↓</span>
          <span className={num}>3</span>
        </span>
        <span className="text-[11px] font-extrabold">Download</span>
        <span className={`text-xs font-black text-emeraldbrand transition ${active === 2 ? "opacity-100" : "opacity-0"}`}>✓ Saved!</span>
      </div>
    </div>
  );
}
