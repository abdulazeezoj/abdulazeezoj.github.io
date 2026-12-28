import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { ProjectMeta } from "~/lib/content.server";

export function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group bg-muted/30 hover:border-brand/50 focus-visible:ring-ring flex h-full flex-col rounded-2xl border p-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <div className="text-muted-foreground flex items-center justify-between font-mono text-xs">
        <span>
          {project.role}
          {project.year ? ` · ${project.year}` : ""}
        </span>
        <ArrowUpRight
          className="group-hover:text-brand size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
      <h3 className="font-display group-hover:text-brand mt-3 text-2xl font-medium tracking-tight">
        {project.title}
      </h3>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        {project.summary}
      </p>
      {(project.status || project.results.length > 0) && (
        <p className="mt-auto pt-4 text-sm font-medium">
          {project.results[0]
            ? `${project.results[0].value} ${project.results[0].label}`
            : project.status}
        </p>
      )}
    </Link>
  );
}
