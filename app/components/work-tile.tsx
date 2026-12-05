import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Screenshot } from "~/components/screenshot";
import type { ProjectMeta } from "~/lib/content.server";

/** A featured project on the home page: visual, one line, headline result. */
export function WorkTile({ project }: { project: ProjectMeta }) {
  const result = project.results[0];
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group bg-muted/30 hover:border-brand/50 focus-visible:ring-ring flex h-full flex-col overflow-hidden rounded-2xl border transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <Screenshot
        project={project}
        className="h-44 w-full rounded-none border-0 border-b object-top [&_svg]:max-h-full [&_svg]:w-auto"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">
            {project.title}
          </h3>
          <ArrowUpRight
            className="text-muted-foreground group-hover:text-brand mt-1 size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
        <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
          {project.solution ?? project.summary}
        </p>
        {result && (
          <p className="mt-auto pt-4">
            <span className="bg-brand/10 text-brand inline-flex items-baseline gap-1.5 rounded-full px-3 py-1 text-sm">
              <strong className="font-semibold">{result.value}</strong>{" "}
              {result.label}
            </span>
          </p>
        )}
      </div>
    </Link>
  );
}
