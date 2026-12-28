import { Diagram } from "~/components/diagrams";
import type { ProjectMeta } from "~/lib/content.server";
import { cn } from "~/lib/utils";

/** A published screenshot or an architecture diagram. */
export function Screenshot({
  project,
  className,
  variant = "compact",
}: {
  project: ProjectMeta;
  className?: string;
  variant?: "compact" | "full";
}) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? ""}
        loading={variant === "compact" ? "lazy" : "eager"}
        fetchPriority={variant === "full" ? "high" : "auto"}
        className={cn(
          "bg-muted w-full rounded-lg border",
          variant === "compact" && "object-cover object-top",
          className,
        )}
      />
    );
  }
  if (project.diagram) {
    if (variant === "full") return <Diagram name={project.diagram} variant="full" />;
    return (
      <div className={cn("bg-muted/30 flex items-center justify-center rounded-lg border p-3", className)}>
        <Diagram name={project.diagram} variant="compact" />
      </div>
    );
  }
  return null;
}
