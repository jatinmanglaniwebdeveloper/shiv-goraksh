/* eslint-disable @next/next/no-img-element */
// Aage ka cover. Agar chalisa.front (taiyaar cover image) di gayi hai to wahi dikhti hai,
// warna cover yahin se design hota hai: invocation + title + Gorakshnath ji ki tasveer + mool mantra.
import Mandala from "./Mandala";
import { MOOL_MANTRA, type Chalisa } from "../data";

export default function ChalisaCover({ chalisa, imgClassName = "size-full object-cover" }: { chalisa: Chalisa; imgClassName?: string }) {
  if (chalisa.front) {
    return <img src={chalisa.front} alt={chalisa.title} draggable={false} className={imgClassName} />;
  }
  return (
    <div role="img" aria-label={chalisa.title} className="@container relative size-full overflow-hidden bg-[radial-gradient(circle_at_50%_32%,#b8350f,#5a1405_75%)]">
      <Mandala className="absolute left-1/2 top-1/2 w-[130cqw] max-w-none -translate-x-1/2 -translate-y-1/2 text-[#ffe08a]/15" />
      <div className="absolute inset-[3cqw] flex flex-col items-center border border-[#f6b93b] px-[6cqw] pb-[5cqw] pt-[6cqw] text-center outline outline-1 outline-offset-[.8cqw] outline-[#f6b93b]/40">
        <p className="font-head text-[4.6cqw] leading-[1.3] text-[#ffe9a8]">{chalisa.invocation.head}</p>
        <svg viewBox="0 0 120 12" className="my-[2.6cqw] h-[3.4cqw] w-[34cqw] shrink-0" aria-hidden>
          <path d="M0 6H46M74 6H120" stroke="#f6b93b" strokeWidth=".8" />
          <path d="M60 0L66 6L60 12L54 6Z" fill="#f6b93b" />
          <circle cx="48" cy="6" r="1.6" fill="#f6b93b" />
          <circle cx="72" cy="6" r="1.6" fill="#f6b93b" />
        </svg>
        <h2 className="font-head text-[9.4cqw] font-normal leading-[1.25] text-[#ffe36e] [text-shadow:0_.5cqw_1.2cqw_rgba(0,0,0,.5)] [text-wrap:balance]">{chalisa.title}</h2>
        <div className="relative my-[4cqw] min-h-0 w-full flex-1">
          <img
            src={chalisa.cover}
            alt=""
            draggable={false}
            className="absolute inset-0 m-auto max-h-full max-w-full rounded-[1cqw] border-[1.2cqw] border-[#fffaf0] shadow-[0_2cqw_5cqw_rgba(30,5,0,.55)] outline outline-1 outline-[#f6b93b]"
          />
        </div>
        <p className="font-head text-[7cqw] leading-none text-[#ffe36e]">{MOOL_MANTRA}</p>
      </div>
    </div>
  );
}
