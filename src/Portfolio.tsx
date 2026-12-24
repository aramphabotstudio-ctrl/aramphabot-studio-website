import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, Search, X } from "lucide-react";
import { getCategoryLabel, getJournalCopy, getProjectCopy, getStatusLabel, languages, siteContent, type Language } from "@/data/i18n";
import { featuredProjects, projectCategories, projectImageFallback, projects } from "@/data/projects";
import { getLocalizedPath, getProjectPath } from "@/data/seo";
import { journalPosts } from "@/data/journal";
import { disciplines, portfolioText } from "@/data/portfolio";
import { siteConfig } from "@/data/site";
import type { Project } from "@/types/content";

type Locale = { language: Language };
const number = (n: number) => String(n).padStart(2, "0");
const highlights = featuredProjects.length ? featuredProjects : projects;

function preview(project: Project) {
  return project.galleryImages[project.previewIndex ?? -1] ?? project.coverImage;
}

function Photo({ project, hero = false }: { project: Project; hero?: boolean }) {
  const image = hero && !project.previewCrop ? project.coverImage : preview(project);
  const [error, setError] = useState(false);
  const source = error || !image.src ? projectImageFallback : image;
  return (
    <div className={project.previewCrop && !error ? "photo crop" : "photo"}>
      <img src={source.src} alt={source.alt} onError={() => setError(true)}
        loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} />
    </div>
  );
}

