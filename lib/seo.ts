export const siteUrl = "https://daegugoyangibunyang.vercel.app";

export const targetKeywords = ['대구고양이분양', '대구 고양이 분양', '대구 새끼 고양이', '대구 냥이 분양', '대구 고양이 전문 분양'] as const;

export const siteTitle = "대구고양이분양: 건강하고 사랑스러운 아기고양이 만남";

export const siteDescription =
  "대구고양이분양 전문, 믿을 수 있는 곳에서 건강한 고양이를 만나세요. 품종별 맞춤 상담부터 철저한 사후 관리까지, 행복한 반려생활을 시작하세요.";

export function getStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "대구고양이분양",
        description: siteDescription,
        inLanguage: "ko-KR",
        telephone: "0505-464-1004",
        knowsAbout: [...targetKeywords],
      },
    ],
  };
}
