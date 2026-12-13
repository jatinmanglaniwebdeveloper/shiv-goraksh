"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Mandala from "./Mandala";
import ChalisaPrint from "./ChalisaPrint";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MOOL_MANTRA, type Chalisa, type Page } from "../data";

type Leaf =
  | { kind: "cover" }
  | { kind: "invoke" }
  | { kind: "page"; page: Page }
  | { kind: "end" };

const buildLeaves = (c: Chalisa): Leaf[] => [
  { kind: "cover" },
  { kind: "invoke" },
  ...c.pages.map((page) => ({ kind: "page" as const, page })),
  { kind: "end" },
];

const leafBase =
  "@container relative size-full overflow-hidden rounded-[2px_8px_8px_2px] [backface-visibility:hidden] shadow-[inset_0_0_40px_rgba(200,130,40,.18)]";
const paper = `${leafBase} bg-[#fff8e6] bg-[linear-gradient(90deg,rgba(90,40,5,.3),transparent_8%),radial-gradient(rgba(150,90,20,.08)_1px,transparent_1px)] bg-[length:100%_100%,6px_6px]`;
const cover = `${leafBase} bg-[radial-gradient(circle_at_50%_30%,#a8300d,#5a1405_75%)]`;
const innerBase =
  "absolute inset-[2.5cqw] flex flex-col items-center border border-[rgba(190,130,30,.65)] outline outline-1 outline-offset-[.8cqw] outline-[rgba(190,130,30,.35)] px-[3cqw] pt-[3cqw] text-center";
const innerCover = "absolute inset-[2.5cqw] flex flex-col items-center justify-center gap-[4cqw] border border-gold text-gold text-center";

function Verse({ lines }: { lines: string[] }) {
  return (
    <p className="font-verse text-[5.2cqw] leading-[1.55] text-[#7a1206]">
      {lines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
    </p>
  );
}

function Head({ children }: { children: React.ReactNode }) {
  return <p className="mb-[1.5cqw] font-head text-[6.2cqw] leading-[1.3] text-[#c2185b]">{children}</p>;
}

function Frame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative my-[2.5cqw] min-h-0 w-full flex-1">
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="absolute inset-0 m-auto max-h-full max-w-full rounded-[1cqw] border-[1.2cqw] border-[#fffaf0] shadow-[0_2cqw_5cqw_rgba(80,30,0,.4)] outline outline-1 outline-[#c98a12]"
      />
    </div>
  );
}

function Corners() {
  return (
    <>
      {["left-[1cqw] top-[.4cqw]", "right-[1cqw] top-[.4cqw]", "left-[1cqw] bottom-[.4cqw]", "right-[1cqw] bottom-[.4cqw]"].map((c) => (
        <span key={c} className={`absolute ${c} text-[3.2cqw] leading-none text-[#c98a12]`}>
          ❖
        </span>
      ))}
    </>
  );
}

