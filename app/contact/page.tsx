import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "Contact", description: "Contact the TikDrop team.", alternates: { canonical: "/contact" } };
// Honest contact page: no backend form — contact is by email link only.
const CONTACT_EMAIL = "hello@tikdrop.example";
export default function Page() {
  return (
    <LegalPage title="Contact Us" updated="November 15, 2026">
      <p>Questions, feedback, bug reports or copyright notices — we&apos;d like to hear from you.</p>
      <p>
        Email us at{" "}
        <a className="font-bold text-emeraldbrand underline decoration-limebrand decoration-2 underline-offset-4 transition hover:text-coral" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        . Please replace this placeholder address with your real inbox before launch (see README).
      </p>
      <p>For DMCA notices, please include the details listed on our DMCA page so we can act quickly. We aim to reply within a few business days.</p>
    </LegalPage>
  );
}
