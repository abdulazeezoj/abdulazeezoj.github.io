import { Download } from "lucide-react";
import { Link } from "react-router";
import { Contact } from "~/components/contact";
import { Button } from "~/components/ui/button";
import { getResume } from "~/lib/content.server";
import { personLd, seoMeta } from "~/lib/seo";
import { site } from "~/lib/site";
import type { Route } from "./+types/about";

export async function loader() {
  return getResume();
}

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: "About and résumé — Abdulazeez Jimoh",
    description:
      `About ${site.name}, ${site.jobTitle}. Experience in software, machine learning and cloud delivery, with a downloadable résumé.`,
    path: "/about",
    jsonLd: [personLd],
  });

export default function About({ loaderData }: Route.ComponentProps) {
  const { meta, html } = loaderData;
  return (
    <>
      <section className="glow print:hidden" aria-labelledby="about-title">
        <p className="text-brand mb-4 text-sm font-medium">{site.jobTitle}</p>
        <h1
          id="about-title"
          className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          {meta.name}
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed text-pretty">
          I'm a software and AI engineer based in {site.location.label}. I
          enjoy understanding complex problems and building practical, reliable
          solutions. My experience spans full-stack development, applied machine
          learning, data systems and cloud infrastructure, with work across
          financial services, healthcare, agriculture and enterprise software.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed">
          I've worked with international teams since 2021. I ask who will use a
          product, what has to work on day one and how we'll know it helps.
          For MaHanya, that meant testing whether a model improved on a simpler
          set of rules. For Monovella, it meant keeping a patient's care plan
          connected across consultations and lab visits.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed">
          I’m interested in long-term engineering roles, local and remote,
          as well as contracts, technical consulting and collaborations.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="#contact">Get in touch</Link>
        </Button>
        <div id="resume" className="mt-12 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl font-medium tracking-tight">Résumé</h2>
          <Button asChild>
            <a href={site.resume} download>
              <Download /> Download résumé (PDF)
            </a>
          </Button>
        </div>
      </section>

      <article aria-label="Résumé" className="resume mt-6 rounded-2xl border p-6 sm:p-10 print:mt-0 print:rounded-none print:border-0 print:p-0">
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

      <Contact onAbout />
    </>
  );
}
