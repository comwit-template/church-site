import { z } from "zod";

/**
 * 화면, 관리자 입력, DB 저장, 견본이 함께 쓰는 내용의 모양과 입력 한도.
 * 새 칸은 여기에 먼저 더하고 관리자 입력 화면과 견본(`src/lib/sample-church`)을 함께 고친다.
 */
const text = (max: number, name: string) =>
  z.string().trim().min(1, `${name}을(를) 입력해 주세요.`).max(max, `${name}은(는) ${max}자까지 쓸 수 있어요.`);
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "날짜를 골라 주세요.");
const link = z
  .string()
  .trim()
  .max(500)
  .refine((value) => !value || /^https:\/\//.test(value), "https:// 로 시작하는 주소를 넣어 주세요.");

export const imageSchema = z.object({
  url: z.string().min(1).max(500),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).optional(),
});

export const SERMON_SERVICES = ["주일예배", "수요예배", "특별예배"] as const;
export const sermonSchema = z.object({
  title: text(60, "제목"),
  /** 책·장·절만 적는다. 본문은 옮기지 않는다. */
  scripture: text(40, "성경"),
  preacher: text(20, "설교자"),
  service: z.enum(SERMON_SERVICES),
  preachedOn: day,
  youtubeUrl: link.refine((value) => !value || youtubeId(value) !== null, "유튜브 영상 주소를 넣어 주세요."),
  image: imageSchema,
  summary: optional(400),
});

export const bulletinSchema = z
  .object({
    title: text(60, "제목"),
    issuedOn: day,
    pages: z.array(imageSchema).max(8, "주보 사진은 8장까지 넣을 수 있어요."),
    file: z.object({ url: z.string().min(1).max(500), name: z.string().min(1).max(120) }).nullable(),
  })
  .refine((value) => value.pages.length > 0 || value.file !== null, "주보 사진이나 PDF를 넣어 주세요.");

export const NEWS_CATEGORIES = ["소식", "모임", "모집"] as const;
export const newsSchema = z.object({
  title: text(60, "제목"),
  category: z.enum(NEWS_CATEGORIES),
  body: text(5000, "내용"),
  image: imageSchema.nullable(),
  postedOn: day,
  pinned: z.boolean(),
});

export const albumSchema = z.object({
  title: text(40, "제목"),
  takenOn: day,
  photos: z.array(imageSchema).min(1, "사진을 넣어 주세요.").max(40, "한 앨범에 40장까지 넣을 수 있어요."),
});

export const SERVICE_GROUPS = ["주일", "주중"] as const;
export const DAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;
export const churchSchema = z.object({
  name: text(30, "교회 이름"),
  welcome: z.object({ title: text(60, "환영 문구"), image: imageSchema, mobileImage: imageSchema }),
  pastor: z.object({ name: optional(20), message: optional(300), image: imageSchema.nullable() }),
  services: z
    .array(
      z.object({
        name: text(30, "예배 이름"),
        group: z.enum(SERVICE_GROUPS),
        days: z.array(z.number().int().min(0).max(6)).min(1, "요일을 골라 주세요."),
        time: z.string().regex(/^\d{2}:\d{2}$/, "시간을 골라 주세요."),
        place: text(30, "장소"),
        visitArrival: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "도착 시간을 확인해 주세요.").optional(),
      }),
    )
    .min(1)
    .max(20)
    .refine((rows) => rows.filter((row) => row.visitArrival).length <= 1, "처음 오시는 분께 권할 예배는 하나만 골라 주세요.")
    .refine((rows) => rows.every((row) => !row.visitArrival || row.visitArrival <= row.time), "도착 시간은 예배 시작보다 늦을 수 없습니다."),
  worship: z.object({
    image: imageSchema,
    /** 실시간 예배를 보는 유튜브 주소. 비우면 버튼이 보이지 않는다. */
    liveUrl: link,
    /** 예배 순서. 왼쪽 이름과 오른쪽 맡은 사람. */
    order: z.array(z.object({ name: text(30, "순서"), note: optional(30) })).max(20),
  }),
  visit: z.object({
    image: imageSchema,
    /** 처음 오는 날 먼저 알아야 할 것. 몇 시까지, 어디로, 끝나면 무엇을. */
    firstDay: z.array(z.object({ title: text(20, "제목"), text: text(60, "내용") })).max(6),
    guides: z.array(z.object({ title: text(40, "제목"), text: text(200, "내용") })).max(12),
  }),
  departments: z
    .array(
      z.object({
        name: text(20, "부서 이름"),
        ages: text(30, "나이"),
        time: text(40, "모이는 시간"),
        place: text(30, "장소"),
        visitArrival: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "도착 시간을 확인해 주세요.").optional(),
        text: text(160, "소개"),
        image: imageSchema,
      }),
    )
    .max(12),
  location: z.object({
    address: text(100, "주소"),
    map: imageSchema,
    mapUrl: link,
    guides: z.array(z.object({ title: text(20, "제목"), text: text(200, "내용") })).max(8),
  }),
  offering: z.object({
    bank: text(20, "은행"),
    account: text(40, "계좌번호"),
    holder: text(30, "예금주"),
    note: optional(200),
  }),
  contact: z.object({
    phone: text(30, "전화"),
    hours: optional(60),
    email: optional(80),
    registration: optional(40),
  }),
});

/** 새가족 등록. 꼭 필요한 것만 받는다. 종교는 민감정보라 동의를 따로 받는다. */
export const COMPANY = ["혼자 가요", "가족과 가요", "아이와 가요"] as const;
const consents = {
  privacyConsent: z.literal(true, "개인정보 수집·이용에 동의해 주세요."),
  sensitiveConsent: z.literal(true, "민감정보 처리에 동의해 주세요."),
};
export const newcomerSchema = z.object({
  name: z.string().trim().min(1, "이름을 입력해 주세요.").max(30, "이름은 30자까지 입력할 수 있습니다."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+][0-9 -]{7,18}$/, "연락받으실 전화번호를 확인해 주세요."),
  company: z.enum(COMPANY),
  message: optional(500),
  ...consents,
});

export const PRAYER_SCOPES = ["목회자만", "중보기도팀까지"] as const;
export const prayerSchema = z.object({
  name: optional(30),
  content: z.string().trim().min(1, "기도 제목을 입력해 주세요.").max(1000, "기도 제목은 1,000자까지 입력할 수 있습니다."),
  scope: z.enum(PRAYER_SCOPES),
  ...consents,
});

/** 여러 유튜브 주소 모양에서 영상 id 를 꺼낸다. 유튜브가 아니면 null. */
export function youtubeId(value: string): string | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m)\./, "");
  const path = url.pathname.split("/").filter(Boolean);
  const id =
    host === "youtu.be"
      ? path[0]
      : host === "youtube.com" || host === "youtube-nocookie.com"
        ? (url.searchParams.get("v") ?? (["live", "shorts", "embed"].includes(path[0] ?? "") ? path[1] : undefined))
        : undefined;
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}
