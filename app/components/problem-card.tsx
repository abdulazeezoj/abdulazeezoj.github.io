import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { Screenshot } from "~/components/screenshot";
import { Badge } from "~/components/ui/badge";
import type { ProjectMeta } from "~/lib/content.server";
import { cn } from "~/lib/utils";

/** A featured case study on the home page: label, problem, what I built, headline result. */
export function ProblemCard({ project }: { project: ProjectMeta }) {
  const result = project.results[0];
  return (
    <li className="bg-muted/30 hover:border-brand/50 rounded-2xl border p-5 transition-colors sm:p-7">
      <div className="grid gap-6 sm:grid-cols-5 sm:gap-8">
        <div className="sm:col-span-3">
          <p className="text-muted-foreground font-mono text-xs">
            {project.kind === "public" ? "Open source" : "Case study"}
            {project.year ? ` · ${project.year}` : ""}
          </p>
          <h3 className="font-display mt-2 text-3xl font-medium tracking-tight">
            {project.title}
          </h3>
          <dl className="mt-4 space-y-3 leading-relaxed">
            <div>
              <dt className="text-muted-foreground text-sm font-medium">
                The problem
              </dt>
              <dd>{project.problem}</dd>
            </div>
            <div>
              <dt className="text-brand text-sm font-medium">What I built</dt>
              <dd>{project.solution}</dd>
            </div>
          </dl>
          {project.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link
              to={`/projects/${project.slug}`}
              className="bg-foreground text-background inline-flex items-center gap-1 rounded-full px-4 py-1.5 font-medium transition-opacity hover:opacity-85"
            >
              Read the case study{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            {project.demo && (
              <a
                href={project.demo}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                Try it live{" "}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="order-first flex flex-col gap-3 sm:order-last sm:col-span-2">
          <Screenshot
            project={project}
            className={cn(project.image ? "aspect-video" : "aspect-[4/3]")}
          />
          {result && (
            <p className="border-brand/60 border-l-2 pl-3">
              <span className="font-display text-2xl font-medium tracking-tight">
                {result.value}
              </span>{" "}
              <span className="text-muted-foreground text-sm">
                {result.label}
              </span>
            </p>
          )}
        </div>
      </div>
    </li>
  );
}
