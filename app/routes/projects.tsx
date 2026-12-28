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
      "Explore software products, backend systems, applied AI, cloud engineering, open-source tools and research by Abdulazeez Jimoh.",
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
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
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
  const [tag, setTag] = useState("");
  const filters = [
    { value: "", label: "All", count: projects.length },
    ...tags.map((value) => ({
      value,
      label: value,
      count: projects.filter((p) => p.tags.includes(value)).length,
    })),
  ];
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects;
  const groups = [
    { title: "Selected work", id: "selected" },
    { title: "Professional and client work", id: "professional" },
    { title: "Product engineering", id: "product" },
    { title: "Open source", id: "open-source" },
    { title: "Research and education", id: "research" },
    { title: "Personal projects", id: "personal" },
  ]
    .map((group) => ({
      ...group,
      items: shown.filter((p) => (p.featured ? "selected" : p.category) === group.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <div className="glow">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Projects
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed text-pretty sm:mt-6 sm:text-lg">
          Explore the problems I worked on, the decisions I made and what
          each project delivered.
        </p>
      </div>

      <label className="mt-5 block text-sm font-medium md:hidden">
        Filter by capability
        <select
          value={tag}
          onChange={(event) => setTag(event.target.value)}
          className="bg-background text-foreground focus-visible:ring-ring mt-2 block min-h-11 w-full rounded-xl border px-3 focus-visible:ring-2"
        >
          {filters.map(({ value, label, count }) => (
            <option key={value} value={value}>
              {label} ({count})
            </option>
          ))}
        </select>
      </label>

      <div
        className="mt-8 hidden flex-wrap gap-2 md:flex"
        role="group"
        aria-label="Filter by capability"
      >
        {filters.map(({ value, label, count }) => (
          <Chip key={value} active={tag === value} onClick={() => setTag(value)}>
            {label} <sup className="opacity-60">{count}</sup>
          </Chip>
        ))}
      </div>

      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>
      <div>
        {groups.map((g) => (
          <section
            key={g.title}
            className="mt-8 md:mt-12"
            aria-labelledby={`g-${g.id}`}
          >
            <h2
              id={`g-${g.id}`}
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