export function Header({ language, path, suffix }: Locale & { path: string; suffix: string }) {
  const content = siteContent[language];
  const text = portfolioText[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const href = (path: string) => getLocalizedPath(path, language);
  const match = (...fields: string[]) => fields.join(" ").toLowerCase().includes(query.trim().toLowerCase());
  const found = projects.filter(project => {
    const localized = getProjectCopy(project, language);
    return match(project.title, localized.title, localized.location, project.location, project.type,
      getCategoryLabel(project.type, language), project.scope, localized.concept, localized.shortDescription,
      localized.scope, ...localized.materials, project.discipline ? text[project.discipline] : "");
  });
  const articles = journalPosts.map(post => getJournalCopy(post, language))
    .filter(post => match(post.title, post.excerpt, post.category));
  const links = [
    ["/about", content.navigation.about],
    ...disciplines.map(key => ["/projects?discipline=" + key, text[key]]),
    ["/journal", content.navigation.journal],
    ["/contact", content.navigation.contact],
  ];
  const active = path + suffix.split("#")[0];
  const brand = (
    <a className="brand" href={href("/")} aria-label={content.header.homeLabel}>
      <span className="mark" aria-hidden="true"><img src="/images/aramphabot-logo.jpg" alt="" /></span>
      {siteConfig.shortName}
    </a>
  );
  return (
    <header className="masthead" onKeyDown={e => { if (e.key === "Escape") setMenu(false); }}>
      {path === "/" ? <h1 className="mr-auto">{brand}</h1> : brand}
      <nav id="primary" className={menu ? "navigation open" : "navigation"}>
        {links.map(([path, title]) => (
          <a key={path} href={href(path)} aria-current={active === path ? "page" : undefined}>{title}</a>
        ))}
      </nav>
      <div className="tools">
        <div role="group" aria-label={content.header.languageLabel} className="languages">
          {languages.map(option => (
            <a key={option.code} href={getLocalizedPath(path, option.code) + suffix}
              hrefLang={option.code} lang={option.code} title={option.name}
              aria-current={language === option.code ? "true" : undefined}>{option.label}</a>
          ))}
        </div>
        <button className="find" aria-label={text.search} onClick={() => {
          setMenu(false);
          setQuery("");
          dialog.current?.showModal();
          dialog.current?.querySelector("input")?.focus();
        }}>
          <Search size={18} /><span>{text.search}</span>
        </button>
        <button aria-label={content.header.toggleNavigation} className="menu" aria-controls="primary"
          aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      </div>
      <dialog ref={dialog} aria-label={text.search} onClick={e => {
        if (e.target === dialog.current) dialog.current.close();
      }}>
        <div className="search-panel">
          <div className="flex items-center gap-3 border-b border-black pb-2">
            <Search size={22} />
            <input type="search" aria-label={text.hint} placeholder={text.hint} value={query}
              className="min-w-0 flex-1 py-2 outline-none sm:text-xl" onChange={e => setQuery(e.target.value)} />
            <button aria-label={text.close} onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div aria-live="polite">
            {found.length > 0 && <h2>{content.navigation.projects}</h2>}
            {found.map(project => (
              <a key={project.slug} href={href(getProjectPath(project))}>
                <img loading="lazy" width="64" height="44" className="h-11 object-cover" src={preview(project).src} alt="" />
                {getProjectCopy(project, language).title}<ArrowUpRight />
              </a>
            ))}
            {articles.length > 0 && <h2>{content.navigation.journal}</h2>}
            {articles.map(post => (
              <a key={post.slug} href={href("/journal") + "#" + post.slug} onClick={() => dialog.current?.close()}>
                {post.title}<ArrowUpRight />
              </a>
            ))}
            {!found.length && !articles.length && <p className="py-8">{text.empty}</p>}
          </div>
        </div>
      </dialog>
    </header>
  );
}

export function Hero({ language }: Locale) {
  const [slide, setSlide] = useState(0);
  const start = useRef<number | null>(null);
  const text = portfolioText[language];
  const count = highlights.length;
  if (!count) return null;
  const project = getProjectCopy(highlights[slide], language);
  const move = (by: number) => setSlide(n => (n + by + count) % count);
  return (
    <section className="feature" aria-label={siteContent[language].navigation.projects}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      onTouchStart={e => { start.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (start.current === null) return;
        const delta = e.changedTouches[0].clientX - start.current;
        if (Math.abs(delta) > 60) move(delta < 0 ? 1 : -1);
        start.current = null;
      }}>
      <a href={getLocalizedPath(getProjectPath(project), language)} draggable={false}>
        <Photo key={project.slug} project={project} hero />
        <div className="hero-title" aria-live="polite">
          <p>{project.status === "Concept" ? text.concept : getCategoryLabel(project.type, language)} <span>/</span> {project.location}</p>
          <h2>{project.title} <ArrowUpRight strokeWidth={1.6} aria-hidden="true" /></h2>
        </div>
      </a>
      {count > 1 && (
        <div className="controls">
          <span className="counter">{number(slide + 1)}<i style={{ "--progress": (slide + 1) / count } as React.CSSProperties}/>{number(count)}</span>
          <button aria-label={text.previous} onClick={() => move(-1)}><ArrowLeft /></button>
          <button aria-label={text.next} onClick={() => move(1)}><ArrowRight /></button>
        </div>
      )}
    </section>
  );
}

function Rail({ language, title, path, children }: Locale & { title: string; path: string; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  const text = portfolioText[language];
  useEffect(() => {
    const row = rail.current!;
    const observer = new ResizeObserver(() => setScrollable(row.scrollWidth > row.clientWidth + 2));
    observer.observe(row);
    return () => observer.disconnect();
  }, []);
  function step(direction: number) {
    const row = rail.current!;
    const distance = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    const end = row.scrollWidth - row.clientWidth;
    const next = row.scrollLeft + direction * distance;
    const left = direction > 0 && row.scrollLeft >= end - 2 ? 0
      : direction < 0 && row.scrollLeft < 2 ? end : next;
    row.scrollTo({ left });
  }
  return (
    <section className="rail" aria-label={title}>
      <div className="rail-heading">
        <h2>{title}</h2>
        <a href={getLocalizedPath(path, language)}>{text.all}<ArrowUpRight size={19} /></a>
        {scrollable && <div className="controls">
          <button aria-label={text.previous} onClick={() => step(-1)}><ArrowLeft /></button>
          <button aria-label={text.next} onClick={() => step(1)}><ArrowRight /></button>
        </div>}
      </div>
      <div ref={rail} className="row-track">{children}</div>
    </section>
  );
}

function ProjectCard({ project, language, home }: Locale & { project: Project; home: boolean }) {
  const Heading = home ? "h3" : "h2";
  const copy = getProjectCopy(project, language);
  return (
    <a className="work" href={getLocalizedPath(getProjectPath(project), language)}>
      <Photo project={project} />
      <div className="work-name"><Heading>{copy.title}</Heading><ArrowUpRight aria-hidden="true"/></div>
      <p>{getCategoryLabel(project.type, language)} / {copy.location}</p>
      <p>{getStatusLabel(project.status, language)} {/^\d{4}$/.test(project.year) && project.year}</p>
    </a>
  );
}

export function ProjectIndex({ language, home, search }: Locale & { home: boolean; search: string }) {
  const text = portfolioText[language];
  const content = siteContent[language];
  const params = new URLSearchParams(search);
  const discipline = disciplines.find(key => key === params.get("discipline"));
  const category = projectCategories.find(key => key === params.get("type"));
  const list = home ? highlights : projects.filter(item => discipline ? item.discipline === discipline :
    !category || category === "All" || category === item.type);
  const cards = list.map(project => <ProjectCard key={project.slug} language={language} project={project} home={home} />);
  if (home) return <Rail title={content.navigation.projects} language={language} path="/projects">{cards}</Rail>;
  return (
    <section className="archive">
      <h1>{discipline ? text[discipline] : content.navigation.projects}</h1>
      <nav className="filters" aria-label={content.projects.categoriesLabel}>
        {projectCategories.map(key => (
          <a key={key} aria-current={!discipline && (category ?? "All") === key ? "page" : undefined}
            href={getLocalizedPath(key === "All" ? "/projects" : "/projects?type=" + encodeURIComponent(key), language)}>
            {getCategoryLabel(key, language)}
          </a>
        ))}
        {disciplines.map(key => (
          <a key={key} aria-current={discipline === key ? "page" : undefined}
            href={getLocalizedPath("/projects?discipline=" + key, language)}>{text[key]}</a>
        ))}
      </nav>
      <div className="archive-grid">{cards}</div>
    </section>
  );
}

export function Journal({ language, home }: Locale & { home: boolean }) {
  const title = siteContent[language].navigation.journal;
  const Heading = home ? "h3" : "h2";
  const entries = journalPosts.map(post => {
    const copy = getJournalCopy(post, language);
    return (
      <article className="work" id={post.slug} key={post.slug}>
        <div className="photo"><img src={post.image.src} alt={post.image.alt} loading="lazy" /></div>
        <div className="work-name"><Heading>{copy.title}</Heading></div>
        <p>{copy.excerpt}</p>
      </article>
    );
  });
  return home ? <Rail language={language} title={title} path="/journal">{entries}</Rail>
    : <section className="archive"><h1>{title}</h1><div className="archive-grid">{entries}</div></section>;
}
