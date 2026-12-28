import { ArrowUpRight, ChevronDown } from "lucide-react";
import { serviceIcons } from "~/components/service-icons";
import { Link } from "react-router";
import { Contact } from "~/components/contact";
import { getProjects } from "~/lib/content.server";
import { faqLd, personLd, seoMeta, serviceLd } from "~/lib/seo";
import { faqs, services } from "~/lib/services";
import { site } from "~/lib/site";
import type { Route } from "./+types/services";

export function loader() {
  const titles = new Map(getProjects().map((p) => [p.slug, p.title]));
  return {
    services: services.map((s) => ({
      ...s,
      examples: s.examples
        .filter((slug) => titles.has(slug))
        .map((slug) => ({ slug, title: titles.get(slug)! })),
    })),
  };
}

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: `Software and AI engineering services | ${site.name}`,
    description:
      "Software development, applied AI, cloud engineering and technical consulting for startups, businesses and engineering teams.",
    path: "/services",
    jsonLd: [serviceLd, personLd, faqLd],
  });

export default function Services({ loaderData }: Route.ComponentProps) {
  return (
    <article>
      <header className="glow">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Software and AI engineering services
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed text-pretty">
          I work with teams that need to build a product, improve an existing
          system or decide what to build next. We can work together on a
          fixed scope, a longer contract or as part of your engineering team.
        </p>
      </header>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2">
        {loaderData.services.map((s) => {
          const Icon = serviceIcons[s.id];
          return (
            <li
              key={s.id}
              id={s.id}
              className="bg-muted/30 flex min-w-0 flex-col rounded-2xl border p-5 sm:p-6"
            >
              <h2 className="flex items-start gap-3 text-xl leading-snug font-semibold tracking-tight">
                <Icon className="text-brand mt-0.5 size-5 shrink-0" aria-hidden="true" />
                {s.name}
              </h2>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                {s.description}
              </p>
              {s.examples.length > 0 && (
                <ul
                  className="mt-auto flex flex-wrap gap-2 pt-5"
                  aria-label="Related case studies"
                >
                  {s.examples.map((e) => (
                    <li key={e.slug}>
                      <Link
                        to={`/projects/${e.slug}`}
                        className="bg-background hover:border-brand hover:text-brand inline-flex items-center gap-1 rounded-full border px-3 py-2 text-sm transition-colors"
                      >
                        {e.title}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <section className="mt-20" aria-labelledby="faq">
        <h2 id="faq" className="text-3xl font-semibold tracking-tight">
          Questions
        </h2>
        <div className="mt-6 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group bg-muted/30 open:bg-muted/50 rounded-xl border transition-colors"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-muted-foreground px-5 pb-5 leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <Contact />
    </article>
  );
}
