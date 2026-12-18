"use client";
import { useEffect } from "react";

// Chalisa se wapas aane par usi chalisa card par scroll karta hai (top par reset nahi).
export default function ScrollRestore() {
  useEffect(() => {
    let slug: string | null = null;
    try { slug = sessionStorage.getItem("lastChalisa"); } catch {}
    if (!slug) return;
    const go = () => {
      const el = document.getElementById(`card-${slug}`);
      if (!el) return;
      const r = el.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - window.innerHeight / 2, behavior: "instant" as ScrollBehavior });
    };
    // Next ka apna scroll-to-top ke baad bhi chale, isliye kuch baar dohrate hain
    go();
    const raf = requestAnimationFrame(go);
    const t1 = setTimeout(go, 80);
    const t2 = setTimeout(go, 250);
    const clear = setTimeout(() => { try { sessionStorage.removeItem("lastChalisa"); } catch {} }, 400);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); clearTimeout(clear); };
  }, []);
  return null;
}
