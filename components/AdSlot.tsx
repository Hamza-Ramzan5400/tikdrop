// AdSense placeholder — no ad code until the site is approved and a publisher ID exists.
// Replace the inner content with the AdSense unit after approval.
export default function AdSlot({ label = "Advertisement" }: { label?: string }) {
  return (
    <div
      aria-label={label}
      className="mx-auto my-8 flex min-h-[90px] w-full max-w-3xl items-center justify-center rounded-2xl border-2 border-dashed border-emeralddeep/20 bg-sand/60 text-xs uppercase tracking-widest text-emeralddeep/40 transition hover:border-emeralddeep/40"
    >
      {label} — Ad slot
    </div>
  );
}
