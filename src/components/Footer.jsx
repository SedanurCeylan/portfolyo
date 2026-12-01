"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSitePreferences } from "@/context/SitePreferences";
import { useSiteContent } from "@/context/SiteContent";



export default function Footer() {
  const { language } = useSitePreferences();
  const { content } = useSiteContent();
  const t = content[language].footer;
  const c = content[language].interface.contact;
  const router = useRouter();
  const pathname = usePathname();
  const [form,setForm] = useState({name:"",email:"",message:""});
  const [submitting,setSubmitting] = useState(false);
  const [error,setError] = useState("");
  const submit = async (event) => { event.preventDefault(); setSubmitting(true); setError(""); try { const response = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)}); const data = await response.json(); if(!response.ok) throw new Error(data.error || c.error); router.push("/tesekkur"); } catch (submitError) { setError(submitError.message || c.error); setSubmitting(false); } };
  if (pathname.startsWith("/admin") || t.visible === false) return null;
  return <footer id="iletisim" className="mac-footer"><div className="footer-meadow" style={{ backgroundImage: `url(${JSON.stringify(content[language].appearance.footerBackground)})` }} aria-hidden="true"/><div className="footer-contact-layout"><div className="footer-hero"><p>{content[language].hero.firstName} {content[language].hero.lastName}</p><small>{t.label}</small><h2>{t.line1}<br/><strong>{t.line2}</strong></h2><a href={`mailto:${t.email}`}>{t.email}</a></div><form className="footer-contact-form" onSubmit={submit}><header><div><i/><i/><i/></div><span>{t.mailLabel}</span><small>✉️</small></header><div><nav className="footer-form-socials" aria-label="Sosyal medya">{t.instagram && <a href={t.instagram} target="_blank" rel="noreferrer"><span className="contact-instagram">◎</span>Instagram</a>}<a href={t.linkedin} target="_blank" rel="noreferrer"><span className="contact-linkedin">in</span>LinkedIn</a><a href={t.github} target="_blank" rel="noreferrer"><span className="contact-github">⌘</span>GitHub</a></nav><label><span>{c.name}</span><input name="name" value={form.name} onChange={(event)=>setForm({...form,name:event.target.value})} required/></label><label><span>{c.email}</span><input name="email" type="email" value={form.email} onChange={(event)=>setForm({...form,email:event.target.value})} required/></label><label><span>{c.message}</span><textarea name="message" rows="4" placeholder={c.placeholder} value={form.message} onChange={(event)=>setForm({...form,message:event.target.value})} required/></label>{error&&<p role="alert">{error}</p>}<button type="submit" disabled={submitting}>{submitting?c.sending:c.send}<b>↑</b></button></div></form></div><div className="mac-footer-bottom"><p>{content[language].brand.copyright}</p><nav><a href={t.github} target="_blank" rel="noreferrer">GitHub</a><a href={t.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href="/api/cv" target="_blank">CV</a></nav><a href="#anasayfa">{t.top} ↑</a></div></footer>;
}
