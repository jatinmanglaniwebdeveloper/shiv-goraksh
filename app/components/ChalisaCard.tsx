"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Chalisa } from "../data";
import ChalisaCover from "./ChalisaCover";

// 3D hardcover kitaab — poora Tailwind v4 se. Size badalna ho to --w (chaudai) aur --d (moti) badlein.
const face = "absolute";
const cover = "rounded-[3px_9px_9px_3px]";

export default function ChalisaCard({ chalisa }: { chalisa: Chalisa }) {
  return (
    <Link
      id={`card-${chalisa.slug}`}
      href={`/chalisa/${chalisa.slug}`}
      onClick={() => {
        try { sessionStorage.setItem("lastChalisa", chalisa.slug); } catch {}
      }}
      aria-label={`${chalisa.title} पढ़ें`}
      className="group mx-auto block w-(--w) outline-none [--d:calc(var(--w)*0.11)] [--w:min(78vw,250px)]"
    >
      {/* stage */}
      <div className="relative py-1.5 perspective-[1500px]">
        {/* peeche halka laal-sunehri glow */}
        <div className="pointer-events-none absolute -inset-x-[22%] -top-[12%] -bottom-[6%] bg-[radial-gradient(closest-side,rgba(255,190,90,.5),rgba(255,120,30,.15)_60%,transparent)] blur-md transition duration-700 group-hover:scale-110 group-focus-visible:scale-110" />

        <div className="relative animate-float motion-reduce:animate-none">
          <div className="relative aspect-5/7 w-(--w) [transform-style:preserve-3d] [transform:rotateY(20deg)_rotateX(2deg)] transition-transform duration-700 ease-out group-hover:[transform:rotateY(6deg)_translateY(-8px)_scale(1.04)] group-focus-visible:[transform:rotateY(6deg)_translateY(-8px)_scale(1.04)]">
            {/* peeche ka cover */}
            <div className={`${face} ${cover} inset-0 bg-[#3c0d03] [transform:translateZ(calc(var(--d)/-2))]`} />

            {/* daayin taraf pannon ki dhaariyan */}
            <div className={`${face} top-[1.2%] left-0 h-[97.6%] w-(--d) rounded-r-[2px] bg-[linear-gradient(90deg,rgba(0,0,0,.28),transparent_25%,transparent_75%,rgba(0,0,0,.18)),repeating-linear-gradient(90deg,#fbf1d7_0_2px,#dcc690_2px_3px)] [transform:translateX(calc(var(--w)_-_var(--d)/2))_rotateY(90deg)]`} />

            {/* spine */}
            <div className={`${face} top-0 left-0 grid h-full w-(--d) place-items-center rounded-l-[3px] bg-linear-to-r from-[#4a0a02] via-[#a3170a] to-[#5e0d04] [transform:translateX(calc(var(--d)/-2))_rotateY(-90deg)]`}>
              <i className="absolute inset-x-0 top-[6%] h-1.5 border-y border-[#f6b93b]/90" />
              <i className="absolute inset-x-0 bottom-[6%] h-1.5 border-y border-[#f6b93b]/90" />
              <b className="font-head font-normal tracking-wide whitespace-nowrap text-[#ffe9a8] [font-size:calc(var(--d)*0.36)] [text-shadow:0_1px_2px_rgba(0,0,0,.6)] [writing-mode:vertical-rl]">
                {chalisa.title}
              </b>
            </div>

            {/* aage ka cover */}
            <div className={`${face} ${cover} inset-0 overflow-hidden bg-[#a3170a] shadow-[inset_0_0_0_1px_rgba(246,185,59,.6),inset_0_0_0_4px_rgba(60,0,0,.3)] [transform:translateZ(calc(var(--d)/2))]`}>
              <ChalisaCover chalisa={chalisa} />
              {/* jod (hinge) ka halka groove — sirf gehra, safed nahi */}
              <i className="absolute inset-y-0 left-0 w-[8%] bg-[linear-gradient(90deg,rgba(40,0,0,.55),rgba(40,0,0,.15)_45%,transparent)]" />
              {/* kinaaron ki gehrai (dhundhla safed overlay hata diya) */}
              <i className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,rgba(255,255,255,.08),transparent_28%,transparent_72%,rgba(50,0,0,.25))]" />
            </div>

            {/* hover par chamak ka sweep */}
            <div className={`${face} ${cover} pointer-events-none inset-0 overflow-hidden [transform:translateZ(calc(var(--d)/2+0.5px))]`}>
              <i className="absolute -top-[10%] -bottom-[10%] -left-3/5 w-2/5 -skew-x-14 bg-linear-to-r from-transparent via-white/35 to-transparent transition-[left] duration-1000 group-hover:left-[140%] group-focus-visible:left-[140%]" />
            </div>
          </div>
        </div>
      </div>

      {/* zameen par parchhai */}
      <div className="mx-[6%] mt-[18px] h-[22px] animate-ground rounded-full bg-[radial-gradient(closest-side,rgba(40,8,0,.6),transparent)] transition duration-700 group-hover:scale-[.82] group-hover:opacity-65 motion-reduce:animate-none" />

      <div className="mt-5 text-center">
        <p className="font-head text-lg text-[#fff3cc]">{chalisa.title}</p>
        <p className="mt-0.5 text-xs text-[#ffe9a8]/90">{chalisa.pages.length} पन्ने{chalisa.pages.some((p) => p.img) ? " · चित्र सहित" : ""}</p>
        <span className="mt-3 inline-block rounded-full border border-[#f6b93b]/80 bg-black/25 px-6 py-1.5 text-sm font-semibold text-[#ffe9a8] backdrop-blur transition duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#f6b93b] group-hover:text-[#4a1204]">
          पढ़ें ›
        </span>
      </div>
    </Link>
  );
}
