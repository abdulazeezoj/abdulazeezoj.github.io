import { ArrowRight, CalendarDays } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router";
import { PostCard } from "~/components/post-card";
import { ProjectCta } from "~/components/project-cta";
import { serviceIcons } from "~/components/service-icons";
import { Testimonials } from "~/components/testimonials";
import { Button } from "~/components/ui/button";
import { WorkTile } from "~/components/work-tile";
import { getPosts, getProjects } from "~/lib/content.server";
import { personLd, seoMeta, serviceLd, websiteLd } from "~/lib/seo";
import { services } from "~/lib/services";
import { booking, contactHref, site } from "~/lib/site";
import type { Route } from "./+types/home";

const pipeline = ["Interface", "API", "AI", "Cloud"];

const proof = [
  { value: "5+", label: "years building AI products" },
  {
    value: "800+",
    label: "consultants using SanCopilot, built by me end to end",
  },
  { value: "75%", label: "less research time for them" },
];

export function loader() {
  return {
    solved: getProjects()
      .filter((p) => p.featured && p.problem && p.solution)
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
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
  const { solved, posts } = loaderData;
  return (
    <>
      <section
        className="glow relative pt-6 text-center sm:pt-12"
        aria-labelledby="intro"
      >
        <div
          className="dots absolute inset-x-0 -top-10 -z-10 h-80"
          aria-hidden="true"
        />
        <p className="bg-background/70 text-muted-foreground mx-auto inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-sm backdrop-blur">
          <span
            className="size-2 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
          Limited availability for new projects
        </p>
        <h1
          id="intro"
          className="font-display mx-auto mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
        >
          Got an <span className="text-brand">AI product</span> to build, or a
          problem to solve?
        </h1>
        <p className="text-muted-foreground mx-auto mt-6 max-w-lg text-lg leading-relaxed text-pretty">
          I design, build and launch the whole product, from the interface to
          the AI to the cloud it runs on.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href={booking.intro.href}>
              <CalendarDays /> Book a free {booking.intro.minutes}-minute intro
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/projects">See what I've built</Link>
          </Button>
        </div>
        <p className="text-muted-foreground mt-4 text-sm">
          or{" "}
          <a
            href={contactHref}
            className="hover:text-foreground underline underline-offset-4"
          >
            email me about your project
          </a>
        </p>

        <div
          className="bg-background/70 mx-auto mt-12 flex max-w-md items-center justify-center gap-2 rounded-2xl border p-3 text-sm font-medium shadow-sm backdrop-blur sm:gap-3"
          role="img"
          aria-label="One engineer across the interface, the API, the AI and the cloud"
        >
          {pipeline.map((step, i) => (
            <Fragment key={step}>
              {i > 0 && (
                <ArrowRight
                  className="text-brand size-4 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className="bg-brand/10 text-brand rounded-lg px-3 py-1.5">
                {step}
              </span>
            </Fragment>
          ))}
        </div>
      </section>

      <dl className="bg-muted/30 mt-14 grid divide-y rounded-2xl border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {proof.map((p) => (
          <div key={p.label} className="px-6 py-5 text-center">
            <dt className="text-brand font-display text-3xl font-semibold tracking-tight tabular-nums">
              {p.value}
            </dt>
            <dd className="text-muted-foreground mt-1 text-sm leading-snug">
              {p.label}
            </dd>
          </div>
        ))}
      </dl>

      <section className="mt-20" aria-labelledby="solved">
        <div className="flex items-baseline justify-between">
          <h2 id="solved" className="text-3xl font-semibold tracking-tight">
            Selected work
          </h2>
          <Link
            to="/projects"
            className="text-muted-foreground hover:text-foreground text-sm"
          >
            All projects
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {solved.map((p) => (
            <li key={p.slug}>
              <WorkTile project={p} />
            </li>
          ))}
        </ul>
      </section>

      <Testimonials />

      <section className="mt-20" aria-labelledby="help">
        <div className="flex items-baseline justify-between">
          <h2 id="help" className="text-3xl font-semibold tracking-tight">
            How I can help
          </h2>
          <Link
            to="/services"
            className="text-muted-foreground hover:text-foreground text-sm"
          >
            All services
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.id];
            return (
              <li
                key={s.id}
                className={
                  i === services.length - 1 && services.length % 2 === 1
                    ? "sm:col-span-2"
                    : undefined
                }
              >
                <Link
                  to="/services"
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

      {posts.length > 0 && (
        <section className="mt-20" aria-labelledby="writing">
          <div className="flex items-baseline justify-between">
            <h2 id="writing" className="text-3xl font-semibold tracking-tight">
              Writing
            </h2>
            <Link
              to="/blog"
              className="text-muted-foreground hover:text-foreground text-sm"
            >
              All posts
            </Link>
          </div>
          <div className="divide-border mt-4 divide-y">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <ProjectCta next={null} />
    </>
  );
}
