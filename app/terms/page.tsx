import type { Metadata } from "next";
import { legalPages } from "@/lib/content";
import { openGraphImage, site } from "@/lib/site";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: legalPages.terms.meta.title,
  description: legalPages.terms.meta.description,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
  openGraph: {
    ...openGraphImage,
    title: `${legalPages.terms.meta.title} | ${site.name}`,
    description: legalPages.terms.meta.description,
    url: "/terms",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${legalPages.terms.meta.title} | ${site.name}`,
    description: legalPages.terms.meta.description,
  },
};

export default function TermsPage() {
  return (
    <LegalPage page={legalPages.terms} pathname="/terms" label="Terms of service" />
  );
}
