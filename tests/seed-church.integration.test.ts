import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Database } from "@/server/db";
import { temporaryDb } from "./helpers";

const context = vi.hoisted(() => ({ db: null as Database | null }));
vi.mock("@/server/db", () => ({ getDb: async () => context.db! }));

import { sampleFiles, seedChurch } from "../scripts/seed/church";
import { sampleChurch, sampleData } from "@/lib/sample-church";
import { church as live } from "@/services/app/api/church";
import { churchRepository, newsRepository, sermonRepository } from "@/server/repository";

const BASE = "https://assets.invalid";
const uploads = Object.fromEntries(sampleFiles().map((file) => [file, BASE + file]));
const all = { page: 1, limit: 50 };
const TOTAL = sampleData.sermons.length + sampleData.bulletins.length + sampleData.news.length + sampleData.albums.length;
/** 저장소 주소와 새로 붙은 id 만 빼면 견본과 같아야 한다. */
const same = (value: unknown) =>
  JSON.parse(JSON.stringify(value), function (key, child) {
    if (key === "id" || key === "albumId") return undefined;
    return typeof child === "string" ? child.replace(BASE, "") : child;
  });

let close: () => void;
beforeEach(async () => {
  const temporary = await temporaryDb();
  context.db = temporary.db;
  close = temporary.close;
});
afterEach(() => close());

it("옮긴 뒤 모든 공개 화면의 내용이 견본과 같다", async () => {
  expect(await seedChurch(uploads)).toEqual({ added: TOTAL, churchKept: false });
  const search = { search: "", service: "" };
  const [mine, theirs] = await Promise.all(
    [live, sampleChurch].map(async (api) => ({
      church: await api.find(),
      home: await api.findHome(),
      sermons: await api.findSermons(search, all),
      wednesday: await api.findSermons({ ...search, service: "수요예배" }, all),
      found: await api.findSermons({ ...search, search: sampleData.sermons[0].title }, all),
      secondPage: await api.findSermons(search, { page: 2, limit: 4 }),
      bulletins: await api.findBulletins(all),
      news: await api.findNews({ category: "" }, all),
      recruiting: await api.findNews({ category: "모집" }, all),
      albums: await api.findAlbums(all),
    })),
  );
  expect(same(mine)).toEqual(same(theirs));
  expect(mine.found.items.length).toBeGreaterThan(0);

  const [sermon] = mine.sermons.items;
  expect(await live.findSermon(sermon.id)).toEqual(sermon);
  expect(await live.findSermon("없는-주소")).toBeNull();
});

it("다시 실행해도 두 번 들어가지 않고, 고치거나 지운 것을 되돌리지 않는다", async () => {
  await seedChurch(uploads);
  const church = await live.find();
  await churchRepository.save({ ...church, name: "우리교회" });
  const [first, second] = (await sermonRepository.findAll({}, all)).items;
  await sermonRepository.update(first.id, { ...(await live.findSermon(first.id))!, title: "고친 제목" });
  await sermonRepository.remove(second.id);

  expect(await seedChurch(uploads)).toEqual({ added: 0, churchKept: true });
  expect((await live.find()).name).toBe("우리교회");
  const sermons = await live.findSermons({ search: "", service: "" }, all);
  expect(sermons.total).toBe(sampleData.sermons.length - 1);
  expect(sermons.items[0].title).toBe("고친 제목");
});

it("중간에 멈춰도 다음 실행이 빠진 것을 채운다", async () => {
  const create = vi.spyOn(newsRepository, "create");
  const missing = { ...uploads };
  delete missing[sampleFiles()[0]];
  await expect(seedChurch(missing)).rejects.toThrow("아직 올리지 않은");
  expect(create).not.toHaveBeenCalled();
  expect((await seedChurch(uploads)).added).toBe(TOTAL);
});
