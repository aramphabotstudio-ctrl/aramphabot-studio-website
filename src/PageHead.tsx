import { getCategoryLabel, getProjectCopy, getServiceCopy, getStatusLabel, languages, localeByLanguage } from "@/data/i18n";
import { projects } from "@/data/projects";
import { getLocalizedPath, getProjectPath, seoPagesByLanguage, type SitePage } from "@/data/seo";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

type Metadata = SitePage & { origin: string };

function structuredData({ page, language, project, origin }: Metadata) {
  const home = origin + "/";
  const url = origin + getLocalizedPath(page.path, language);
  const studio = { "@id": home + "#studio" };
  const website = { "@id": home + "#website" };
  const copy = project && getProjectCopy(project, language);

  function mainEntity() {
    if (copy) {
      return {
        "@type": "CreativeWork",
        "@id": origin + page.path + "#project",
        name: copy.title,
        creator: studio,
        creativeWorkStatus: getStatusLabel(copy.status, language),
        genre: getCategoryLabel(copy.type, language),
        description: copy.shortDescription,
        spatialCoverage: { "@type": "Place", name: copy.location },
        image: new URL(page.image, home).href,
      };
    }
    if (page.id === "projects") {
      return {
        "@type": "ItemList",
        itemListElement: projects.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: getProjectCopy(item, language).title,
          url: origin + getLocalizedPath(getProjectPath(item), language),
        })),
      };
    }
    if (page.id === "services") {
      return services.map(service => {
        const { title, summary } = getServiceCopy(service, language);
        return { "@type": "Service", name: title, description: summary, provider: studio };
      });
    }
    if (["home", "about", "contact"].includes(page.id)) return studio;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        ...studio,
        name: siteConfig.shortName,
        legalName: siteConfig.name,
        url: home,
        logo: origin + "/images/aramphabot-logo.jpg",
        description: seoPagesByLanguage[language].find(entry => entry.id === "home")?.description,
        address: { "@type": "PostalAddress", addressLocality: "Bangkok", addressCountry: "TH" },
      },
      {
        "@type": "WebSite",
        ...website,
        name: siteConfig.shortName,
        url: home,
        publisher: studio,
        inLanguage: languages.map(option => option.code),
      },
      {
        "@type": "WebPage",
        "@id": url + "#page",
        url,
        name: page.title,
        description: page.description,
        inLanguage: language,
        isPartOf: website,
        publisher: studio,
        mainEntity: mainEntity(),
      },
    ],
  };
}

export function PageHead(props: Metadata) {
  const { page, language, project, origin } = props;
  const canonical = origin + getLocalizedPath(page.path, language);
  const image = origin && new URL(page.image, origin).href;
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="author" content={siteConfig.name} />
      <meta name="robots" content={origin ? "index,follow,max-image-preview:large" : "noindex,follow"} />
      <meta property="og:site_name" content={siteConfig.shortName} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:type" content={project ? "article" : "website"} />
      <meta property="og:locale" content={localeByLanguage[language]} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      {origin && <>
        <link rel="canonical" href={canonical} />
        {languages.map(({ code }) => (
          <link key={code} rel="alternate" hrefLang={code} href={origin + getLocalizedPath(page.path, code)} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={origin + page.path} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={project?.coverImage.alt || page.title} />
        <meta name="twitter:image" content={image} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(props)).replace(/</g, "\\u003c"),
        }} />
      </>}
    </>
  );
}
