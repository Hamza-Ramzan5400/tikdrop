import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-emeralddeep text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-xl font-black">Tik<span className="text-limebrand">Drop</span></p>
          <p className="mt-2 text-sm text-cream/70">Download TikTok videos without a watermark — free, in HD, with no sign-up. TikDrop is not affiliated with TikTok or ByteDance.</p>
        </div>
        <nav className="flex flex-col gap-2 text-sm">
          <h4 className="font-bold text-limebrand">Legal</h4>
          {[["Privacy Policy", "/privacy-policy"], ["Terms of Service", "/terms"], ["DMCA", "/dmca"], ["Contact", "/contact"]].map(([l, h]) => (
            <Link key={h} href={h} className="text-cream/80 transition hover:text-limebrand focus-visible:ring-2 focus-visible:ring-limebrand">{l}</Link>
          ))}
        </nav>
        <div className="text-sm text-cream/70">
          <h4 className="font-bold text-limebrand">Responsible use</h4>
          <p className="mt-2">Only download content you own or have permission to reuse. Respect creators and copyright.</p>
        </div>
      </div>
      <p className="border-t border-cream/10 py-4 text-center text-xs text-cream/50">© {new Date().getFullYear()} TikDrop. All rights reserved.</p>
    </footer>
  );
}
