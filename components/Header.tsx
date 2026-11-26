import Link from "next/link";

const LINKS: [string, string][] = [
  ["How it works", "/#how"],
  ["Features", "/#features"],
  ["FAQ", "/#faq"],
  ["Contact", "/contact"],
];

// Mobile second row omits "How it works" — the pill button above already covers it.
const MOBILE_LINKS = LINKS.filter(([, href]) => href !== "/#how");

const linkCls =
  "whitespace-nowrap rounded-full px-3 py-1.5 transition hover:bg-emeralddeep hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-coral active:scale-95";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-emeralddeep/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="group flex shrink-0 items-center gap-2 font-black text-xl tracking-tight text-emeralddeep">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emeraldbrand to-limebrand text-white shadow transition group-hover:scale-105 group-active:scale-95">↓</span>
            Tik<span className="-ml-2 text-coral">Drop</span>
          </Link>
          {/* Full nav on tablet and up */}
          <nav className="hidden gap-1 text-sm font-medium text-emeralddeep/80 sm:flex" aria-label="Main">
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href} className={linkCls}>{label}</Link>
            ))}
          </nav>
          {/* Compact shortcut on phones */}
          <Link href="/#how" className="rounded-full bg-emeralddeep px-4 py-2 text-sm font-bold text-cream transition hover:bg-emeraldbrand focus:outline-none focus-visible:ring-2 focus-visible:ring-coral active:scale-95 sm:hidden">
            How it works
          </Link>
        </div>
        {/* Second-row nav on phones so every link stays reachable without crowding */}
        <nav className="flex gap-1 overflow-x-auto pb-2 text-sm font-medium text-emeralddeep/80 sm:hidden" aria-label="Main mobile">
          {MOBILE_LINKS.map(([label, href]) => (
            <Link key={href} href={href} className={linkCls}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
