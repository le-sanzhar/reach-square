import Link from "next/link";
import Image from "next/image";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/auth";
import { getDB, albumWithStats } from "../lib/db";
import { getT } from "../lib/i18n/server";
import Stars from "../components/Stars";
import HeroPlay from "../components/HeroPlay";
import Avatar from "../components/Avatar";

export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await getServerSession(authOptions);
  const db = getDB();
  const { t, tn, timeAgo } = getT();

  if (db.albums.length === 0) {
    return (
      <div className="empty">
        <div className="h2">{t("home.emptyTitle")}</div>
        <p>{t("common.runSeedBefore")}<code>npm run seed</code>{t("home.emptyRunAfter")}<br />{t("home.emptyManual")}</p>
      </div>
    );
  }

  const withStats = db.albums.map((a) => albumWithStats(db, a));
  const rated = withStats.filter((a) => a.reviewCount > 0);

  // Альбом недели — лучший по рейтингу × количеству рецензий
  const heroAlbum = [...rated].sort(
    (a, b) => b.avgRating * b.reviewCount - a.avgRating * a.reviewCount
  )[0] || withStats[0];
  const heroArtist = db.artists.find((x) => x.id === heroAlbum.artistId);
  const heroQueue = (heroAlbum.tracks || [])
    .filter((tr) => tr.previewUrl)
    .map((tr) => ({ url: tr.previewUrl, name: tr.name, artist: heroArtist?.name, cover: heroAlbum.cover }));

  // Популярные артисты — по числу рецензий на их релизы; фото = обложка первого релиза
  const artists = db.artists
    .map((ar) => {
      const albums = withStats.filter((a) => a.artistId === ar.id);
      return {
        ...ar,
        cover: albums[0]?.cover,
        reviews: albums.reduce((s, a) => s + a.reviewCount, 0),
      };
    })
    .filter((a) => a.cover)
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 6);

  // Горячие альбомы
  const hot = [...rated]
    .sort((a, b) => b.avgRating * b.reviewCount - a.avgRating * a.reviewCount)
    .slice(0, 6);

  // Горячее за неделю
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekReviews = db.reviews.filter((r) => new Date(r.date).getTime() > weekAgo);
  const weekCounts = {};
  for (const r of weekReviews) weekCounts[r.albumId] = (weekCounts[r.albumId] || 0) + 1;
  const hotWeek = Object.entries(weekCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, cnt]) => ({ album: withStats.find((a) => a.id === id), cnt }))
    .filter((x) => x.album);

  // Правая панель
  const fresh = [...withStats].sort((a, b) => (b.year || 0) - (a.year || 0)).slice(0, 3);
  const top5 = [...rated].sort((a, b) => b.avgRating - a.avgRating || b.reviewCount - a.reviewCount).slice(0, 5);

  // Лента: если залогинен — только подписки + своё, иначе всё
  const myFollowing = session?.user?.id
    ? (db.users.find((u) => u.id === session.user.id)?.following || [])
    : [];
  const feedReviews = db.reviews
    .filter((r) => !session || myFollowing.length === 0 || myFollowing.includes(r.userId) || r.userId === session.user.id)
    .slice(0, 8);
  const feed = feedReviews.map((r) => ({
    review: r,
    user: db.users.find((u) => u.id === r.userId),
    album: db.albums.find((a) => a.id === r.albumId),
  })).filter((e) => e.user && e.album);

  return (
    <div className="cols" style={{ gridTemplateColumns: "1fr 300px" }}>
      <div>
        {/* HERO */}
        <div className="hero5">
          <div className="hero5-art" style={{ backgroundImage: `url(${heroAlbum.cover})` }} />
          <div className="hero5-in">
            <div className="badge">{t("home.albumOfWeek")}</div>
            <h1 className="h1">{heroAlbum.title}</h1>
            <div className="sub">
              {heroArtist && <b>{heroArtist.name}</b>}
              <Stars value={heroAlbum.avgRating} />
              <span>{heroAlbum.avgRating.toFixed(1)} · {tn("n.reviews", heroAlbum.reviewCount)}</span>
            </div>
            <div className="hero5-actions">
              <HeroPlay queue={heroQueue} />
              <Link href={`/album/${heroAlbum.id}`} className="pill-ghost">{t("home.readReviews")}</Link>
            </div>
          </div>
        </div>

        {/* ПОПУЛЯРНЫЕ АРТИСТЫ */}
        <div className="row-head">
          <h2 className="h2">{t("home.popularArtists")}</h2>
          <Link href="/catalog" className="see">{t("common.seeAll")}</Link>
        </div>
        <div className="circle-row">
          {artists.map((ar) => (
            <Link href={`/catalog?q=${encodeURIComponent(ar.name)}`} className="artist-circle" key={ar.id}>
              <Image src={ar.cover} alt={ar.name} width={100} height={100} />
              <div className="nm">{ar.name}</div>
              <div className="g">{ar.genre}</div>
            </Link>
          ))}
        </div>

        {/* ГОРЯЧИЕ АЛЬБОМЫ */}
        <div className="row-head">
          <h2 className="h2">{t("home.hotAlbums")}</h2>
          <Link href="/catalog" className="see">{t("common.seeAll")}</Link>
        </div>
        <div className="hot-grid">
          {hot.map((a) => {
            const artist = db.artists.find((x) => x.id === a.artistId);
            return (
              <Link href={`/album/${a.id}`} key={a.id} className="hot-card">
                <Image src={a.cover} alt={a.title} width={300} height={300} sizes="(max-width: 760px) 45vw, 175px" />
                <div className="meta">
                  <div className="nm">{a.title}</div>
                  <div className="a">{artist?.name}</div>
                  <div className="r" style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Stars value={a.avgRating} size={12} />
                    <span className="muted">{tn("n.reviewsShort", a.reviewCount)}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ГОРЯЧЕЕ ЗА НЕДЕЛЮ */}
        {hotWeek.length > 0 && (
          <>
            <div className="row-head">
              <h2 className="h2">{t("home.hotWeek")}</h2>
            </div>
            <div className="hot-week">
              {hotWeek.map(({ album, cnt }, i) => {
                const artist = db.artists.find((x) => x.id === album.artistId);
                return (
                  <Link href={`/album/${album.id}`} className="hot-week-item" key={album.id}>
                    <span className="rank-ghost">{i + 1}</span>
                    <Image src={album.cover} alt={album.title} width={48} height={48} style={{ borderRadius: 8, objectFit: "cover" }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{album.title}</div>
                      <div style={{ fontSize: 12, color: "var(--mut)" }}>{artist?.name}</div>
                    </div>
                    <span className="badge" style={{ fontSize: 11, padding: "3px 9px", margin: 0 }}>{tn("n.reviewsShort", cnt)}</span>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {/* ЛЕНТА */}
        <div className="row-head">
          <h2 className="h2">{session && myFollowing.length > 0 ? t("home.feedFollowing") : t("home.feed")}</h2>
        </div>
        {feed.map(({ review, user, album }) => {
          const artist = db.artists.find((a) => a.id === album.artistId);
          return (
            <div className="feed-card" key={review.id}>
              <Link href={`/album/${album.id}`}>
                <Image className="feed-cover" src={album.cover} alt={album.title} width={64} height={64} />
              </Link>
              <div className="feed-body">
                <div className="feed-line">
                  <Link href={`/u/${user.id}`} className="feed-who">
                    <Avatar userId={user.id} name={user.name} size={22} />
                    <span>{user.name}</span>
                  </Link>
                  <span className="feed-action">{t("home.rated")}</span>
                  <Link href={`/album/${album.id}`} className="feed-album">{album.title}</Link>
                  {artist && <span className="muted">· {artist.name}</span>}
                </div>
                <Stars value={review.rating} />
                <div className="feed-excerpt">{review.text}</div>
                <div className="feed-meta">
                  <span>{timeAgo(review.date)}</span>
                  <span>♥ {review.likes}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ПРАВАЯ ПАНЕЛЬ */}
      <aside className="rail">
        <div className="rail-card">
          <div className="rail-head">
            <span className="t">{t("home.newReleases")}</span>
            <Link href="/catalog" className="see">{t("common.all")}</Link>
          </div>
          {fresh.map((a) => {
            const artist = db.artists.find((x) => x.id === a.artistId);
            return (
              <Link href={`/album/${a.id}`} className="rail-item" key={a.id}>
                <Image src={a.cover} alt="" width={46} height={46} />
                <div>
                  <div className="nm">{a.title}</div>
                  <div className="s">{artist?.name} · {a.year}</div>
                </div>
                <span className="go" aria-hidden="true">›</span>
              </Link>
            );
          })}
        </div>

        <div className="rail-card">
          <div className="rail-head">
            <span className="t">{t("home.topRated")}</span>
          </div>
          {top5.map((a, i) => (
            <Link href={`/album/${a.id}`} className="rail-item" key={a.id}>
              <span className="rank-ghost">{i + 1}</span>
              <img src={a.cover} alt="" />
              <div>
                <div className="nm">{a.title}</div>
                <div className="s">★ {a.avgRating.toFixed(1)} · {tn("n.reviewsShort", a.reviewCount)}</div>
              </div>
              <span className="go">›</span>
            </Link>
          ))}
        </div>

        <div className="rail-card">
          <div className="rail-head"><span className="t">{t("home.stats")}</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="rail-item" style={{ padding: "4px 0" }}>
              <div>
                <div className="nm">{tn("n.albums", withStats.length)}</div>
                <div className="s">{tn("n.reviews", db.reviews.length)} · {tn("n.critics", db.users.length)}</div>
              </div>
            </div>
          </div>
          <Link
            href="/catalog"
            className="btn btn-ghost"
            style={{ display: "block", textAlign: "center", marginTop: 12, fontSize: 12, padding: "8px 16px" }}
          >
            {t("home.addAlbum")}
          </Link>
        </div>
      </aside>
    </div>
  );
}
