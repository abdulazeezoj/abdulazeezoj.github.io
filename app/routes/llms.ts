import { getPosts, getOrderedProjects } from "~/lib/content.server";
import { absoluteUrl } from "~/lib/seo";
import { services } from "~/lib/services";
import { booking, site } from "~/lib/site";

/** llms.txt: a plain-text summary of the site for AI assistants and agents. Built from the same content as the pages. */
export function loader() {
  const projects = getOrderedProjects();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a ${site.jobTitle} based in ${site.location.label}. Enquiries about employment, engineering contracts, consulting and collaborations are welcome. ` +
      `Contact: ${site.email}. GitHub: ${site.github}. LinkedIn: ${site.linkedin}. X: ${site.x}.`,
    "",
    `Book a call: [Intro call, 15 minutes](${booking.intro.href}) or [Project discovery call, 30 minutes](${booking.discovery.href}).`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- ${s.name}: ${s.description}`),
    "",
    "## Key pages",
    "",
    `- [Services](${absoluteUrl("/services")}): what I offer and how to start`,
    `- [Projects](${absoluteUrl("/projects")}): case studies and open-source work`,
    `- [About and résumé](${absoluteUrl("/about")}): experience, skills and education`,
    `- [Writing](${absoluteUrl("/blog")}): articles and notes`,
    `- [Résumé PDF](${site.url}${site.resume})`,
    "",
    "## Projects",
    "",
    ...projects.map((p) => `- [${p.title}](${absoluteUrl(`/projects/${p.slug}`)}): ${p.summary}`),
    "",
    "## Writing",
    "",
    ...getPosts().map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.summary}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
