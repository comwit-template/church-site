import "server-only";
import type { AlbumInput, BulletinInput, Church, NewsInput, SermonInput } from "../../src/lib/church";
import { sampleData } from "../../src/lib/sample-church";
import {
  albumRepository,
  bulletinRepository,
  churchRepository,
  newsRepository,
  sermonRepository,
} from "../../src/server/repository";

const LOCAL = "/church/";

/** 견본이 쓰는 파일 주소(`/church/...`)를 모두 찾는다. 사진, 작은 사진, 주보 PDF 를 포함한다. */
export function sampleFiles(value: unknown = sampleData): string[] {
  const found = new Set<string>();
  const walk = (child: unknown) => {
    if (typeof child === "string" && child.startsWith(LOCAL)) found.add(child);
    else if (child && typeof child === "object") Object.values(child).forEach(walk);
  };
  walk(value);
  return [...found];
}

/** 견본 주소를 저장소 주소로 바꾼 사본을 만든다. */
function withUploads<T>(value: T, uploads: Record<string, string>): T {
  return JSON.parse(JSON.stringify(value), (_key, child: unknown) => {
    if (typeof child !== "string" || !child.startsWith(LOCAL)) return child;
    const url = uploads[child];
    if (!url) throw new Error(`아직 올리지 않은 견본 파일이 있습니다: ${child}`);
    return url;
  }) as T;
}

/**
 * 견본 내용을 DB 로 옮긴다. 다시 실행하면 없는 것만 채우고, 관리자가 고치거나 지운 것은 건드리지 않는다.
 * 새가족 등록과 기도 요청은 견본에서 옮기지 않는다.
 */
export async function seedChurch(uploads: Record<string, string>) {
  const { church, sermons, bulletins, news, albums } = withUploads(sampleData, uploads);
  let added = 0;
  const fill = async <T extends { id: string; dateLabel: string }, Input>(
    items: T[],
    create: (input: Input, seedKey: string) => Promise<unknown>,
  ) => {
    // 목록은 날짜순으로 읽으므로 넣는 순서는 상관없다.
    for (const { id, dateLabel: _dateLabel, ...input } of items)
      if (await create(input as unknown as Input, id)) added += 1;
  };
  await fill<(typeof sermons)[number], SermonInput>(sermons, sermonRepository.create);
  await fill<(typeof bulletins)[number], BulletinInput>(bulletins, bulletinRepository.create);
  await fill<(typeof news)[number], NewsInput>(news, newsRepository.create);
  await fill<(typeof albums)[number], AlbumInput>(albums, albumRepository.create);

  const churchKept = (await churchRepository.find()) !== null;
  if (!churchKept) await churchRepository.save(church satisfies Church);
  return { added, churchKept };
}
