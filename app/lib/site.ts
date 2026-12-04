export const site = {
  name: "Abdulazeez Jimoh",
  handle: "abdulazeezoj",
  jobTitle: "Full-stack AI engineer",
  title: "Abdulazeez Jimoh — Freelance AI Engineer (RAG & AI Agents)",
  description:
    "Freelance full-stack AI engineer building RAG knowledge assistants, AI agents and computer vision systems, deployed on AWS. Available for remote contract work.",
  url: "https://abdulazeezoj.github.io",
  email: "abdulazeezojimoh@gmail.com",
  github: "https://github.com/abdulazeezoj",
  linkedin: "https://linkedin.com/in/abdulazeez-oj",
  location: { city: "Abeokuta", country: "NG", label: "Abeokuta, Nigeria" },
} as const;

/** Cal.com booking links. The slugs are the event types in the Cal.com account. */
export const booking = {
  intro: { label: "Intro call", minutes: 15, href: "https://cal.com/abdulazeezoj/15min" },
  discovery: { label: "Project discovery call", minutes: 30, href: "https://cal.com/abdulazeezoj/30min" },
} as const;

export const contactHref = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`;
