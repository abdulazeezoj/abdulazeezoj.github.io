import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import geistMono from "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url";
import { NotFound } from "~/components/not-found";
import { SiteFooter } from "~/components/site-footer";
import { SiteHeader } from "~/components/site-header";
import { site } from "~/lib/site";

export const links: Route.LinksFunction = () => [
  { rel: "preload", as: "font", href: geistMono, type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "alternate", type: "application/rss+xml", title: site.name, href: "/rss.xml" },
];

export const meta: Route.MetaFunction = () => [
  { title: site.title },
  { name: "description", content: site.description },
  { property: "og:site_name", content: site.name },
  { property: "og:type", content: "website" },
  { property: "og:title", content: site.title },
  { property: "og:description", content: site.description },
  { property: "og:image", content: `${site.url}/og.png` },
  { name: "twitter:card", content: "summary_large_image" },
];

// Runs before first paint so a dark-mode visitor never sees a white flash.
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))}catch(e){}`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="bg-background focus:ring-ring sr-only z-50 print:hidden rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:ring-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-4 pt-12 sm:pt-16 print:max-w-none print:px-0 print:pt-0">
          {children}
        </main>
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return <NotFound error={error instanceof Error ? error : new Error("Unknown error")} />;
}
