import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";
import { getDB } from "../../../lib/db";
import { getT } from "../../../lib/i18n/server";
import Avatar from "../../../components/Avatar";
import Stars from "../../../components/Stars";
import FollowButton from "../../../components/FollowButton";
import EditProfileForm from "../../../components/EditProfileForm";

export const dynamic = "force-dynamic";

export default async function UserPage({ params }) {
  const session = await getServerSession(authOptions);
  const db = getDB();
  const { t, tn, timeAgo } = getT();
  const user = db.users.find((u) => u.id === params.id);
  if (!user) notFound();

  const isMe = session?.user?.id === user.id;
  const iFollowing = isMe ? false : (db.users.find((u) => u.id === session?.user?.id)?.following || []).includes(user.id);
  const followers = db.users.filter((u) => (u.following || []).includes(user.id)).length;
  const following = (user.following || []).length;

  const reviews = db.reviews
    .filter((r) => r.userId === user.id)
    .map((r) => ({ ...r, album: db.albums.find((a) => a.id === r.albumId) }))
    .filter((r) => r.album);

  const avg = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  const genres = {};
  for (const r of reviews) genres[r.album.genre] = (genres[r.album.genre] || 0) + 1;
  const topGenres = Object.entries(genres).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <div>
      <div className="profile-head">
        <div className="profile-avatar">
          <Avatar userId={user.id} name={user.name} size={80} />
        </div>
        <div style={{ flex: 1 }}>
          <h1 className="h1">{user.name}</h1>
          {user.bio && <p className="muted small" style={{ marginTop: 4 }}>{user.bio}</p>}
          <div style={{ display: "flex", gap: 16, marginTop: 6 }}>
            <span className="small muted"><b style={{ color: "var(--text)" }}>{following}</b> {tn("n.followingWord", following)}</span>
            <span className="small muted"><b style={{ color: "var(--text)" }}>{followers}</b> {tn("n.followersWord", followers)}</span>
          </div>
          {isMe
            ? <EditProfileForm name={user.name} bio={user.bio || ""} />
            : <FollowButton userId={user.id} initialFollowing={iFollowing} initialFollowers={followers} />
          }
          <div className="stat-row">
            <div className="stat"><b>{reviews.length}</b><span>{tn("n.reviewsWord", reviews.length)}</span></div>
            <div className="stat"><b>{avg ? avg.toFixed(1) : "—"}</b><span>{t("profile.avgRating")}</span></div>
            <div className="stat">
              <b style={{ fontSize: 14, lineHeight: "24px" }}>
                {topGenres.map(([g]) => g).join(" · ") || "—"}
              </b>
              <span>{t("profile.favGenres")}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-gap">
        <div className="eyebrow">{t("profile.history")}</div>
      </div>
      {reviews.length === 0 && (
        <div className="empty">
          <div className="h2">{t("profile.emptyTitle")}</div>
          <p>{t("profile.emptyText")}</p>
        </div>
      )}
      {reviews.map((r) => (
        <div className="feed-card" key={r.id}>
          <Link href={`/album/${r.album.id}`}>
            <Image className="feed-cover" src={r.album.cover} alt={r.album.title} width={64} height={64} />
          </Link>
          <div className="feed-body">
            <div className="feed-line">
              <Link href={`/album/${r.album.id}`} className="feed-album">{r.album.title}</Link>
            </div>
            <Stars value={r.rating} />
            <div className="feed-excerpt">{r.text}</div>
            <div className="feed-meta">
              <span>{timeAgo(r.date)}</span>
              <span>♥ {r.likes || 0}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
