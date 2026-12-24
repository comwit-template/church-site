/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "한빛언덕교회",
  title: "한빛언덕교회 | 언덕 위 작은 교회",
  description: "이번 주 예배 시간과 말씀, 주보, 처음 오시는 길까지. 언덕 위 작은 교회에서 기다릴게요.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
