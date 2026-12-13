import Link from "next/link";

export default function ChalisaEntry() {
  return (
    <section className="mt-12 flex flex-col items-center px-5">
      <Link
        href="/chalisa"
        className="relative flex flex-col items-center overflow-hidden rounded-full border border-[#f6b93b]/80 bg-black/25 px-10 py-4 text-center shadow-[0_14px_40px_rgba(40,8,0,.4)] backdrop-blur transition active:scale-95"
      >
        <span className="font-head text-[clamp(20px,5.2vw,30px)] text-[#ffe9a8]">चालीसा संग्रह</span>
        <span className="mt-0.5 flex items-center gap-2 text-sm text-[#fff0c4]">चालीसा देखने के लिए छुएँ ›</span>
        <i className="absolute inset-y-0 -left-1/3 w-1/5 animate-shine bg-white/35 blur-md" />
      </Link>
    </section>
  );
}
