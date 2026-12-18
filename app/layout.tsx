import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
   title: "श्री सोमनाथ धाम",
  description: "श्री गुरु ठाकुरनाथ चालीसा — पुस्तक की तरह एक-एक पन्ना पढ़ें। मूल मंत्र: शिव गोरक्ष।",
};
export const viewport: Viewport = { themeColor: "#e8650a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Tiro+Devanagari+Hindi&family=Yatra+One&display=swap"
        />
      </head>
      <body className="min-h-dvh font-ui text-[#3b1203]">
        <div aria-hidden className="theme-bg" />
        {children}
      </body>
    </html>
  );
}
