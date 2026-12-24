import "server-only";
import { sampleChurch } from "@/lib/sample-church";
import { sampleSite } from "@/lib/site-mode";
import { church } from "@/services/app/api/church";

const api = { ...(sampleSite ? sampleChurch : church) };
type Method = "findSermon" | "findNewsItem" | "findBulletin" | "findAlbum";

/** 공유 카드와 검색 정보를 만들 때만 쓰는 서버 조회. 없는 내용은 null. */
export function findForMetadata<M extends Method>(method: M, id: string) {
  return api[method](id) as ReturnType<typeof sampleChurch[M]>;
}
