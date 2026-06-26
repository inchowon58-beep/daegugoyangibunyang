import type { Metadata } from "next";
import {
  getStructuredData,
  siteUrl,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://daegugoyangibunyang.vercel.app"),
  title: "대구고양이분양: 건강하고 사랑스러운 아기고양이 만남",
  description: "대구고양이분양 전문, 믿을 수 있는 곳에서 건강한 고양이를 만나세요. 품종별 맞춤 상담부터 철저한 사후 관리까지, 행복한 반려생활을 시작하세요.",
  keywords: ["대구고양이분양", "대구 고양이 분양", "대구 새끼 고양이", "대구 냥이 분양", "대구 고양이 전문 분양"],
  authors: [{ name: "대구고양이분양" }],
  creator: "대구고양이분양",
  publisher: "대구고양이분양",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://daegugoyangibunyang.vercel.app",
    siteName: "대구고양이분양",
    title: "대구고양이분양: 건강하고 사랑스러운 아기고양이 만남",
    description: "대구고양이분양 전문, 믿을 수 있는 곳에서 건강한 고양이를 만나세요. 품종별 맞춤 상담부터 철저한 사후 관리까지, 행복한 반려생활을 시작하세요.",
    images: [{ url: "/https://daegugoyangibunyang.vercel.app/images/landing/daegugoyangibunyang/\uba54\uc778\ucfe4\ubd84\uc591KakaoTalk_20260509_154040995_04.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "대구고양이분양: 건강하고 사랑스러운 아기고양이 만남",
    description: "대구고양이분양 전문, 믿을 수 있는 곳에서 건강한 고양이를 만나세요. 품종별 맞춤 상담부터 철저한 사후 관리까지, 행복한 반려생활을 시작하세요.",
    images: ["/https://daegugoyangibunyang.vercel.app/images/landing/daegugoyangibunyang/\uba54\uc778\ucfe4\ubd84\uc591KakaoTalk_20260509_154040995_04.jpg"],
  },
  alternates: {
    canonical: "https://daegugoyangibunyang.vercel.app",
  },
  category: "대구고양이분양",
  verification: {
    other: {
      "naver-site-verification": "PENDING",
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
        <meta name="naver-site-verification" content="PENDING" />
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
