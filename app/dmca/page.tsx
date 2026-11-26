import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "DMCA", description: "Copyright and DMCA policy for TikDrop.", alternates: { canonical: "/dmca" } };
export default function Page() {
  return (
    <LegalPage title="DMCA & Copyright" updated="November 15, 2026">
      <p>TikDrop respects the intellectual property rights of others and complies with the Digital Millennium Copyright Act (DMCA).</p>
      <h2>How TikDrop works</h2>
      <p>TikDrop does not host, store or distribute videos. It retrieves publicly available media from TikTok&apos;s servers at the user&apos;s request. If you are a rights holder, the source content can be addressed directly with TikTok.</p>
      <h2>Submitting a notice</h2>
      <p>If you believe content accessible through TikDrop infringes your copyright, contact us via the Contact page with: your name and contact details, a description of the copyrighted work, the specific TikTok URL, and a statement that you have a good-faith belief the use is not authorised and that your notice is accurate under penalty of perjury.</p>
      <h2>Action on valid notices</h2>
      <p>On receiving a valid notice we will act promptly, including blocking specific URLs from our tool where appropriate.</p>
    </LegalPage>
  );
}
