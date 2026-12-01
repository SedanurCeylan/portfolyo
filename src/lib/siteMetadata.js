import { defaultSiteContent } from "@/data/siteContent";
import { normalizeContent } from "@/lib/contentModel";
import { getFirestoreDocumentUrl, hasFirebaseConfig } from "@/lib/firebaseRest";

export async function getSiteMetadata() {
  let content = defaultSiteContent;
  if (hasFirebaseConfig()) {
    try {
      const response = await fetch(getFirestoreDocumentUrl(), { cache: "no-store", signal: AbortSignal.timeout(4000) });
      if (response.ok) {
        const document = await response.json();
        content = normalizeContent(JSON.parse(document.fields?.content_json?.stringValue || "{}"));
      }
    } catch { /* Metadata remains available when the content service is offline. */ }
  }
  const seo = content.tr.seo;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: seo.title,
    description: seo.description,
    openGraph: { title: seo.title, description: seo.description, locale: "tr_TR", type: "website", images: [{ url: seo.image || "/og.png", alt: seo.title }] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [seo.image || "/og.png"] },
  };
}
