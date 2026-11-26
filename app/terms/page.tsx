import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "Terms of Service", description: "Terms for using TikDrop.", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <LegalPage title="Terms of Service" updated="November 15, 2026">
      <p>By using TikDrop you agree to these terms.</p>
      <h2>The service</h2>
      <p>TikDrop lets you download publicly available TikTok content for personal use. The service is provided &quot;as is&quot;, free of charge, and may change or be unavailable at any time — including when third-party services we rely on are down or change.</p>
      <h2>Acceptable use</h2>
      <p>You agree to download only content you own or have permission to use, to respect creators&apos; copyright, and not to use TikDrop for unlawful purposes, bulk scraping, or circumventing access controls. Automated abuse may be rate-limited or blocked.</p>
      <h2>Intellectual property</h2>
      <p>All downloaded content belongs to its respective creators and rights holders. TikDrop claims no ownership of it. TikDrop is not affiliated with TikTok or ByteDance, and TikTok is a trademark of its owner.</p>
      <h2>Liability</h2>
      <p>To the maximum extent permitted by law, TikDrop is not liable for damages arising from use of the service or from downloaded content.</p>
    </LegalPage>
  );
}
