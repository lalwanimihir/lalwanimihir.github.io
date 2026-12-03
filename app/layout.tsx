import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/content";
import "./globals.css";

const title = `${site.name} | ${site.role}`;
const description = `${site.name} is a ${site.role} in Mohali, India. See skills, experience and open-source projects.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-page text-ink font-sans leading-relaxed antialiased">{children}</body>
    </html>
  );
}
