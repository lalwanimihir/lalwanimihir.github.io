import type { NextConfig } from "next";

// "export" makes plain HTML files, which is what GitHub Pages can serve.
const config: NextConfig = { output: "export", turbopack: { root: __dirname } };

export default config;
