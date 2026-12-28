import { AnalyticsPreferences } from "~/components/analytics-preferences";
import { contactHref, site } from "~/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t print:hidden">
      <div className="text-muted-foreground mx-auto flex max-w-3xl flex-col gap-3 px-4 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <p className="shrink-0">
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 [&_a]:inline-block [&_a]:py-1 [&_button]:py-1">
          <li>
            <a className="hover:text-foreground" href={site.github}>
              GitHub
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href={site.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a className="hover:text-foreground" href={site.x}>X</a>
          </li>
          <li>
            <a className="hover:text-foreground" href={contactHref}>
              Email
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href="/rss.xml">
              RSS
            </a>
          </li>
          <li>
            <AnalyticsPreferences />
          </li>
        </ul>
      </div>
    </footer>
  );
}
