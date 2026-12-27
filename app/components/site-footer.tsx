import { AnalyticsPreferences } from "~/components/analytics-preferences";
import { booking, site } from "~/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t print:hidden">
      <div className="text-muted-foreground mx-auto flex max-w-3xl flex-col gap-3 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          <li>
            <a className="hover:text-foreground" href={booking.intro.href}>
              Book a call
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href={site.github}>
              GitHub
            </a>
          </li>
          <li>
            <a className="hover:text-foreground" href={`mailto:${site.email}`}>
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
