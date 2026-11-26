import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "Privacy Policy", description: "How TikDrop handles your data.", alternates: { canonical: "/privacy-policy" } };
export default function Page() {
  return (
    <LegalPage title="Privacy Policy" updated="November 15, 2026">
      <p>TikDrop is a free tool for downloading publicly available TikTok videos. This page explains what data we do — and do not — collect.</p>
      <h2>What we collect</h2>
      <p>We do not require accounts and we do not store the videos you download or keep a history of your downloads on our servers. Links you paste are processed to fetch your download and may be briefly cached to improve speed. Like most websites, our hosting provider may log basic technical data (IP address, browser type, timestamps) for security and abuse prevention, including rate limiting.</p>
      <h2>Cookies and advertising</h2>
      <p>TikDrop may display advertising (for example via Google AdSense) once enabled. Advertising partners may use cookies to serve personalised ads. You can control cookies in your browser settings and opt out of personalised advertising via Google&apos;s Ad Settings.</p>
      <h2>Third parties</h2>
      <p>Downloads are fetched from TikTok&apos;s public servers through a third-party API provider. Their handling of requests is governed by their own policies. TikDrop is not affiliated with TikTok or ByteDance.</p>
      <h2>Your choices</h2>
      <p>Because we hold no account data, there is nothing to delete on request in most cases. For any privacy question, contact us via the Contact page.</p>
      <h2>Changes</h2>
      <p>We may update this policy; material changes will be reflected on this page with a new date.</p>
    </LegalPage>
  );
}
