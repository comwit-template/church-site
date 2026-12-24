/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export * from "./plugin/auth/admin-schema";

const id = () => text("id").primaryKey();
const timestamps = () => ({
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});
const deletedAt = () => integer("deleted_at", { mode: "timestamp_ms" });
/** 견본을 옮긴 줄의 이름표. 같은 견본을 두 번 넣지 않는다. */
const seedKey = () => text("seed_key").unique();

/** 교회 정보, 예배 시간, 안내 문구처럼 한 벌만 있는 내용. content 는 `Church` JSON. */
export const churchSettings = sqliteTable(
  "church_settings",
  { id: id(), slug: text("slug").notNull(), content: text("content").notNull(), ...timestamps() },
  (t) => [uniqueIndex("church_settings_slug_uq").on(t.slug)],
);

export const sermons = sqliteTable(
  "sermons",
  {
    id: id(),
    title: text("title").notNull(),
    scripture: text("scripture").notNull(),
    preacher: text("preacher").notNull(),
    service: text("service").notNull(),
    preachedOn: text("preached_on").notNull(),
    youtubeUrl: text("youtube_url").notNull().default(""),
    image: text("image").notNull(),
    summary: text("summary").notNull().default(""),
    seedKey: seedKey(),
    ...timestamps(),
    deletedAt: deletedAt(),
  },
  (t) => [
    index("sermons_day_idx").on(t.deletedAt, t.preachedOn, t.id),
    index("sermons_service_idx").on(t.deletedAt, t.service, t.preachedOn),
  ],
);

export const bulletins = sqliteTable(
  "bulletins",
  {
    id: id(),
    title: text("title").notNull(),
    issuedOn: text("issued_on").notNull(),
    pages: text("pages").notNull(),
    file: text("file"),
    seedKey: seedKey(),
    ...timestamps(),
    deletedAt: deletedAt(),
  },
  (t) => [index("bulletins_day_idx").on(t.deletedAt, t.issuedOn, t.id)],
);

export const news = sqliteTable(
  "news",
  {
    id: id(),
    title: text("title").notNull(),
    category: text("category").notNull(),
    body: text("body").notNull(),
    image: text("image"),
    postedOn: text("posted_on").notNull(),
    pinned: integer("pinned", { mode: "boolean" }).notNull().default(false),
    seedKey: seedKey(),
    ...timestamps(),
    deletedAt: deletedAt(),
  },
  (t) => [index("news_day_idx").on(t.deletedAt, t.pinned, t.postedOn, t.id)],
);

export const albums = sqliteTable(
  "albums",
  {
    id: id(),
    title: text("title").notNull(),
    takenOn: text("taken_on").notNull(),
    photos: text("photos").notNull(),
    seedKey: seedKey(),
    ...timestamps(),
    deletedAt: deletedAt(),
  },
  (t) => [index("albums_day_idx").on(t.deletedAt, t.takenOn, t.id)],
);

/**
 * 새가족 등록과 기도 요청. 종교가 드러나는 민감정보라 관리자만 읽는다.
 * 지울 때는 표시만 하지 않고 줄 자체를 지우므로 deleted_at 이 없다.
 */
export const requests = sqliteTable(
  "requests",
  {
    id: id(),
    kind: text("kind", { enum: ["newcomer", "prayer"] }).notNull(),
    name: text("name").notNull().default(""),
    phone: text("phone").notNull().default(""),
    /** 새가족은 함께 오는 사람, 기도는 나눌 범위. */
    choice: text("choice").notNull(),
    message: text("message").notNull().default(""),
    consentedAt: integer("consented_at", { mode: "timestamp_ms" }).notNull(),
    doneAt: integer("done_at", { mode: "timestamp_ms" }),
    ...timestamps(),
  },
  (t) => [index("requests_kind_idx").on(t.kind, t.createdAt, t.id)],
);
