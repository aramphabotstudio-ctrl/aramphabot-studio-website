import { useEffect, useState } from "react";
import type { FormEvent, PointerEvent, ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  MapPin,
  X,
} from "lucide-react";
import {
  defaultLanguage,
  getCategoryLabel,
  getProcessCopy,
  getProjectCopy,
  getServiceCopy,
  getStatusLabel,
  isLanguage,
  languages,
  localeByLanguage,
  siteContent,
  type Language,
} from "@/data/i18n";
import { Header, Hero, Journal, ProjectIndex } from "@/Portfolio";
import { portfolioText } from "@/data/portfolio";
import { processSteps } from "@/data/process";
import {
  getProjectBySlug,
  projectImageFallback,
  projects,
} from "@/data/projects";
import { services } from "@/data/services";
import {
  defaultSeo,
  getAbsoluteAssetUrl,
  getAbsoluteUrl,
  getLocalizedPath,
  getProjectPath,
  getProjectSeo,
  getSeoById,
  getStructuredData,
  seoById,
  seoByPath,
} from "@/data/seo";
import { navigation, siteConfig } from "@/data/site";
import type { ImageAsset, Project, ProjectImageCategory } from "@/types/content";
import type { SeoEntry, SeoPageId } from "@/data/seo";

type RouteState = {
  pageId: SeoPageId;
  projectSlug?: string;
};
type ContactStatus = {
  message: string;
  draft?: string;
};
type NavigationKey = keyof typeof siteContent.en.navigation;
type ContactFieldKey = Exclude<keyof typeof siteContent.en.contact.fields, "message">;
type ProjectDetailLabels = Record<keyof typeof siteContent.en.projects.labels, string>;
type GalleryCategoryLabelSet = Record<ProjectImageCategory, string>;

const navigationKeyByHref: Record<string, NavigationKey> = {
  "/": "home",
  "/about": "about",
  "/projects": "projects",
  "/services": "services",
  "/process": "process",
  "/journal": "journal",
  "/contact": "contact",
};

const contactFieldKeys: Array<{
  key: ContactFieldKey;
  name: ContactFieldKey;
  type: string;
  autoComplete: string;
  required: boolean;
}> = [
  { key: "name", name: "name", type: "text", autoComplete: "name", required: true },
  { key: "email", name: "email", type: "email", autoComplete: "email", required: true },
  { key: "phone", name: "phone", type: "tel", autoComplete: "tel", required: false },
  { key: "company", name: "company", type: "text", autoComplete: "organization", required: false },
  { key: "projectType", name: "projectType", type: "text", autoComplete: "off", required: false },
  {
    key: "projectLocation",
    name: "projectLocation",
    type: "text",
    autoComplete: "address-level2",
    required: false,
  },
  { key: "projectSize", name: "projectSize", type: "text", autoComplete: "off", required: false },
  { key: "timeline", name: "timeline", type: "text", autoComplete: "off", required: false },
  { key: "budgetRange", name: "budgetRange", type: "text", autoComplete: "off", required: false },
];

const galleryCategoryOrder: ProjectImageCategory[] = ["Completed", "Concept", "Before", "Diagram", "Plan"];

const galleryCategoryLabels: Record<Language, GalleryCategoryLabelSet> = {
  en: {
    Completed: "Completed",
    Concept: "Concept",
    Before: "Before",
    Diagram: "Diagram",
    Plan: "Plan",
  },
  th: {
    Concept: "แบบแนวคิด",
    Completed: "ภาพผลงานจริง",
    Before: "ก่อนปรับปรุง",
    Diagram: "ไดอะแกรม",
    Plan: "แปลน",
  },
};

function getProjectImageCategory(image: ImageAsset): ProjectImageCategory {
  if (image.category) {
    return image.category;
  }

  const source = image.src.toLowerCase();
  if (source.includes("before")) {
    return "Before";
  }
  if (source.includes("concept")) {
    return "Concept";
  }
  if (source.includes("diagram")) {
    return "Diagram";
  }
  if (source.includes("plan")) {
    return "Plan";
  }

  return "Completed";
}

function getRouteStateFromLocation(): RouteState {
  if (typeof window === "undefined") {
    return { pageId: "home" };
  }

  return getRouteStateFromPath(window.location.pathname, window.location.hash);
}

function getRouteStateFromPath(pathname: string, hash = ""): RouteState {
  const path = pathname.replace(/\/$/, "") || "/";
  const hashId = hash.replace("#", "") as SeoPageId;

  if (hashId && seoById[hashId]) {
    return { pageId: hashId };
  }

  if (path.startsWith("/projects/")) {
    const projectSlug = path.split("/").filter(Boolean)[1];
    return { pageId: "projects", projectSlug };
  }

  const pageFromPath = seoByPath[path];
  if (pageFromPath) {
    return { pageId: pageFromPath.id };
  }

  return { pageId: "home" };
}

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return defaultLanguage;
  }

  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  if (isLanguage(queryLanguage)) {
    return queryLanguage;
  }

  try {
    const storedLanguage = window.localStorage.getItem("aramphabot-language");
    if (isLanguage(storedLanguage)) {
      return storedLanguage;
    }
  } catch {
    return defaultLanguage;
  }

  return defaultLanguage;
}

