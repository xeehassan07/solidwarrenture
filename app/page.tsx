import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import { openGraphImage } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import WhatIs from "@/components/WhatIs";
import HowItWorks from "@/components/HowItWorks";
import Markets from "@/components/Markets";
import Features from "@/components/Features";
import Security from "@/components/Security";
import Fees from "@/components/Fees";
import Comparison from "@/components/Comparison";
import RightForYou from "@/components/RightForYou";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

const title = "Solid Warrenture | AI-Powered Automated Trading Platform for Australia";
const description =
  "Solid Warrenture is an AI trading platform for Australia. Auto-trade or follow AI signals on crypto, forex, stocks and more. A$250 minimum, no subscription fee.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  openGraph: {
    ...openGraphImage,
    title,
    description,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Home() {
  return (
    <>
      <PageJsonLd />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <WhatIs />
        <HowItWorks />
        <Markets />
        <Features />
        <Security />
        <Fees />
        <Comparison />
        <RightForYou />
        <Reviews />
        <Faq />
        {/* Campaign redirect: this homepage primary CTA opens the 360 site in a
            new tab. Sub-pages keep the default /register destination. */}
        <Cta primaryHref="https://vectorai360.com/" primaryExternal />
      </main>
      <Footer />
    </>
  );
}
