import { ArrowLeft, ExternalLink } from "lucide-react";
import { data, Link } from "react-router";
import { ProjectCta } from "~/components/project-cta";
import { Screenshot } from "~/components/screenshot";
import { Badge } from "~/components/ui/badge";
import { GithubIcon } from "~/components/github-icon";
import { Button } from "~/components/ui/button";
import { getProject } from "~/lib/content.server";
import { absoluteUrl, personId, seoMeta } from "~/lib/seo";
import type { Route } from "./+types/project";

export async function loader({ params }: Route.LoaderArgs) {
  const project = await getProject(params.slug);
  if (!project) throw data("Not found", { status: 404 });
  return project;
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  loaderData
    ? seoMeta({
        title: `${loaderData.meta.title} — Abdulazeez Jimoh`,
        description: loaderData.meta.summary,
        path: `/projects/${loaderData.meta.slug}`,
        type: "article",
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: loaderData.meta.title,
            description: loaderData.meta.summary,
            url: absoluteUrl(`/projects/${loaderData.meta.slug}`),
            author: { "@id": personId },
            ...(loaderData.meta.year && {
              dateCreated: String(loaderData.meta.year),
            }),
            keywords: [...loaderData.meta.tags, ...loaderData.meta.stack].join(
              ", ",
            ),
          },
        ],
      })
    : [];

export default function Project({ loaderData }: Route.ComponentProps) {
  const { meta, html, next } = loaderData;
  return (
    <article>
      <Link
        to="/projects"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm"
      >
        <ArrowLeft className="size-4" /> All projects
      </Link>
      <p className="text-brand mt-8 text-sm font-medium">
        {meta.kind === "public" ? "Open-source project" : "Case study"}
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {meta.title}
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed text-pretty">
        {meta.summary}
      </p>

      {(meta.repo || meta.demo) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {meta.repo && (
            <Button asChild>
              <a href={meta.repo}>
                <GithubIcon /> View source
              </a>
            </Button>
          )}
          {meta.demo && (
            <Button asChild variant="outline">
              <a href={meta.demo}>
                <ExternalLink /> Live demo
              </a>
            </Button>
          )}
        </div>
      )}

      {meta.results.length > 0 && (
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6 border-y py-6">
          {meta.results.map((r) => (
            <div key={r.label} className="border-brand/60 border-l-2 pl-4">
              <dt className="font-display text-3xl font-semibold tracking-tight tabular-nums">
                {r.value}
              </dt>
              <dd className="text-muted-foreground mt-0.5 text-sm">
                {r.label}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <dl className="bg-muted/30 mt-8 grid gap-x-8 gap-y-4 rounded-xl border p-5 text-sm sm:grid-cols-3">
        {meta.role && (
          <div>
            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Role
            </dt>
            <dd className="mt-1">{meta.role}</dd>
          </div>
        )}
        {meta.year && (
          <div>
            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Year
            </dt>
            <dd className="mt-1">{meta.year}</dd>
          </div>
        )}
        <div>
          <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            Code
          </dt>
          <dd className="mt-1">
            {meta.kind === "public"
              ? "Open source"
              : "Private, case study only"}
          </dd>
        </div>
        {meta.stack.length > 0 && (
          <div className="sm:col-span-3">
            <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Stack
            </dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {meta.stack.map((s) => (
                <Badge key={s} variant="secondary">
                  {s}
                </Badge>
              ))}
            </dd>
          </div>
        )}
      </dl>

      <Screenshot project={meta} variant="full" className="mt-8" />

      <div
        className="prose prose-sm sm:prose-base prose-neutral dark:prose-invert prose-h2:mt-12 prose-h2:text-3xl prose-h2:font-medium prose-p:leading-relaxed mt-10 max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <ProjectCta next={next} />
    </article>
  );
}
