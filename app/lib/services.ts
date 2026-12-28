/** Shared by the homepage, services page, structured data and llms.txt. */
export const services = [
  {
    id: "software",
    name: "Software & Product Engineering",
    description:
      "I turn manual workflows into web applications and SaaS products. I build the interface, backend, APIs and data pipelines, and connect them to the systems your team already uses.",
    examples: ["monovella", "f13-datastore", "abu-slims", "vegemi"],
  },
  {
    id: "ai",
    name: "Applied AI & Machine Learning",
    description:
      "I build assistants that search your documents and cite their sources, agents that automate routine work and computer vision tools for images and video. I test the models against the tasks your team needs to solve.",
    examples: ["sancopilot", "retrorehab", "reproguide", "maihanya"],
  },
  {
    id: "cloud",
    name: "Cloud & Systems Engineering",
    description:
      "I design secure systems that can handle growth and recover from failed releases. I use infrastructure as code, automated tests, deployment pipelines and monitoring to make changes safer to ship.",
    examples: ["pind-ai-service", "sancopilot", "gridscope"],
  },
  {
    id: "consulting",
    name: "Technical Consulting",
    description:
      "I work with you to clarify the business problem, assess feasibility and weigh architecture choices. We can review an existing system or plan a first release with clear priorities and risks.",
    examples: ["maihanya", "monovella", "brupy"],
  },
] as const;

export const faqs = [
  {
    q: "Can you build software without AI?",
    a: "Yes. I build web applications, APIs, integrations and data platforms. For Monovella, the challenge was connecting patient, clinician and laboratory workflows in one care plan.",
  },
  {
    q: "How do you decide where to use AI?",
    a: "I start with the task and a way to measure success. I compare the model with a simpler approach and look at what happens when it gets an answer wrong. In MaHanya, the rules-only controller matched the selected model on the reported measures.",
  },
  {
    q: "Do you consider long-term roles and contracts?",
    a: "I'm interested in employment, long-term engineering contracts and fixed-scope product or consulting work. Email me with the role or project, the team and what you need help with.",
  },
  {
    q: "Can you work with an existing engineering team?",
    a: "Yes. I can take responsibility for a feature or service, work within your existing architecture, or help your team review a design and plan the next release.",
  },
  {
    q: "How do you handle sensitive data?",
    a: "I start by identifying who can read or change each record. At Vectuan.ai, I worked on access checks at the API and search layers of F13 Datastore. In the PIND AI Service, the server checks permissions before retrieving any documents.",
  },
  {
    q: "How do you collaborate remotely?",
    a: "I'm based in Nigeria (UTC+1) and have worked with international teams, including teams in South Africa and the US. We can agree on working hours, written updates and review sessions that fit the team.",
  },
  {
    q: "How do we get started?",
    a: "Email me a short description of the role, problem or idea. You can also book a 15-minute introduction or a 30-minute discovery call to discuss a specific project.",
  },
];
