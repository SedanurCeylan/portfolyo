import { normalizeContent, validateContent } from "@/lib/contentModel";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { defaultSiteContent } from "@/data/siteContent";
import { getFirebaseUser, getFirestoreDocumentUrl, hasFirebaseConfig } from "@/lib/firebaseRest";

export async function GET() {
  if (!hasFirebaseConfig()) return NextResponse.json({ content: defaultSiteContent, configured: false });
  let response;
  try { response = await fetch(getFirestoreDocumentUrl(), { cache: "no-store" }); }
  catch { return NextResponse.json({ error: "Kayıtlı içeriğe ulaşılamadı." }, { status: 502 }); }
  if (response.status === 404) return NextResponse.json({ content: defaultSiteContent, configured: true });
  if (!response.ok) return NextResponse.json({ error: "Kayıtlı içerik yüklenemedi." }, { status: 502 });
  const document = await response.json();
  try {
    const saved = JSON.parse(document.fields?.content_json?.stringValue ?? "null");
    const content = normalizeContent(saved || {});
    return NextResponse.json({ content, configured: true });
  } catch {
    return NextResponse.json({ error: "Kayıtlı içerik okunamadı." }, { status: 502 });
  }
}

export async function PUT(request) {
  const idToken = (await cookies()).get("portfolio-admin-token")?.value;
  if (!await getFirebaseUser(idToken)) return NextResponse.json({ error: "Yetkisiz işlem." }, { status: 401 });
  let content;
  try {
    const body = await request.text();
    if (body.length > 800000) return NextResponse.json({ error: "İçerik boyutu çok büyük." }, { status: 413 });
    content = JSON.parse(body).content;
  } catch { return NextResponse.json({ error: "İçerik okunamadı." }, { status: 400 }); }
  const error = validateContent(content);
  if (error) return NextResponse.json({ error }, { status: 400 });
  const response = await fetch(getFirestoreDocumentUrl(), { method: "PATCH", headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` }, body: JSON.stringify({ fields: { content_json: { stringValue: JSON.stringify(content) }, updated_at: { timestampValue: new Date().toISOString() } } }), cache: "no-store" });
  if (!response.ok) return NextResponse.json({ error: "İçerik Firebase'e kaydedilemedi. Firestore kurallarını kontrol et." }, { status: 500 });
  return NextResponse.json({ ok: true, content });
}
