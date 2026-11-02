import Link from "next/link";
import Image from "next/image";
import { getDB, albumWithStats } from "../../lib/db";
import { getT } from "../../lib/i18n/server";
import Stars from "../../components/Stars";
import ImportSearch from "../../components/ImportSearch";

export const dynamic = "force-dynamic";

const PER_PAGE = 24;

export default function CatalogPage({ searchParams }) {
  const db = getDB();
  const { t } = getT();
  const genre = searchParams?.genre || "";
  const q = (searchParams?.q || "").toLowerCase().trim();
  const page = Math.max(1, parseInt(searchParams?.page || "1", 10));

  const genres = [...new Set(db.albums.map((a) => a.genre))].sort();
  const allAlbums = db.albums
    .filter((a) => !genre || a.genre === genre)
    .filter((a) => {
      if (!q) return true;
      const artist = db.artists.find((x) => x.id === a.artistId);
      return (
        a.title.toLowerCase().includes(q) ||
        (artist?.name || "").toLowerCase().includes(q)
      );
    })
    .map((a) => albumWithStats(db, a))
    .sort((a, b) => b.reviewCount - a.reviewCount);

  const totalPages = Math.max(1, Math.ceil(allAlbums.length / PER_PAGE));
  const albums = allAlbums.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function pageUrl(p) {
    const params = new URLSearchParams();
    if (genre) params.set("genre", genre);
    if (q) params.set("q", searchParams.q);
    if (p > 1) params.set("page", p);
    const s = params.toString();
    return `/catalog${s ? `?${s}` : ""}`;
  }

  return (
    <div>
      <div className="eyebrow">{t("catalog.eyebrow")}</div>
      <h1 className="h1">{q ? t("common.searchFor", { q: searchParams.q }) : t("catalog.allReleases")}</h1>

      <div className="cols" style={{ marginTop: 20 }}>
        <div>
          <div className="filters">
            <Link href="/catalog" className={!genre ? "on" : ""}>{t("common.all")}</Link>
            {genres.map((g) => (
              <Link
                key={g}
                href={`/catalog?genre=${encodeURIComponent(g)}`}
                className={genre === g ? "on" : ""}
              >
                {g}
              </Link>
            ))}
          </div>

          {albums.length === 0 ? (
            <div className="empty">
              <div className="h2">{t("catalog.emptyTitle")}</div>
              <p>{q ? t("catalog.emptySearch") : <>{t("common.runSeedBefore")}<code>npm run seed</code>{t("catalog.emptySeedAfter")}</>}</p>
            </div>
          ) : (
            <>
              <div className="grid">
                {albums.map((a) => {
                  const artist = db.artists.find((x) => x.id === a.artistId);
                  return (
                    <Link href={`/album/${a.id}`} className="album-card" key={a.id}>
                      <Image src={a.cover} alt={a.title} width={300} height={300} sizes="(max-width: 760px) 45vw, 175px" />
                      <div className="meta">
                        <div className="nm">{a.title}</div>
                        <div className="a">{artist?.name}</div>
                        <div className="r">
                          <Stars value={a.avgRating} size={12} />
                          <span className="muted">{a.reviewCount}</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
              {totalPages > 1 && (
                <div className="pagination">
                  {page > 1 && <Link href={pageUrl(page - 1)} className="page-btn">{t("catalog.prev")}</Link>}
                  <span className="page-info">{page} / {totalPages}</span>
                  {page < totalPages && <Link href={pageUrl(page + 1)} className="page-btn">{t("catalog.next")}</Link>}
                </div>
              )}
            </>
          )}
        </div>

        <aside>
          <ImportSearch />
          <div className="panel" style={{ marginTop: 16 }}>
            <div className="eyebrow">{t("catalog.howTitle")}</div>
            <p className="small muted">{t("catalog.howText")}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
