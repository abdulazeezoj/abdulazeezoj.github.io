import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { booking, contactHref, recruitmentHref, site } from "~/lib/site";

export function Contact({ onAbout = false }: { onAbout?: boolean }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-brand/5 mt-16 rounded-2xl border p-5 sm:p-8 print:hidden"
    >
      <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">
        Get in touch
      </h2>
      <p className="text-muted-foreground mt-3 leading-relaxed">
        I'd like to hear about engineering roles, contracts, consulting work
        and collaborations. Tell me about your team or the product you want to build.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button asChild>
          <a href={contactHref}>Email me</a>
        </Button>
        <Button asChild variant="outline">
          <a href={recruitmentHref}>Discuss a role</a>
        </Button>
        <Button asChild variant="outline">
          {onAbout ? (
            <a href={site.resume} download>Download résumé</a>
          ) : (
            <Link to="/about#resume">View résumé</Link>
          )}
        </Button>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <a className="underline underline-offset-4" href={booking.intro.href}>
          Book a {booking.intro.minutes}-minute intro
        </a>
        <a className="underline underline-offset-4" href={booking.discovery.href}>
          Book a {booking.discovery.minutes}-minute project call
        </a>
      </div>
    </section>
  );
}
