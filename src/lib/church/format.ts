import { DAYS } from "./schema";
import type { ImageAsset } from "@/lib/image";
import type { Pageable } from "@/server/repository/types";
import type { Album, Church, ServiceTime } from "./types";

export type HomePhoto = { image: ImageAsset; albumId: string; albumTitle: string };

/** 2026-12-20 → 2026년 12월 20일 (일) */
export function dayLabel(day: string): string {
  const [year, month, date] = day.split("-").map(Number);
  const weekday = DAYS[new Date(Date.UTC(year, month - 1, date)).getUTCDay()];
  return `${year}년 ${month}월 ${date}일 (${weekday})`;
}

/** 09:00 → 오전 9:00 */
export function timeLabel(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour < 12 ? "오전" : "오후"} ${hour % 12 || 12}:${String(minute).padStart(2, "0")}`;
}

/** 첫 방문 안내는 예배 시간표를 그대로 참조한다. */
export function firstVisit(services: ServiceTime[]) {
  const service = services.find((row) => row.visitArrival);
  if (!service?.visitArrival) return null;
  const clock = (time: string) => timeLabel(time).replace(/:00$/, "시").replace(/:(\d+)$/, "시 $1분");
  const day = service.group === "주일" ? "" : daysLabel(service.days) + " ";
  return { service, worship: day + service.name + " " + clock(service.time), arrival: clock(service.visitArrival) };
}

/** 요일 묶음. 월~금이면 '월–금', 하루면 '수요일'. */
export function daysLabel(days: number[]): string {
  const sorted = [...days].sort((a, b) => a - b);
  if (sorted.length === 1) return `${DAYS[sorted[0]]}요일`;
  const consecutive = sorted.every((day, index) => index === 0 || day === sorted[index - 1] + 1);
  return consecutive
    ? `${DAYS[sorted[0]]}–${DAYS[sorted.at(-1)!]}`
    : sorted.map((day) => DAYS[day]).join("·");
}

/** 지금(한국 시간)부터 가장 먼저 시작하는 예배의 순번. */
export function nextServiceIndex(services: ServiceTime[], now: Date): number {
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const minutes = kst.getUTCDay() * 1440 + kst.getUTCHours() * 60 + kst.getUTCMinutes();
  const WEEK = 7 * 1440;
  let best = -1;
  let wait = Infinity;
  services.forEach((service, index) => {
    const [hour, minute] = service.time.split(":").map(Number);
    for (const day of service.days) {
      const until = (day * 1440 + hour * 60 + minute - minutes + WEEK) % WEEK;
      if (until < wait) [best, wait] = [index, until];
    }
  });
  return best;
}

export function churchImages(church: Church) {
  return [
    church.welcome.image,
    church.welcome.mobileImage,
    ...(church.pastor.image ? [church.pastor.image] : []),
    church.worship.image,
    church.visit.image,
    church.location.map,
    ...church.departments.map((department) => department.image),
  ];
}

/** 첫 화면 사진. 최근 앨범마다 한 장씩, 모자라면 다음 장으로 채운다. */
export function homePhotos(albums: Album[], limit = 6): HomePhoto[] {
  const rounds = Math.max(0, ...albums.map((album) => album.photos.length));
  const photos: HomePhoto[] = [];
  for (let round = 0; round < rounds && photos.length < limit; round++)
    for (const album of albums) {
      const image = album.photos[round];
      if (image && photos.length < limit) photos.push({ image, albumId: album.id, albumTitle: album.title });
    }
  return photos;
}

export const emptyPage = <T>(): Pageable<T> => ({ items: [], total: 0, page: 1, limit: 0, totalPages: 0 });
