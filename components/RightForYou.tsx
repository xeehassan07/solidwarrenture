import { rightForYou } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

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

export default function RightForYou() {
  return (
    <section id="who-its-for" className="py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={rightForYou.eyebrow} title={rightForYou.title} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {/* Good fit */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8">
            <h3 className="text-base font-semibold text-emerald-700">
              {rightForYou.goodTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {rightForYou.goodItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Maybe not */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-base font-semibold text-foreground">
              {rightForYou.otherTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {rightForYou.otherItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
