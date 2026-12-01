import type { Metadata } from "next";
import { aboutPage } from "@/lib/content";
import { openGraphImage, site } from "@/lib/site";
import { LegalJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: aboutPage.meta.title },
  description: aboutPage.meta.description,
  alternates: { canonical: "/about" },
  openGraph: {
    ...openGraphImage,
    title: aboutPage.meta.title,
    description: aboutPage.meta.description,
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: aboutPage.meta.title,
    description: aboutPage.meta.description,
  },
};

function Check() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-emerald-600"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <LegalJsonLd
        pathname="/about"
        title={aboutPage.meta.title}
        description={aboutPage.meta.description}
        label="About"
      />
      <Navbar />

      <main>
        <PageHero
          heroClass="hero-blue"
          containerClassName="py-4"
          wide
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "About" },
          ]}
          eyebrow={aboutPage.eyebrow}
          title={aboutPage.h1}
          description={aboutPage.lead}
        />

        {/* What Solid Warrenture is */}
        <section className="py-16 sm:py-20">
          <Container>
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {aboutPage.whatIs.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {aboutPage.whatIs.body}
              </p>
            </div>
          </Container>
        </section>

        {/* How the AI works */}
        <section className="border-y border-border bg-surface-2 py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow="How the AI works"
              title={aboutPage.howAiWorks.title}
              body={aboutPage.howAiWorks.intro}
            />
            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              {aboutPage.howAiWorks.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-6 shadow-sm"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Support + legal */}
        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  {aboutPage.support.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  {aboutPage.support.body}
                </p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="mt-4 inline-block text-base font-medium text-accent hover:underline"
                >
                  {site.contact.email}
                </a>
                <p className="mt-2 text-sm text-muted">
                  {aboutPage.support.hoursLabel}: {aboutPage.support.hours}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  {aboutPage.legal.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  {aboutPage.legal.body}
                </p>
                <ul className="mt-5 space-y-3">
                  {aboutPage.legal.links.map((link) => (
                    <li key={link.href} className="flex items-start gap-2.5">
                      <Check />
                      <a
                        href={link.href}
                        className="text-sm font-medium text-foreground hover:text-accent hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <Cta />
      </main>

      <Footer />
    </>
  );
}
