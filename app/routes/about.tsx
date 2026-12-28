import { CalendarDays, Download } from "lucide-react";
import { Button } from "~/components/ui/button";
import { getResume } from "~/lib/content.server";
import { personLd, seoMeta } from "~/lib/seo";
import { booking, site } from "~/lib/site";
import type { Route } from "./+types/about";

export async function loader() {
  return getResume();
}

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: "About and résumé — Abdulazeez Jimoh",
    description:
      "Experience, skills and education of Abdulazeez Jimoh, a full-stack AI engineer with 5+ years building RAG systems, agents and computer vision on AWS, Azure and GCP.",
    path: "/about",
    jsonLd: [personLd],
  });

const PDF_PATH = "/Abdulazeez-Jimoh-Resume.pdf";

const facts = [
  { label: "Based in", value: `${site.location.label} (UTC+1)` },
  { label: "Working", value: "Remote, on contract" },
  { label: "Building ML since", value: "2021" },
  { label: "Availability", value: "Limited, for select projects" },
];

export default function About({ loaderData }: Route.ComponentProps) {
  const { meta, html } = loaderData;
  return (
    <>
      <section className="glow print:hidden" aria-labelledby="about-title">
        <p className="text-brand mb-4 text-sm font-medium">About</p>
        <h1
          id="about-title"
          className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          {meta.name}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          I'm a full-stack AI engineer working remotely from{" "}
          {site.location.label} as a contractor. I build whole AI products end
          to end: the interface, the API, the AI and the AWS infrastructure
          behind it. I have built machine-learning systems since 2021, before
          the LLM boom.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <a href={booking.intro.href}>
              <CalendarDays /> Book a free {booking.intro.minutes}-minute intro
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={PDF_PATH} download>
              <Download /> Download résumé (PDF)
            </a>
          </Button>
        </div>
        <dl className="bg-muted/30 mt-10 grid gap-x-8 gap-y-4 rounded-xl border p-5 text-sm sm:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                {f.label}
              </dt>
              <dd className="mt-1">{f.value}</dd>
            </div>
          ))}
        </dl>
        <h2 id="resume" className="font-display mt-16 text-3xl font-medium tracking-tight">
          Résumé
        </h2>
      </section>

      <article className="resume mt-6 rounded-2xl border p-6 sm:p-10 print:mt-0 print:rounded-none print:border-0 print:p-0">
        <header className="resume-header">
          <h2>{meta.name}</h2>
          <p className="headline">{meta.headline}</p>
          <p className="contact">
            {meta.location} | <a href={`mailto:${meta.email}`}>{meta.email}</a>{" "}
            | <a href={`https://${meta.linkedin}`}>{meta.linkedin}</a> |{" "}
            <a href={`https://${meta.github}`}>{meta.github}</a>
          </p>
        </header>

        <div
          className="resume-body"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      <p
        className="text-muted-foreground mt-10 text-sm print:hidden"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        Want the detail behind any of this? See the{" "}
        <a className="text-brand underline underline-offset-4" href="/projects">
          projects
        </a>{" "}
        and{" "}
        <a className="text-brand underline underline-offset-4" href="/blog">
          blog
        </a>
        , or{" "}
        <a
          className="text-brand underline underline-offset-4"
          href={`mailto:${site.email}`}
        >
          get in touch
        </a>
        .
      </p>
    </>
  );
}
