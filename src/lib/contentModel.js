import { defaultSiteContent } from "@/data/siteContent";

export const projectTemplate = { no: "", slug: "", title: "Yeni proje", type: "", image: "/yakında.jpg", meta: "", technologies: [], text: "", externalUrl: "", github: "", link: "", linkLabel: "", visible: true, featured: false, gallery: [] };

function merge(defaults, value) {
  if (Array.isArray(defaults)) return Array.isArray(value) ? value : defaults;
  if (defaults && typeof defaults === "object") return Object.fromEntries(Object.entries(defaults).map(([key, item]) => [key, merge(item, value?.[key])]));
  return typeof value === typeof defaults ? value : defaults;
}
export function normalizeContent(saved = {}) {
  const content = merge(defaultSiteContent, saved);
  for (const language of ["tr", "en"]) content[language].projects = content[language].projects.map(project => ({ ...projectTemplate, ...project }));
  return content;
}

export function validateContent(content) {
  if (!content || typeof content !== "object") return "İçerik yapısı geçersiz.";
  const check = (value, template, path) => {
    if (Array.isArray(template)) {
      if (!Array.isArray(value) || value.length > 100) return `${path}: Geçersiz liste (en fazla 100 kayıt).`;
      const sample = template[0] ?? "";
      for (const item of value) { const error = check(item, sample, path); if (error) return error; }
    } else if (template && typeof template === "object") {
      if (!value || typeof value !== "object" || Array.isArray(value)) return `${path}: Geçersiz alan.`;
      for (const [key, item] of Object.entries(template)) { const error = check(value[key], item, `${path}.${key}`); if (error) return error; }
    } else if (typeof value !== typeof template) return `${path}: Alan türü geçersiz.`;
    else if (typeof value === "string") {
      if (value.length > 10000) return `${path}: Metin çok uzun.`;
      if (/(?:\.)(?:url|link|externalUrl|github|linkedin|instagram)$/.test(path) && value && !/^https?:\/\/[^\s]+$/i.test(value)) return `${path}: http veya https bağlantısı gir.`;
      if (/(?:\.)(?:image|heroBackground|projectsBackground|footerBackground|gallery)$/.test(path) && value && !/^(?:\/(?!\/)|https?:\/\/)/i.test(value)) return `${path}: Görsel için dosya yolu veya https bağlantısı gir.`;
    }
    return "";
  };
  const error = check(content, normalizeContent(defaultSiteContent), "İçerik");
  if (error) return error;
  for (const language of ["tr", "en"]) {
    const slugs = new Set();
    for (const project of content[language].projects) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) return `${language}: Proje adresleri benzersiz olmalı; küçük harf, sayı ve tire kullan.`;
      slugs.add(project.slug);
    }
    const keys = content[language].sections.map(item => item.key);
    if (keys.length !== defaultSiteContent[language].sections.length || new Set(keys).size !== keys.length || keys.some(key => !defaultSiteContent[language].sections.some(item => item.key === key))) return "Bölüm listesi geçersiz.";
  }
  return "";
}
