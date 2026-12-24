import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App";
import { PageHead } from "./PageHead";
import { getLocalizedPath, sitePages } from "./data/seo";

function publicOrigin() {
  if (process.env.VERCEL_ENV === "preview") return "";
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  const production = process.env.VERCEL_ENV === "production";
  const vercelHost = production && process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const value = configured || (vercelHost && `https://${vercelHost}`);
  if (!value && !production) return "";
  if (!value) throw new Error("Set VITE_SITE_URL for the production build.");
  const url = new URL(value);
  if (url.protocol !== "https:" || url.href !== url.origin + "/" ||
      !url.hostname.includes(".") || /\.local$|^127\.|^www\.your-production-domain\.com$/.test(url.hostname)) {
    throw new Error("VITE_SITE_URL must be a public HTTPS origin without credentials, path, query or hash.");
  }
  return url.origin;
}

const origin = publicOrigin();
const template = readFileSync("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!template.includes(root)) throw new Error("Missing root element in Vite template.");

const paths = new Set<string>();
for (const route of sitePages) {
  const path = getLocalizedPath(route.page.path, route.language);
  if (paths.has(path) || !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path)) {
    throw new Error(`Duplicate or invalid page path: ${path}`);
  }
  paths.add(path);
  const head = renderToStaticMarkup(<PageHead {...route} origin={origin} />);
  const body = renderToString(<App {...route} />);
  const html = template
    .replace('<html lang="en">', `<html lang="${route.language}">`)
    .replace("</head>", () => `  ${head}\n  </head>`)
    .replace(root, () => `<div id="root">${body}</div>`);
  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

let robots = "User-agent: *\nAllow: /\n";
if (origin) {
  const urls = [...paths].map(path => `  <url><loc>${origin}${path}</loc></url>`);
  writeFileSync("dist/sitemap.xml", [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>\n",
  ].join("\n"));
  robots += `\nSitemap: ${origin}/sitemap.xml\n`;
}
writeFileSync("dist/robots.txt", robots);
console.log(`Rendered ${paths.size} pages for ${origin || "preview (noindex)"}.`);
