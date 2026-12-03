import type { ReactNode } from "react";
import { jobs, projects, site, skills } from "@/lib/content";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = title.toLowerCase();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-14 sm:py-16">
      <h2 id={`${id}-title`} className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line px-3 py-1 text-sm text-soft">{item}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-card focus:p-3">
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-line bg-page">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-5 py-2 sm:py-3">
          <a href="#main" className="py-1 font-bold">{site.name}</a>
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-4 text-sm sm:gap-x-6">
              {links.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="inline-block py-1.5 text-soft hover:text-accent hover:underline">{link}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-5xl scroll-mt-24 px-5 outline-none">
        <div className="py-20 sm:py-28">
          <p className="mb-4 text-soft">{site.place}</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{site.name}</h1>
          <p className="mt-4 text-xl text-accent sm:text-2xl">{site.role}</p>
          <p className="mt-6 max-w-2xl text-lg text-soft">
            I build web apps from the database to the screen, with C#, ASP.NET Core, React and TypeScript.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent hover:opacity-90">See my projects</a>
            <a href={`mailto:${site.email}`} className="rounded-lg border border-line bg-card px-5 py-3 font-semibold hover:border-accent">Email me</a>
          </div>
        </div>

        <Section title="About">
          <div className="max-w-3xl space-y-4 text-lg text-soft">
            <p>
              I am a Full Stack Developer at Step2Gen Technologies. I build enterprise SaaS products with .NET and React.
            </p>
            <p>
              I work on REST APIs, Clean Architecture, multi-tenancy, secure login and Stripe payments. I also use Claude and
              MCP for AI-assisted development.
            </p>
            <p>The projects below are my own open-source work. They contain no client code.</p>
          </div>
        </Section>

        <Section title="Skills">
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {skills.map(({ group, items }) => (
              <div key={group}>
                <dt className="mb-3 font-semibold">{group}</dt>
                <dd><Tags items={items} /></dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Experience">
          <ol className="space-y-10">
            {jobs.map((job) => (
              <li key={job.title} className="border-l-2 border-accent pl-5">
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="mb-3 text-soft">Step2Gen Technologies, Mohali · {job.time}</p>
                <ul className="list-disc space-y-1.5 pl-5 text-soft">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Projects">
          <ul className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.repo} className="flex flex-col rounded-xl border border-line bg-card p-6">
                <h3 className="text-lg font-semibold">{project.name}</h3>
                <p className="mt-2 mb-5 text-soft">{project.text}</p>
                <Tags items={project.tags} />
                <a href={`${site.github}/${project.repo}`} className="mt-auto inline-block pt-6 font-semibold text-accent underline underline-offset-4">
                  View code<span className="sr-only"> of {project.name} on GitHub</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact">
          <ul className="space-y-3 text-lg">
            {[
              ["Email", site.email, `mailto:${site.email}`],
              ["LinkedIn", "mihir-lalwani", site.linkedin],
              ["GitHub", "lalwanimihir", site.github],
            ].map(([label, text, href]) => (
              <li key={label} className="flex flex-wrap gap-x-3">
                <span className="w-24 text-soft">{label}</span>
                <a href={href} className="break-all text-accent underline underline-offset-4">{text}</a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="mx-auto max-w-5xl border-t border-line px-5 py-8 text-sm text-soft">
        © {site.name}. Built with Next.js, TypeScript and Tailwind CSS.
      </footer>
    </>
  );
}
