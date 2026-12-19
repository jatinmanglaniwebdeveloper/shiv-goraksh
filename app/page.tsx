import EntryButtons from "./components/EntryButtons";
import Mandala from "./components/Mandala";
import { MOOL_MANTRA } from "./data";

const foil = "bg-gradient-to-b from-[#fff6c9] via-[#f6b93b] to-[#a8650a] bg-clip-text text-transparent";

export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden pb-6">
      <Mandala className="pointer-events-none absolute left-1/2 top-[300px] -z-10 w-[1200px] max-w-none -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-[#fff1b8]/25" />

      <section className="px-5 pt-14 text-center">
        <p className={`${foil} font-head text-5xl leading-none`}>ॐ</p>
        <p className="mt-3 font-head text-[clamp(17px,4vw,24px)] text-[#fff3cc]">ॐ श्री गुरु गोरक्षनाथाय नमः</p>

        <h1 className={`${foil} mt-10 font-head text-[clamp(72px,22vw,190px)] font-normal leading-[1.05] drop-shadow-[0_6px_30px_rgba(120,40,0,.55)]`}>
          <span className="sr-only">श्री सोमनाथ धाम (Shri Somnath Dham) आगरा — </span>
          {MOOL_MANTRA}
        </h1>
        <div className="mx-auto mt-2 flex w-fit items-center gap-3 text-[#ffe9a8]">
          <i className="h-px w-20 bg-gradient-to-r from-transparent to-[#ffe9a8]" />
          <span className="font-verse text-lg">मूल मंत्र</span>
          <i className="h-px w-20 bg-gradient-to-l from-transparent to-[#ffe9a8]" />
        </div>
        <p className="mx-auto mt-6 max-w-[34ch] font-verse text-[clamp(18px,4.4vw,24px)] leading-[1.9] text-[#fff3d6]">
          गोरक्ष कहे सुख उपजे, गोरक्ष कहे दुःख जाये।
          <br />
          शिव गोरक्ष रटते रहो, जन्म मरण मिट जाये।
        </p>
      </section>

      <EntryButtons />


      <footer className="mt-auto px-5 pt-14 text-center">
        <div aria-hidden className="mx-auto flex w-fit items-center gap-3 text-[#ffe9a8]">
          <i className="h-px w-16 bg-gradient-to-r from-transparent to-[#ffe9a8]/80" />
          <span className="text-sm">❖</span>
          <i className="h-px w-16 bg-gradient-to-l from-transparent to-[#ffe9a8]/80" />
        </div>
        <p className="mt-3 font-head text-lg tracking-wide text-[#fff3cc]">Powered by Shri Somnath Dham</p>
        <p className="mt-1 text-sm text-[#ffe9a8]/85">Developed by Jatin Manglani</p>
      </footer>
    </main>
  );
}
