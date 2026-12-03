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
  { group: "Languages & Concepts", items: ["C#", "TypeScript", "JavaScript", "SQL", "HTML5", "CSS3", "OOP", "SOLID", "Design Patterns"] },
  { group: "Frontend", items: ["React.js", "Next.js", "ReactFlow", "Redux Toolkit", "Zustand", "Tailwind CSS", "Kendo UI"] },
  { group: "Backend", items: ["ASP.NET Core Web API", "FastEndpoints", "CQRS", "MediatR", "Clean Architecture", "Multi-Tenancy", "Audit Logging"] },
  { group: "Data", items: ["SQL Server", "Stored Procedures", "CTEs", "Entity Framework Core", "LINQ", "Unit of Work"] },
  { group: "Security", items: ["JWT", "Duende IdentityServer", "Active Directory", "OAuth 2.0 / OpenID Connect"] },
  { group: "Integrations", items: ["Stripe Payments", "Cal.com APIs", "Webhooks", "AWS S3", "Azure AI Document Intelligence"] },
  { group: "Testing & Deployment", items: ["NUnit", "FluentAssertions", "FlaUI", "GitHub Actions", "Azure DevOps", "IIS", "AWS"] },
  { group: "Tools", items: ["Git", "Swagger / OpenAPI", "FluentValidation", "Serilog", "Hangfire", "Figma", "Jira (Agile/Scrum)", "Claude + MCP"] },
];

export const jobs = [
  {
    title: "Full Stack Developer",
    time: "Feb 2025 – Present",
    points: [
      "Build full-stack features for enterprise SaaS products in telehealthcare, financial operations and coaching management.",
      "Made SQL Server stored procedures faster by replacing nested subqueries with CTEs.",
      "Automate UI tests with FlaUI, and run NUnit and FluentAssertions tests in GitHub Actions.",
      "Design REST APIs with Clean Architecture, CQRS (MediatR) and FastEndpoints, secured with Duende IdentityServer, JWT, OAuth 2.0 and Active Directory.",
      "Mentored a junior developer and reviewed teammates’ pull requests.",
      "Gather client requirements, deploy to IIS and AWS, and ship production hotfixes.",
    ],
  },
  {
    title: "Full Stack Developer Trainee",
    time: "Feb 2024 – Feb 2025",
    points: ["Trained in C#, ASP.NET Core, EF Core, SQL Server, React.js and TypeScript under senior engineers."],
  },
];

export const education = {
  school: "Dr. A.P.J. Abdul Kalam Technical University, Lucknow",
  degree: "Bachelor of Technology (CGPA: 8.00)",
  time: "Oct 2020 – May 2024",
};

// Update a test count when tests are added to that repo.
export const projects = [
  {
    name: "Multi-Tenant SaaS API",
    repo: "multi-tenant-saas-api",
    tests: 17,
    text: "Many customers share one app and one database, but each sees only its own data. Attributes turn on an audit log of who changed what.",
    tags: [".NET 10", "EF Core", "Multi-tenancy", "Audit logging", "NUnit"],
  },
  {
    name: "Stripe Payments API",
    repo: "stripe-payments-api",
    tests: 70,
    text: "Test-mode checkout, refunds and webhooks. Webhook signatures are checked, duplicates are skipped and retries are safe. A Next.js page starts the payment.",
    tags: [".NET 10", "Stripe", "Webhooks", "Next.js", "NUnit"],
  },
  {
    name: "Clean Architecture + CQRS",
    repo: "clean-architecture-cqrs",
    tests: 48,
    text: "A template for new APIs, with four layers and separate code for reading and changing data. Tests fail if a layer breaks the dependency rule.",
    tags: [".NET 10", "FastEndpoints", "MediatR", "EF Core", "Serilog"],
  },
];
