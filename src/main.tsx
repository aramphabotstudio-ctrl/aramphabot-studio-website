import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { isLanguage } from "./data/i18n";
import { getLocalizedPath, resolvePage } from "./data/seo";
import "@fontsource-variable/oswald/wght.css";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/ibm-plex-sans-thai/thai-400.css";
import "@fontsource/ibm-plex-sans-thai/thai-500.css";
import "@fontsource/ibm-plex-sans-thai/thai-600.css";
import "./styles.css";

const root = document.getElementById("root")!;
const url = new URL(window.location.href);
const route = resolvePage(url.pathname);
const legacyLanguage = url.searchParams.get("lang");

if (!route) {
  // The development server also serves the app shell for unknown URLs.
  location.replace(url.pathname.startsWith("/th/") ? "/th" : "/");
} else if (isLanguage(legacyLanguage)) {
  url.searchParams.delete("lang");
  url.pathname = getLocalizedPath(route.page.path, legacyLanguage);
  location.replace(url.href);
} else {
  const app = <StrictMode><App {...route} /></StrictMode>;
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
  } else {
    document.documentElement.lang = route.language;
    document.title = route.page.title;
    createRoot(root).render(app);
  }
}
