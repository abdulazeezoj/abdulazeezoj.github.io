const name = "Abdulazeez Jimoh";
const jobTitle = "Full-Stack Software & AI Engineer";

export const site = {
  name,
  handle: "abdulazeezoj",
  jobTitle,
  title: `${name} | ${jobTitle}`,
  description:
    "I build reliable software and intelligent systems that solve real-world problems. Explore my work in product engineering, backend systems, applied AI and cloud infrastructure.",
  url: "https://abdulazeezoj.github.io",
  email: "abdulazeezojimoh@gmail.com",
  github: "https://github.com/abdulazeezoj",
  linkedin: "https://linkedin.com/in/abdulazeez-oj",
  x: "https://x.com/abdulazeezoj",
  location: { country: "NG", label: "Nigeria (UTC+1)" },
  resume: "/Abdulazeez-Jimoh-Resume.pdf",
} as const;

/** Cal.com event types. */
export const booking = {
  intro: { label: "Intro call", minutes: 15, href: "https://cal.com/abdulazeezoj/intro-call" },
  discovery: { label: "Project discovery call", minutes: 30, href: "https://cal.com/abdulazeezoj/project-discovery-call" },
} as const;

export const contactHref = `mailto:${site.email}`;
export const recruitmentHref = `${contactHref}?subject=${encodeURIComponent("Engineering role enquiry")}`;
