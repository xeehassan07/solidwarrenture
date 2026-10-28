import { fees } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

export default function Fees() {
  return (
    <section id="fees" className="py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={fees.eyebrow} title={fees.title} />

        <div className="mx-auto mt-14 max-w-2xl divide-y divide-border rounded-2xl border border-border bg-white shadow-sm">
          {fees.items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-6 px-6 py-4"
            >
              <span className="text-sm font-medium text-muted">
                {item.label}
              </span>
              <span className="text-right text-sm font-semibold text-foreground">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm font-medium text-emerald-700">
          {fees.note}
        </p>
      </Container>
    </section>
  );
}
