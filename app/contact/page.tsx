import type { Metadata } from "next";
import { contactPage } from "@/lib/content";
import { openGraphImage, site } from "@/lib/site";
import { LegalJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: contactPage.meta.title },
  description: contactPage.meta.description,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...openGraphImage,
    title: contactPage.meta.title,
    description: contactPage.meta.description,
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: contactPage.meta.title,
    description: contactPage.meta.description,
  },
};

function MailIcon() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-accent"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M3 4a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2H3zm0 2h14v.511l-6.677 4.216a.5.5 0 01-.646 0L3 6.511V6zm0 1.992v4.008a2 2 0 002 2h10a2 2 0 002-2V7.992l-6.677 4.216a1.5 1.5 0 01-1.646 0L3 7.992z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-accent"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <LegalJsonLd
        pathname="/contact"
        title={contactPage.meta.title}
        description={contactPage.meta.description}
        label="Contact"
      />
      <Navbar />

      <main>
        <PageHero
          heroClass="hero-blue"
          containerClassName="py-4"
          wide
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
          eyebrow={contactPage.eyebrow}
          title={contactPage.h1}
          description={contactPage.lead}
        />

        <section className="pt-12 pb-28 sm:pt-16 sm:pb-36">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Left: support details */}
              <div className="lg:flex lg:flex-col">
                <div className="space-y-4">
                  <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <MailIcon />
                      <div>
                        <h2 className="text-sm font-semibold text-foreground">
                          {contactPage.details.emailLabel}
                        </h2>
                        <a
                          href={`mailto:${site.contact.email}`}
                          className="mt-1 block text-base font-medium text-accent hover:underline"
                        >
                          {site.contact.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <ClockIcon />
                      <div>
                        <h2 className="text-sm font-semibold text-foreground">
                          {contactPage.details.hoursLabel}
                        </h2>
                        <p className="mt-1 text-base font-medium text-foreground">
                          {contactPage.details.hours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-muted">
                  {contactPage.details.responseNote}
                </p>

                <div className="mt-8 rounded-2xl border border-border bg-surface-2 p-5 lg:mt-auto">
                  <p className="text-sm leading-relaxed text-muted">
                    Solid Warrenture provides technology and information tools
                    only. For anything related to your trading or finances,
                    please seek independent professional advice.
                  </p>
                </div>
              </div>

              {/* Right: contact form */}
              <div>
                <ContactForm email={site.contact.email} />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