function LeafView({ leaf, chalisa, onRestart, onDownload }: { leaf: Leaf; chalisa: Chalisa; onRestart: () => void; onDownload: () => void }) {
  const { invocation } = chalisa;
  if (leaf.kind === "cover") {
    return (
      <div className={cover}>
        <Mandala className="absolute left-1/2 top-1/2 w-[125cqw] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold/20" />
        <div className={innerCover}>
          <div className="text-[24cqw] leading-none text-[#ffe08a] [text-shadow:0_0_5cqw_rgba(255,200,80,.7)]">ॐ</div>
          <h1 className="font-head text-[9cqw] font-normal leading-[1.3] text-[#ffe9a8]">{chalisa.title}</h1>
          <div className="rounded-full border border-gold px-[7cqw] py-[1.5cqw] font-head text-[8cqw] text-[#fff3cc]">
            {MOOL_MANTRA}
          </div>
          <p className="text-[3.6cqw] text-[#f0c87a]">पन्ना पलटने के लिए तीर दबाएँ या स्वाइप करें</p>
        </div>
      </div>
    );
  }
  if (leaf.kind === "end") {
    return (
      <div className={cover}>
        <Mandala className="absolute left-1/2 top-1/2 w-[125cqw] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold/20" />
        <div className={innerCover}>
          <div className="text-[24cqw] leading-none text-[#ffe08a]">॥</div>
          <div className="font-head text-[13cqw] text-[#fff3cc]">{MOOL_MANTRA}</div>
          <p className="text-[3.6cqw] text-[#f0c87a]">ॐ श्री गुरु गोरक्षनाथाय नमः</p>
          <button
            onClick={onRestart}
            className="cursor-pointer rounded-full bg-gold px-[7cqw] py-[2cqw] text-[4.2cqw] font-bold text-maroon"
          >
            फिर से पढ़ें
          </button>
          <button
            onClick={onDownload}
            className="cursor-pointer rounded-full border border-gold px-[6cqw] py-[1.6cqw] text-[3.8cqw] text-[#ffe9a8]"
          >
            ⬇ PDF डाउनलोड करें
          </button>
        </div>
      </div>
    );
  }
  if (leaf.kind === "invoke") {
    return (
      <div className={paper}>
        <div className={`${innerBase} pb-[2cqw]`}>
          <Corners />
          <Head>{invocation.head}</Head>
          <Frame src={invocation.img} alt="श्री गुरु गोरक्षनाथ जी" />
          <Verse lines={invocation.verse} />
        </div>
      </div>
    );
  }
  const p = leaf.page;
  return (
    <div className={paper}>
      <div className={`${innerBase} pb-[5cqw]`}>
        <Corners />
        {p.title && <Head>{p.title}</Head>}
        <Verse lines={p.top} />
        <Frame src={p.img} alt={p.caption ?? `पृष्ठ ${p.n}`} />
        {p.caption && <p className="mb-[1.5cqw] font-verse text-[3.4cqw] text-[#8a4a12]">{p.caption}</p>}
        {p.bottomLabel && <p className="font-head text-[5cqw] text-[#c2185b]">{p.bottomLabel}</p>}
        <Verse lines={p.bottom} />
        <span className="absolute inset-x-0 bottom-[.8cqw] text-[3.4cqw] text-[#9a5a1a]">{p.n}</span>
      </div>
    </div>
  );
}

function labelFor(leaf: Leaf, total: number) {
  if (leaf.kind === "cover") return "आवरण";
  if (leaf.kind === "invoke") return "आरंभ";
  if (leaf.kind === "end") return "समाप्त";
  return `पृष्ठ ${leaf.page.n} / ${total}`;
}

