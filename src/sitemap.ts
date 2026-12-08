import { SitemapStream, streamToPromise } from "sitemap";
import { Readable } from "stream";
import { Context } from "@/types";
import { StorageTable } from "@/types/db";

export default async (c: Context) => {
  const { cache, protocol, host, db } = c.var;

  const result = await db
    .select({
      name: StorageTable.name,
    })
    .from(StorageTable);

  const links = result.map((item) => ({
    url: `/${item.name}`,
    changefreq: "daily",
    priority: 0.8,
  }));

  const stream = new SitemapStream({ hostname: `${protocol}://${host}` });
  const xml = await streamToPromise(Readable.from(links).pipe(stream));

  cache({ max_age: 3600, s_max_age: 86400 });
  return c.body(xml.toString(), 200, {
    "Content-Type": "application/xml; charset=utf-8",
  });
};
