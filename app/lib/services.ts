/** What I offer. Used by the services page, the structured data and llms.txt, so they never disagree. */
export type Service = {
  id: string;
  name: string;
  description: string;
  /** slugs of case studies in content/projects that show this work */
  examples: string[];
};

export const services: Service[] = [
  {
    id: "ai-products",
    name: "AI products, end to end",
    description:
      "The whole product, not just the model: the React and TypeScript interface, the FastAPI back end, the AI, and the AWS infrastructure and pipelines that run it, including the APIs behind mobile apps. One engineer from first prototype to live in production.",
    examples: ["sancopilot", "retrorehab", "vegemi"],
  },
  {
    id: "knowledge-assistants",
    name: "Knowledge assistants (RAG) with access control",
    description:
      "Assistants that answer from your documents and records, cite their sources, and respect who is allowed to see what. Ingestion pipelines, hybrid search, tenant and document-level permissions, evaluation and guardrails.",
    examples: ["sancopilot", "f13-datastore", "pind-ai-service", "reproguide"],
  },
  {
    id: "ai-agents",
    name: "AI agents and workflow automation",
    description:
      "Tool-using agents built with LangGraph or plain code, with guardrails, human approval where it matters, and deterministic rules around the model so it can suggest but not overrule.",
    examples: ["sancopilot", "maihanya"],
  },
  {
    id: "computer-vision",
    name: "Computer vision",
    description:
      "Detection and tracking systems that run in the browser or on a server, from labelling and training to deployment, using YOLO, MediaPipe and OpenCV.",
    examples: ["retrorehab", "sarkinkofa", "gridscope"],
  },
  {
    id: "cloud-delivery",
    name: "Cloud delivery and DevOps",
    description:
      "Production infrastructure as code on AWS with Terraform, container deployments on ECS, and CI/CD in GitHub Actions with tests, database migrations, health checks and automatic rollback.",
    examples: ["pind-ai-service", "sancopilot"],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What kinds of projects do you take on?",
    a: "AI products that need to work in production, built end to end: the interface, the API, the AI and the infrastructure. That includes knowledge assistants over private documents, agents that call tools, and computer vision. I can take a project from the first conversation to live in production, or join a team for part of it.",
  },
  {
    q: "Can you work with sensitive or regulated data?",
    a: "Yes. I have built assistants for a financial-services firm and for programme teams where access control matters. Permissions are enforced on the server before any retrieval, tenants are isolated, and answers are grounded in cited sources. I treat a prompt instruction as never being the access control.",
  },
  {
    q: "Where are you based and how do you work?",
    a: "I work remotely from Abeokuta, Nigeria (UTC+1) as a contractor, with teams in other countries. My hours overlap with US East Coast mornings and early afternoons, and with Europe and Africa in the morning. I am open to fixed-scope pilots and to ongoing contract work. My availability is limited, so the intro call is the quickest way to find out whether I have room.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 15-minute intro call if you want to meet first and see whether we fit, or a 30-minute project discovery call if you already have a problem in mind. You can also email me a short description of the problem or the idea.",
  },
];
