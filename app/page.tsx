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
import Comparison from "@/components/Comparison";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

const title = "Noble Venmere | AI-Powered Automated Trading Platform for Australia";
const description =
  "Noble Venmere is an AI-powered automated trading platform for Australian traders that monitors live market data 24/7 across crypto, forex, equities and commodities - then trades for you or hands you the signals to trade manually. A$250 minimum deposit, no subscription fee.";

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
        <Comparison />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
