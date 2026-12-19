import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ChalisaBook from "../../components/ChalisaBook";
import JsonLd from "../../components/JsonLd";
import { chalisas, getChalisa } from "../../data";
import { SITE_NAME, SITE_NAME_EN, abs } from "../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return chalisas.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getChalisa(slug);
  if (!c) return { title: "चालीसा" };
  const title = `${c.title} (${c.titleEn}) – पढ़ें`;
  const description = `${c.title} (${c.titleEn}) सम्पूर्ण पाठ हिंदी में ऑनलाइन पढ़ें — ${SITE_NAME} (${SITE_NAME_EN}), शाहगंज आगरा। शिव गोरक्ष।`;
  const images = [{ url: c.cover, alt: c.title }];
  return {
    title,
    description,
    keywords: [c.title, c.titleEn, `${c.titleEn} lyrics`, `${c.title} हिंदी लिरिक्स`, "श्री सोमनाथ धाम"],
    alternates: { canonical: `/chalisa/${c.slug}` },
    openGraph: { type: "article", url: `/chalisa/${c.slug}`, title, description, images, locale: "hi_IN" },
    twitter: { card: "summary_large_image", title, description, images: [c.cover] },
  };
}

async function BookLoader({ params }: Props) {
  const { slug } = await params;
  const chalisa = getChalisa(slug);
  if (!chalisa) notFound();
  const url = abs(`/chalisa/${chalisa.slug}`);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              "@id": `${url}#work`,
              name: `${chalisa.title} (${chalisa.titleEn})`,
              url,
              inLanguage: "hi-IN",
              image: abs(chalisa.cover),
              isPartOf: { "@id": abs("/#website") },
              publisher: { "@id": abs("/#org") },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: abs("/") },
                { "@type": "ListItem", position: 2, name: "चालीसा संग्रह", item: abs("/chalisa") },
                { "@type": "ListItem", position: 3, name: chalisa.title, item: url },
              ],
            },
          ],
        }}
      />
      <ChalisaBook chalisa={chalisa} />
    </>
  );
}

export default function ChalisaPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="grid min-h-dvh place-items-center font-head text-2xl text-[#ffe9a8]">॥ शिव गोरक्ष ॥</div>}>
      <BookLoader params={params} />
    </Suspense>
  );
}
