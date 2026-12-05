import { CalendarDays } from "lucide-react";
import { Link } from "react-router";
import { ProjectCta } from "~/components/project-cta";
import { PostCard } from "~/components/post-card";
import { ProblemCard } from "~/components/problem-card";
import { Button } from "~/components/ui/button";
import { getPosts, getProjects } from "~/lib/content.server";
import { personLd, seoMeta, serviceLd, websiteLd } from "~/lib/seo";
import { booking, contactHref, site } from "~/lib/site";
import type { Route } from "./+types/home";

const focus = [
  "RAG assistants",
  "AI agents",
  "Computer vision",
  "Full-stack web apps",
  "AWS and Terraform",
];

const proof = [
  {
    value: "5+",
    label: "years building AI products, since before the LLM boom",
  },
  {
    value: "800+",
    label:
      "consultants using SanCopilot, built by me from UI to infrastructure",
  },
  { value: "75%", label: "less research time for those consultants" },
];

export function loader() {
  return {
    solved: getProjects()
      .filter((p) => p.featured && p.problem && p.solution)
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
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
      <section className="glow" aria-labelledby="intro">
        <p className="text-brand mb-4 text-sm font-medium">
          Freelance full-stack AI engineer
        </p>
        <h1
          id="intro"
          className="font-display text-5xl font-medium tracking-tight text-balance sm:text-6xl"
        >
          Got an AI product to build, or a problem to solve?
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          I design, build and launch the whole product: the interface, the API,
          the AI and the cloud infrastructure behind it. I've built
          machine-learning systems since before the LLM boom, so I know where AI
          earns its place and where plain rules are safer.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="What I build">
          {focus.map((f) => (
            <li
              key={f}
              className="text-muted-foreground rounded-full border px-3 py-1 text-sm"
            >
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <a href={booking.intro.href}>
              <CalendarDays /> Book a free {booking.intro.minutes}-minute intro
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/projects">See what I've built</Link>
          </Button>
        </div>
        <p className="text-muted-foreground mt-4 flex items-center gap-2 text-sm">
          <span
            className="size-2 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
          Limited availability for new projects
          <span aria-hidden="true">·</span>
          <a
            href={contactHref}
            className="hover:text-foreground underline underline-offset-4"
          >
            or email me about your project
          </a>
        </p>

        <dl className="mt-12 grid gap-6 border-t pt-8 sm:grid-cols-3">
          {proof.map((p) => (
            <div key={p.label} className="border-brand/60 border-l-2 pl-4">
              <dt className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
                {p.value}
              </dt>
              <dd className="text-muted-foreground mt-1 text-sm leading-snug">
                {p.label}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm">
          <Link
            to="/services"
            className="text-foreground hover:text-brand font-medium underline underline-offset-4"
          >
            How I can help
          </Link>
          <span className="text-muted-foreground">
            {" "}
            — whole AI products, knowledge assistants, agents, computer vision
            and cloud delivery.
          </span>
        </p>
      </section>

      <section className="mt-24" aria-labelledby="solved">
        <div className="flex items-baseline justify-between">
          <h2
            id="solved"
            className="font-display text-3xl font-medium tracking-tight"
          >
            Selected work
          </h2>
          <Link
            to="/projects"
            className="text-muted-foreground hover:text-foreground text-sm"
          >
            All projects
          </Link>
        </div>
        <ul className="mt-6 space-y-5">
          {solved.map((p) => (
            <ProblemCard key={p.slug} project={p} />
          ))}
        </ul>
      </section>

      {posts.length > 0 && (
        <section className="mt-24" aria-labelledby="writing">
          <div className="flex items-baseline justify-between">
            <h2
              id="writing"
              className="font-display text-3xl font-medium tracking-tight"
            >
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
