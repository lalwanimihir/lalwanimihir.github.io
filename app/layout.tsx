import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import { Motion } from "@/components/motion";
import { site } from "@/lib/content";
import "./globals.css";

const title = `${site.name} | ${site.role}`;
const description = `${site.name} is a ${site.role} in Mohali, India. See skills, experience and open-source projects.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", images: [{ url: "/mihir.jpg", width: 600, height: 600, alt: `Portrait of ${site.name}` }] },
};

export const viewport: Viewport = { themeColor: "#0a0c14" };

// Hides content for the scroll effects only when scripts run. If the main script never starts, show everything.
const boot = `var d=document.documentElement;d.classList.add("js");var m;try{m=localStorage.getItem("motion")}catch(e){}d.dataset.motion=m==="on"||m==="off"?m:matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on";setTimeout(function(){if(!d.dataset.ready)d.classList.remove("js")},4000)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="bg-page font-sans leading-relaxed text-ink antialiased">
        <div className="backdrop" aria-hidden="true"><i /><i /></div>
        {children}
        <Motion />
      </body>
    </html>
  );
}
