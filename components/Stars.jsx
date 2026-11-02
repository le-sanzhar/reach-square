"use client";
import { useT } from "./I18nProvider";

export default function Stars({ value = 0, size }) {
  const { t } = useT();
  const full = Math.round(value);
  return (
    <span className="stars" style={size ? { fontSize: size } : undefined} aria-label={t("stars.of5", { v: value })}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? "" : "off"}>★</span>
      ))}
    </span>
  );
}
