/// <reference lib="dom" />
import { raw } from "hono/html";
import { UseAuth } from "@/types/auth";
import { UseI18n } from "@/types/i18n";
import authstatus from "@/util/authstatus";

(async () => {
  const __I18N_DATA__ =
    document.querySelector<HTMLScriptElement>("#__I18N_DATA__");
  const sidemenu = document.querySelector<HTMLUListElement>("#sidemenu");
  if (!__I18N_DATA__ || !sidemenu) return;

  const i18n: UseI18n["i18n"] = JSON.parse(__I18N_DATA__.innerText);
  const authed: UseAuth["authed"] = await authstatus;

  sidemenu.insertAdjacentHTML(
    "beforeend",
    raw(
      authed ? (
        <>
          <li>
            <a href="/change-password">{i18n.title.change_password}</a>
          </li>
          <li>
            <a href="/settings">{i18n.title.settings}</a>
          </li>
          <li>
            <a href="/create?type=post">{i18n.title.create.post}</a>
          </li>
          <li>
            <a href="/create?type=page">{i18n.title.create.page}</a>
          </li>
        </>
      ) : (
        <li>
          <a href="/login">{i18n.title.login}</a>
        </li>
      ),
    ),
  );
})();
