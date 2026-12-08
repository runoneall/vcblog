import { eq } from "drizzle-orm";
import { FC } from "hono/jsx";
import { useRequestContext } from "hono/jsx-renderer";
import NotFound from "@/NotFound";
import { Context } from "@/types";
import { StorageTable } from "@/types/db";
import form from "@/util/form";

export default {
  Form: (async () => {
    const c: Context = useRequestContext();
    const { cache, i18n, db, config } = c.var;

    const { name } = c.req.query();
    const result = await db
      .select({
        type: StorageTable.type,
      })
      .from(StorageTable)
      .where(eq(StorageTable.name, name))
      .get();

    if (!result) return <NotFound />;
    const i18n_title = i18n.title.delete[result.type];

    cache({ no_cache: true });
    return (
      <>
        <title>
          {i18n_title} | {config.site_name}
        </title>

        <div class="flex-center">
          <form action="/delete" method="post">
            <fieldset>
              <legend>{i18n_title}</legend>

              <label>文章名称</label>
              <input type="text" name="name" value={name} readonly />

              <button type="submit" class="btn-error">
                {i18n.delete_form.confirm}
              </button>
            </fieldset>
          </form>
        </div>
      </>
    );
  }) as FC<{}>,

  Submit: async (c: Context) => {
    const { db } = c.var;

    const body = form(await c.req.formData());
    const name = body.text("name");

    if (name) await db.delete(StorageTable).where(eq(StorageTable.name, name));
    return c.redirect("/");
  },
};
