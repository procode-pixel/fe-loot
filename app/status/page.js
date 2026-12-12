"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Status() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadHealth() {
    setLoading(true);
    setError("");
    try {
      const r = await fetch("/api/health", { cache: "no-store" });
      if (!r.ok) throw new Error("bad status");
      setHealth(await r.json());
    } catch {
      setError("تعذر قراءة الحالة");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHealth();
  }, []);

  const flows = health?.userFlows || {};
  const checks = health?.checks || {};
  return (
    <main style={{ maxWidth: 760, margin: "40px auto", padding: 16 }}>
      <Link href="/">FeLoot</Link>
      <h1>حالة النظام</h1>
      <div className={health?.marketplaceReady ? "card" : "warn"}>
        {error || (health ? (health.marketplaceReady ? "الماركت جاهز للتسجيل والبيع" : "الموقع في وضع المعاينة لأن متغيرات البيئة غير مربوطة على Vercel") : "جار الفحص…")}
      </div>
      <ul>
        <li>التصفح: {flows.browse ? "مفعّل" : "متوقف"}</li>
        <li>التسجيل والبيع: {flows.register ? "مفعّل" : "موقوف لحد ربط متغيرات البيئة وإعادة النشر"}</li>
        <li>الدفع الحقيقي: غير مفعّل عمداً. الإسكرو الظاهر تجريبي.</li>
        <li>قاعدة البيانات: {checks.database ? "مربوطة" : "غير مربوطة"}</li>
        <li>سر المصادقة: {checks.authSecret ? "موجود" : "ناقص"}</li>
        <li>مفتاح التشفير: {checks.encryption ? "موجود" : "ناقص"}</li>
      </ul>
      <p className="muted">ملاحظة يومية 2026-12-12: الموقع لا يزال في وضع المعاينة (previewMode: true). فحص /api/health يؤكد غياب DATABASE_URL و AUTH_SECRET و ENCRYPTION_KEY. صفحات /games و /fees و /deals تعطي 404 على النسخة الحية لأن آخر نشر أقدم من الكود الحالي. بعد إضافة المتغيرات على Vercel (فريق dosers-projects) وإعادة النشر من main، ستختفي الـ404 وتفعّل التسجيل والبيع. لا تضع أي أسرار في المستودع.</p>
      <p><Link href="/setup">خطوات التفعيل</Link> · <Link href="/security">الحماية</Link> · <Link href="/changelog">سجل التطوير</Link></p>
      <button onClick={loadHealth} disabled={loading}>{loading ? "جار الفحص…" : "إعادة الفحص الآن"}</button>
    </main>
  );
}
