import { dayLabel, homePhotos, type Album, type Bulletin, type News, type Sermon } from "@/lib/church";
import type { ChurchAPI } from "@/services/app/api/church";
import type { RequestAPI } from "@/services/app/api/request";
import type { PageRequest, Pageable } from "@/server/repository/types";
import * as items from "./items";
import { keepRequest } from "./requests";

const sermons: Sermon[] = items.sermons.map((item) => ({ ...item, dateLabel: dayLabel(item.preachedOn) }));
const bulletins: Bulletin[] = items.bulletins.map((item) => ({ ...item, dateLabel: dayLabel(item.issuedOn) }));
const news: News[] = items.news.map((item) => ({ ...item, dateLabel: dayLabel(item.postedOn) }));
const albums: Album[] = items.albums.map((item) => ({ ...item, dateLabel: dayLabel(item.takenOn) }));

/** 테스트, 스토리, `pnpm seed:church` 가 함께 쓰는 견본 내용. 목록은 최근 것부터 놓여 있다. */
export const sampleData = { church: items.church, sermons, bulletins, news, albums };

const paged = <T>(list: T[], { page, limit }: PageRequest): Pageable<T> => ({
  items: structuredClone(list.slice((page - 1) * limit, page * limit)),
  total: list.length,
  page,
  limit,
  totalPages: Math.ceil(list.length / limit),
});
const one = <T extends { id: string }>(list: T[], id: string) =>
  structuredClone(list.find((item) => item.id === id) ?? null);

/** 실제 API 와 같은 모양의 견본 API. DB 없이 브라우저와 서버 양쪽에서 돈다. */
export const sampleChurch: ChurchAPI = {
  find: async () => structuredClone(items.church),
  findHome: async () =>
    structuredClone({
      sermons: sermons.slice(0, 4),
      bulletin: bulletins[0],
      news: news.slice(0, 4),
      photos: homePhotos(albums),
    }),
  async findSermons({ search, service }, pageable) {
    const word = search.trim().toLowerCase();
    return paged(
      sermons.filter(
        (item) =>
          (!service || item.service === service) &&
          [item.title, item.scripture, item.preacher].some((value) => value.toLowerCase().includes(word)),
      ),
      pageable,
    );
  },
  findSermon: async (id) => one(sermons, id),
  findBulletins: async (pageable) => paged(bulletins, pageable),
  findBulletin: async (id) => one(bulletins, id),
  findNews: async ({ category }, pageable) =>
    paged(news.filter((item) => !category || item.category === category), pageable),
  findNewsItem: async (id) => one(news, id),
  findAlbums: async (pageable) => paged(albums, pageable),
  findAlbum: async (id) => one(albums, id),
};

/** 견본에서는 아무 데도 보내지 않고 이 브라우저에만 남긴다. */
export const sampleRequest: RequestAPI = {
  createNewcomer: async (input) => keepRequest("newcomer", input),
  createPrayer: async (input) => keepRequest("prayer", input),
};

export { clearRequests } from "./requests";
