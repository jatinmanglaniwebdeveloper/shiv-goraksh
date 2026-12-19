import type { Metadata, Viewport } from "next";
import "./globals.css";
import JsonLd from "./components/JsonLd";
import { ADDRESS, KEYWORDS, PHONE, SITE_DESC, SITE_NAME, SITE_NAME_EN, SITE_TITLE, SITE_URL, abs } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME} – ${SITE_NAME_EN}` },
  description: SITE_DESC,
  keywords: KEYWORDS,
  applicationName: SITE_NAME_EN,
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${SITE_NAME} – ${SITE_NAME_EN}`,
    title: SITE_TITLE,
    description: SITE_DESC,
    locale: "hi_IN",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESC },
  // Google Search Console se milne wala code .env me NEXT_PUBLIC_GSC_VERIFICATION me daalein
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  formatDetection: { telephone: true, address: true },
};

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": abs("/#website"),
      url: abs("/"),
      name: `${SITE_NAME} (${SITE_NAME_EN})`,
      alternateName: [SITE_NAME_EN, "Shree Somnath Dham", "Somnath Dham Agra", "सोमनाथ धाम आगरा"],
      inLanguage: "hi-IN",
      publisher: { "@id": abs("/#org") },
    },
    {
      "@type": ["HinduTemple", "Organization"],
      "@id": abs("/#org"),
      name: `${SITE_NAME} (${SITE_NAME_EN})`,
      alternateName: [SITE_NAME_EN, "Shree Somnath Dham", "Somnath Dham Agra"],
      url: abs("/"),
      description: SITE_DESC,
      telephone: PHONE,
      address: { "@type": "PostalAddress", ...ADDRESS },
      areaServed: "Agra, Uttar Pradesh, India",
      employee: { "@type": "Person", name: "पीर डा. शंकरनाथ योगी", jobTitle: "मठाधीश" },
    },
  ],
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
        <JsonLd data={orgLd} />
        <div aria-hidden className="theme-bg" />
        {children}
      </body>
    </html>
  );
}
