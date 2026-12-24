import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Database } from "@/server/db";
import { temporaryDb } from "./helpers";

const context = vi.hoisted(() => ({
  db: null as Database | null,
  session: null as { user: { id: string; role: string; banned: boolean } } | null,
}));
vi.mock("@/server/db", () => ({ getDb: async () => context.db! }));
vi.mock("@/server/auth/admin", () => ({ getAdminServerSession: async () => context.session }));

import { sampleData } from "@/lib/sample-church";
import { adminChurch } from "@/services/admin/api/church";
import { adminContent } from "@/services/admin/api/content";
import { adminMedia } from "@/services/admin/api/media";
import { adminRequest } from "@/services/admin/api/request";
import { request } from "@/services/app/api/request";

const BASE = "https://assets.invalid";
const all = { page: 1, limit: 20 };
const image = { url: `${BASE}/church/a.webp`, width: 1536, height: 1024, thumb: `${BASE}/church/a-s.webp` };
const sermon = {
  title: "첫 설교", scripture: "시편 1편", preacher: "김목사", service: "주일예배" as const,
  preachedOn: "2026-12-20", youtubeUrl: "https://youtu.be/abcdefghijk", image, summary: "",
};
const newcomer = { name: "홍길동", phone: "000-0000-0000", company: "혼자 가요" as const, message: "", privacyConsent: true as const, sensitiveConsent: true as const };

let close: () => void;
beforeEach(async () => {
  const temporary = await temporaryDb();
  context.db = temporary.db;
  context.session = { user: { id: "admin", role: "admin", banned: false } };
  close = temporary.close;
  vi.stubEnv("COMWIT_STORAGE_PUBLIC_BASE_URL", BASE);
});
afterEach(() => {
  close();
  vi.unstubAllEnvs();
});

it("관리자가 아니면 읽지도 쓰지도 못한다", async () => {
  await request.createNewcomer(newcomer);
  for (const session of [null, { user: { id: "x", role: "user", banned: false } }, { user: { id: "x", role: "admin", banned: true } }]) {
    context.session = session;
    for (const work of [
      () => adminRequest.findAll("newcomer", all),
      () => adminRequest.remove("0190d0f0-0000-7000-8000-000000000000"),
      () => adminContent.findAll("sermon", { search: "" }, all),
      () => adminContent.save("sermon", null, sermon),
      () => adminContent.remove("sermon", "0190d0f0-0000-7000-8000-000000000000"),
      () => adminChurch.find(),
      () => adminChurch.save(sampleData.church),
      () => adminMedia.prepare("image/webp"),
    ])
      await expect(work()).rejects.toThrow("관리자 로그인이 필요해요.");
  }
});

it("설교를 올리고 고치고 지운다", async () => {
  await adminContent.save("sermon", null, sermon);
  const [saved] = (await adminContent.findAll("sermon", { search: "첫" }, all)).items;
  expect(saved).toMatchObject({ ...sermon, dateLabel: "2026년 12월 20일 (일)" });
  await adminContent.save("sermon", saved.id, { ...sermon, title: "바꾼 제목" });
  expect((await adminContent.findAll("sermon", { search: "" }, all)).items[0].title).toBe("바꾼 제목");
  await adminContent.remove("sermon", saved.id);
  expect((await adminContent.findAll("sermon", { search: "" }, all)).total).toBe(0);
  await expect(adminContent.save("sermon", saved.id, sermon)).rejects.toThrow("이미 지워진");
});

it("올리지 않은 사진과 유튜브가 아닌 주소는 받지 않는다", async () => {
  await expect(adminContent.save("sermon", null, { ...sermon, image: { ...image, url: "https://other.invalid/a.webp" } })).rejects.toThrow("올린 파일만");
  await expect(adminContent.save("sermon", null, { ...sermon, youtubeUrl: "https://example.com/v" })).rejects.toThrow("유튜브");
  await expect(adminContent.save("bulletin", null, { title: "주보", issuedOn: "2026-12-20", pages: [], file: null })).rejects.toThrow("주보 사진이나 PDF");
});

it("새가족 등록은 두 가지 동의가 모두 있어야 하고, 지우면 줄이 남지 않는다", async () => {
  await expect(request.createNewcomer({ ...newcomer, sensitiveConsent: false as unknown as true })).rejects.toThrow("민감정보");
  await expect(request.createNewcomer({ ...newcomer, privacyConsent: false as unknown as true })).rejects.toThrow("개인정보");
  await request.createNewcomer(newcomer);
  await request.createPrayer({ name: "", content: "가족의 건강", scope: "목회자만", privacyConsent: true, sensitiveConsent: true });
  const { items } = await adminRequest.findAll("newcomer", all);
  expect(items).toMatchObject([{ name: "홍길동", choice: "혼자 가요", done: false }]);
  expect((await adminRequest.findAll("prayer", all)).items).toMatchObject([{ name: "", message: "가족의 건강" }]);
  await adminRequest.setDone(items[0].id, true);
  expect((await adminRequest.findAll("newcomer", all)).items[0].done).toBe(true);
  await adminRequest.remove(items[0].id);
  const { requests } = await import("@/server/db/schema");
  expect(await context.db!.select().from(requests)).toHaveLength(1);
});
