// Reach 2 — англоязычный демо-набор для записи демо на английском.
// Запуск: npm run seed:en  →  data/db.en.json (используется, если задан DEMO_LANG=en)
// Берёт data/db.json как есть: альбомы, артисты, треки, оценки, даты и лайки не меняются.
// Переводятся только сгенерированные сидом тексты рецензий (по предложениям из seed.mjs),
// био и кириллические имена демо-пользователей. Названия альбомов/артистов из iTunes — имена собственные.

import fs from "fs";
import path from "path";

const SENTENCES = {
  // OPENERS
  "Включил этот альбом без особых ожиданий, а в итоге переслушал три раза подряд.":
    "Put this album on with no real expectations and ended up playing it three times in a row.",
  "Это тот случай, когда обложка обещает одно, а внутри тебя ждёт совсем другое — в хорошем смысле.":
    "This is one of those cases where the cover promises one thing and the music delivers something else entirely — in a good way.",
  "Долго откладывал знакомство с этим релизом и зря: он оказался гораздо глубже, чем я думал.":
    "I put off listening to this release for way too long — it turned out to be much deeper than I expected.",
  "Первое прослушивание оставило меня в лёгком недоумении, но со второго раза всё встало на свои места.":
    "The first listen left me a little puzzled, but on the second one everything clicked into place.",
  "Редко пишу рецензии сразу после первого прослушивания, но здесь не удержался.":
    "I rarely write a review right after the first listen, but this time I couldn't help it.",
  "Наткнулся на этот альбом через ленту друзей и теперь он живёт у меня в плеере вторую неделю.":
    "Found this album through my friends' feed, and it's been living in my player for two weeks now.",
  // MIDDLES
  "Продакшн здесь дышит: пространство между инструментами выстроено так, что каждая деталь слышна, ничего не давит и не перегружает.":
    "The production really breathes: the space between the instruments is built so that every detail comes through and nothing feels crowded or overloaded.",
  "Вокал сидит в миксе идеально — не выпирает, но и не тонет, а тексты цепляют образами, которые потом крутятся в голове.":
    "The vocals sit perfectly in the mix — never pushed too far forward, never buried — and the lyrics hook you with images that stay in your head.",
  "Басовая линия и ударные держат всю конструкцию, и даже в самых тихих местах есть внутреннее напряжение, которое не отпускает.":
    "The bass line and drums hold the whole thing together, and even the quietest moments carry a tension that never lets go.",
  "Атмосфера густая, почти осязаемая: это музыка для поздних поездок по городу, когда фонари сливаются в одну линию.":
    "The atmosphere is thick, almost tangible: this is music for late-night drives through the city, when the streetlights blur into one line.",
  "Аранжировки минималистичные, но каждое решение звучит осознанно — никакого шума ради шума.":
    "The arrangements are minimal, but every choice sounds deliberate — no noise for the sake of noise.",
  "Слышно, что артист не пытался попасть в тренды, а делал ровно то, что хотел, и эта честность подкупает сильнее любых хитов.":
    "You can hear that the artist wasn't chasing trends but making exactly what they wanted, and that honesty wins me over more than any hit could.",
  // DETAILS
  "Особенно зашла середина альбома — там есть пара треков, ради которых стоит слушать всё целиком, без перемотки.":
    "The middle of the album hit me hardest — there are a couple of tracks there worth hearing the whole thing for, no skipping.",
  "Открывающий трек задаёт настроение настолько точно, что дальше уже невозможно остановиться.":
    "The opening track sets the mood so precisely that there's no stopping after it.",
  "Финальная композиция собирает весь альбом в одну точку — давно не слышал настолько правильного завершения.":
    "The closing track ties the whole album together — I haven't heard an ending this right in a long time.",
  "Есть один трек ближе к концу, который я уже отправил трём друзьям — и все трое вернулись с вопросом «что это было и где брать ещё».":
    "There's one track near the end that I've already sent to three friends — and all three came back asking “what was that and where do I get more?”",
  "Местами слышны неожиданные влияния, и эти повороты делают прослушивание похожим на хорошее путешествие без карты.":
    "Unexpected influences pop up here and there, and those turns make the listen feel like a good trip without a map.",
  // CLOSERS
  "В итоге — твёрдая рекомендация всем, кто устал от одинаковых плейлистов из алгоритмов.":
    "Bottom line: a solid recommendation for anyone tired of identical algorithm playlists.",
  "Не идеально, и пара моментов спорные, но это живая музыка, а не продукт — и это главное.":
    "Not perfect, and a couple of moments are debatable, but this is living music, not a product — and that's what matters.",
  "Буду следить за артистом дальше: если следующий релиз будет на этом уровне, мы все о нём ещё услышим.":
    "I'll keep following this artist: if the next release is on this level, we'll all be hearing a lot more about them.",
  "Поставил бы и выше, если бы было куда — слушайте обязательно.":
    "I'd rate it higher if I could — a must-listen.",
  "Это уже не первый раз, когда независимая сцена даёт больше эмоций, чем весь топ-чарт вместе взятый.":
    "Not the first time the independent scene has delivered more emotion than the entire top chart combined.",
};

