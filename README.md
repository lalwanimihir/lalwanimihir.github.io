# Portfolio website

[![CI](https://github.com/lalwanimihir/lalwanimihir.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/lalwanimihir/lalwanimihir.github.io/actions/workflows/deploy.yml)

The portfolio of Mihir Lalwani, live at **https://lalwanimihir.github.io**. Built with Next.js, TypeScript and Tailwind CSS.

## How it works

```mermaid
flowchart LR
    A[lib/content.ts] --> B[Next.js build]
    B --> C[Plain HTML and CSS in out/]
    C --> D[GitHub Actions]
    D --> E[GitHub Pages]
```

Every push to `main` builds, type-checks and publishes the site.

## Run it

You need [Node.js 20.9+](https://nodejs.org).

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Change it

| What | Where |
|---|---|
| Skills, jobs, education, projects and links | `lib/content.ts` |
| Layout and the other text | `app/page.tsx` |
| Colors and animations | `app/globals.css` |
| Moving parts and project pictures | `components/` |

## Checks

| Check | What it proves |
|---|---|
| `npm run build` | The site can be built |
| `npm run typecheck` | The code has no type errors |

There are no automated browser tests.

## Design decisions and trade-offs

- **Static pages.** They are fast and free to host. There is no server, so there is no contact form, only an email link.
- **Fonts come with the site.** No request goes to a font service.
- **Animations use CSS and a little React.** No animation library. They move only cheap things where possible, so the page stays smooth.
- **One dark theme.** Violet stands for .NET and cyan for React.
- **Motion is optional.** People who turn off motion on their device see a still page. A button turns the animations on or off, and the choice is saved. Without JavaScript, all text is still visible.
- **Accessible by default.** Skip link, clear headings and visible keyboard focus.
- **`magic-string` is held at 0.30.** Newer versions need a newer Node. This keeps Node 20.9+ working.
