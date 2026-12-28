import { Link } from "react-router";
import { PostCard } from "~/components/post-card";
import { Contact } from "~/components/contact";
import { serviceIcons } from "~/components/service-icons";
import { Testimonials } from "~/components/testimonials";
import { Button } from "~/components/ui/button";
import { WorkTile } from "~/components/work-tile";
import { getPosts, getOrderedProjects } from "~/lib/content.server";
import { personLd, seoMeta, serviceLd, websiteLd } from "~/lib/seo";
import { services } from "~/lib/services";
import { site } from "~/lib/site";
import type { Route } from "./+types/home";

export function loader() {
  return {
    selected: getOrderedProjects()
      .filter((p) => p.featured)
      .slice(0, 4),
    posts: getPosts().slice(0, 3),
  };
}

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: site.title,
    description: site.description,
    path: "/",
    jsonLd: [websiteLd, personLd, serviceLd],
  });

export default function Home({ loaderData }: Route.ComponentProps) {
  const { selected, posts } = loaderData;
  return (
    <>
      <section
        className="glow relative pt-3 text-center sm:pt-12"
        aria-labelledby="intro"
      >
        <div
          className="dots absolute inset-x-0 -top-10 -z-10 h-80"
          aria-hidden="true"
        />
        <p className="text-brand text-sm font-medium">{site.jobTitle}</p>
        <h1
          id="intro"
          className="font-display mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          Building software that solves <span className="text-brand">real problems.</span>
        </h1>
        <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
          I work with businesses, startups and engineering teams to design,
          build and deliver reliable software products, intelligent systems
          and scalable technical solutions.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-balance">
          I’ve built software with international teams since 2021.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/projects">Explore my work</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="#contact">Get in touch</Link>
          </Button>
        </div>
        <Link to="/about#resume" className="mt-2 inline-block py-2 text-sm underline underline-offset-4">
          View résumé
        </Link>
      </section>

      <section className="mt-12 sm:mt-20" aria-labelledby="selected">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 id="selected" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Selected work
          </h2>
          <Link
            to="/projects"
            className="text-muted-foreground hover:text-foreground py-1 text-sm underline underline-offset-4"
          >
            All projects
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {selected.map((p) => (
            <li key={p.slug}>
              <WorkTile project={p} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20" aria-labelledby="help">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 id="help" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Capabilities
          </h2>
          <Link
            to="/services"
            className="text-muted-foreground hover:text-foreground py-1 text-sm underline underline-offset-4"
          >
            All services
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = serviceIcons[s.id];
            return (
              <li key={s.id}>
                <Link
                  to={`/services#${s.id}`}
                  className="bg-muted/30 hover:border-brand/50 flex h-full items-center gap-3 rounded-xl border p-4 text-sm font-medium transition-colors"
                >
                  <span className="bg-brand/10 text-brand flex size-9 shrink-0 items-center justify-center rounded-lg">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </span>
                  {s.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-20" aria-labelledby="approach">
        <h2 id="approach" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          How I work
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
          I start with the people doing the work. What slows them down? Which
          decisions need human judgment? Those answers guide what I build and
          how I test it. On SanCopilot, that meant bringing the assistant into
          Outlook, where consultants already worked.
        </p>
        <Link to="/about" className="mt-3 inline-block py-2 text-sm underline underline-offset-4">
          About me
        </Link>
      </section>

      <Testimonials />

      {posts.length > 0 && (
        <section className="mt-20" aria-labelledby="writing">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h2 id="writing" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Writing
            </h2>
            <Link
              to="/blog"
              className="text-muted-foreground hover:text-foreground py-1 text-sm underline underline-offset-4"
            >
              All writing
            </Link>
          </div>
          <div className="divide-border mt-4 divide-y">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <Contact />
    </>
  );
}
