import { testimonials } from "~/lib/testimonials";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="mt-20" aria-labelledby="said">
      <h2 id="said" className="text-3xl font-semibold tracking-tight">
        What colleagues say
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {testimonials.map((t, i) => (
          <li
            key={t.name}
            className={
              i === testimonials.length - 1 && testimonials.length % 2 === 1
                ? "sm:col-span-2"
                : undefined
            }
          >
            <figure className="flex h-full flex-col rounded-2xl border p-5">
              <figcaption className="flex items-center gap-3 border-b pb-4 sm:min-h-[5.5rem]">
                <span
                  className="bg-brand/10 text-brand flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                  aria-hidden="true"
                >
                  {initials(t.name)}
                </span>
                <span className="text-sm leading-snug">
                  <span className="block font-medium">{t.name}</span>
                  <span className="text-muted-foreground block text-xs">
                    {[t.role, t.company, t.location].filter(Boolean).join(", ")}
                  </span>
                </span>
              </figcaption>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed">
                <p>{t.quote}</p>
              </blockquote>
              <details className="group mt-3 text-sm">
                <summary className="text-muted-foreground hover:text-foreground w-fit cursor-pointer list-none underline underline-offset-4 marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read full</span>
                  <span className="hidden group-open:inline">Show less</span>
                </summary>
                <div className="mt-3 space-y-3 leading-relaxed">
                  {t.full.split("\n\n").map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </details>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
