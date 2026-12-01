"use client";

import Image from "next/image";
import Link from "next/link";
import { useSitePreferences } from "@/context/SitePreferences";
import { useSiteContent } from "@/context/SiteContent";

export default function ProjectDetail({ slug }) {
  const { language } = useSitePreferences();
  const { content, ready } = useSiteContent();
  const project = content[language].projects.find(item => item.slug === slug && item.visible !== false);
  const ui = content[language].interface.details;
  const back = ui.back;
  if (!ready) return <main className="project-detail"><p role="status">{ui.loading}</p></main>;
  if (!project) return <main className="project-detail"><div className="detail-shell"><h1>{ui.missing}</h1><Link href="/#projeler">{back}</Link></div></main>;
  const links = [{ url: project.github, label: "GitHub" }, { url: project.link, label: project.linkLabel || ui.view }, { url: project.externalUrl, label: ui.live }].filter(link => /^https?:\/\//i.test(link.url || ""));
  return <main className="project-detail"><div className="detail-grid-bg" aria-hidden="true"/><div className="detail-shell">
    <Link href="/#projeler" className="detail-back">‹ {back}</Link>
    <header className="detail-window"><div className="detail-window-bar"><div><i/><i/><i/></div><span>{project.title}</span><small>🗂️</small></div>
      <div className="detail-window-content"><div className="detail-intro"><p>{project.no} · {project.type}</p><h1>{project.title}</h1><span>{project.text}</span>{project.meta && <p>{project.meta}</p>}
        <div className="detail-stack">{(project.technologies || []).map((item,index) => <b key={`${item}-${index}`}>{item}</b>)}</div>
        <div className="detail-links">{links.map((link,index) => <a key={index} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>
      </div><div className="detail-cover"><div className="detail-image-bar"><i/><i/><i/></div><Image src={project.image || "/yakında.jpg"} alt={project.title} fill priority className="object-cover" sizes="(max-width: 800px) 100vw, 48vw" unoptimized/></div></div>
    </header>
    {!!project.gallery?.length && <section className="detail-gallery">{project.gallery.filter(Boolean).map((image,index) => <div key={index}><Image src={image} alt={`${project.title} ${index+1}`} fill className="object-cover" sizes="(max-width: 720px) 100vw, 50vw" unoptimized /></div>)}</section>}
  </div></main>;
}
