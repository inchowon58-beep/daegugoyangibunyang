import type { Metadata } from "next";
import {
  getStructuredData,
  siteUrl,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://daegu.dmcmusic.co.kr"),
  title: "대구고양이분양: 건강하고 사랑스러운 아기고양이 만남",
  description: "대구고양이분양 전문, 믿을 수 있는 곳에서 건강한 고양이를 만나세요. 품종별 맞춤 상담부터 철저한 사후 관리까지, 행복한 반려생활을 시작하세요.",
  keywords: ["https://daegu.dmcmusic.co.kr/"],
  authors: [{ name: "https://daegu.dmcmusic.co.kr/" }],
  creator: "https://daegu.dmcmusic.co.kr/",
  publisher: "https://daegu.dmcmusic.co.kr/",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://daegu.dmcmusic.co.kr",
    siteName: "https://daegu.dmcmusic.co.kr/",
    title: "대구고양이분양: 건강하고 사랑스러운 아기고양이 만남",
    description: "대구고양이분양 전문, 믿을 수 있는 곳에서 건강한 고양이를 만나세요. 품종별 맞춤 상담부터 철저한 사후 관리까지, 행복한 반려생활을 시작하세요.",
    images: [{ url: "/images/landing-01.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "대구고양이분양: 건강하고 사랑스러운 아기고양이 만남",
    description: "대구고양이분양 전문, 믿을 수 있는 곳에서 건강한 고양이를 만나세요. 품종별 맞춤 상담부터 철저한 사후 관리까지, 행복한 반려생활을 시작하세요.",
    images: ["/images/landing-01.jpg"],
  },
  alternates: {
    canonical: "https://daegu.dmcmusic.co.kr",
  },
  category: "https://daegu.dmcmusic.co.kr/",
  verification: {
    other: {
      "naver-site-verification": "cb514b184cf3043ebb4217c9a7f5de46974ebea9",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = getStructuredData();

  return (
    <html lang="ko">
      <head>
        <meta name="naver-site-verification" content="cb514b184cf3043ebb4217c9a7f5de46974ebea9" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-sans pb-safe-floating lg:pb-0">{children}</body>
    </html>
  );
}
