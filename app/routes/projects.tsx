import { useState } from "react";
import { ProjectCard } from "~/components/project-card";
import { cn } from "~/lib/utils";
import { getOrderedProjects } from "~/lib/content.server";
import { seoMeta } from "~/lib/seo";
import type { Route } from "./+types/projects";

export function loader() {
  return { projects: getOrderedProjects() };
}

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: "Projects — Abdulazeez Jimoh",
    description:
      "AI engineering case studies: RAG assistants, access-controlled document search, computer vision and cloud delivery, plus open-source projects.",
    path: "/projects",
  });

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1 text-sm transition-colors",
        active
          ? "bg-foreground text-background border-foreground"
          : "hover:border-brand hover:text-brand",
      )}
    >
      {children}
    </button>
  );
}

export default function Projects({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;
  const tags = [...new Set(projects.flatMap((p) => p.tags))].sort();
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects;
  const groups = [
    {
      title: "Client and product work",
      items: shown.filter((p) => p.kind === "case-study"),
    },
    {
      title: "Open source and personal projects",
      items: shown.filter((p) => p.kind === "public"),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <div className="glow">
        <p className="text-brand mb-4 text-sm font-medium">Projects</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
          Selected work
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          Client and product work is written up as case studies: the problem,
          what I built and how. Open-source projects link to their code.
        </p>
      </div>

      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by tag"
      >
        <Chip active={tag === null} onClick={() => setTag(null)}>
          All <sup className="opacity-60">{projects.length}</sup>
        </Chip>
        {tags.map((t) => (
          <Chip key={t} active={tag === t} onClick={() => setTag(t)}>
            {t}{" "}
            <sup className="opacity-60">
              {projects.filter((p) => p.tags.includes(t)).length}
            </sup>
          </Chip>
        ))}
      </div>

      <div aria-live="polite">
        {groups.map((g) => (
          <section
            key={g.title}
            className="mt-12"
            aria-labelledby={`g-${g.title}`}
          >
            <h2
              id={`g-${g.title}`}
              className="font-display text-2xl font-medium tracking-tight"
            >
              {g.title}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {g.items.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
