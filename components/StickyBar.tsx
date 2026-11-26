"use client";
import { useEffect, useRef, useState } from "react";

// Mobile-only sticky download bar: appears once the main tool scrolls out
// of view, so the download action is always one tap away. Submitting it
// feeds the link into the main tool and runs the normal flow.
export default function StickyBar() {
  const [show, setShow] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const tool = document.getElementById("tool-form");
    if (!tool) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => setShow(!e.isIntersecting)),
      { rootMargin: "-70px 0px 0px 0px" },
    );
    io.observe(tool);
    return () => io.disconnect();
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = inputRef.current?.value.trim() ?? "";
    const mainInput = document.getElementById("tiktok-url") as HTMLInputElement | null;
    const mainForm = document.getElementById("tool-form") as HTMLFormElement | null;
    if (!mainInput || !mainForm) return;
    if (value) {
      // React controlled input: use the native setter so state updates too.
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
      setter?.call(mainInput, value);
      mainInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
    mainForm.scrollIntoView({ behavior: "smooth", block: "center" });
    if (value) window.setTimeout(() => mainForm.requestSubmit(), 450);
  }

  return (
    <>
      {/* spacer so the fixed bar never covers the footer's end on mobile */}
      <div className="h-[78px] bg-emeralddeep lg:hidden" />
      <form
        onSubmit={onSubmit}
        className={`fixed inset-x-2.5 bottom-[calc(10px+env(safe-area-inset-bottom))] z-[98] gap-2 rounded-full bg-white p-[7px] shadow-[0_14px_34px_rgba(0,0,0,.3)] lg:hidden ${show ? "flex" : "hidden"}`}
      >
        <input
          ref={inputRef}
          type="url"
          inputMode="url"
          placeholder="Paste TikTok link here…"
          aria-label="Paste TikTok link"
          className="min-w-0 flex-1 rounded-full bg-sand px-4 py-[11px] text-sm text-emeralddeep outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-gradient-to-r from-emeraldbrand to-limebrand px-5 py-[11px] text-sm font-black text-white shadow transition active:scale-95"
        >
          Download
        </button>
      </form>
    </>
  );
}
