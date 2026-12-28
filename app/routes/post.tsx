import { ArrowLeft } from "lucide-react";
import { data, Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { getPost } from "~/lib/content.server";
import { formatDate } from "~/lib/format";
import { absoluteUrl, personId, seoMeta } from "~/lib/seo";
import { site } from "~/lib/site";
import type { Route } from "./+types/post";

export async function loader({ params }: Route.LoaderArgs) {
  const post = await getPost(params.slug);
  if (!post) throw data("Not found", { status: 404 });
  return post;
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  loaderData
    ? [
        ...seoMeta({
          title: `${loaderData.meta.title} — Abdulazeez Jimoh`,
          description: loaderData.meta.summary,
          path: `/blog/${loaderData.meta.slug}`,
          type: "article",
          image: loaderData.meta.cover,
          jsonLd: [
            {
              "@context": "https://schema.org",
              "@type": loaderData.meta.format === "note" ? "Article" : "BlogPosting",
              headline: loaderData.meta.title,
              description: loaderData.meta.summary,
              datePublished: loaderData.meta.date,
              author: { "@id": personId },
              ...(loaderData.meta.cover ? { image: `${site.url}${loaderData.meta.cover.path}` } : {}),
              mainEntityOfPage: absoluteUrl(`/blog/${loaderData.meta.slug}`),
              keywords: loaderData.meta.tags.join(", "),
            },
          ],
        }),
        { property: "article:published_time", content: loaderData.meta.date },
      ]
    : [];

export default function Post({ loaderData }: Route.ComponentProps) {
  const { meta, html } = loaderData;
  return (
    <article>
      <Link
        to="/blog"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm"
      >
        <ArrowLeft className="size-4" /> All writing
      </Link>
      <h1 className="font-display mt-6 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {meta.title}
      </h1>
      <div className="text-muted-foreground mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        <time dateTime={meta.date}>{formatDate(meta.date)}</time>
        <span aria-hidden>·</span>
        <span>{meta.format === "note" ? "Short note" : "Article"} · {meta.readingMinutes} min read</span>
        {meta.tags.map((t) => (
          <Badge key={t} variant="secondary">
            {t}
          </Badge>
        ))}
      </div>
      {meta.cover && (
        <picture>
          {meta.cover.mobile && (
            <source media="(max-width: 600px)" srcSet={meta.cover.mobile} type="image/webp" />
          )}
          <img
            src={meta.cover.path}
            fetchPriority="high"
            alt={meta.cover.alt}
            width={1200}
            height={675}
            className="mt-8 block h-auto w-full rounded-xl"
          />
        </picture>
      )}
      <div
        className="prose prose-neutral dark:prose-invert mt-10 max-w-none break-words"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {(meta.linkedin || meta.x) && (
        <aside className="mt-10 flex flex-wrap gap-4 border-t pt-5 text-sm" aria-label="Discussion">
          {meta.linkedin && <a className="underline underline-offset-4" href={meta.linkedin}>Discuss on LinkedIn</a>}
          {meta.x && <a className="underline underline-offset-4" href={meta.x}>Discuss on X</a>}
        </aside>
      )}
    </article>
  );
}
