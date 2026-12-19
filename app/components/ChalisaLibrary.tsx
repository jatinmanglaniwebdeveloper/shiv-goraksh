"use client";
// Poora design isi file me (Tailwind + chhota <style>) — globals.css par nirbhar nahi.
import { useEffect, useMemo, useRef, useState } from "react";
import type { Chalisa, Kind } from "../data/types";
import ChalisaCard from "./ChalisaCard";

type Filter = "all" | Kind;

const kindOf = (c: Chalisa): Kind => c.kind ?? (c.slug.includes("aarti") ? "aarti" : c.slug.includes("vachan") ? "vachan" : "chalisa");

const OPTIONS: { id: Filter; label: string; sub: string; icon: string }[] = [
  { id: "all", label: "सभी", sub: "दोनों एक साथ", icon: "ॐ" },
  { id: "chalisa", label: "चालीसा", sub: "सिर्फ़ चालीसा", icon: "📖" },
  { id: "aarti", label: "आरती", sub: "सिर्फ़ आरती", icon: "🪔" },
  { id: "vachan", label: "अनमोल वचन", sub: "गुरु के वचन", icon: "🙏" },
];

export default function ChalisaLibrary({ items }: { items: Chalisa[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // bahar click / Esc par dropdown band
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent | TouchEvent) => { if (!boxRef.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("touchstart", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("touchstart", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: items.length, chalisa: 0, aarti: 0, vachan: 0 };
    items.forEach((i) => { c[kindOf(i)]++; });
    return c;
  }, [items]);

  const shown = useMemo(() => {
    return items.filter((i) => filter === "all" || kindOf(i) === filter);
  }, [items, filter]);

  const cur = OPTIONS.find((o) => o.id === filter)!;
  const dirty = filter !== "all";
  const reset = () => setFilter("all");

  return (
    <>
      <style>{`
        @keyframes lfIn{from{opacity:0;transform:translateY(22px) scale(.96)}to{opacity:1;transform:none}}
        @keyframes lfPop{from{opacity:0;transform:translateY(-8px) scale(.97)}to{opacity:1;transform:none}}
        .lf-in{animation:lfIn .55s cubic-bezier(.2,.8,.3,1) both}
        .lf-pop{animation:lfPop .22s ease-out both}
                @media (prefers-reduced-motion:reduce){.lf-in,.lf-pop{animation:none}}
      `}</style>

      {/* ---------- Filter: dropdown ---------- */}
      <div className="relative z-30 mx-auto mt-10 w-full max-w-[360px]" style={{ maxWidth: 360 }}>
        <div className="rounded-full border border-[#f6b93b]/60 bg-gradient-to-br from-[#3c0c00]/55 to-[#1e0500]/45 p-2.5 shadow-[0_18px_50px_rgba(40,8,0,.45),inset_0_1px_0_rgba(255,233,168,.25)] backdrop-blur-xl">
          {/* dropdown */}
          <div ref={boxRef} className="relative">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={open}
              className={`flex h-12 w-full shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-left outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-[#fff3cc] ${
                open ? "border-[#ffe08a] bg-[#f6b93b] text-[#4a1204]" : "border-[#f6b93b]/70 bg-black/30 text-[#ffe9a8] hover:bg-black/45"
              }`}
            >
              <span className="text-lg leading-none">{cur.icon}</span>
              <span className="flex-1 truncate font-head text-[17px]">{cur.label}</span>
              <span className={`rounded-full px-2 py-px text-xs font-bold ${open ? "bg-[#4a1204] text-[#ffe9a8]" : "bg-[#ffe9a8]/20"}`}>{counts[filter]}</span>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {open && (
              <ul
                role="listbox"
                aria-label="चालीसा या आरती चुनें"
                className="lf-pop absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-2xl border border-[#f6b93b]/70 bg-[#fff6e3] p-1.5 shadow-[0_20px_50px_rgba(40,8,0,.55)]"
              >
                {OPTIONS.map((o) => {
                  const on = o.id === filter;
                  return (
                    <li key={o.id} role="option" aria-selected={on}>
                      <button
                        type="button"
                        onClick={() => { setFilter(o.id); setOpen(false); }}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-[#e8650a] ${
                          on ? "bg-gradient-to-r from-[#ffe08a] to-[#f6b93b] text-[#4a1204]" : "text-[#6e1a08] hover:bg-[#f6b93b]/25"
                        }`}
                      >
                        <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#6e1a08]/10 text-lg">{o.icon}</span>
                        <span className="min-w-0 flex-1">
                          <b className="block font-head text-base font-normal leading-tight">{o.label}</b>
                          <small className="block text-xs opacity-75">{o.sub}</small>
                        </span>
                        <span className="rounded-full bg-[#6e1a08]/10 px-2 py-px text-xs font-bold">{counts[o.id]}</span>
                        <span className={`w-4 text-sm font-bold ${on ? "opacity-100" : "opacity-0"}`}>✓</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* result count */}
        <div className="mt-3.5 flex min-h-[30px] items-center justify-center gap-3 text-sm text-[#fff3d6]" aria-live="polite">
          <span>
            <b className="font-head text-lg font-normal text-[#ffe08a]">{shown.length}</b>{" "}
            {filter === "aarti" ? "आरती" : filter === "chalisa" ? "चालीसा" : filter === "vachan" ? "वचन-पुस्तक" : "रचनाएँ"} मिलीं
          </span>
          {dirty && (
            <button type="button" onClick={reset} className="cursor-pointer rounded-full border border-[#f6b93b]/80 bg-black/25 px-3.5 py-1 text-[13px] text-[#ffe9a8] transition hover:bg-[#f6b93b] hover:text-[#4a1204]">
              ↺ फ़िल्टर हटाएँ
            </button>
          )}
        </div>
      </div>

      {/* ---------- Grid ---------- */}
      {shown.length ? (
        <section key={filter} className="lib-grid relative z-0 mx-auto mt-12 max-w-5xl">
          {shown.map((c, i) => (
            <div key={c.slug} className="lf-in" style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}>
              <ChalisaCard chalisa={c} />
            </div>
          ))}
        </section>
      ) : (
        <div className="lf-in mx-auto mt-14 max-w-md text-center">
          <p className="text-5xl">🪔</p>
          <p className="mt-3 font-head text-xl text-[#fff3cc]">कुछ नहीं मिला</p>
          <p className="mt-1 text-sm text-[#ffe9a8]/90">फ़िल्टर बदलकर देखें।</p>
          <button type="button" onClick={reset} className="mt-4 cursor-pointer rounded-full border border-[#f6b93b]/80 bg-black/25 px-4 py-1.5 text-sm text-[#ffe9a8] transition hover:bg-[#f6b93b] hover:text-[#4a1204]">
            ↺ सब दिखाएँ
          </button>
        </div>
      )}
    </>
  );
}
