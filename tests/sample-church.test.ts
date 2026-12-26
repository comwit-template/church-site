import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sampleFiles } from "../scripts/seed/church";
import {
  albumSchema, bulletinSchema, churchSchema, daysLabel, firstVisit, newsSchema, nextServiceIndex, sermonSchema, timeLabel, youtubeId,
} from "@/lib/church";
import { sampleData, sampleRequest } from "@/lib/sample-church";
import { SETUP_PROMPT } from "@/lib/setup-prompt";

describe("견본", () => {
  it("관리자 입력 한도 안에 있다", () => {
    expect(churchSchema.safeParse(sampleData.church).error).toBeUndefined();
    for (const [schema, items] of [
      [sermonSchema, sampleData.sermons], [bulletinSchema, sampleData.bulletins], [newsSchema, sampleData.news], [albumSchema, sampleData.albums],
    ] as const)
      for (const item of items) expect(schema.safeParse(item).error, item.id).toBeUndefined();
  });
  it("쓰는 파일이 모두 있다", () => {
    expect(sampleFiles().filter((file) => !existsSync(`public${file}`))).toEqual([]);
  });
  it("날짜가 겹치지 않고 최근 것부터 놓여 있다", () => {
    for (const days of [sampleData.sermons.map((s) => s.preachedOn), sampleData.bulletins.map((b) => b.issuedOn), sampleData.albums.map((a) => a.takenOn)])
      expect(days).toEqual([...new Set(days)].sort().reverse());
  });
  it("세팅 글이 README와 AGENTS에 똑같이 있고, 채울 빈칸이 줄마다 하나씩 있다", () => {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    for (const file of ["README.md", "AGENTS.md"])
      expect(readFileSync(file, "utf8").replaceAll(/^ *> ?/gm, ""), file).toContain(SETUP_PROMPT);
    // 작업 화면의 입력칸에 그대로 들어간다.
    expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000);
    const blanks = SETUP_PROMPT.split("\n").filter((line) => line.endsWith(":")).length;
    expect(blanks).toBeGreaterThanOrEqual(5);
    expect(blanks).toBeLessThanOrEqual(8);
  });
  it("브라우저 저장이 막혀도 등록이 끝난다", async () => {
    await expect(
      sampleRequest.createNewcomer({ name: "홍길동", phone: "000-0000-0000", company: "혼자 가요", message: "", privacyConsent: true, sensitiveConsent: true }),
    ).resolves.toBeUndefined();
  });
});

describe("표시", () => {
  it("추천 예배 시간과 도착 시간을 한 곳에서 읽고, 늦은 도착이나 중복 선택은 막는다", () => {
    const church = sampleData.church;
    const service = { ...church.services[0], time: "11:00", visitArrival: "10:50" };
    expect(firstVisit([service])).toMatchObject({ worship: service.name + " 오전 11시", arrival: "오전 10시 50분" });
    expect(firstVisit([])).toBeNull();
    expect(churchSchema.safeParse({ ...church, services: [service, service] }).success).toBe(false);
    expect(churchSchema.safeParse({ ...church, services: [{ ...service, time: "10:00" }] }).success).toBe(false);
  });
  it("목회자 소개와 사진을 비워도 이관할 수 있다", () => {
    expect(churchSchema.safeParse({ ...sampleData.church, pastor: { name: "", message: "", image: null } }).success).toBe(true);
  });
  it("요일과 시간을 읽기 좋게 쓴다", () => {
    expect([timeLabel("09:00"), timeLabel("12:30"), timeLabel("19:30"), timeLabel("00:05")]).toEqual(["오전 9:00", "오후 12:30", "오후 7:30", "오전 12:05"]);
    expect([daysLabel([3]), daysLabel([1, 2, 3, 4, 5]), daysLabel([5, 2])]).toEqual(["수요일", "월–금", "화·금"]);
  });
  it("한국 시간으로 가장 가까운 예배를 찾는다", () => {
    // 견본 예배 시간을 바꿔도 규칙은 이 시간표로 본다.
    const service = (name: string, days: number[], time: string) => ({ name, group: "주일" as const, days, time, place: "본당" });
    const services = [
      service("주일 1부 예배", [0], "09:00"), service("주일 2부 예배", [0], "11:00"), service("청년 예배", [0], "14:00"),
      service("새벽기도회", [1, 2, 3, 4, 5], "05:30"), service("수요예배", [3], "19:30"), service("금요기도회", [5], "20:00"),
    ];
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
