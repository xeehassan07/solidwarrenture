import type { Metadata } from "next";
import { legalPages } from "@/lib/content";
import { openGraphImage, site } from "@/lib/site";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: legalPages.cookies.meta.title,
  description: legalPages.cookies.meta.description,
  alternates: { canonical: "/cookies" },
  robots: { index: false, follow: true },
  openGraph: {
    ...openGraphImage,
    title: `${legalPages.cookies.meta.title} | ${site.name}`,
    description: legalPages.cookies.meta.description,
    url: "/cookies",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${legalPages.cookies.meta.title} | ${site.name}`,
    description: legalPages.cookies.meta.description,
  },
};

export default function CookiesPage() {
  return (
    <LegalPage page={legalPages.cookies} pathname="/cookies" label="Cookie policy" />
  );
}
