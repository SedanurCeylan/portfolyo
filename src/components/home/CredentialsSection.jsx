"use client";

import { useSitePreferences } from "@/context/SitePreferences";
import { useSiteContent } from "@/context/SiteContent";

export default function CredentialsSection({ section: selectedSection }) {
  const { language } = useSitePreferences();
  const { content } = useSiteContent();
  return <>{(selectedSection ? [selectedSection] : ["publications", "certifications"]).map(section => {
    const data = content[language][section];
    if (!data?.items?.length) return null;
    return <section className="credentials-section" id={section} key={section} aria-labelledby={`${section}-title`}>
      <header><p>{data.label}</p><h2 id={`${section}-title`}>{data.title}</h2></header>
      <div className="credentials-grid">{data.items.map((item,index) => <article key={index}>
        {item.period && <time>{item.period}</time>}<h3>{item.title}</h3>
        {item.organization && <p className="credential-organization">{item.organization}</p>}
        {item.text && <p>{item.text}</p>}
        {/^https?:\/\//i.test(item.url || "") && <a href={item.url} target="_blank" rel="noreferrer">{language === "tr" ? "İncele" : "View"} ↗</a>}
      </article>)}</div>
    </section>;
  })}</>;
}
