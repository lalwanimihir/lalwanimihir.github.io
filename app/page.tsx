import type { CSSProperties, ReactNode } from "react";
import { CountUp } from "@/components/count-up";
import { CopyEmail } from "@/components/copy-email";
import { MotionToggle } from "@/components/motion-toggle";
import { ProjectArt } from "@/components/project-art";
import { RequestFlow } from "@/components/request-flow";
import { education, jobs, projects, site, skills } from "@/lib/content";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];
const vars = (values: Record<string, string | number>) => values as CSSProperties;

function Section({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  const id = title.toLowerCase();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div data-reveal className="mb-12">
        <h2 id={`${id}-title`} className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        <p className="mt-3 text-lg text-soft">{lead}</p>
      </div>
      {children}
    </section>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => <li key={item} className="chip">{item}</li>)}
    </ul>
  );
}

function AnimatedName() {
  let i = 0;
  return (
    <h1 className="text-[clamp(3.2rem,11vw,6.5rem)] leading-[0.95] font-extrabold tracking-tight">
      <span className="sr-only">{site.name}</span>
      <span aria-hidden="true">
        {site.name.split(" ").map((word) => (
          <span key={word} className="block">
            {[...word].map((letter) => (
              <span key={i} className="letter-box"><span className="letter" style={vars({ "--i": i++ })}>{letter}</span></span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}

export default function Home() {
  const moving = skills.flatMap((s) => s.items).filter((_, n) => n % 2 === 0);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-card focus:p-3">
        Skip to content
      </a>
      <div className="progress" aria-hidden="true" />

      <header className="sticky top-0 z-30 border-b border-line bg-page/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-5 py-2.5">
          <a href="#main" aria-label={`${site.name}, back to top`} className="hidden font-mono font-bold sm:block"><span className="mix-text">&lt;ML /&gt;</span></a>
          <nav aria-label="Main" className="w-full sm:w-auto">
            <ul className="flex justify-between text-[0.82rem] sm:gap-7 sm:text-[0.95rem]">
              {links.map((link) => <li key={link}><a href={`#${link.toLowerCase()}`} className="nav-link inline-block">{link}</a></li>)}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1.2fr_1fr] lg:py-10">
          <div>
            <p className="enter mb-6 inline-flex items-center gap-3 rounded-full border border-line bg-card px-4 py-1.5 text-sm text-soft">
              <span className="live size-2 rounded-full bg-ok" aria-hidden="true" />{site.place}
            </p>
            <AnimatedName />
            <p className="enter mt-6 text-2xl font-semibold sm:text-3xl" style={vars({ "--d": "0.7s" })}>
              <span className="shine">{site.role}</span>
            </p>
            <p className="enter mt-5 max-w-xl text-lg text-soft" style={vars({ "--d": "0.85s" })}>
              I build web apps from the database to the screen, with C#, ASP.NET Core, React and TypeScript.
            </p>
            <div className="enter mt-9 flex flex-wrap gap-3" style={vars({ "--d": "1s" })}>
              <a href="#projects" className="btn btn-main">See my projects <span aria-hidden="true">→</span></a>
              <a href={`mailto:${site.email}`} className="btn btn-line">Email me</a>
            </div>
          </div>
          <div className="enter order-first min-w-0 lg:order-none" style={vars({ "--d": "0.3s" })}>
            <div className="portrait">
              <img src="/mihir-800.webp" srcSet="/mihir-480.webp 480w, /mihir-800.webp 800w" sizes="(min-width: 64rem) 25rem, 60vw"
                width={800} height={800} fetchPriority="high" alt={`Portrait of ${site.name}`} />
              {["C#", ".NET", "React", "TypeScript"].map((tag, n) => (
                <span key={tag} className={`float float-${n}`} aria-hidden="true">{tag}</span>
              ))}
            </div>
            <div className="mt-8 flex justify-center"><MotionToggle /></div>
          </div>
        </div>

        <div className="marquee border-y border-line py-5 text-xl font-semibold text-soft" aria-hidden="true">
          <div>{[...moving, ...moving].map((item, n) => <span key={n}>{item}</span>)}</div>
        </div>

        <Section title="About" lead="Who I am and what I do.">
          <div className="grid gap-5 md:grid-cols-2">
            <div data-reveal className="spot p-7 sm:p-9">
              <p className="text-2xl leading-snug font-semibold sm:text-3xl">
                I am a Full Stack Developer at <span className="mix-text">Step2Gen Technologies</span>. I build enterprise SaaS products with .NET and React.
              </p>
            </div>
            <div data-reveal className="min-w-0 md:row-span-3" style={vars({ "--i": 1 })}><RequestFlow /></div>
            <div data-reveal className="spot p-7" style={vars({ "--i": 1 })}>
              <p className="text-lg text-soft">
                I work on REST APIs, Clean Architecture, multi-tenancy, SQL performance tuning and test automation. I also use Claude and MCP for AI-assisted development.
              </p>
            </div>
            <div data-reveal className="spot p-7" style={vars({ "--i": 2 })}>
              <p className="text-lg text-soft">The projects below are my own open-source work. They contain no client code.</p>
            </div>
          </div>
        </Section>

        <Section title="Skills" lead="The tools I use, from the database to the screen.">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ group, items }, n) => (
              <div key={group} data-reveal className="spot p-6" style={vars({ "--i": n % 4 })}>
                <dt className="mb-4 text-lg font-bold">{group}</dt>
                <dd><Chips items={items} /></dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Experience" lead="From trainee to full stack developer at one company.">
          <div className="mb-16 grid gap-5 md:grid-cols-3">
            <div data-reveal className="spot p-7">
              <p className="stat"><CountUp to={75} />%</p>
              <p className="mt-2 text-lg font-semibold">less SQL query time</p>
              <div className="mt-6 space-y-3 font-mono text-sm text-soft">
                <div>Nested subqueries<div className="bar" /></div>
                <div>CTEs<div className="bar bar-short" /></div>
              </div>
            </div>
            <div data-reveal className="spot p-7" style={vars({ "--i": 1 })}>
              <p className="stat"><CountUp to={4} /></p>
              <p className="mt-2 text-lg font-semibold">WinForms modules with automated UI tests</p>
              <div className="mt-6 grid grid-cols-4 gap-3" aria-hidden="true">
                {[0, 1, 2, 3].map((n) => <span key={n} className="tick" style={vars({ "--n": n })}>✓</span>)}
              </div>
            </div>
            <div data-reveal className="spot p-7" style={vars({ "--i": 2 })}>
              <p className="stat"><CountUp to={projects.reduce((sum, p) => sum + p.tests, 0)} /></p>
              <p className="mt-2 text-lg font-semibold">tests in my open-source projects</p>
              <ul className="mt-6 space-y-3 text-sm text-soft">
                {projects.map((p) => (
                  <li key={p.repo} className="flex justify-between gap-3"><span>{p.name}</span><span className="font-mono text-react">{p.tests}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="timeline space-y-12">
            {jobs.map((job) => (
              <li key={job.title}>
                <div data-reveal className="grid gap-4 md:grid-cols-[14rem_1fr] md:gap-8">
                  <p className="font-mono text-sm text-react md:pt-1.5">{job.time}</p>
                  <div>
                    <h3 className="text-2xl font-bold">{job.title}</h3>
                    <p className="mb-4 text-soft">Step2Gen Technologies, Mohali</p>
                    <ul className="list-disc space-y-2 pl-5 text-soft marker:text-net">
                      {job.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div data-reveal className="spot mt-16 grid gap-3 p-7 sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-2xl font-bold">Education</h3>
              <p className="mt-3 text-lg">{education.degree}</p>
              <p className="text-soft">{education.school}</p>
            </div>
            <p className="font-mono text-sm text-react">{education.time}</p>
          </div>
        </Section>

        <Section title="Projects" lead="Three open-source projects, with tests and CI.">
          <ul className="space-y-8">
            {projects.map((project, n) => (
              <li key={project.repo} data-reveal>
                <div className="spot grid items-center md:grid-cols-2">
                  <div className={`bg-[#0c0f18] p-4 sm:p-8 ${n % 2 ? "md:order-2" : ""}`}><ProjectArt repo={project.repo} /></div>
                  <div className="p-7 sm:p-10">
                    <h3 className="text-2xl font-bold sm:text-3xl">{project.name}</h3>
                    <p className="mt-4 mb-6 text-lg text-soft">{project.text}</p>
                    <Chips items={project.tags} />
                    <a href={`${site.github}/${project.repo}`} className="btn btn-line mt-8">
                      View code<span className="sr-only"> of {project.name} on GitHub</span> <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact" lead="Have a job or a project in mind? Write to me.">
          <div data-reveal className="spot p-8 sm:p-14">
            <a href={`mailto:${site.email}`} className="mix-text text-[clamp(1.05rem,4.6vw,2.6rem)] font-bold break-all underline decoration-2 underline-offset-8">{site.email}</a>
            <div className="mt-10 flex flex-wrap gap-3">
              <CopyEmail email={site.email} />
              <a href={site.linkedin} className="btn btn-line">LinkedIn <span aria-hidden="true">→</span></a>
              <a href={site.github} className="btn btn-line">GitHub <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-8 text-sm text-soft">© {site.name}. Built with Next.js, TypeScript and Tailwind CSS.</p>
      </footer>
    </>
  );
}
