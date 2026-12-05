import { testimonials } from "~/lib/testimonials";

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="mt-20" aria-labelledby="said">
      <h2 id="said" className="text-3xl font-semibold tracking-tight">
        What colleagues say
      </h2>
      <div className="mt-6 grid gap-4">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="bg-muted/30 rounded-2xl border p-6 sm:p-8"
          >
            <blockquote className="leading-relaxed">
              <p>{t.quote}</p>
            </blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="font-medium">{t.name}</span>
              <span className="text-muted-foreground">
                {" "}
                · {[t.role, t.company, t.location].filter(Boolean).join(", ")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
