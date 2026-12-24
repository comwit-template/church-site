import type { z } from "zod";
import type * as schema from "./schema";

export type SermonInput = z.infer<typeof schema.sermonSchema>;
export type BulletinInput = z.infer<typeof schema.bulletinSchema>;
export type NewsInput = z.infer<typeof schema.newsSchema>;
export type AlbumInput = z.infer<typeof schema.albumSchema>;
export type Church = z.infer<typeof schema.churchSchema>;
export type ServiceTime = Church["services"][number];

/** 저장된 내용 + 화면에 바로 쓰는 날짜 글자. */
type View<T> = T & { id: string; dateLabel: string };
export type Sermon = View<SermonInput>;
export type Bulletin = View<BulletinInput>;
export type News = View<NewsInput>;
export type Album = View<AlbumInput>;

export type NewcomerInput = z.infer<typeof schema.newcomerSchema>;
export type PrayerInput = z.infer<typeof schema.prayerSchema>;
