"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Mandala from "./Mandala";
import AudioToggle from "./AudioToggle";
import ChalisaPrint from "./ChalisaPrint";
import ChalisaCover from "./ChalisaCover";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  "@container relative size-full overflow-hidden rounded-[4px] [backface-visibility:hidden] shadow-[inset_0_0_40px_rgba(200,130,40,.18)]";
const paper = `${leafBase} bg-[#fff8e6] bg-[linear-gradient(90deg,rgba(90,40,5,.3),transparent_8%),radial-gradient(rgba(150,90,20,.08)_1px,transparent_1px)] bg-[length:100%_100%,6px_6px]`;
const cover = `${leafBase} bg-[radial-gradient(circle_at_50%_30%,#a8300d,#5a1405_75%)]`;
const innerBase =
  "absolute inset-[2.5cqw] flex flex-col items-center border border-[rgba(190,130,30,.65)] outline outline-1 outline-offset-[.8cqw] outline-[rgba(190,130,30,.35)] px-[3cqw] pt-[3cqw] text-center";

function Verse({ lines, small }: { lines: string[]; small?: boolean }) {
  return (
    <p className={`font-verse ${small ? "text-[4.3cqw]" : "text-[5.2cqw]"} leading-[1.55] text-[#7a1206]`}>
      {lines.map((l, i) => (
        <span key={`${i}-${l}`} className="block">
          {l}
        </span>
      ))}
    </p>
  );
}

function Head({ children }: { children: React.ReactNode }) {
  return <p className="mb-[1.5cqw] font-head text-[6.2cqw] leading-[1.3] text-[#c2185b]">{children}</p>;
}

// gulabi-magenta pill (kitaab ke "सतगुरू अनमोल वचन" jaisa label)
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <p className="my-[1.4cqw] rounded-[50%] bg-[#d81b84] px-[6cqw] py-[1.4cqw] font-head text-[5.4cqw] leading-[1.3] text-white shadow-[0_1cqw_2.4cqw_rgba(120,0,60,.35)]">{children}</p>
  );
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

function GoldRule() {
  return (
    <svg viewBox="0 0 120 12" className="my-[1.6cqw] h-[3cqw] w-[30cqw] shrink-0" aria-hidden>
      <path d="M0 6H46M74 6H120" stroke="#f6b93b" strokeWidth=".8" />
      <path d="M60 0L66 6L60 12L54 6Z" fill="#f6b93b" />
      <circle cx="48" cy="6" r="1.6" fill="#f6b93b" />
      <circle cx="72" cy="6" r="1.6" fill="#f6b93b" />
    </svg>
  );
}

