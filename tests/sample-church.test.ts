import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sampleFiles } from "../scripts/seed/church";
import {
  albumSchema, bulletinSchema, churchSchema, daysLabel, newsSchema, nextServiceIndex, sermonSchema, timeLabel, youtubeId,
} from "@/lib/church";
import { sampleData, sampleRequest } from "@/lib/sample-church";

describe("견본", () => {
  it("관리자 입력 한도 안에 있다", () => {
    expect(churchSchema.safeParse(sampleData.church).error).toBeUndefined();
    for (const [schema, items] of [
      [sermonSchema, sampleData.sermons], [bulletinSchema, sampleData.bulletins], [newsSchema, sampleData.news], [albumSchema, sampleData.albums],
    ] as const)
      for (const item of items) expect(schema.safeParse(item).error, item.id).toBeUndefined();
  });
  it("쓰는 파일이 모두 있고, 쓰지 않는 파일이 없다", () => {
    const used = sampleFiles();
    expect(used.filter((file) => !existsSync(`public${file}`))).toEqual([]);
    expect(readdirSync("public/church").filter((file) => !used.includes(`/church/${file}`))).toEqual([]);
  });
  it("날짜가 겹치지 않고 최근 것부터 놓여 있다", () => {
    for (const days of [sampleData.sermons.map((s) => s.preachedOn), sampleData.bulletins.map((b) => b.issuedOn), sampleData.albums.map((a) => a.takenOn)])
      expect(days).toEqual([...new Set(days)].sort().reverse());
  });
  it("실제 연락처와 영상 주소가 없다", () => {
    expect(sampleData.church.contact.phone).toBe("000-0000-0000");
    expect(sampleData.sermons.every((sermon) => sermon.youtubeUrl === "")).toBe(true);
  });
  it("브라우저 저장이 막혀도 등록이 끝난다", async () => {
    await expect(
      sampleRequest.createNewcomer({ name: "홍길동", phone: "000-0000-0000", company: "혼자 가요", message: "", privacyConsent: true, sensitiveConsent: true }),
    ).resolves.toBeUndefined();
  });
});

describe("표시", () => {
  it("요일과 시간을 읽기 좋게 쓴다", () => {
    expect([timeLabel("09:00"), timeLabel("12:30"), timeLabel("19:30"), timeLabel("00:05")]).toEqual(["오전 9:00", "오후 12:30", "오후 7:30", "오전 12:05"]);
    expect([daysLabel([3]), daysLabel([1, 2, 3, 4, 5]), daysLabel([5, 2])]).toEqual(["수요일", "월–금", "화·금"]);
  });
  it("한국 시간으로 가장 가까운 예배를 찾는다", () => {
    const { services } = sampleData.church;
    const next = (at: string) => services[nextServiceIndex(services, new Date(`${at}+09:00`))].name;
    expect(next("2026-12-20T08:00:00")).toBe("주일 1부 예배");
    expect(next("2026-12-20T09:30:00")).toBe("주일 2부 예배");
    expect(next("2026-12-20T15:00:00")).toBe("새벽기도회");
    expect(next("2026-12-23T12:00:00")).toBe("수요예배");
    expect(next("2026-12-26T12:00:00")).toBe("주일 1부 예배");
  });
  it("유튜브 주소만 알아듣는다", () => {
    const id = "abcdefghijk";
    for (const url of [`https://youtu.be/${id}?si=x`, `https://www.youtube.com/watch?v=${id}`, `https://m.youtube.com/live/${id}`, `https://youtube.com/shorts/${id}`])
      expect(youtubeId(url)).toBe(id);
    for (const url of ["", "youtube", "https://example.com/watch?v=abcdefghijk", "https://youtu.be/짧음"]) expect(youtubeId(url)).toBeNull();
  });
});
