"use client";
import { useSiteContent } from "@/context/SiteContent";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useSitePreferences } from "@/context/SitePreferences";



export default function ThankYouPage() {
  const { language } = useSitePreferences();
  const reduceMotion = useReducedMotion();
  const { content } = useSiteContent();
  const t = content[language].interface.thanks;

  return <main className="success-page">
    <div className="success-grid" aria-hidden="true" />
    <motion.section className="success-card" aria-labelledby="success-title" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }}>
      <div className="success-mark" aria-hidden="true">✓</div>
      <p className="success-label"><span />{t.label}</p>
      <h1 id="success-title">{t.title}</h1>
      <p className="success-copy">{t.text}</p>
      <Link href="/" className="success-button"><span aria-hidden="true">‹</span>{t.home}</Link>
      <p className="success-note">{t.note}</p>
    </motion.section>
  </main>;
}
