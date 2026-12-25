/// <reference lib="dom" />
import { raw } from "hono/html";
import { UseAuth } from "@/types/auth";
import { StorageTable } from "@/types/db";
import { UseI18n } from "@/types/i18n";
import authstatus from "@/util/authstatus";

(async () => {
  const __I18N_DATA__ =
    document.querySelector<HTMLScriptElement>("#__I18N_DATA__");
  const view_body = document.querySelector<HTMLDivElement>("#view-body");
  if (!__I18N_DATA__ || !view_body) return;

  const i18n: UseI18n["i18n"] = JSON.parse(__I18N_DATA__.innerText);
  const authed: UseAuth["authed"] = await authstatus;

  if (authed) {
    const result = {
      name: view_body.dataset.name as typeof StorageTable.$inferSelect.name,
      type: view_body.dataset.type as typeof StorageTable.$inferSelect.type,
    };

    view_body.insertAdjacentHTML(
      "beforeend",
      raw(
        <div class="card-actions justify-end">
          <a
            class="btn btn-link btn-warning"
            href={`/edit?name=${result.name}`}
          >
            {i18n.title.edit[result.type]}
          </a>
          <a
            class="btn btn-link btn-error"
            href={`/delete?name=${result.name}`}
          >
            {i18n.title.delete[result.type]}
          </a>
        </div>,
      ),
    );
  }
})();
