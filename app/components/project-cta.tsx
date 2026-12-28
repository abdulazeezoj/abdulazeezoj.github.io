import { Link } from "react-router";
import { Button } from "~/components/ui/button";

export function ProjectCta({
  next,
}: {
  next: { slug: string; title: string; summary: string } | null;
}) {
  return (
    <aside
      className="mt-16 bg-brand/5 rounded-2xl border p-6 sm:p-8"
      aria-labelledby="cta-title"
    >
      <h2
        id="cta-title"
        className="font-display text-2xl font-medium tracking-tight"
      >
        Interested in working together?
      </h2>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Button asChild>
          <Link to="/about#contact">Get in touch</Link>
        </Button>
        <Link className="text-sm underline underline-offset-4" to="/about#resume">
          View résumé
        </Link>
      </div>
      {next && (
        <div className="mt-8 border-t pt-5">
          <p className="text-muted-foreground text-sm">Next project</p>
          <Link to={`/projects/${next.slug}`} className="group mt-1 block">
            <span className="group-hover:text-brand font-medium underline-offset-4 group-hover:underline">
              {next.title}
            </span>
            <span className="text-muted-foreground block text-sm">
              {next.summary}
            </span>
          </Link>
        </div>
      )}
    </aside>
  );
}
