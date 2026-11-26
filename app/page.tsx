import DownloaderTool from "@/components/DownloaderTool";
import StickyBar from "@/components/StickyBar";
import Faq, { FAQS } from "@/components/Faq";
import DeviceGuide from "@/components/DeviceGuide";
import HowItWorksDemo from "@/components/HowItWorksDemo";
import { SITE_URL, SITE_DESCRIPTION } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "TikDrop",
      url: SITE_URL,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any",
      description: SITE_DESCRIPTION,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "HowTo",
      name: "How to download a TikTok video without a watermark",
      step: [
        { "@type": "HowToStep", text: "Open TikTok, find the video and tap Share → Copy link." },
        { "@type": "HowToStep", text: "Paste the link into TikDrop and tap Download." },
        { "@type": "HowToStep", text: "Choose HD No Watermark MP4, MP4 or MP3 and save the file." },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question", name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const USE_CASES = [
  { title: "Repost & share", desc: "Save clean copies without the bouncing watermark for sharing with friends.", icon: "↗" },
  { title: "For editors", desc: "Grab HD clips for edits, compilations and reactions — credit the creator.", icon: "✂" },
  { title: "Audio & MP3", desc: "Pull the sound from any TikTok as an MP3 for your library.", icon: "♪" },
  { title: "Watch offline", desc: "Keep favourites on your phone for flights, commutes and low-signal days.", icon: "✈" },
];

const FORMATS = [
  { name: "HD MP4 — No Watermark", desc: "Highest quality video, watermark removed.", badge: "Most popular" },
  { name: "MP4", desc: "Standard quality video, smaller file size.", badge: "" },
  { name: "MP3 Audio", desc: "Audio only — the song or sound from the video.", badge: "" },
  { name: "Photos", desc: "Every image from a photo slideshow, full size.", badge: "" },
];

function SectionTitle({ id, children, sub, eyebrow }: { id?: string; children: React.ReactNode; sub?: string; eyebrow?: string }) {
  return (
    <div id={id} className="mb-8 scroll-mt-24">
      {eyebrow && (
        <h5 className="mb-2.5 flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-emeraldbrand">
          <span className="h-0.5 w-6 rounded bg-limebrand" />{eyebrow}
        </h5>
      )}
      <h2 className="text-3xl font-black tracking-tight">{children}</h2>
      {sub && <p className="mt-2 max-w-2xl text-emeralddeep/70">{sub}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Split hero — intentionally unlike competitors' centered dark layouts */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-limebrand/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-coral/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 pt-6 lg:grid-cols-2 lg:gap-10 lg:pt-12">
          <div className="order-2 animate-fadeUp lg:order-1">
            <span className="inline-block rounded-full bg-emeralddeep px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-limebrand">Free · No watermark · No sign-up</span>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
              Drop a TikTok link.<br />
              Keep the video — <span className="bg-gradient-to-r from-emeraldbrand via-limebrand to-coral bg-clip-text text-transparent">without the watermark.</span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-emeralddeep/70">Paste any public TikTok link and save it in HD MP4, standard MP4, MP3 audio, or full-size slideshow photos.</p>
            <ul className="mt-6 space-y-2 text-sm font-medium">
              {["Unlimited downloads, completely free", "Works on Android, iPhone and PC — nothing to install", "Short links (vm.tiktok.com / vt.tiktok.com) supported"].map((t) => (
                <li key={t} className="flex gap-2"><span className="text-emeraldbrand">✓</span>{t}</li>
              ))}
            </ul>
          </div>
          {/* No float animation here on purpose: the tool card must stay
              perfectly still so the Download button is always an easy,
              reliable tap/click target on every device.
              Mobile (Idea A): the tool comes FIRST, above the fold — the big
              hero text moves below it. Desktop keeps the split layout. */}
          <div className="order-1 lg:order-2">
            <div className="mb-4 lg:hidden">
              <p className="text-xl font-black tracking-tight">TikTok Video Downloader</p>
              <p className="mt-0.5 text-sm font-medium text-emeralddeep/70">Without watermark · HD MP4 &amp; MP3 · Free</p>
            </div>
            <DownloaderTool />
          </div>
        </div>
        <div className="overflow-hidden border-y border-emeralddeep/10 bg-sand py-2" aria-hidden>
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap text-sm font-bold uppercase tracking-widest text-emeralddeep/50">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="flex gap-8">{["No Watermark", "HD Quality", "MP3 Audio", "Photo Slideshows", "No Sign-Up", "Unlimited & Free"].map((t) => <span key={t}>{t} ✦</span>)}</span>
            ))}
          </div>
        </div>
          <nav className="flex flex-wrap justify-center gap-2 px-4 pb-2 pt-5" aria-label="Jump to section">
            {[["How it works", "#how"], ["Formats", "#formats"], ["Use cases", "#features"], ["FAQ", "#faq"]].map(([l, h]) => (
              <a key={h} href={h} className="rounded-full border-[1.5px] border-emeralddeep/30 bg-white/60 px-4 py-2 text-[13px] font-extrabold text-emeralddeep transition hover:bg-emeralddeep hover:text-cream active:scale-95">{l}</a>
            ))}
          </nav>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <section className="py-10" >
          <SectionTitle id="how" sub="Watch it happen — four steps, under a minute." eyebrow="Step by step">How it works</SectionTitle>
          <HowItWorksDemo />
          <DeviceGuide />
        </section>

        <section className="py-10">
          <SectionTitle id="formats" sub="Every download, in the format that fits." eyebrow="Formats">Format Lab</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {FORMATS.map((f) => (
              <div key={f.name} className="flex items-start justify-between rounded-3xl border border-emeralddeep/10 bg-gradient-to-br from-white to-sand p-6 transition hover:border-limebrand hover:shadow-lg">
                <div><h3 className="font-bold">{f.name}</h3><p className="mt-1 text-sm text-emeralddeep/70">{f.desc}</p></div>
                {f.badge && <span className="rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">{f.badge}</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="py-10">
          <SectionTitle id="features" eyebrow="Use cases">What will you use it for?</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((u) => (
              <article key={u.title} className="group rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emeraldbrand to-limebrand text-xl text-white transition group-hover:scale-110">{u.icon}</span>
                <h3 className="mt-4 font-bold">{u.title}</h3>
                <p className="mt-1 text-sm text-emeralddeep/70">{u.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-10 pb-16">
          <SectionTitle id="faq" eyebrow="Questions">Frequently asked questions</SectionTitle>
          <Faq />
        </section>
      </div>
      <StickyBar />
    </>
  );
}
