"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/context/SiteContent";
import { defaultSiteContent } from "@/data/siteContent";
import { normalizeContent, validateContent } from "@/lib/contentModel";
import ContentEditor, { sectionLabels } from "@/components/admin/ContentEditor";

export default function AdminPage() {
  const { content, ready, configured, loadError, saveContent } = useSiteContent();
  const [draft, setDraft] = useState(null);
  const [language, setLanguage] = useState("tr");
  const [section, setSection] = useState("hero");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dirty = draft !== null && JSON.stringify(draft) !== JSON.stringify(content);
  useEffect(() => { if (ready && draft === null) setDraft(structuredClone(content)); }, [ready, content, draft]);
  useEffect(() => {
    const warn = event => { event.preventDefault(); event.returnValue = ""; };
    if (dirty) window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const update = value => { setDraft(current => ({...current,[language]:{...current[language],[section]:value}})); setMessage(""); };
  const save = async event => {
    event.preventDefault(); if (busy) return;
    const problem = validateContent(draft); if (problem) { setError(problem); return; }
    setBusy(true); setError(""); setMessage("");
    try { await saveContent(draft); setMessage("Her iki dildeki değişiklikler kaydedildi ve yayınlandı."); }
    catch (error) { setError(error.message || "Kayıt başarısız. Taslağın korunuyor."); }
    finally { setBusy(false); }
  };
  const upload = async (file, onComplete, kind = "image") => {
    if (!file || busy) return; setError(""); setMessage(""); setBusy(true);
    try {
      if (file.size > 8 * 1024 * 1024) throw new Error("Dosya en fazla 8 MB olabilir.");
      if (!(kind === "cv" ? file.type === "application/pdf" : ["image/jpeg","image/png","image/webp"].includes(file.type))) throw new Error(kind === "cv" ? "PDF dosyası seç." : "JPG, PNG veya WebP dosyası seç.");
      const body = new FormData(); body.append(kind, file);
      const response = await fetch(kind === "cv" ? "/api/cv" : "/api/media", {method:"POST",body}); const data = await response.json();
      if (!response.ok) throw new Error(response.status === 401 ? "Oturum sona erdi. Yeni sekmede giriş yapıp tekrar dene." : data.error || "Dosya yüklenemedi.");
      onComplete?.(data.path); setMessage(kind === "cv" ? "CV hemen yayınlandı." : "Görsel yüklendi. Siteye uygulamak için kaydet.");
    } catch (error) { setError(error.message); } finally { setBusy(false); }
  };
  const preview = () => {
    try { sessionStorage.setItem("portfolio-preview",JSON.stringify({content:draft})); window.open(`/?preview=1&lang=${language}`,"_blank"); }
    catch { setError("Önizleme açılamadı. Tarayıcının depolama ve açılır pencere ayarlarını kontrol et."); }
  };
  const exportDraft = () => { const url=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:"application/json"})); const a=document.createElement("a");a.href=url;a.download="portfolyo-icerik.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000); };
  const importDraft = async event => {
    const file=event.target.files?.[0]; if(!file) return;
    try { if(file.size>800000) throw new Error("Yedek dosyası çok büyük."); const next=normalizeContent(JSON.parse(await file.text()));const problem=validateContent(next);if(problem)throw new Error(problem);if(!window.confirm("Dosyadaki içerik mevcut taslağın yerine alınsın mı?"))return;setDraft(next);setMessage("Yedek taslağa alındı. Yayınlamak için kaydet.");setError(""); } catch(error){setError(error.message);} finally {event.target.value="";}
  };
  const logout = async () => { if(dirty&&!window.confirm("Kaydedilmemiş değişiklikler kaybolacak. Çıkılsın mı?"))return;try{const response=await fetch("/api/auth/logout",{method:"POST"});if(!response.ok)throw new Error();window.location.href="/admin/giris";}catch{setError("Çıkış yapılamadı. Tekrar dene.");} };
  if (!ready || !draft) return <main className="admin-page"><p role="status">Panel yükleniyor…</p></main>;
  return <main className="admin-page"><div className="admin-shell">
    <header className="admin-header"><div><p>PORTFOLYO YÖNETİMİ</p><h1>İçerik paneli</h1></div><div className="admin-header-actions"><Link href="/" target="_blank">Siteyi aç ↗</Link><button onClick={preview} disabled={busy}>Taslağı önizle ↗</button><button onClick={logout} disabled={busy}>Çıkış</button></div></header>
    <div className="admin-notice">{loadError || (!configured ? "Firebase bağlantısı eksik; yayınlama kullanılamıyor." : "Türkçe ve İngilizce içerikleri ayrı düzenleyebilirsin. Kaydet iki dili de yayınlar. Görsel yüklemeleri kaydettikten sonra, CV yüklemesi hemen uygulanır.")}</div>
    {loadError && <button onClick={()=>window.location.reload()}>Yeniden dene</button>}
    <div className="admin-language">{["tr","en"].map(lang=><button key={lang} type="button" disabled={busy} className={language===lang?"active":""} onClick={()=>setLanguage(lang)}>{lang==="tr"?"Türkçe":"English"}</button>)}</div>
    <label className="admin-mobile-section">Düzenlenecek bölüm<select value={section} disabled={busy} onChange={event=>setSection(event.target.value)}>{Object.keys(draft[language]).filter(key=>key!=="interface").concat("interface","cv").map(key=><option key={key} value={key}>{sectionLabels[key] || "CV dosyası"}</option>)}</select></label>
    <div className="admin-workspace"><nav className="admin-section-nav" aria-label="İçerik bölümleri">{Object.keys(draft[language]).filter(key=>key!=="interface").concat("interface","cv").map(key=><button type="button" key={key} disabled={busy} aria-current={section===key?"page":undefined} onClick={()=>setSection(key)}>{sectionLabels[key] || "CV dosyası"}</button>)}</nav>
    <form className="admin-form" onSubmit={save}><section className="admin-card"><h2>{sectionLabels[section] || "CV dosyası"}</h2>
      <fieldset className="admin-editor-body" disabled={busy}>{section === "cv" ? <><p>PDF yüklemesi iki dil için de geçerlidir ve hemen yayınlanır.</p><a href="/api/cv" target="_blank" rel="noreferrer">Mevcut CV’yi aç ↗</a><label className="editor-upload">Yeni CV yükle<input type="file" accept="application/pdf" disabled={!configured || Boolean(loadError)} onChange={e=>upload(e.target.files?.[0],null,"cv")}/></label></> : section === "interface" ? Object.entries(draft[language].interface).map(([group,values])=><details className="editor-interface" key={group}><summary>{sectionLabels[group] || group}</summary><ContentEditor value={values} template={defaultSiteContent[language].interface[group]} path={`interface.${group}`} onChange={next=>update({...draft[language].interface,[group]:next})} upload={upload} disabled={busy}/></details>) : <ContentEditor key={`${language}-${section}`} value={draft[language][section]} template={defaultSiteContent[language][section]} onChange={update} path={section} upload={upload} disabled={busy}/>}</fieldset>
    </section>{error&&<div className="admin-error" role="alert">{error} <a href="/admin/giris" target="_blank" rel="noreferrer">Giriş sayfası ↗</a></div>}{message&&<p role="status" className="admin-notice">{message}</p>}
    <div className="admin-actions"><span aria-live="polite">{busy?"İşlem sürüyor…":dirty?"Kaydedilmemiş değişiklikler var":"İçerik güncel"}</span><button type="submit" className="admin-save" disabled={busy||!dirty||!configured||Boolean(loadError)}>Değişiklikleri kaydet</button></div>
    <details className="admin-backup"><summary>Yedekleme ve CV içeriğini aktarma</summary><button type="button" disabled={busy} onClick={exportDraft}>Taslağı indir (JSON)</button><label>Yedekten taslak yükle<input type="file" accept="application/json,.json" disabled={busy} onChange={importDraft}/></label><button type="button" disabled={busy} onClick={()=>{if(window.confirm("Güncel CV içeriği mevcut taslağın yerine alınsın mı? Yayınlamak için ayrıca Kaydet'e basmalısın.")){setDraft(structuredClone(defaultSiteContent));setMessage("CV içeriği taslağa alındı; önizleyip kaydedebilirsin.");setError("");}}}>Güncel CV içeriğini taslağa al</button></details>
    </form></div>
  </div></main>;
}
