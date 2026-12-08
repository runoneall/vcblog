import { Next } from "hono";
import { Context } from "@/types";

export default async (c: Context, next: Next) => {
  const cdn_host = c.req.header("x-cdn-host");
  const forwarded_host = c.req.header("x-forwarded-host");
  c.set(
    "host",
    typeof cdn_host === "string"
      ? cdn_host
      : typeof forwarded_host === "string"
        ? forwarded_host.split(",")[0].trim()
        : new URL(c.req.url).hostname,
  );

  const forwarded_proto = c.req.header("x-forwarded-proto");
  c.set(
    "protocol",
    typeof forwarded_proto === "string"
      ? forwarded_proto.split(",")[0].trim()
      : new URL(c.req.url).protocol.replace(":", ""),
  );

  return await next();
};
