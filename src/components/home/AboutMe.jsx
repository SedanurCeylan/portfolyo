"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useSitePreferences } from "@/context/SitePreferences";
import { useSiteContent } from "@/context/SiteContent";



export default function AboutMeSection() {
  const { language } = useSitePreferences();
  const { content } = useSiteContent();
  const t = content[language].about;
  const c = content[language].interface.about;
  return <section id="hakkimda" className="desktop-about" aria-labelledby="about-title">
    <header className="desktop-about-header"><span><b>🌸</b>{t.label}</span><h2 id="about-title">{t.title.split("\n").map((line) => <strong key={line}>{line}</strong>)}</h2></header>
    <motion.div className="about-messages-window" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><header><div><i/><i/><i/></div><span>{c.messages}</span><small>💬</small></header><div className="about-messages-layout"><aside><span className="about-message-avatar"><Image src={t.image || "/foto.jpeg"} alt={`${content[language].hero.firstName} ${content[language].hero.lastName}`} fill className="object-cover" sizes="76px" unoptimized /></span><strong>{content[language].hero.firstName} {content[language].hero.lastName}</strong><small><i/>{c.online}</small><p>{c.note}</p></aside><article><div className="message-time">{content[language].hero.firstName} · {c.now}</div><p className="message-bubble is-incoming">{t.body}</p><p className="message-bubble is-incoming">{t.body2}</p><p className="message-bubble is-location"><span>📍</span><small>{c.location}</small><strong>{t.location}</strong></p><ul className="message-skills">{(t.skills || []).map((skill, index) => <li key={`${skill}-${index}`}>✦ {skill}</li>)}</ul><footer><span>{c.placeholder}</span><a href="#iletisim" aria-label={c.send}>↑</a></footer></article></div></motion.div>
  </section>;
}
