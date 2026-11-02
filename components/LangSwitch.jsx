"use client";
import { useRouter } from "next/navigation";
import { LANGS, LANG_COOKIE } from "../lib/i18n";
import { useT } from "./I18nProvider";

export default function LangSwitch() {
  const { lang, t } = useT();
  const router = useRouter();

  function choose(next) {
    if (next === lang) return;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <div className="lang-switch" role="group" aria-label={t("lang.aria")}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          className={l === lang ? "filter-btn on" : "filter-btn"}
          aria-pressed={l === lang}
          onClick={() => choose(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