// Peeche ka cover: seva/anushthan ki jaankari + Somnath Dham ka pata
function BackCover({ chalisa, onRestart, onDownload }: { chalisa: Chalisa; onRestart: () => void; onDownload: () => void }) {
  const b = chalisa.backCover;
  return (
    <div className={cover}>
      <Mandala className="absolute left-1/2 top-1/2 w-[125cqw] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold/[.13]" />
      <div className="absolute inset-[2.5cqw] flex flex-col items-center border border-gold px-[5cqw] pb-[3cqw] pt-[3.2cqw] text-center outline outline-1 outline-offset-[.8cqw] outline-gold/35">
        <Corners />
        <p className="font-head text-[6cqw] leading-[1.25] text-[#ffe08a]">{b.heading}</p>
        <GoldRule />
        <ul className="flex w-full flex-col gap-[1.5cqw] text-left font-verse text-[3.35cqw] leading-[1.42] text-[#fff1cf]">
          {b.services.map((t) => (
            <li key={t} className="flex gap-[2.4cqw]">
              <i aria-hidden className="mt-[1.7cqw] size-[1.3cqw] shrink-0 rotate-45 bg-gold" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <GoldRule />
        <p className="font-verse text-[3.1cqw] leading-[1.4] text-[#f0c87a]">{b.note}</p>
        <div className="mt-[1.6cqw] w-full rounded-[2cqw] border border-gold/70 bg-black/25 px-[3cqw] py-[1.6cqw]">
          <p className="font-verse text-[3cqw] text-[#f0c87a]">{b.mathadhish.label}</p>
          <p className="font-head text-[5.6cqw] leading-[1.3] text-[#ffe08a]">{b.mathadhish.name}</p>
        </div>
        <p className="mt-[2.4cqw] font-head text-[6.4cqw] leading-[1.2] text-[#fff3cc]">{b.dham}</p>
        <p className="mt-[.8cqw] font-verse text-[3.1cqw] leading-[1.4] text-[#f0c87a]">
          {b.address.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <a
          href={`tel:+91${b.phone}`}
          className="mt-[1.4cqw] rounded-full bg-gold px-[5cqw] py-[1cqw] font-head text-[4.2cqw] tracking-wide text-maroon"
        >
          {b.phoneLabel}: {b.phone}
        </a>
        <div className="mt-auto flex items-center gap-[2.5cqw] pt-[2cqw]">
          <button onClick={onRestart} className="cursor-pointer rounded-full border border-gold px-[4cqw] py-[1cqw] text-[3.1cqw] font-bold text-[#ffe9a8]">
            फिर से पढ़ें
          </button>
          <button onClick={onDownload} className="cursor-pointer rounded-full border border-gold/60 px-[4cqw] py-[1cqw] text-[3.1cqw] text-[#ffe9a8]">
            ⬇ PDF
          </button>
        </div>
      </div>
    </div>
  );
}

const LeafView = memo(function LeafView({ leaf, chalisa, onRestart, onDownload }: { leaf: Leaf; chalisa: Chalisa; onRestart: () => void; onDownload: () => void }) {
  const { invocation } = chalisa;
  if (leaf.kind === "cover") {
    return (
      <div className={cover}>
        <ChalisaCover chalisa={chalisa} />
      </div>
    );
  }
  if (leaf.kind === "end") {
    return <BackCover chalisa={chalisa} onRestart={onRestart} onDownload={onDownload} />;
  }
  if (leaf.kind === "invoke") {
    return (
      <div className={paper}>
        <div className={`${innerBase} pb-[2cqw]`}>
          <Corners />
          <Head>{invocation.head}</Head>
          <Frame src={invocation.img} alt={chalisa.title} />
          <Verse lines={invocation.verse} />
        </div>
      </div>
    );
  }
  const p = leaf.page;
  // sirf text wala panna (tasveer nahi): doha + chaupai, barabar doori par
  if (p.couplets || p.paras) {
    const prose = !!p.paras;
    return (
      <div className={paper}>
        <div className={`${innerBase} pb-[6cqw]`}>
          <Corners />
          {p.title && (prose ? <Pill>{p.title}</Pill> : <Head>{p.title}</Head>)}
          {p.quote && (
            <p className="mb-[2.4cqw] w-full font-verse text-[4.8cqw] font-bold leading-[1.5] text-[#1d6fb8]">
              {p.quote.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </p>
          )}
          {p.lead && <p className="mb-[1cqw] font-head text-[4.6cqw] leading-none text-[#1d6fb8]">{p.lead}</p>}
          {p.intro && (
            <>
              {p.introLabel && <p className="font-head text-[4.6cqw] leading-none text-[#c2185b]">{p.introLabel}</p>}
              <Verse lines={p.intro} small />
              <GoldRule />
            </>
          )}
          {p.paras && (
            <div className={`w-full ${p.couplets ? "" : "flex min-h-0 flex-1 flex-col justify-start"}`}>
              {p.paras.map((t) => (
                <p key={t.slice(0, 24)} className="font-verse text-[4.8cqw] leading-[1.55] text-[#2a1405] [text-align:justify] [text-align-last:left]">
                  {t}
                </p>
              ))}
            </div>
          )}
          {p.couplets && (
            <div className="flex min-h-0 w-full flex-1 flex-col justify-evenly">
              {p.couplets.map((c, ci) => (
                <Verse key={`${ci}-${c[0]}`} lines={c} small={p.compact} />
              ))}
            </div>
          )}
          {p.outro && (
            <>
              {!p.paras && <GoldRule />}
              {p.outroLabel && (prose ? <Pill>{p.outroLabel}</Pill> : <p className="font-head text-[4.6cqw] leading-none text-[#c2185b]">{p.outroLabel}</p>)}
              <Verse lines={p.outro} small />
            </>
          )}
          {p.sign && (
            <p className="mt-[2cqw] w-full pr-[2cqw] text-left font-head text-[4.2cqw] leading-[1.45] text-[#1d6fb8]">
              {p.sign.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </p>
          )}
          <span className="absolute inset-x-0 bottom-[.8cqw] text-[3.4cqw] text-[#9a5a1a]">{p.n}</span>
        </div>
      </div>
    );
  }
  return (
    <div className={paper}>
      <div className={`${innerBase} pb-[5cqw]`}>
        <Corners />
        {p.title && <Head>{p.title}</Head>}
        {p.top && <Verse lines={p.top} />}
        {p.img && <Frame src={p.img} alt={p.caption ?? `पृष्ठ ${p.n}`} />}
        {p.caption && <p className="mb-[1.5cqw] font-verse text-[3.4cqw] text-[#8a4a12]">{p.caption}</p>}
        {p.bottomLabel && <p className="font-head text-[5cqw] text-[#c2185b]">{p.bottomLabel}</p>}
        {p.bottom && <Verse lines={p.bottom} />}
        <span className="absolute inset-x-0 bottom-[.8cqw] text-[3.4cqw] text-[#9a5a1a]">{p.n}</span>
      </div>
    </div>
  );
});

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
  // Back cover sirf aakhri panne par dikhta hai; stable function taaki memo(LeafView) kaam kare
  const restart = useCallback(() => setFlip((f) => f ?? { from: leaves.length - 1, to: 0 }), [leaves]);
  const done = () => {
    if (flip) {
      setI(flip.to);
      setFlip(null);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || (e.key === " " && !(e.target instanceof HTMLButtonElement))) go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i]);

  useEffect(() => {
    [i - 1, i + 1, i + 2].forEach((k) => {
      const l = leaves[k];
      if (l && l.kind === "page" && l.page.img) new Image().src = l.page.img;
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
        <Link href="/chalisa" scroll={false} onClick={() => { try { sessionStorage.setItem("lastChalisa", chalisa.slug); } catch {} }} className="rounded-full border border-gold/60 bg-black/30 px-4 py-1.5 text-sm text-[#ffe9a8] backdrop-blur transition hover:bg-black/45">
          ← सभी चालीसा
        </Link>
        <div className="flex items-center gap-2">
          {chalisa.audio && <AudioToggle src={chalisa.audio} label={chalisa.audioLabel} />}
          <button
            onClick={downloadPdf}
            aria-label="प्रिंट करें या PDF डाउनलोड करें"
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-b from-[#f9d56e] to-[#c98a12] px-4 py-1.5 text-sm font-bold text-[#4a1204] shadow-[0_6px_18px_rgba(40,8,0,.4)] transition hover:brightness-110 active:scale-95"
          >
            <span aria-hidden>⬇</span> PDF
          </button>
          <span className={`${chalisa.audio ? "hidden sm:inline" : ""} rounded-full border border-gold/60 bg-black/30 px-5 py-1 font-head tracking-wide text-[#ffe9a8] shadow-[0_0_24px_rgba(246,185,59,.35)] backdrop-blur`}>{MOOL_MANTRA}</span>
        </div>
      </div>

      <div
        className="relative touch-pan-y rounded-[3px_9px_9px_3px] bg-[linear-gradient(135deg,#b3122a,#8f0b1d_60%,#6e0714)] py-[5px] pl-[20px] pr-[5px] shadow-[0_28px_50px_rgba(30,5,0,.6),8px_6px_14px_rgba(30,5,0,.35),inset_0_1px_0_rgba(255,170,170,.45),inset_-1px_0_0_rgba(255,150,150,.3),inset_0_-2px_3px_rgba(0,0,0,.4)]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (dx < -50) go(i + 1);
          if (dx > 50) go(i - 1);
        }}
      >
        {/* jild ki spine (asli kitaab jaisi) */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 flex w-[20px] items-center justify-center rounded-[3px_0_0_3px] bg-[linear-gradient(90deg,#4a050e,#7d0a1a_35%,#9c1126_70%,#5e0712)] shadow-[inset_1px_0_0_rgba(255,160,160,.35),inset_-2px_0_3px_rgba(0,0,0,.45)]">
          <span className="font-head text-[9px] leading-none tracking-wide text-[#ffe36e] [text-shadow:0_1px_1px_rgba(0,0,0,.6)] [writing-mode:vertical-rl]">
            {chalisa.title}
          </span>
          <i className="absolute inset-y-0 right-[2px] w-px bg-black/40 shadow-[1px_0_0_rgba(255,150,150,.3)]" />
        </div>
        <div className="relative aspect-[5/7] w-[min(84vw,calc(min(74dvh,680px)*5/7))] [perspective:2000px]">
          <div className="absolute inset-0">
            <LeafView leaf={leaves[baseIdx]} chalisa={chalisa} onRestart={restart} onDownload={downloadPdf} />
          </div>
          {topIdx !== null && (
            <div className={`absolute inset-0 z-[3] origin-left motion-reduce:[animation-duration:.01s] ${forward ? "animate-flip-out" : "animate-flip-in"}`} onAnimationEnd={done}>
              <LeafView leaf={leaves[topIdx]} chalisa={chalisa} onRestart={restart} onDownload={downloadPdf} />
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