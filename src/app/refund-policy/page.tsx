// /refund-policy — Refund & Cancellation Policy, rendered verbatim from
// content/refund-policy.md.
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Markdown } from "@/components/ui/Markdown";
import { readLegalDoc } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refunds, cancellations, and the 14-day money-back guarantee for FrictionLab LLC products.",
  alternates: { canonical: "/refund-policy" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `Refund & Cancellation Policy — ${siteConfig.name}`,
    description:
      "Refunds, cancellations, and the 14-day money-back guarantee for FrictionLab LLC products.",
    url: "/refund-policy",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
  const source = readLegalDoc("refund-policy.md");

  return (
    <main className="flex-1">
      <section className="pt-28 pb-16 sm:pt-32">
        <Container size="wide">
          <Markdown source={source} />
        </Container>
      </section>
    </main>
  );
}
