import fs from "fs";
import path from "path";

// По умолчанию — англоязычный демо-набор data/db.en.json (генерируется `npm run seed:en`).
// DEMO_LANG=ru — русский набор data/db.json.
const DB_FILE = process.env.DEMO_LANG === "ru" ? "db.json" : "db.en.json";
const DB_PATH = path.join(process.cwd(), "data", DB_FILE);

const EMPTY = { artists: [], albums: [], users: [], reviews: [] };

export function getDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return EMPTY;
  }
}

export function saveDB(db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

export function albumWithStats(db, album) {
  const reviews = db.reviews.filter((r) => r.albumId === album.id);
  const avg =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0;
  return { ...album, reviewCount: reviews.length, avgRating: avg };
}

export function wordCount(text) {
  return (text || "").trim().split(/\s+/).filter(Boolean).length;
}