function updateDocumentMetadata(page: SeoEntry, language: Language, project?: Project) {
  const localizedPath = getLocalizedPath(page.path, language);
  const absolutePageUrl = getAbsoluteUrl(localizedPath);
  const imageAlt =
    project?.coverImage.alt ||
    (language === "th"
      ? "ผลงานสถาปัตยกรรมและออกแบบภายในของ Aramphabot Studio"
      : "Aramphabot Studio architecture and interior design portfolio");

  document.title = page.title;

  setMetaTag("name", "description", page.description);
  setMetaTag("name", "robots", "index, follow");
  setMetaTag("name", "author", siteConfig.name);
  setMetaTag("name", "twitter:card", "summary_large_image");
  setMetaTag("name", "twitter:title", page.title);
  setMetaTag("name", "twitter:description", page.description);
  setMetaTag("name", "twitter:image", getAbsoluteAssetUrl(page.image));

  setMetaTag("property", "og:site_name", siteConfig.name);
  setMetaTag("property", "og:title", page.title);
  setMetaTag("property", "og:description", page.description);
  setMetaTag("property", "og:type", project ? "article" : "website");
  setMetaTag("property", "og:url", absolutePageUrl);
  setMetaTag("property", "og:image", getAbsoluteAssetUrl(page.image));
  setMetaTag("property", "og:image:alt", imageAlt);
  setMetaTag("property", "og:locale", localeByLanguage[language]);

  setCanonicalLink(absolutePageUrl);
  setAlternateLinks(page.path);
  setStructuredData(getStructuredData(page, project, language));
}

function setMetaTag(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

function setCanonicalLink(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }

  element.href = href;
}

function setAlternateLinks(path: string) {
  document.head
    .querySelectorAll<HTMLLinkElement>('link[data-i18n-alternate="true"]')
    .forEach((element) => element.remove());

  languages.forEach((option) => {
    const element = document.createElement("link");
    element.rel = "alternate";
    element.setAttribute("hreflang", option.code);
    element.href = getAbsoluteUrl(getLocalizedPath(path, option.code));
    element.dataset.i18nAlternate = "true";
    document.head.appendChild(element);
  });

  const fallback = document.createElement("link");
  fallback.rel = "alternate";
  fallback.setAttribute("hreflang", "x-default");
  fallback.href = getAbsoluteUrl(getLocalizedPath(path, defaultLanguage));
  fallback.dataset.i18nAlternate = "true";
  document.head.appendChild(fallback);
}

