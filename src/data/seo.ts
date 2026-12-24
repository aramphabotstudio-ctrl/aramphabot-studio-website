import {
  defaultLanguage,
  getProjectCopy,
  languages,
  type Language,
} from "@/data/i18n";
import { projects } from "@/data/projects";
import type { Project } from "@/types/content";

export type SeoPageId =
  | "home"
  | "about"
  | "projects"
  | "services"
  | "process"
  | "journal"
  | "contact";

export type SeoEntry = {
  id: SeoPageId;
  path: string;
  title: string;
  description: string;
  image: string;
};

const heroImage = "/images/projects/luca-beach-club-sichon/cover.webp";
export const seoPagesByLanguage: Record<Language, SeoEntry[]> = {
  en: [
    {
      id: "home",
      path: "/",
      title: "Aramphabot Studio | Architecture Studio Bangkok",
      description:
        "Aramphabot Studio is a Bangkok architecture and interior design studio creating refined spatial experiences for hospitality, residential, restaurant, cafe, and commercial projects in Thailand.",
      image: heroImage,
    },
    {
      id: "about",
      path: "/about",
      title: "About Aramphabot Studio | Architecture Firm Thailand",
      description:
        "Learn about Aramphabot Studio Co., Ltd., a Bangkok-based architecture and interior design practice shaped by context, narrative, material sensitivity, and atmosphere.",
      image: "/images/about-interior.jpg",
    },
    {
      id: "projects",
      path: "/projects",
      title: "Projects | Aramphabot Studio Architecture and Interior Portfolio",
      description:
        "Explore architecture, interiors and residential concepts by Aramphabot Studio, from the Sichon coast to Rayong and Bangkok.",
      image: heroImage,
    },
    {
      id: "services",
      path: "/services",
      title: "Services | Architecture, Interior, and Hospitality Design Thailand",
      description:
        "Architecture, interior design, hospitality design, residential design, commercial design, and spatial experience services for projects in Bangkok and across Thailand.",
      image: "/images/services-interior.jpg",
    },
    {
      id: "process",
      path: "/process",
      title: "Design Process | Aramphabot Studio",
      description:
        "A calm and rigorous architecture and interior design process moving from site reading and concept narrative to design development, material direction, and coordination.",
      image: "/images/gallery-light.jpg",
    },
    {
      id: "journal",
      path: "/journal",
      title: "Journal | Architecture, Material, and Hospitality Design Notes",
      description:
        "Editorial notes from Aramphabot Studio on architecture, context, quiet luxury interiors, hospitality design, material restraint, and spatial storytelling.",
      image: "/images/journal-material.jpg",
    },
    {
      id: "contact",
      path: "/contact",
      title: "Contact | Aramphabot Studio Bangkok",
      description:
        "Contact Aramphabot Studio in Bangkok to discuss architecture, interior design, hospitality, restaurant, cafe, residential, or commercial spatial design enquiries.",
      image: heroImage,
    }
  ],
  th: [
    {
      id: "home",
      path: "/",
      title: "Aramphabot Studio | สตูดิโอสถาปัตยกรรมในกรุงเทพฯ",
      description:
        "Aramphabot Studio คือสตูดิโอสถาปัตยกรรมและออกแบบภายในในกรุงเทพฯ สำหรับงานโรงแรม ที่อยู่อาศัย ร้านอาหาร คาเฟ่ และพื้นที่พาณิชย์ในประเทศไทย",
      image: heroImage,
    },
    {
      id: "about",
      path: "/about",
      title: "เกี่ยวกับ Aramphabot Studio | บริษัทสถาปัตยกรรมในประเทศไทย",
      description:
        "ทำความรู้จัก Aramphabot Studio Co., Ltd. สตูดิโอสถาปัตยกรรมและออกแบบภายในในกรุงเทพฯ ที่ให้ความสำคัญกับบริบท เรื่องเล่า วัสดุ และบรรยากาศ",
      image: "/images/about-interior.jpg",
    },
    {
      id: "projects",
      path: "/projects",
      title: "ผลงาน | Aramphabot Studio Architecture and Interior Portfolio",
      description:
        "ชมผลงานสถาปัตยกรรม ออกแบบภายใน และแนวคิดบ้านพักอาศัยของ Aramphabot Studio ที่สิชล ระยอง และกรุงเทพฯ",
      image: heroImage,
    },
    {
      id: "services",
      path: "/services",
      title: "บริการ | สถาปัตยกรรม ออกแบบภายใน และ Hospitality Design",
      description:
        "บริการออกแบบสถาปัตยกรรม ออกแบบภายใน งานโรงแรม ที่อยู่อาศัย ร้านอาหาร คาเฟ่ และพื้นที่พาณิชย์ในกรุงเทพฯ และประเทศไทย",
      image: "/images/services-interior.jpg",
    },
    {
      id: "process",
      path: "/process",
      title: "กระบวนการออกแบบ | Aramphabot Studio",
      description:
        "กระบวนการออกแบบที่สงบและรัดกุม ตั้งแต่การอ่านบริบทของไซต์ แนวคิด การพัฒนาแบบ ทิศทางวัสดุ ไปจนถึงการประสานงาน",
      image: "/images/gallery-light.jpg",
    },
    {
      id: "journal",
      path: "/journal",
      title: "บทความ | สถาปัตยกรรม วัสดุ และ Hospitality Design",
      description:
        "บันทึกเชิงบรรณาธิการจาก Aramphabot Studio ว่าด้วยสถาปัตยกรรม บริบท วัสดุ ความหรูหราแบบเงียบ และการเล่าเรื่องผ่านพื้นที่",
      image: "/images/journal-material.jpg",
    },
    {
      id: "contact",
      path: "/contact",
      title: "ติดต่อ | Aramphabot Studio Bangkok",
      description:
        "ติดต่อ Aramphabot Studio ในกรุงเทพฯ เพื่อพูดคุยเกี่ยวกับงานสถาปัตยกรรม ออกแบบภายใน โรงแรม ร้านอาหาร คาเฟ่ ที่อยู่อาศัย หรือพื้นที่พาณิชย์",
      image: heroImage,
    }
  ],
};

export function getLocalizedPath(path: string, language: Language = defaultLanguage) {
  if (language === defaultLanguage) return path;
  return path === "/" ? `/${language}` : `/${language}${path}`;
}

export function getProjectPath(project: Project) {
  return `/projects/${project.slug}`;
}

export function getProjectSeo(project: Project, language: Language = defaultLanguage): SeoEntry {
  const localizedProject = getProjectCopy(project, language);

  if (language === "th") {
    return {
      id: "projects",
      path: getProjectPath(project),
      title: `${localizedProject.title} | ผลงาน Aramphabot Studio`,
      description: localizedProject.shortDescription,
      image: project.coverImage.src || heroImage,
    };
  }

  return {
    id: "projects",
    path: getProjectPath(project),
    title: `${localizedProject.title} | Aramphabot Studio Project`,
    description: localizedProject.shortDescription,
    image: project.coverImage.src || heroImage,
  };
}

export type SitePage = {
  page: SeoEntry;
  language: Language;
  project?: Project;
};

// One route table for browser navigation, static pages and the sitemap.
export const sitePages = languages.flatMap<SitePage>(({ code }) => [
  ...seoPagesByLanguage[code].map(page => ({ page, language: code })),
  ...projects.map(project => ({
    page: getProjectSeo(project, code),
    language: code,
    project,
  })),
]);

export function resolvePage(pathname: string) {
  const path = pathname.replace(/\.html$|\/$/, "") || "/";
  return sitePages.find(({ page, language }) => getLocalizedPath(page.path, language) === path);
}
