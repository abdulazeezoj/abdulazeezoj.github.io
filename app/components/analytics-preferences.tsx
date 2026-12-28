import { useEffect, useRef, useState } from "react";
import { site } from "~/lib/site";

const measurementId = "G-KVLH75X6YD";
const preferenceKey = "portfolio-analytics-v1";
const tagId = "portfolio-google-analytics";
const disableKey = `ga-disable-${measurementId}` as const;
const productionHost = new URL(site.url).hostname;

type Preference = "allow" | "decline";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Partial<Record<typeof disableKey, boolean>>;

function setAnalyticsAllowed(allowed: boolean) {
  if (window.location.hostname !== productionHost) return;
  const analytics = window as AnalyticsWindow;
  analytics[disableKey] = !allowed;
  if (!allowed || document.getElementById(tagId)) return;

  const queue = (analytics.dataLayer ??= []);
  const gtag = function (..._args: unknown[]) {
    // Google's queue expects each command in the same format as its snippet.
    queue.push(arguments);
  };
  analytics.gtag = gtag;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  // Let GA4 handle both the initial view and history changes. No manual
  // page_view handler, so Enhanced Measurement cannot double-count it.
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: "none",
  });

  const script = document.createElement("script");
  script.id = tagId;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

export function AnalyticsPreferences() {
  const [preference, setPreference] = useState<Preference | null>(null);
  const [visible, setVisible] = useState(false);
  const [openedFromFooter, setOpenedFromFooter] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(preferenceKey);
    } catch {
      // A browser that blocks local storage can still make a choice for this page.
    }
    if (saved === "allow" || saved === "decline") {
      setPreference(saved);
      setAnalyticsAllowed(saved === "allow");
    } else {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (preference !== "allow" || window.location.hostname !== productionHost) return;

    // GA4 Enhanced Measurement handles web links and PDF downloads. For email
    // actions, send only the channel, never the address, subject or message.
    const onContact = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('a[href^="mailto:"]')) return;
      const analytics = window as AnalyticsWindow;
      if (!analytics[disableKey]) analytics.gtag?.("event", "contact_click", { channel: "email" });
    };
    document.addEventListener("click", onContact);
    return () => document.removeEventListener("click", onContact);
  }, [preference]);

  useEffect(() => {
    if (visible && openedFromFooter) heading.current?.focus();
  }, [visible, openedFromFooter]);

  function dismiss() {
    setVisible(false);
    if (openedFromFooter) trigger.current?.focus();
    setOpenedFromFooter(false);
  }

  function choose(next: Preference) {
    try {
      localStorage.setItem(preferenceKey, next);
    } catch {
      // The choice still applies to this page.
    }
    setAnalyticsAllowed(next === "allow");
    setPreference(next);
    dismiss();
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="hover:text-foreground cursor-pointer"
        aria-expanded={visible}
        aria-controls={visible ? "analytics-choices" : undefined}
        onClick={() => {
          if (visible && openedFromFooter) return dismiss();
          setOpenedFromFooter(true);
          setVisible(true);
        }}
      >
        Analytics settings
      </button>
      {visible && (
        <section
          id="analytics-choices"
          aria-labelledby="analytics-heading"
          className="border-border bg-background text-foreground fixed inset-x-3 bottom-3 z-50 rounded-xl border p-4 text-sm shadow-lg sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-sm print:hidden"
          onKeyDown={(event) => {
            if (event.key === "Escape") dismiss();
          }}
        >
          <h2 ref={heading} tabIndex={-1} id="analytics-heading" className="font-semibold">
            Optional analytics
          </h2>
          <p className="text-muted-foreground mt-1">
            If you allow it, this site uses Google Analytics and cookies to see which pages people
            visit and which links people use. No advertising.
            {" "}
            <a className="underline" href="https://policies.google.com/technologies/partner-sites">
              How Google uses this data
            </a>
          </p>
          <p className="text-muted-foreground mt-2 text-xs" aria-live="polite">
            {preference === "allow" ? "Analytics is on." : "Analytics is off."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="border-border hover:bg-accent min-h-11 cursor-pointer rounded-md border px-3" onClick={() => choose("decline")}>
              {preference === "allow" ? "Turn off" : "Decline"}
            </button>
            <button type="button" className="border-border hover:bg-accent min-h-11 cursor-pointer rounded-md border px-3" onClick={() => choose("allow")}>
              Allow analytics
            </button>
          </div>
        </section>
      )}
    </>
  );
}
