import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ChalisaBook from "../../components/ChalisaBook";
import { chalisas, getChalisa } from "../../data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return chalisas.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getChalisa(slug);
  return { title: c ? `${c.title} पढ़ें` : "चालीसा" };
}

async function BookLoader({ params }: Props) {
  const { slug } = await params;
  const chalisa = getChalisa(slug);
  if (!chalisa) notFound();
  return <ChalisaBook chalisa={chalisa} />;
}

export default function ChalisaPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="grid min-h-dvh place-items-center font-head text-2xl text-[#ffe9a8]">॥ शिव गोरक्ष ॥</div>}>
      <BookLoader params={params} />
    </Suspense>
  );
}
