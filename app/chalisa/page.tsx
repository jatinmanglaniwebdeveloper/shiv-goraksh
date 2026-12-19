import type { Metadata } from "next";
import Link from "next/link";
import ChalisaCard from "../components/ChalisaCard";
import ScrollRestore from "../components/ScrollRestore";
import Mandala from "../components/Mandala";
import { chalisas, MOOL_MANTRA } from "../data";

export const metadata: Metadata = {
  title: "चालीसा एवं आरती संग्रह – Chalisa Sangrah",
  description:
    "श्री सोमनाथ धाम आगरा का चालीसा संग्रह: श्री गुरु ठाकुरनाथ चालीसा, गोरक्षनाथ चालीसा, हनुमान चालीसा, दुर्गा चालीसा, विन्ध्येश्वरी चालीसा, राजा सोमनाथ आरती एवं हिंगलाज माता आरती ऑनलाइन पढ़ें।",
  alternates: { canonical: "/chalisa" },
  openGraph: { url: "/chalisa", type: "website", title: "चालीसा एवं आरती संग्रह | श्री सोमनाथ धाम" },
};

const foil = "bg-gradient-to-b from-[#fff6c9] via-[#f6b93b] to-[#a8650a] bg-clip-text text-transparent";

export default function ChalisaListPage() {
  return (
    <main className="relative isolate min-h-dvh overflow-hidden px-5 pb-20 pt-5">
      <ScrollRestore />
      <Mandala className="pointer-events-none absolute left-1/2 top-[260px] -z-10 w-[1300px] max-w-none -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-[#fff1b8]/20" />

      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link href="/" className="rounded-full border border-gold/60 bg-black/30 px-4 py-1.5 text-sm text-[#ffe9a8] backdrop-blur transition hover:bg-black/45">
          ← मुख्य पृष्ठ
        </Link>
        <span className="rounded-full border border-gold/60 bg-black/30 px-5 py-1 font-head tracking-wide text-[#ffe9a8] backdrop-blur">{MOOL_MANTRA}</span>
      </nav>

      <header className="mt-12 text-center">
        <p className={`${foil} font-head text-5xl leading-none`}>ॐ</p>
        <h1 className={`${foil} lib-title mt-4 font-head font-normal drop-shadow-[0_6px_30px_rgba(120,40,0,.55)]`}>चालीसा संग्रह</h1>
        <div className="mx-auto mt-3 flex w-fit items-center gap-3 text-[#ffe9a8]">
          <i className="h-px w-16 bg-gradient-to-r from-transparent to-[#ffe9a8]" />
          <span className="text-lg">❖</span>
          <i className="h-px w-16 bg-gradient-to-l from-transparent to-[#ffe9a8]" />
        </div>
        <p className="mt-4 font-verse text-lg text-[#fff3d6]">अपनी पसंद की चालीसा चुनें और पन्ना-पन्ना पढ़ें</p>
      </header>

      <section className="lib-grid mx-auto mt-14 max-w-5xl">
        {chalisas.map((c) => (
          <ChalisaCard key={c.slug} chalisa={c} />
        ))}

      </section>
    </main>
  );
}
