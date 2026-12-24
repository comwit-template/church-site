import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { sampleChurch } from "@/lib/sample-church";
import { sampleSite } from "@/lib/site-mode";
import { config } from "@/server/config";
import { church } from "@/services/app/api/church";

const PAGES = ["/", "/welcome", "/worship", "/sermons", "/bulletins", "/news", "/next-generation", "/gallery", "/location"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = config.SITE_URL;
  if (!base) return [];
  const api = sampleSite ? sampleChurch : church;
  const recent = { page: 1, limit: 50 };
  const [sermons, news, albums] = await Promise.all([
    api.findSermons({ search: "", service: "" }, recent),
    api.findNews({ category: "" }, recent),
    api.findAlbums(recent),
  ]);
  return [
    ...PAGES,
    ...sermons.items.map(({ id }) => `/sermons/${id}`),
    ...news.items.map(({ id }) => `/news/${id}`),
    ...albums.items.map(({ id }) => `/gallery/${id}`),
  ].map((path) => ({ url: new URL(path, base).href, changeFrequency: "weekly" }));
}
