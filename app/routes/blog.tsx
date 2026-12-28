import { PostCard } from "~/components/post-card";
import { getPosts } from "~/lib/content.server";
import { seoMeta } from "~/lib/seo";
import type { Route } from "./+types/blog";

export function loader() {
  return { posts: getPosts() };
}

export const meta: Route.MetaFunction = () =>
  seoMeta({
    title: "Writing — Abdulazeez Jimoh",
    description: "Articles and notes on software engineering, product decisions, applied AI and the lessons behind my projects.",
    path: "/blog",
  });

export default function Blog({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <h1 className="font-display text-4xl font-medium tracking-tight">Writing</h1>
      <p className="text-muted-foreground mt-3 max-w-xl">
        I write about engineering decisions, experiments and what I learn from building products.{" "}
        <a className="text-brand underline underline-offset-4" href="/rss.xml">
          RSS
        </a>
      </p>
      <div className="divide-border mt-8 divide-y">
        {loaderData.posts.map((p) => (
          <PostCard key={p.slug} post={p} as="h2" />
        ))}
      </div>
    </>
  );
}
