"use client";
import { useT } from "./I18nProvider";

export default function HeroPlay({ queue }) {
  const { t } = useT();
  if (!queue?.length) return null;
  return (
    <button
      className="play-pill"
      onClick={() =>
        window.dispatchEvent(new CustomEvent("reach2:play", { detail: { queue, index: 0 } }))
      }
    >
      {t("home.listen")}
    </button>
  );
}
