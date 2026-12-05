import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import type { ProjectMeta } from "~/lib/content.server";

export function ProjectCard({ project }: { project: ProjectMeta }) {
  const result = project.results[0];
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group bg-muted/30 hover:border-brand/50 focus-visible:ring-ring flex h-full flex-col rounded-2xl border p-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <div className="text-muted-foreground flex items-center justify-between font-mono text-xs">
        <span>
          {project.kind === "public" ? "Open source" : "Case study"}
          {project.year ? ` · ${project.year}` : ""}
        </span>
        <ArrowUpRight
          className="group-hover:text-brand size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
      <h3 className="font-display group-hover:text-brand mt-3 text-2xl font-medium tracking-tight">
        {project.title}
      </h3>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        {project.summary}
      </p>
      <div className="mt-auto pt-4">
        {result && (
          <p className="border-brand/60 mb-3 border-l-2 pl-3 text-sm">
            <span className="font-medium">{result.value}</span>{" "}
            <span className="text-muted-foreground">{result.label}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}
