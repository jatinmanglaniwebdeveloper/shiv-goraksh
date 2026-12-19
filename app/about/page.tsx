import type { Metadata } from "next";
import Link from "next/link";
import Mandala from "../components/Mandala";
import JsonLd from "../components/JsonLd";
import { chalisas, MOOL_MANTRA } from "../data";
import { thakurnath } from "../data/chalisas/thakurnath";
import { SITE_NAME, SITE_NAME_EN, abs } from "../lib/site";

export const metadata: Metadata = {
  title: "श्री सोमनाथ धाम के बारे में – About Shri Somnath Dham, Agra",
  description:
    "श्री सोमनाथ धाम (Shri Somnath Dham), शाहगंज आगरा — मठाधीश पीर डा. शंकरनाथ योगी के सानिध्य में निःशुल्क चिकित्सा, नेत्र शिविर, रक्तदान शिविर एवं धार्मिक अनुष्ठान। पता, फोन और सेवाओं की जानकारी।",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", type: "website", title: "श्री सोमनाथ धाम के बारे में | Shri Somnath Dham Agra" },
};

const foil = "bg-gradient-to-b from-[#fff6c9] via-[#f6b93b] to-[#a8650a] bg-clip-text text-transparent";
const b = thakurnath.backCover;

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-dvh overflow-hidden px-5 pb-20 pt-5">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": abs("/about#page"),
              url: abs("/about"),
              name: `${SITE_NAME} के बारे में`,
              inLanguage: "hi-IN",
              isPartOf: { "@id": abs("/#website") },
              about: { "@id": abs("/#org") },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: abs("/") },
                { "@type": "ListItem", position: 2, name: "धाम के बारे में", item: abs("/about") },
              ],
            },
          ],
        }}
      />
      <Mandala className="pointer-events-none absolute left-1/2 top-[260px] -z-10 w-[1300px] max-w-none -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-[#fff1b8]/20" />

      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link href="/" className="rounded-full border border-gold/60 bg-black/30 px-4 py-1.5 text-sm text-[#ffe9a8] backdrop-blur transition hover:bg-black/45">
          ← मुख्य पृष्ठ
        </Link>
        <span className="rounded-full border border-gold/60 bg-black/30 px-5 py-1 font-head tracking-wide text-[#ffe9a8] backdrop-blur">{MOOL_MANTRA}</span>
      </nav>

      <article className="mx-auto mt-10 max-w-3xl text-[#fff3d6]">
        <header className="text-center">
          <p className={`${foil} font-head text-5xl leading-none`}>ॐ</p>
          <h1 className="mt-4 font-head text-[clamp(34px,9vw,60px)] font-normal leading-[1.15] text-[#fff6d8] [text-shadow:0_2px_14px_rgba(110,35,0,.75)]">
            {SITE_NAME}
          </h1>
          <p className="mt-2 font-verse text-lg text-[#ffe9a8]">{SITE_NAME_EN} · Shahganj, Agra</p>
        </header>

        <p className="mt-8 font-verse text-lg leading-[1.9]">
          श्री सोमनाथ धाम ({SITE_NAME_EN}) आगरा के शाहगंज में स्थित नाथ संप्रदाय का पवित्र धाम है। यहाँ मठाधीश {b.mathadhish.name} के सानिध्य में सभी धार्मिक अनुष्ठान एवं निःशुल्क सेवाएँ
          सम्पन्न होती हैं। इस वेबसाइट पर आप श्री गुरु ठाकुरनाथ चालीसा, गुरु गोरक्षनाथ चालीसा, राजा सोमनाथ जी की आरती, हनुमान चालीसा, दुर्गा चालीसा और अन्य आरतियाँ पुस्तक की तरह
          पन्ना-पन्ना पढ़ सकते हैं।
        </p>

        <h2 className="mt-10 font-head text-2xl text-[#ffe9a8] sm:text-3xl">{b.heading}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 font-verse text-lg leading-[1.7]">
          {b.services.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="mt-4 font-verse text-lg leading-[1.8]">{b.note}</p>

        <h2 className="mt-10 font-head text-2xl text-[#ffe9a8] sm:text-3xl">उपलब्ध चालीसा एवं आरती</h2>
        <ul className="mt-3 grid gap-2 font-verse text-lg sm:grid-cols-2">
          {chalisas.map((c) => (
            <li key={c.slug}>
              <Link href={`/chalisa/${c.slug}`} className="underline decoration-[#f6b93b]/60 underline-offset-4 hover:text-white">
                {c.title}
              </Link>
              <span className="block text-sm text-[#ffe9a8]/80">{c.titleEn}</span>
            </li>
          ))}
        </ul>

        <h2 id="contact" className="mt-10 scroll-mt-6 font-head text-2xl text-[#ffe9a8] sm:text-3xl">पता एवं संपर्क / Address</h2>
        <address className="mt-3 font-verse text-lg not-italic leading-[1.8]">
          {b.dham}
          <br />
          {b.address.join(" ")}
          <br />
          {b.phoneLabel}:{" "}
          <a href={`tel:+91${b.phone}`} className="underline underline-offset-4">
            {b.phone}
          </a>
        </address>

        <div className="mt-12 text-center">
          <Link href="/chalisa" className="inline-block rounded-full border border-[#f6b93b]/80 bg-black/25 px-8 py-3 font-head text-xl text-[#ffe9a8] backdrop-blur transition active:scale-95">
            चालीसा संग्रह देखें ›
          </Link>
        </div>
      </article>
    </main>
  );
}
