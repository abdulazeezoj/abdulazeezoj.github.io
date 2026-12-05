import { ArrowUpRight, CalendarDays, ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { ProjectCta } from "~/components/project-cta";
import { Button } from "~/components/ui/button";
import { getProjects } from "~/lib/content.server";
import { faqLd, personLd, seoMeta, serviceLd } from "~/lib/seo";
import { faqs, services } from "~/lib/services";
import { booking } from "~/lib/site";
import type { Route } from "./+types/services";

export function loader() {
  const titles = new Map(getProjects().map((p) => [p.slug, p.title]));
  return {
    services: services.map((s) => ({
      ...s,
      examples: s.examples.filter((slug) => titles.has(slug)).map((slug) => ({ slug, title: titles.get(slug)! })),
    })),
  };
}

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: "AI Product Engineering Services — Abdulazeez Jimoh",
    description:
      "Hire a freelance full-stack AI engineer to build your AI product end to end: interface, API, RAG assistants, agents, computer vision, and AWS delivery with Terraform and CI/CD.",
    path: "/services",
    jsonLd: [serviceLd, personLd, faqLd],
  });

const steps = [
  {
    title: "Intro call",
    detail: `${booking.intro.minutes} minutes to hear what you're working on and see if I'm the right fit.`,
  },
  {
    title: "Discovery call",
    detail: `${booking.discovery.minutes} minutes on the problem, the data and systems involved, and a sensible first version.`,
  },
  {
    title: "Build",
    detail: "A fixed-scope pilot or ongoing contract work, shipped to production on AWS.",
  },
];

export default function Services({ loaderData }: Route.ComponentProps) {
  return (
    <article>
      <header>
        <p className="text-brand mb-4 text-sm font-medium">Services</p>
        <h1 className="font-display text-5xl font-medium tracking-tight text-balance sm:text-6xl">
          AI products, built end to end
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          I build AI products that work in production, from the first conversation to live on AWS, and I build the
          whole product: interface, API, AI and infrastructure. Remote contract work, from a fixed-scope pilot to
          ongoing engineering.
        </p>
        <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed text-pretty">
          I have been building machine-learning systems since 2021, before the LLM boom, so I know where a model
          earns its place and where plain rules are safer.
        </p>
      </header>

      <ol className="divide-border mt-14 divide-y border-y">
        {loaderData.services.map((s, i) => (
          <li key={s.id} className="grid gap-x-10 gap-y-3 py-9 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="flex items-baseline gap-4">
              <span className="text-muted-foreground font-mono text-xs tabular-nums" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-2xl leading-snug font-medium tracking-tight text-balance">{s.name}</h2>
            </div>
            <div>
              <p className="text-muted-foreground leading-relaxed">{s.description}</p>
              {s.examples.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Related case studies">
                  {s.examples.map((e) => (
                    <li key={e.slug}>
                      <Link
                        to={`/projects/${e.slug}`}
                        className="hover:border-brand hover:text-brand inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm transition-colors"
                      >
                        {e.title}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-20" aria-labelledby="how">
        <h2 id="how" className="font-display text-3xl font-medium tracking-tight">
          How we'd work together
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-muted/40 rounded-xl border p-5">
              <span className="text-brand font-mono text-xs tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-medium">{s.title}</h3>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{s.detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <Button asChild>
            <a href={booking.intro.href}>
              <CalendarDays /> Book a free {booking.intro.minutes}-minute intro
            </a>
          </Button>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="faq">
        <h2 id="faq" className="font-display text-3xl font-medium tracking-tight">
          Questions
        </h2>
        <div className="mt-6 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group bg-muted/30 open:bg-muted/50 rounded-xl border transition-colors">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-muted-foreground px-5 pb-5 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ProjectCta next={null} />
    </article>
  );
}
