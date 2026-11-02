"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useT } from "./I18nProvider";

const SOFT_MIN = 50;
const HINTS = [
  { label: "form.hintLyrics", text: "form.hintLyricsText" },
  { label: "form.hintBeat", text: "form.hintBeatText" },
  { label: "form.hintMood", text: "form.hintMoodText" },
  { label: "form.hintFor", text: "form.hintForText" },
];

export default function ReviewForm({ albumId }) {
  const { data: session, status } = useSession();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const taRef = useRef(null);
  const router = useRouter();
  const { t, tn } = useT();

  const draftKey = `reach2_draft_${albumId}`;

  useEffect(() => {
    const saved = localStorage.getItem(draftKey);
    if (saved) {
      try {
        const d = JSON.parse(saved);
        setText(d.text || "");
        setRating(d.rating || 0);
      } catch {}
    }
  }, [draftKey]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text || rating) localStorage.setItem(draftKey, JSON.stringify({ text, rating }));
    }, 800);
    return () => clearTimeout(timer);
  }, [text, rating, draftKey]);

  const words = useMemo(() => text.trim().split(/\s+/).filter(Boolean).length, [text]);
  const pct = Math.min(100, Math.round((words / SOFT_MIN) * 100));
  const hasText = text.trim().length > 0;

  function addHint(h) {
    setText((cur) => (cur ? cur.replace(/\s*$/, " ") : "") + t(h.text));
    taRef.current?.focus();
  }

  async function publish(quickRating = false) {
    if (!rating || busy) return;
    setBusy(true);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ albumId, rating, text: quickRating ? null : text || null }),
    });
    setBusy(false);
    if (res.ok) {
      localStorage.removeItem(draftKey);
      setText("");
      setRating(0);
      setToast(quickRating ? t("form.savedRating") : t("form.published"));
      setTimeout(() => setToast(""), 2500);
      router.refresh();
    } else {
      const e = await res.json().catch(() => ({}));
      setToast(e.error || t("form.failed"));
      setTimeout(() => setToast(""), 3000);
    }
  }

  if (status === "loading") return null;

  if (!session) {
    return (
      <div className="review-form">
        <div className="eyebrow">{t("form.title")}</div>
        <div style={{ marginTop: 14, color: "var(--mut)", fontSize: 14 }}>
          {t("form.signInBefore")}{" "}
          <Link href="/login" style={{ color: "var(--accent-2)", fontWeight: 600 }}>{t("form.signInLink")}</Link>.
        </div>
      </div>
    );
  }

  return (
    <div className="review-form">
      <div className="eyebrow">{t("form.title")}</div>

      <div className="stars-input" role="radiogroup" aria-label={t("form.ratingAria")}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            className={(hover || rating) >= i ? "on" : ""}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(i)}
            aria-label={t("stars.of5", { v: i })}
          >
            ★
          </button>
        ))}
      </div>

      <div className="hints">
        {HINTS.map((h) => (
          <button key={h.label} type="button" onClick={() => addHint(h)}>{t(h.label)}</button>
        ))}
      </div>

      <textarea
        ref={taRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={t("form.placeholder")}
        aria-label={t("form.textAria")}
      />

      {hasText && (
        <div className="gate">
          <div className="gate-bar">
            <div className={`gate-fill ${words >= SOFT_MIN ? "done" : ""}`} style={{ width: `${pct}%` }} />
          </div>
          <div className="gate-row">
            {words >= SOFT_MIN ? (
              <span className="ok">{t("form.realReview")}</span>
            ) : (
              <span className="muted">{tn("n.words", words)} {t("form.moreToSay")}</span>
            )}
          </div>
        </div>
      )}

      <div className="review-actions">
        {rating > 0 && !hasText && (
          <button className="btn btn-ghost" disabled={busy} onClick={() => publish(true)}>
            {busy ? "…" : t("form.ratingOnly")}
          </button>
        )}
        <button className="btn" disabled={!rating || busy} onClick={() => publish(false)}>
          {busy ? t("form.publishing") : hasText ? t("form.publishReview") : t("form.publish")}
        </button>
      </div>

      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}
