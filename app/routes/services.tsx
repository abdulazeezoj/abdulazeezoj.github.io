import { Link } from "react-router";
import { ProjectCta } from "~/components/project-cta";
import { getProjects } from "~/lib/content.server";
import { faqLd, personLd, seoMeta, serviceLd } from "~/lib/seo";
import { faqs, services } from "~/lib/services";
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

export default function Services({ loaderData }: Route.ComponentProps) {
  return (
    <article>
      <h1 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
        AI engineering services
      </h1>
      <p className="text-muted-foreground mt-3 max-w-xl text-lg leading-relaxed">
        I build AI products that work in production, from the first conversation to live on AWS, and I build the whole
        product: interface, API, AI and infrastructure. Remote contract work, from a fixed-scope pilot to ongoing
        engineering.
      </p>
      <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed">
        I have been building machine-learning systems since 2021, before the LLM boom, so I know where a model earns
        its place and where plain rules are safer.
      </p>

      <ul className="divide-border mt-10 divide-y">
        {loaderData.services.map((s) => (
          <li key={s.id} className="py-8 first:pt-2">
            <h2 className="font-display text-2xl font-medium tracking-tight">{s.name}</h2>
            <p className="mt-2 leading-relaxed">{s.description}</p>
            {s.examples.length > 0 && (
              <p className="text-muted-foreground mt-3 text-sm">
                Case studies:{" "}
                {s.examples.map((e, i) => (
                  <span key={e.slug}>
                    {i > 0 && ", "}
                    <Link
                      to={`/projects/${e.slug}`}
                      className="text-foreground hover:text-brand underline underline-offset-4"
                    >
                      {e.title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>

      <section className="mt-16" aria-labelledby="faq">
        <h2 id="faq" className="font-display text-3xl font-medium tracking-tight">
          Questions
        </h2>
        <dl className="mt-6 space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-medium">{f.q}</dt>
              <dd className="text-muted-foreground mt-1 leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ProjectCta next={null} />
    </article>
  );
}
