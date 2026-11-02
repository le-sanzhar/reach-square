"use client";
import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Avatar from "./Avatar";
import Stars from "./Stars";
import LikeButton from "./LikeButton";
import DeleteReviewButton from "./DeleteReviewButton";
import { useT } from "./I18nProvider";

function wordCount(text) {
  return (text || "").trim().split(/\s+/).filter(Boolean).length;
}

export default function ReviewList({ reviews }) {
  const { data: session } = useSession();
  const [sort, setSort] = useState("date");
  const { t, tn, timeAgo } = useT();

  const sorted = [...reviews].sort((a, b) =>
    sort === "likes"
      ? (b.likes || 0) - (a.likes || 0)
      : new Date(b.date) - new Date(a.date)
  );

  if (reviews.length === 0) return (
    <div className="empty" style={{ padding: 32 }}>
      {t("reviews.empty")}
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <h2 className="h2">{t("reviews.title")} <span className="muted" style={{ fontSize: 14, fontWeight: 400 }}>({reviews.length})</span></h2>
        <div style={{ display: "flex", gap: 4 }}>
          <button
            className={sort === "date" ? "filter-btn on" : "filter-btn"}
            onClick={() => setSort("date")}
          >{t("reviews.sortNew")}</button>
          <button
            className={sort === "likes" ? "filter-btn on" : "filter-btn"}
            onClick={() => setSort("likes")}
          >{t("reviews.sortPopular")}</button>
        </div>
      </div>

      {sorted.map((r) => (
        <div className="review" key={r.id}>
          <div className="review-head">
            <Avatar userId={r.userId} name={r.user?.name} size={30} />
            <Link href={`/u/${r.userId}`} className="review-name">{r.user?.name || t("common.anon")}</Link>
            <Stars value={r.rating} size={13} />
            <span className="review-date">{timeAgo(r.date)}</span>
          </div>
          {r.text && <p className="review-text">{r.text}</p>}
          <div className="review-foot">
            <LikeButton
              reviewId={r.id}
              initialLikes={r.likes || 0}
              initialLiked={(r.likedBy || []).includes(session?.user?.id || "")}
            />
            {r.text && <span>· {tn("n.words", wordCount(r.text))}</span>}
            {!r.text && <span>· {t("reviews.ratingOnly")}</span>}
            {session?.user?.id === r.userId && <DeleteReviewButton reviewId={r.id} />}
          </div>
        </div>
      ))}
    </div>
  );
}
