import { cta } from "@/lib/content";
import { Container } from "./ui";

export default function Cta({
  primaryHref,
  primaryExternal = false,
}: {
  /** Optional campaign override for the primary CTA destination. */
  primaryHref?: string;
  /** When true, opens the primary CTA in a new tab (campaign redirect). */
  primaryExternal?: boolean;
}) {
  const href = primaryHref ?? cta.primary.href;
  const externalProps = primaryExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <section id="get-started" className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-16 text-center">
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-violet-100">
              {cta.body}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={href}
                {...externalProps}
                className="inline-flex w-full items-center justify-center rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-accent transition-colors hover:bg-violet-50 sm:w-auto"
              >
                {cta.primary.label}
              </a>
              <a
                href={cta.secondary.href}
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                {cta.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
