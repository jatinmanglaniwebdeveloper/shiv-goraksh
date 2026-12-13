/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Mandala from "./Mandala";
import type { Chalisa } from "../data";

const foil = "bg-gradient-to-b from-[#fff6c9] via-[#f6b93b] to-[#a8650a] bg-clip-text text-transparent";

export default function ChalisaCard({ chalisa }: { chalisa: Chalisa }) {
  return (
    <Link href={`/chalisa/${chalisa.slug}`} aria-label={`${chalisa.title} पढ़ें`} className="lib-card group outline-none">
      <div className="lib-stage">
        <div className="lib-book">
          <div className="relative grid h-full place-items-center overflow-hidden rounded-[3px_9px_9px_3px] border border-[#f6b93b]/80 text-center">
            <Mandala className="absolute inset-0 m-auto w-[140%] max-w-none text-[#f6b93b]/25" />
            <div className="relative px-3">
              <p className={`${foil} mb-2 font-head text-3xl leading-none`}>ॐ</p>
              <img
                src={chalisa.cover}
                alt={chalisa.title}
                className="mx-auto mb-4 w-[64%] rounded border-2 border-[#f6b93b]/80 shadow-[0_10px_22px_rgba(0,0,0,.5)]"
              />
              <h2 className={`${foil} font-head text-xl font-normal leading-snug`}>{chalisa.title}</h2>
              <p className="mt-1 text-[11px] tracking-wide text-[#f0c87a]">{chalisa.titleEn}</p>
            </div>
          </div>
          <i className="absolute inset-y-0 left-0 w-[7%] rounded-l-[6px] bg-gradient-to-r from-black/45 to-transparent" />
        </div>
      </div>
      <div className="lib-ground" />

      <div className="mt-5 text-center">
        <p className="font-head text-lg text-[#fff3cc]">{chalisa.title}</p>
        <p className="mt-0.5 text-xs text-[#ffe9a8]/90">{chalisa.pages.length} पन्ने · चित्र सहित</p>
        <span className="lib-cta mt-3 inline-block rounded-full border border-[#f6b93b]/80 bg-black/25 px-6 py-1.5 text-sm font-semibold text-[#ffe9a8] backdrop-blur">
          पढ़ें ›
        </span>
      </div>
    </Link>
  );
}