export default function ChalisaBook({ chalisa }: { chalisa: Chalisa }) {
  const leaves = useMemo(() => buildLeaves(chalisa), [chalisa]);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState<{ from: number; to: number } | null>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (to: number) => {
      if (flip || to < 0 || to >= leaves.length || to === i) return;
      setFlip({ from: i, to });
    },
    [flip, i]
  );
  const done = () => {
    if (flip) {
      setI(flip.to);
      setFlip(null);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i]);

  useEffect(() => {
    [i - 1, i + 1, i + 2].forEach((k) => {
      const l = leaves[k];
      if (l && l.kind === "page") new Image().src = l.page.img;
    });
  }, [i, leaves]);

  // PDF download: print design (ChalisaPrint) ko print dialog me kholta hai -> "Save as PDF"
  const downloadPdf = useCallback(async () => {
    const prevTitle = document.title;
    document.title = chalisa.titleEn; // PDF ka default file name
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>(".print-root img"));
    await Promise.all(
      imgs.map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = () => r(null); })))
    );
    await document.fonts.ready;
    window.addEventListener("afterprint", () => (document.title = prevTitle), { once: true });
    window.print();
  }, [chalisa.titleEn]);

  const forward = flip ? flip.to > flip.from : false;
  const baseIdx = flip ? (forward ? flip.to : flip.from) : i;
  const topIdx = flip ? (forward ? flip.from : flip.to) : null;
  const shown = flip ? flip.to : i;

  return (
    <>
    <div className="screen-root relative isolate flex min-h-dvh flex-col items-center gap-3 overflow-hidden px-3 pb-[18px] pt-3">
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[170vmax] max-w-none -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-[#fff1b8]/15" />
      <div className="flex w-full max-w-[640px] items-center justify-between">
        <Link href="/chalisa" className="rounded-full border border-gold/60 bg-black/30 px-4 py-1.5 text-sm text-[#ffe9a8] backdrop-blur transition hover:bg-black/45">
          ← सभी चालीसा
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={downloadPdf}
            aria-label="PDF डाउनलोड करें"
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-b from-[#f9d56e] to-[#c98a12] px-4 py-1.5 text-sm font-bold text-[#4a1204] shadow-[0_6px_18px_rgba(40,8,0,.4)] transition hover:brightness-110 active:scale-95"
          >
            <span aria-hidden>⬇</span> PDF
          </button>
          <span className="rounded-full border border-gold/60 bg-black/30 px-5 py-1 font-head tracking-wide text-[#ffe9a8] shadow-[0_0_24px_rgba(246,185,59,.35)] backdrop-blur">{MOOL_MANTRA}</span>
        </div>
      </div>

      <div
        className="touch-pan-y rounded-[10px_18px_18px_10px] border border-gold/70 bg-[linear-gradient(135deg,#8a2a0d,#3c0d03)] py-3 pl-6 pr-4 shadow-[0_40px_80px_rgba(40,8,0,.6),inset_0_0_0_3px_rgba(246,185,59,.35),inset_0_0_30px_rgba(0,0,0,.5)]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (dx < -50) go(i + 1);
          if (dx > 50) go(i - 1);
        }}
      >
        <div className="relative aspect-[5/7] w-[min(84vw,calc(min(74dvh,680px)*5/7))] [perspective:2000px] shadow-[3px_0_0_#ecd9ae,6px_0_0_#d4b87c,9px_0_0_#ecd9ae,12px_0_0_#c9a966,0_20px_30px_rgba(30,6,0,.5)]">
          <div className="absolute inset-0">
            <LeafView leaf={leaves[baseIdx]} chalisa={chalisa} onRestart={() => go(0)} onDownload={downloadPdf} />
          </div>
          {topIdx !== null && (
            <div className={`absolute inset-0 z-[3] origin-left motion-reduce:[animation-duration:.01s] ${forward ? "animate-flip-out" : "animate-flip-in"}`} onAnimationEnd={done}>
              <LeafView leaf={leaves[topIdx]} chalisa={chalisa} onRestart={() => go(0)} onDownload={downloadPdf} />
            </div>
          )}
        </div>
      </div>

      <div className="flex w-full max-w-[520px] items-center gap-3.5 rounded-full border border-gold/40 bg-black/25 p-2 backdrop-blur">
        <button className="size-[54px] cursor-pointer rounded-full border border-[#fff1b8]/60 bg-gradient-to-b from-[#f9d56e] to-[#c98a12] text-3xl leading-none text-[#4a1204] shadow-[0_6px_18px_rgba(40,8,0,.45)] transition active:scale-95 disabled:cursor-default disabled:opacity-35" onClick={() => go(i - 1)} disabled={i === 0 || !!flip} aria-label="पिछला पन्ना">
          ‹
        </button>
        <div className="flex-1 text-center font-semibold text-white">
          {labelFor(leaves[shown], chalisa.pages.length)}
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/25">
            <i className="block h-full bg-gradient-to-r from-[#ffe08a] to-[#f6b93b] shadow-[0_0_10px_#f6b93b] transition-[width] duration-[400ms]" style={{ width: `${(shown / (leaves.length - 1)) * 100}%` }} />
          </div>
        </div>
        <button
          className="size-[54px] cursor-pointer rounded-full border border-[#fff1b8]/60 bg-gradient-to-b from-[#f9d56e] to-[#c98a12] text-3xl leading-none text-[#4a1204] shadow-[0_6px_18px_rgba(40,8,0,.45)] transition active:scale-95 disabled:cursor-default disabled:opacity-35"
          onClick={() => go(i + 1)}
          disabled={i === leaves.length - 1 || !!flip}
          aria-label="अगला पन्ना"
        >
          ›
        </button>
      </div>
    </div>
    <ChalisaPrint chalisa={chalisa} />
    </>
  );
}
