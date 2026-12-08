import { Context } from "@/types";

export default async (c: Context) => {
  const { cache, protocol, host } = c.var;

  cache({ max_age: 86400 });
  return c.text(`User-agent: *
Disallow: /login
Sitemap: ${protocol}://${host}/sitemap.xml`);
};