function setStructuredData(data: Array<Record<string, unknown>>) {
  let element = document.getElementById("structured-data") as HTMLScriptElement | null;

  if (!element) {
    element = document.createElement("script");
    element.id = "structured-data";
    element.type = "application/ld+json";
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
}

function getNavigationKey(href: string): NavigationKey {
  return navigationKeyByHref[href] ?? "home";
}

function App() {
  const [language, setLanguage] = useState<Language>(() => getInitialLanguage());
  const [contactStatus, setContactStatus] = useState<ContactStatus | null>(null);
  const { pageId, projectSlug } = getRouteStateFromLocation();
  const selected = projectSlug ? getProjectBySlug(projectSlug) : undefined;
  const home = pageId === "home";
  const content = siteContent[language];
  const text = portfolioText[language];
  const htmlLanguage = language;
  const path = (url: string) => getLocalizedPath(url, language);
  const ContactHeading = home ? "h2" : "h1";


  useEffect(() => {
    document.documentElement.lang = htmlLanguage;
    document.documentElement.classList.toggle("thai-copy", language === "th");

    try {
      window.localStorage.setItem("aramphabot-language", language);
    } catch {
      // Language still works from state if storage is unavailable.
    }
  }, [htmlLanguage, language]);

  useEffect(() => {
    const pageSeo = selected ? getProjectSeo(selected, language) : getSeoById(pageId, language) ?? defaultSeo;
    updateDocumentMetadata(pageSeo, language, selected);
    if (projectSlug && !selected) location.replace(getLocalizedPath("/projects", language));
  }, [selected, pageId, language, projectSlug]);

  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);


  function switchLanguage(nextLanguage: Language) {
    if (nextLanguage === language) {
      return;
    }

    const url = new URL(window.location.href);
    if (nextLanguage === defaultLanguage) {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", nextLanguage);
    }

    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    setContactStatus(null);
    setLanguage(nextLanguage);
  }

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) {
      return;
    }

    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || "").trim();
    const labels = content.contact.fields;
    const draft = [
      content.contact.draftTitle,
      "",
      `${labels.name}: ${value("name")}`,
      `${labels.email}: ${value("email")}`,
      `${labels.phone}: ${value("phone") || content.contact.notProvided}`,
      `${labels.company}: ${value("company") || content.contact.notProvided}`,
      `${labels.projectType}: ${value("projectType") || content.contact.notProvided}`,
      `${labels.projectLocation}: ${value("projectLocation") || content.contact.notProvided}`,
      `${labels.projectSize}: ${value("projectSize") || content.contact.notProvided}`,
      `${labels.timeline}: ${value("timeline") || content.contact.notProvided}`,
      `${labels.budgetRange}: ${value("budgetRange") || content.contact.notProvided}`,
      "",
      `${labels.message}:`,
      value("message"),
    ].join("\n");

    const recipient = siteConfig.contact.email.trim();
    if (recipient) {
      const mailto = new URL(`mailto:${recipient}`);
      mailto.searchParams.set("subject", content.contact.subject);
      mailto.searchParams.set("body", draft);
      window.location.href = mailto.toString();
      setContactStatus({ message: content.contact.mailOpening });
      return;
    }

    setContactStatus({
      message: content.contact.prepared,
      draft,
    });
  }

  return (
    <div className="typographic-system" lang={htmlLanguage}>
      <Header language={language} switchLanguage={switchLanguage} />
      <main>
        {home && <Hero language={language} />}
        {(home || (pageId === "projects" && !selected)) && (
          <ProjectIndex language={language} home={home} />
        )}
        {selected && (
          <div className="detail">
            <a href={path("/projects")} className="inline-flex items-center gap-2">
              <ArrowLeft size={18} />{text.back}
            </a>
            <ProjectDetail
              project={getProjectCopy(selected, language)}
              language={language}
              typeLabel={getCategoryLabel(selected.type, language)}
              statusLabel={getStatusLabel(selected.status, language)}
              labels={content.projects.labels}
              discussProjectLabel={content.projects.discussProject}
              relatedProjects={projects.filter(project => project.slug !== selected.slug)
                .slice(0, 3).map(project => getProjectCopy(project, language))}
            />
          </div>
        )}
        {(home || pageId === "journal") && <Journal language={language} home={home} />}
        {home && (
          <section className="studio-note">
            <h2>{text.studio}</h2>
            <div>
              <p>{text.intro}</p>
              <div className="mt-7 flex flex-wrap gap-6">
                {["/about", "/services", "/process"].map(url => (
                  <a key={url} className="inline-flex items-center gap-2" href={path(url)}>
                    {content.navigation[getNavigationKey(url)]}<ArrowUpRight size={18} />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
        {pageId === "about" && <>
        <Section
          id="about"
          eyebrow={content.about.eyebrow}
          title={content.about.title}
        >
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)]">
            <div className="max-w-xl space-y-7 text-[1.02rem] leading-8 text-charcoal/75 md:text-[1.08rem]">
              {content.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid border-t border-ink/15 md:grid-cols-2">
              {content.about.facts.map(([label, value]) => (
                <div key={label} className="border-b border-ink/15 py-6 md:odd:border-r md:odd:pr-8 md:even:pl-8">
                  <p className="text-[11px] font-medium uppercase text-taupe">{label}</p>
                  <p className="mt-3 text-lg leading-8 text-ink">{value}</p>
                </div>
              ))}
              <div className="border-b border-ink/15 py-6 md:col-span-2">
                <p className="text-[11px] font-medium uppercase text-taupe">
                  {content.about.officeLabel}
                </p>
                <p className="mt-3 max-w-3xl text-lg leading-8">{siteConfig.location}</p>
              </div>
            </div>
          </div>
        </Section>
        <section aria-labelledby="identity-heading" className="quiet-surface px-5 py-24 sm:px-7 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-[1480px] border-t border-ink/12 pt-9">
            <div className="grid gap-16 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
              <div>
                <p className="editorial-kicker text-charcoal/75">Aramphabot Studio</p>
                <h2
                  id="identity-heading"
                  className="mt-7 max-w-3xl font-serif text-[2.8rem] leading-[1.02] text-ink sm:text-6xl lg:text-[5.5rem]"
                >
                  {content.hero.statement}
                </h2>
              </div>
              <div className="grid gap-10 md:grid-cols-[0.78fr_1.22fr]">
                <div className="flex aspect-[4/5] items-center justify-center bg-ink p-8 md:mt-10">
                  <img
                    src="/images/aramphabot-logo.jpg"
                    alt="Aramphabot Studio ARA logo mark in white on black"
                    className="h-full w-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="grid content-between gap-8">
                  <div className="space-y-6 text-base leading-8 text-charcoal/70 md:text-lg">
                    {content.manifesto.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <dl className="grid border-t border-ink/12">
                    {content.manifesto.principles.map(([label, value]) => (
                      <div key={label} className="grid gap-3 border-b border-ink/12 py-5 sm:grid-cols-[8rem_1fr]">
                        <dt className="font-serif text-[1.72rem] leading-[1.02] text-ink">{label}</dt>
                        <dd className="text-sm leading-7 text-charcoal/66">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="method-heading"
          className="border-y border-ink/10 bg-[#f3f0e9] px-5 py-24 sm:px-7 lg:px-10 lg:py-32"
        >
          <div className="mx-auto max-w-[1480px]">
            <div className="grid gap-12 border-t border-ink/12 pt-8 lg:grid-cols-[0.36fr_0.64fr]">
              <div>
                <p className="editorial-kicker text-charcoal/75">{content.method.eyebrow}</p>
                <h2
                  id="method-heading"
                  className="mt-7 max-w-3xl font-serif text-[2.55rem] leading-[1.03] text-ink sm:text-5xl lg:text-[4.95rem]"
                >
                  {content.method.title}
                </h2>
                <p className="mt-8 max-w-xl text-lg leading-8 text-charcoal/70">
                  {content.method.intro}
                </p>
              </div>

              <div className="grid gap-10">
                <div className="border-y border-ink/12 py-6">
                  <p className="text-[10px] uppercase text-charcoal/75">
                    {content.method.sequenceLabel}
                  </p>
                  <ol className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-7">
                    {content.method.sequence.map((step, index) => (
                      <li key={step} className="border-t border-ink/12 pt-4">
                        <span className="font-serif text-2xl text-charcoal/32">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-3 text-sm leading-6 text-charcoal/72">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="grid border-t border-ink/12 md:grid-cols-2">
                  {content.method.pillars.map(([label, body]) => (
                    <article key={label} className="border-b border-ink/12 py-6 md:odd:border-r md:odd:pr-8 md:even:pl-8">
                      <h3 className="font-serif text-[2.12rem] leading-[1.02] text-ink">{label}</h3>
                      <p className="mt-4 text-sm leading-7 text-charcoal/66">{body}</p>
                    </article>
                  ))}
                </div>

                <div className="grid gap-8 border-y border-ink/12 py-8 lg:grid-cols-[0.36fr_0.64fr]">
                  <h3 className="font-serif text-[2.08rem] leading-[1.02] text-ink">
                    {content.method.qualityTitle}
                  </h3>
                  <ul className="grid gap-4 text-sm leading-7 text-charcoal/68">
                    {content.method.qualityChecks.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-3 h-px w-5 shrink-0 bg-ink/28" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        </>}
        {pageId === "services" && (
        <Section
          id="services"
          eyebrow={content.services.eyebrow}
          title={content.services.title}
        >
          <div className="grid border-t border-ink/12 xl:grid-cols-2">
            {services.map((service, index) => {
              const serviceCopy = getServiceCopy(service, language);

              return (
                <article
                  key={service.title}
                  className="group grid gap-6 border-b border-ink/12 py-10 transition duration-300 md:grid-cols-[4.5rem_1fr] md:px-8 xl:odd:border-r xl:odd:border-ink/12"
                >
                  <div className="flex items-center justify-between border-b border-ink/10 pb-4 md:block md:border-b-0 md:pb-0">
                    <p className="font-serif text-[2.05rem] leading-none text-charcoal/30">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif text-[2.12rem] leading-[1.03] md:text-[2.7rem]">{serviceCopy.title}</h3>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-charcoal/70 md:text-lg">{serviceCopy.summary}</p>
                    <p className="mt-6 text-[9px] font-medium uppercase leading-6 text-charcoal/75">
                      {serviceCopy.clientType}
                    </p>
                    <ul className="mt-7 grid gap-3 border-t border-ink/10 pt-5 text-sm leading-6 text-charcoal/62 sm:grid-cols-2">
                      {serviceCopy.details.map((detail) => (
                        <li key={detail} className="flex gap-3">
                          <span className="mt-2 h-px w-4 shrink-0 bg-ink/28" aria-hidden="true" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>
        )}
        {pageId === "process" && (
        <Section
          id="process"
          eyebrow={content.process.eyebrow}
          title={content.process.title}
          className="bg-[#f3f0e9]"
        >
          <div className="grid gap-x-12 gap-y-2 md:grid-cols-2">
            {processSteps.map((step) => {
              const stepCopy = getProcessCopy(step, language);

              return (
                <article key={step.eyebrow} className="grid grid-cols-[3.5rem_1fr] gap-5 border-t border-ink/12 py-8">
                  <p className="font-serif text-[1.7rem] text-charcoal/35">{stepCopy.eyebrow}</p>
                  <div>
                    <h3 className="font-serif text-[2rem] leading-[1.03]">{stepCopy.title}</h3>
                    <p className="mt-3 leading-7 text-charcoal/72">{stepCopy.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>
        )}
        {(home || pageId === "contact") && (
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-ink/10 bg-white px-5 py-24 text-ink sm:px-7 lg:px-10 lg:py-32"
        >
          <div className="mx-auto grid max-w-[1480px] gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="max-w-2xl">
              <p className="text-[10px] font-medium uppercase text-charcoal/75">{content.contact.eyebrow}</p>
              <ContactHeading
                id="contact-heading"
                className="mt-6 font-serif text-[2.55rem] leading-[1.03] sm:text-5xl lg:text-6xl"
              >
                {content.contact.title}
              </ContactHeading>
              <p className="mt-7 max-w-xl text-lg leading-8 text-charcoal/70">
                {content.contact.intro}
              </p>
              <p className="mt-8 border-l border-ink/16 pl-5 text-sm leading-7 text-charcoal/75">
                {content.contact.prepareNote}
              </p>
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 underline underline-offset-4">
                {text.contact} <ArrowUpRight size={18} />
              </a>
              <ul className="mt-8 grid gap-3 border-y border-ink/10 py-6 text-sm leading-7 text-charcoal/62 sm:grid-cols-2">
                {[
                  content.contact.fields.projectType,
                  content.contact.fields.projectLocation,
                  content.contact.fields.projectSize,
                  content.contact.fields.timeline,
                  content.contact.fields.budgetRange,
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-3 h-px w-5 shrink-0 bg-ink/24" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-y border-ink/10 py-7">
                <h3 className="font-serif text-[2.08rem] leading-[1.03] text-ink">
                  {content.contact.briefTitle}
                </h3>
                <ol className="mt-6 grid gap-4 text-sm leading-7 text-charcoal/68">
                  {content.contact.briefQuestions.map((question, index) => (
                    <li key={question} className="grid grid-cols-[2.25rem_1fr] gap-4">
                      <span className="font-serif text-[1.35rem] leading-7 text-charcoal/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-10 space-y-5 text-charcoal/64">
                <p className="flex items-start gap-4 leading-7">
                  <MapPin className="mt-1 shrink-0" size={18} aria-hidden="true" />
                  {siteConfig.location}
                </p>
              </div>
            </div>

            <form className="grid gap-6 border-y border-ink/10 py-8" aria-label={content.contact.formLabel} onSubmit={handleContactSubmit}>
              <p className="editorial-kicker text-charcoal/75">{content.contact.formLabel}</p>
              <div className="grid gap-6 md:grid-cols-2">
                {contactFieldKeys.map((field) => {
                  const label = content.contact.fields[field.key];

                  return (
                    <label key={field.name} className="grid gap-3 border-b border-ink/10 pb-3 md:last:col-span-2">
                      <span className="text-[10px] font-medium uppercase text-charcoal/75">{label}</span>
                      <input
                        className="bg-transparent text-base text-ink outline-none placeholder:text-charcoal/28"
                        placeholder={label}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        required={field.required}
                      />
                    </label>
                  );
                })}
              </div>
              <label className="grid gap-3 border-b border-ink/10 pb-3">
                <span className="text-[10px] font-medium uppercase text-charcoal/75">{content.contact.fields.message}</span>
                <textarea
                  className="min-h-32 bg-transparent text-base leading-7 text-ink outline-none placeholder:text-charcoal/28"
                  placeholder={content.contact.messagePlaceholder}
                  name="message"
                  required
                />
              </label>
              {contactStatus ? (
                <div
                  className="border border-ink/10 bg-white/35 p-4 text-sm leading-7 text-charcoal/72"
                  role="status"
                  aria-live="polite"
                >
                  <p>{contactStatus.message}</p>
                  {contactStatus.draft && <a className="underline" target="_blank" rel="noreferrer" href={siteConfig.social.facebook}>{text.contact}</a>}
                  {contactStatus.draft ? (
                    <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap border-t border-ink/10 pt-4 font-sans text-xs leading-6 text-charcoal/62">
                      {contactStatus.draft}
                    </pre>
                  ) : null}
                </div>
              ) : null}
              <button
                className="group mt-2 inline-flex w-full items-center justify-between border border-ink/20 px-6 py-4 text-[10px] font-medium uppercase transition duration-300 hover:border-ink hover:bg-ink hover:text-bone sm:w-auto sm:min-w-72"
                type="submit"
              >
                {content.contact.submit}
                <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" size={16} aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
        )}
      </main>
      <footer className="foot">
        <a className="brand" href={path("/")}>{siteConfig.shortName}</a>
        <nav>
          {navigation.slice(1).map(item =>
            <a key={item.href} href={path(item.href)}>{content.navigation[getNavigationKey(item.href)]}</a>
          )}
        </nav>
        <a className="inline-flex items-center gap-1" href={siteConfig.social.facebook} target="_blank" rel="noreferrer">Facebook<ArrowUpRight size={16} /></a>
      </footer>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`px-5 py-24 sm:px-7 lg:px-10 lg:py-36 ${className}`}
    >
      <div className="mx-auto max-w-[1480px]">
        <div className="mb-14 grid gap-7 border-t border-ink/12 pt-8 lg:mb-20 lg:grid-cols-[0.28fr_0.72fr]">
          <p className="editorial-kicker text-charcoal/75">{eyebrow}</p>
          <h1
            id={headingId}
            className="max-w-5xl font-serif text-[2.35rem] leading-[1.04] text-ink sm:text-5xl lg:text-[4.65rem]"
          >
            {title}
          </h1>
        </div>
        {children}
      </div>
    </section>
  );
}

function ProjectDetail({
  project,
  language,
  typeLabel,
  statusLabel,
  labels,
  discussProjectLabel,
  relatedProjects,
}: {
  project: Project;
  language: Language;
  typeLabel: string;
  statusLabel: string;
  labels: ProjectDetailLabels;
  discussProjectLabel: string;
  relatedProjects: Project[];
}) {
  const [activeGalleryCategory, setActiveGalleryCategory] =
    useState<ProjectImageCategory>("Completed");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [pointerStartX, setPointerStartX] = useState<number | null>(null);
  const [pointerDeltaX, setPointerDeltaX] = useState(0);
  const galleryImages = project.galleryImages.length > 0 ? project.galleryImages : [projectImageFallback];
  const categorizedGalleryImages = galleryCategoryOrder.reduce<Record<ProjectImageCategory, ImageAsset[]>>(
    (groups, category) => {
      groups[category] = galleryImages.filter((image) => getProjectImageCategory(image) === category);
      return groups;
    },
    {
      Completed: [],
      Concept: [],
      Before: [],
      Diagram: [],
      Plan: [],
    }
  );
  const availableGalleryCategories = galleryCategoryOrder.filter(
    (category) => categorizedGalleryImages[category].length > 0
  );
  const activeGalleryImages =
    categorizedGalleryImages[activeGalleryCategory].length > 0
      ? categorizedGalleryImages[activeGalleryCategory]
      : galleryImages;
  const activeGalleryLabel = galleryCategoryLabels[language][activeGalleryCategory];
  const activeLightboxImage =
    lightboxIndex === null ? null : activeGalleryImages[lightboxIndex] ?? activeGalleryImages[0];
  const availableGalleryCategoryKey = availableGalleryCategories.join("|");
  const dnaChapters = [
    [labels.brandPromise, project.brandPromise],
    [labels.spatialMetaphor, project.spatialMetaphor],
    [labels.materialLogic, project.materialLogic],
    [labels.businessLogic, project.businessLogic],
  ];
  const storyChapters = [
    [labels.siteContext, project.siteContext],
    [labels.spatialSequence, project.spatialSequence],
    [labels.materialAtmosphere, project.materialAtmosphere],
    [labels.clientValue, project.clientValue],
  ];

  useEffect(() => {
    const firstCategory = availableGalleryCategories[0] ?? "Completed";
    setActiveGalleryCategory((currentCategory) =>
      availableGalleryCategories.includes(currentCategory) ? currentCategory : firstCategory
    );
    setLightboxIndex(null);
  }, [availableGalleryCategoryKey, project.slug]);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      }
      if (event.key === "ArrowRight") {
        showNextImage();
      }
      if (event.key === "ArrowLeft") {
        showPreviousImage();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, activeGalleryImages.length]);

  function selectGalleryCategory(category: ProjectImageCategory) {
    setActiveGalleryCategory(category);
    setLightboxIndex(null);
  }

  function openGalleryImage(index: number) {
    setLightboxIndex(index);
  }

  function showPreviousImage() {
    setLightboxIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return (currentIndex - 1 + activeGalleryImages.length) % activeGalleryImages.length;
    });
  }

  function showNextImage() {
    setLightboxIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      return (currentIndex + 1) % activeGalleryImages.length;
    });
  }

  function handleLightboxPointerDown(event: PointerEvent<HTMLDivElement>) {
    setPointerStartX(event.clientX);
    setPointerDeltaX(0);
  }

  function handleLightboxPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (pointerStartX === null) {
      return;
    }

    setPointerDeltaX(event.clientX - pointerStartX);
  }

  function handleLightboxPointerEnd() {
    if (Math.abs(pointerDeltaX) > 48) {
      if (pointerDeltaX < 0) {
        showNextImage();
      } else {
        showPreviousImage();
      }
    }

    setPointerStartX(null);
    setPointerDeltaX(0);
  }

  return (
    <article
      id="project-detail"
      aria-labelledby="project-detail-heading"
      className="mt-7"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <div className="image-frame image-frame-subtle aspect-[4/5] bg-stone lg:aspect-[4/5] self-start">
          <ProjectImage
            image={project.coverImage}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="lg:pl-6">
          <p className="editorial-kicker text-charcoal/75">
            {statusLabel} / {typeLabel}
          </p>
          <h1
            id="project-detail-heading"
            className="mt-6 font-serif text-[2.85rem] leading-[1.02] sm:text-5xl lg:text-6xl"
          >
            {project.title}
          </h1>
          <p className="mt-7 max-w-2xl font-serif text-[1.65rem] leading-[1.08] text-charcoal/78 md:text-[2.55rem]">
            {project.concept}
          </p>
          <a href="#project-gallery" className="mt-6 inline-flex gap-2 items-center underline underline-offset-4">{labels.gallery} <ArrowDown size={18} /></a>

          <div className="mt-12 grid border-t border-ink/12 sm:grid-cols-2">
            {[
              [labels.location, project.location],
              ...(/^\d{4}$/.test(project.year) ? [[labels.year, project.year]] : []),
              [labels.status, statusLabel],
              [labels.type, typeLabel],
              [labels.scope, project.scope],
              ...(getProjectBySlug(project.slug)?.area !== "To be confirmed" ? [[labels.area, project.area]] : []),
            ].map(([label, value]) => (
              <div key={label} className="border-b border-ink/12 py-5 sm:odd:border-r sm:odd:border-ink/12 sm:odd:pr-6 sm:even:pl-6">
                <p className="text-[10px] font-medium uppercase text-charcoal/75">{label}</p>
                <p className="mt-2 leading-7">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div id="project-gallery" className="mt-16 lg:mt-24">
        <div className="mb-7 grid gap-5 border-t border-ink/12 pt-6 lg:grid-cols-[0.34fr_0.66fr]">
          <div>
            <h2 className="editorial-kicker text-charcoal/75">{labels.gallery}</h2>
            {project.photoCredit ? (
              <p className="mt-4 text-[10px] font-medium uppercase leading-6 text-charcoal/75">
                {project.photoCredit}
              </p>
            ) : null}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1" aria-label={`${labels.gallery} categories`}>
            {availableGalleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => selectGalleryCategory(category)}
                aria-pressed={activeGalleryCategory === category}
                className={`shrink-0 border px-4 py-2 text-[10px] font-medium uppercase transition duration-300 ${
                  activeGalleryCategory === category
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/12 text-charcoal/75 hover:border-ink/35 hover:text-ink"
                }`}
              >
                {galleryCategoryLabels[language][category]}
                <span className="ml-2 text-current/45">
                  {String(categorizedGalleryImages[category].length).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.12fr_0.88fr_1fr]">
          {activeGalleryImages.map((image, index) => (
            <button
              key={image.src + image.alt}
              type="button"
              onClick={() => openGalleryImage(index)}
              className={`group block text-left focus:outline-none ${index === 1 ? "md:mt-12" : ""} ${index === 2 ? "md:mt-4" : ""}`}
              aria-label={`${activeGalleryLabel} image ${index + 1}: ${image.alt}`}
            >
              <span className="image-frame image-frame-subtle block bg-stone">
                <ProjectImage
                  image={image}
                  className={`w-full ${
                    activeGalleryCategory === "Diagram" || activeGalleryCategory === "Plan"
                      ? "aspect-[16/10] bg-bone object-contain"
                      : index === 0
                        ? "aspect-[4/5] object-cover md:aspect-[3/4]"
                        : "aspect-[4/5] object-cover"
                  } transition duration-700 group-hover:scale-[1.018]`}
                />
              </span>
              <span className="mt-3 block text-[10px] font-medium uppercase text-charcoal/75">
                {activeGalleryLabel} / {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeLightboxImage ? (
        <div
          className="fixed inset-0 z-[90] flex touch-none flex-col bg-ink/96 text-bone"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} ${labels.gallery}`}
          onPointerDown={handleLightboxPointerDown}
          onPointerMove={handleLightboxPointerMove}
          onPointerUp={handleLightboxPointerEnd}
          onPointerCancel={handleLightboxPointerEnd}
        >
          <div className="flex items-center justify-between border-b border-bone/12 px-4 py-3 sm:px-6">
            <p className="text-[10px] font-medium uppercase text-bone/56">
              {activeGalleryLabel} / {String((lightboxIndex ?? 0) + 1).padStart(2, "0")} / {String(activeGalleryImages.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="inline-flex size-11 items-center justify-center border border-bone/20 text-bone/78 transition hover:border-bone hover:text-bone"
              aria-label={portfolioText[language].close}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="relative grid min-h-0 flex-1 place-items-center px-4 py-5 sm:px-6">
            {activeGalleryImages.length > 1 ? (
              <button
                type="button"
                onClick={showPreviousImage}
                className="absolute left-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center border border-bone/20 bg-ink/35 text-bone/78 backdrop-blur transition hover:border-bone hover:text-bone sm:inline-flex"
                aria-label={portfolioText[language].previous}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
            ) : null}

            <img
              src={activeLightboxImage.src}
              alt={activeLightboxImage.alt}
              className="max-h-[72svh] w-auto max-w-full object-contain"
              draggable={false}
            />

            {activeGalleryImages.length > 1 ? (
              <button
                type="button"
                onClick={showNextImage}
                className="absolute right-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center border border-bone/20 bg-ink/35 text-bone/78 backdrop-blur transition hover:border-bone hover:text-bone sm:inline-flex"
                aria-label={portfolioText[language].next}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="border-t border-bone/12 px-4 py-4 sm:px-6">
            <p className="mx-auto max-w-3xl text-center text-sm leading-7 text-bone/64">
              {activeLightboxImage.alt}
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[0.34fr_0.66fr]">
        <div className="border-t border-ink/12 pt-5">
          <h2 className="editorial-kicker text-charcoal/75">{labels.overview}</h2>
        </div>
        <div className="max-w-4xl">
          <p className="font-serif text-[2.05rem] leading-[1.08] text-ink md:text-[3.1rem]">
            {project.overview}
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-12 border-y border-ink/12 py-12 lg:mt-24 lg:grid-cols-[0.34fr_0.66fr]">
        <div>
          <p className="editorial-kicker text-charcoal/75">{portfolioText[language].details}</p>
          <p className="mt-6 max-w-sm text-sm leading-7 text-charcoal/75">
            {labels.experienceSequence} / {labels.memoryMoments}
          </p>
        </div>
        <div className="grid gap-10">
          <div className="grid gap-6 md:grid-cols-2">
            {dnaChapters.map(([title, body]) => (
              <section key={title} className="border-t border-ink/12 pt-5">
                <h3 className="text-[10px] font-medium uppercase text-charcoal/75">{title}</h3>
                <p className="mt-4 text-base leading-8 text-charcoal/70">{body}</p>
              </section>
            ))}
          </div>
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h3 className="text-[10px] font-medium uppercase text-charcoal/75">
                {labels.experienceSequence}
              </h3>
              <ol className="mt-5 grid gap-3">
                {project.experienceSequence.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2.75rem_1fr] gap-4 border-t border-ink/10 pt-3">
                    <span className="font-serif text-[1.35rem] leading-none text-charcoal/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-7 text-charcoal/70">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-[10px] font-medium uppercase text-charcoal/75">
                {labels.memoryMoments}
              </h3>
              <ul className="mt-5 grid gap-3">
                {project.memoryMoments.map((moment) => (
                  <li key={moment} className="flex gap-3 border-t border-ink/10 pt-3 text-sm leading-7 text-charcoal/70">
                    <CircleDot className="mt-1.5 shrink-0 text-ink/35" size={13} aria-hidden="true" />
                    {moment}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="project-story-map mt-16 grid border-y border-ink/12 lg:grid-cols-4">
        {storyChapters.map(([title, body]) => (
          <section key={title} className="border-b border-ink/12 py-7 lg:border-b-0 lg:border-r lg:border-ink/12 lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
                <h3 className="text-[10px] font-medium uppercase text-charcoal/75">{title}</h3>
            <p className="mt-5 text-base leading-8 text-charcoal/68">{body}</p>
          </section>
        ))}
      </div>

      <div className="mt-16 grid gap-12 border-y border-ink/12 py-12 lg:grid-cols-[0.42fr_0.58fr]">
        <div>
          <h2 className="text-[10px] font-medium uppercase text-charcoal/75">{labels.designNarrative}</h2>
          <p className="mt-5 text-lg leading-8 text-charcoal/66">{project.editorialClosing}</p>
        </div>
        <div className="grid gap-6">
          {project.designNarrative.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-8 text-charcoal/70">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <h2 className="text-[10px] font-medium uppercase text-charcoal/75">{labels.keyDesignMoves}</h2>
          <p className="mt-5 text-lg leading-8 text-charcoal/66">{project.clientValue}</p>
          <p className="mt-8 text-[10px] font-medium uppercase leading-6 text-charcoal/75">
            {labels.materials}: {project.materials.join(", ")}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {project.keyDesignMoves.map((move) => (
            <p key={move} className="flex gap-3 border-t border-ink/10 pt-4 leading-7 text-charcoal/70">
              <CircleDot className="mt-1 shrink-0 text-ink/35" size={14} aria-hidden="true" />
              {move}
            </p>
          ))}
        </div>
      </div>


      <div className="mt-16 grid gap-8 border-t border-ink/12 pt-8 lg:grid-cols-[0.32fr_0.68fr]">
        <div>
          <h2 className="text-[10px] font-medium uppercase text-charcoal/75">{labels.relatedProjects}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {relatedProjects.map((relatedProject) => (
            <a
              key={relatedProject.slug}
              href={getLocalizedPath(getProjectPath(relatedProject), language)}
              className="group text-left"
            >
              <div className="image-frame aspect-[4/5] bg-stone">
                <ProjectImage
                  image={relatedProject.coverImage}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-4 font-serif text-[1.6rem] leading-[1.04] transition group-hover:text-charcoal/70">
                {relatedProject.title}
              </p>
              <p className="mt-2 text-sm leading-6 text-charcoal/62">{relatedProject.location}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-16 border-y border-ink/12 py-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <p className="max-w-3xl font-serif text-[2.05rem] leading-[1.04] text-ink">
          {project.title}
        </p>
        <a
          href={getLocalizedPath("/contact", language)}
          className="group mt-8 inline-flex items-center gap-3 border border-ink/20 px-5 py-3 text-[10px] font-medium uppercase transition hover:border-ink hover:bg-ink hover:text-bone lg:mt-0"
        >
          {discussProjectLabel}
          <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function ProjectImage({
  image,
  className,
}: {
  image: ImageAsset;
  className: string;
}) {
  const [failed, setFailed] = useState(!image.src);
  const source = failed || !image.src ? projectImageFallback : image;

  useEffect(() => {
    setFailed(!image.src);
  }, [image.src]);

  return (
    <img
      src={source.src}
      alt={source.alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default App;
