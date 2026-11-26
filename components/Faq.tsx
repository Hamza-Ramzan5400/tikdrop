export const FAQS = [
  { q: "Is TikDrop free to use?", a: "Yes. TikDrop is completely free with no download limits and no sign-up required." },
  { q: "How do I download a TikTok video without a watermark?", a: "Copy the video link from the TikTok app (Share → Copy link), paste it into TikDrop, tap Download, then choose 'Download HD — No Watermark'." },
  { q: "Can I download TikTok videos as MP3?", a: "Yes. After fetching a video, choose 'Download MP3 (Audio)' to save only the sound." },
  { q: "Do I need a TikTok account?", a: "No. You only need the link to a public TikTok video. Private or deleted videos cannot be downloaded." },
  { q: "Does TikDrop work on iPhone and Android?", a: "Yes. TikDrop runs in your browser on iPhone, Android, Windows, Mac and Linux — nothing to install." },
  { q: "Is it legal to download TikTok videos?", a: "Downloading for personal use is generally fine, but content belongs to its creators. Get permission before reposting or using a video commercially." },
];

export default function Faq() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {FAQS.map((f) => (
        <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md">
          <summary className="cursor-pointer list-none text-emeralddeep focus:outline-none focus-visible:ring-2 focus-visible:ring-coral">
            <h3 className="inline text-base font-bold">{f.q}</h3> <span className="float-right text-coral transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-emeralddeep/70">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
