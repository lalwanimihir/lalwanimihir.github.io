export const site = {
  name: "Mihir Lalwani",
  role: ".NET Core & React Full Stack Developer",
  place: "Mohali, Punjab, India",
  url: "https://lalwanimihir.github.io",
  email: "lalwanimihir23701@gmail.com",
  linkedin: "https://www.linkedin.com/in/mihir-lalwani-522779242",
  github: "https://github.com/lalwanimihir",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C#", "TypeScript", "JavaScript", "SQL"] },
  { group: "Frontend", items: ["React.js", "Next.js", "ReactFlow", "Redux Toolkit", "Zustand", "Tailwind CSS", "Kendo UI"] },
  { group: "Backend", items: ["ASP.NET Core Web API", "FastEndpoints", "REST APIs", "CQRS", "MediatR", "Clean Architecture", "Multi-tenancy", "Audit logging"] },
  { group: "Data", items: ["SQL Server", "Entity Framework Core", "LINQ", "Unit of Work"] },
  { group: "Security", items: ["JWT", "Duende IdentityServer", "Active Directory", "OAuth 2.0 / OpenID Connect"] },
  { group: "Integrations", items: ["Stripe Payments", "Cal.com APIs", "Webhooks", "Azure AI Document Intelligence"] },
  { group: "Testing & CI/CD", items: ["NUnit", "FluentAssertions", "GitHub Actions", "Azure DevOps"] },
  { group: "Tools", items: ["Git", "Swagger / OpenAPI", "FluentValidation", "Serilog", "Figma", "Jira", "Claude & MCP"] },
];

export const jobs = [
  {
    title: "Full Stack Developer",
    time: "Feb 2025 – Present",
    points: [
      "Build full-stack features for enterprise SaaS products with React.js, Next.js, TypeScript, C# and ASP.NET Core.",
      "Design REST APIs with Clean Architecture and CQRS, using MediatR, FastEndpoints, FluentValidation and Serilog.",
      "Implement login and access control with Duende IdentityServer, JWT, OAuth 2.0 / OpenID Connect and Active Directory.",
      "Write NUnit tests and automate builds and tests with GitHub Actions.",
    ],
  },
  {
    title: "Full Stack Developer Trainee",
    time: "Feb 2024 – Feb 2025",
    points: [
      "Trained in C#, ASP.NET Core, Entity Framework Core, SQL Server, React.js and TypeScript.",
      "Learned REST API design and Clean Architecture through code reviews by senior engineers.",
    ],
  },
];

export const projects = [
  {
    name: "Multi-Tenant SaaS API",
    repo: "multi-tenant-saas-api",
    text: "Many customers share one app and one database, but each sees only its own data. Attributes turn on an audit log of who changed what.",
    tags: [".NET 10", "EF Core", "Multi-tenancy", "Audit logging", "NUnit"],
  },
  {
    name: "Stripe Payments API",
    repo: "stripe-payments-api",
    text: "Test-mode checkout, refunds and webhooks. Webhook signatures are checked, duplicates are skipped and retries are safe. A Next.js page starts the payment.",
    tags: [".NET 10", "Stripe", "Webhooks", "Next.js", "NUnit"],
  },
  {
    name: "Clean Architecture + CQRS",
    repo: "clean-architecture-cqrs",
    text: "A template for new APIs, with four layers and separate code for reading and changing data. Tests fail if a layer breaks the dependency rule.",
    tags: [".NET 10", "FastEndpoints", "MediatR", "EF Core", "Serilog"],
  },
];