const NAMES = { "Айдар": "Aidar", "Тимур": "Timur", "Марк": "Mark", "Ержан": "Yerzhan" };

const BIOS = {
  "Ищу Q-Pop до того, как он станет мейнстримом": "Finding Q-Pop before it goes mainstream",
  "dream pop, shoegaze и всё, что звучит как туман": "dream pop, shoegaze and anything that sounds like fog",
  "Хип-хоп головного мозга. Скриптонит > всё": "Hip-hop on the brain. Scriptonite > everything",
  "Слушаю инди, пишу длинные рецензии, не извиняюсь": "I listen to indie, write long reviews and don't apologize",
  "Пост-панк это не жанр, это состояние": "Post-punk isn't a genre, it's a state of mind",
  "Первая нашла половину твоих любимых артистов": "Found half of your favorite artists before you did",
  "Фонк, синтвейв и странные находки с третьей страницы поиска": "Phonk, synthwave and weird finds from page three of the search results",
  "Если альбом короче 30 минут — уже хорошо": "If an album is under 30 minutes, that's already a good sign",
};

// Текст рецензии из сида — это предложения из SENTENCES через пробел.
// Разбираем жадно с начала строки; если что-то не сошлось — возвращаем null (текст останется как есть).
const KNOWN = Object.keys(SENTENCES).sort((a, b) => b.length - a.length);
function translateReview(text) {
  let rest = text.trim();
  const out = [];
  while (rest) {
    const hit = KNOWN.find((s) => rest.startsWith(s));
    if (!hit) return null;
    out.push(SENTENCES[hit]);
    rest = rest.slice(hit.length).trimStart();
  }
  return out.join(" ");
}

const src = path.join(process.cwd(), "data", "db.json");
const dst = path.join(process.cwd(), "data", "db.en.json");
const db = JSON.parse(fs.readFileSync(src, "utf-8"));

let reviewsDone = 0;
const reviewsLeft = [];
const reviews = db.reviews.map((r) => {
  if (!r.text) return r;
  const en = translateReview(r.text);
  if (en === null) { reviewsLeft.push(r.id); return r; }
  reviewsDone++;
  return { ...r, text: en };
});

const usersLeft = [];
const users = db.users.map((u) => {
  const name = NAMES[u.name] ?? u.name;
  const bio = u.bio ? BIOS[u.bio] ?? u.bio : u.bio;
  if (/[а-яё]/i.test(name) || /[а-яё]/i.test(bio || "")) usersLeft.push(u.id);
  return { ...u, name, bio };
});

fs.writeFileSync(dst, JSON.stringify({ ...db, users, reviews }, null, 2));
console.log(`✅ data/db.en.json: переведено рецензий ${reviewsDone}/${db.reviews.filter((r) => r.text).length}, пользователей ${users.length - usersLeft.length}/${users.length}`);
if (reviewsLeft.length) console.warn(`⚠️  Не из шаблонов сида, оставлены как есть: ${reviewsLeft.join(", ")}`);
if (usersLeft.length) console.warn(`⚠️  Пользователи с кириллицей в имени/био: ${usersLeft.join(", ")}`);
