import { Next } from "hono";
import { Context } from "@/types";

export default async (c: Context, next: Next) => {
  c.header("Vary", "Accept-Language");

  c.set("cache", ({ no_cache, max_age, s_max_age }) => {
    if (no_cache) return c.header("Cache-Control", "no-store");
    if (!max_age) max_age = 0;
    if (!s_max_age) s_max_age = max_age;
    return c.header(
      "Cache-Control",
      `public, max-age=${max_age}, s-maxage=${s_max_age}, stale-while-revalidate=60`,
    );
  });

  return await next();
};
