export const site = {
  name: "Abdulazeez Jimoh",
  handle: "abdulazeezoj",
  jobTitle: "Full-stack AI engineer",
  title: "Abdulazeez Jimoh — Freelance Full-Stack AI Engineer",
  description:
    "Freelance full-stack AI engineer. I build AI products end to end: the interface, the API, the AI (RAG assistants, agents, computer vision) and the AWS infrastructure. Open to select remote contract projects.",
  url: "https://abdulazeezoj.github.io",
  email: "abdulazeezojimoh@gmail.com",
  github: "https://github.com/abdulazeezoj",
  linkedin: "https://linkedin.com/in/abdulazeez-oj",
  location: { city: "Abeokuta", country: "NG", label: "Abeokuta, Nigeria" },
} as const;

/** Cal.com booking links. The slugs are the event types in the Cal.com account. */
export const booking = {
  intro: { label: "Intro call", minutes: 15, href: "https://cal.com/abdulazeezoj/intro-call" },
  discovery: { label: "Project discovery call", minutes: 30, href: "https://cal.com/abdulazeezoj/project-discovery-call" },
} as const;

export const contactHref = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`;
