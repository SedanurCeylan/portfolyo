"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { normalizeContent } from "@/lib/contentModel";
import { useSitePreferences } from "@/context/SitePreferences";
import { defaultSiteContent } from "@/data/siteContent";

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const { language } = useSitePreferences();
  const [content, setContent] = useState(defaultSiteContent);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("preview") === "1") {
      try {
        const preview = JSON.parse(sessionStorage.getItem("portfolio-preview"));
        if (preview?.content) { setContent(normalizeContent(preview.content)); setReady(true); return; }
      } catch { /* A missing preview falls back to published content. */ }
    }
    fetch("/api/content").then((response) => { if (!response.ok) throw new Error("İçerik yüklenemedi."); return response.json(); }).then((data) => { if (data.content) setContent(normalizeContent(data.content)); setConfigured(Boolean(data.configured)); }).catch(() => setLoadError("Kayıtlı içerik yüklenemedi. Yeniden yükleyip tekrar dene.")).finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready || window.location.pathname.startsWith("/admin")) return;
    document.title = content[language].seo.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", content[language].seo.description);
  }, [content, language, ready]);

  const saveContent = async (nextContent) => {
    const response = await fetch("/api/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: nextContent }) });
    const data = await response.json();
    if (!response.ok) throw new Error(response.status === 401 ? "Oturumun sona erdi. Taslağını koruyarak yeni sekmede tekrar giriş yap." : data.error || "İçerik kaydedilemedi.");
    setContent(normalizeContent(nextContent));
  };

  const resetContent = async () => saveContent(defaultSiteContent);

  return <SiteContentContext.Provider value={{ content, ready, configured, loadError, saveContent, resetContent }}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  const value = useContext(SiteContentContext);
  if (!value) throw new Error("useSiteContent must be used inside SiteContentProvider");
  return value;
}
