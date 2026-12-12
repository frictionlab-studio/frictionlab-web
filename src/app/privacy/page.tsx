// /privacy — Privacy Policy, rendered verbatim from content/privacy-policy.md.
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Markdown } from "@/components/ui/Markdown";
import { readLegalDoc } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FrictionLab LLC collects, uses, and shares personal information across its products.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: `Privacy Policy — ${siteConfig.name}`,
    description:
      "How FrictionLab LLC collects, uses, and shares personal information across its products.",
    url: "/privacy",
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

export default function PrivacyPage() {
  const source = readLegalDoc("privacy-policy.md");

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
