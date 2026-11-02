// Reach 2 — словарь интерфейса (ru — по умолчанию, en — для англоязычного режима).
// Файл без серверных импортов: его можно использовать и в server, и в client компонентах.
// Плюральные формы — объекты с ключами Intl.PluralRules (one / few / many / other),
// {n} и другие {переменные} подставляются при вызове.

export const LANGS = ["ru", "en"];
export const DEFAULT_LANG = "ru";
export const LANG_COOKIE = "lang";

const ru = {
  // layout / meta
  "meta.description": "Настоящие рецензии на независимую музыку. Оценивай, пиши, следи за вкусом друзей.",
  "layout.skip": "Перейти к контенту",

  // навигация
  "nav.aria": "Основная навигация",
  "nav.mobileAria": "Навигация",
  "nav.home": "Главная",
  "nav.catalog": "Каталог",
  "nav.people": "Слушатели",
  "nav.myProfile": "Мой профиль",
  "nav.profile": "Профиль",
  "nav.tagline1": "Независимая музыка.",
  "nav.tagline2": "Настоящие рецензии.",
  "lang.aria": "Язык интерфейса",

  // топбар
  "top.searchPlaceholder": "Найти альбом или артиста…",
  "top.searchAria": "Поиск",
  "top.signOut": "Выйти",
  "top.signIn": "Войти",

  // общее
  "common.seeAll": "Все →",
  "common.all": "Все",
  "common.cancel": "Отмена",
  "common.delete": "Удалить",
  "common.save": "Сохранить",
  "common.error": "Ошибка",
  "common.searchFor": "Поиск: «{q}»",
  "common.anon": "Аноним",
  "common.runSeedBefore": "Запусти ",
  "stars.of5": "{v} из 5",

  // главная
  "home.emptyTitle": "Каталог пока пустой",
  "home.emptyRunAfter": " — скрипт затянет реальные альбомы из iTunes,",
  "home.emptyManual": "или добавь альбом вручную на странице «Каталог».",
  "home.albumOfWeek": "Альбом недели",
  "home.listen": "▶ СЛУШАТЬ",
  "home.readReviews": "Читать рецензии",
  "home.popularArtists": "Популярные артисты",
  "home.hotAlbums": "Горячие альбомы",
  "home.hotWeek": "Горячее за неделю",
  "home.feedFollowing": "Лента подписок",
  "home.feed": "Лента",
  "home.rated": "оценил(а)",
  "home.newReleases": "Новые релизы",
  "home.topRated": "Топ по оценкам",
  "home.stats": "Статистика",
  "home.addAlbum": "+ Добавить альбом",

  // каталог
  "catalog.eyebrow": "Каталог",
  "catalog.allReleases": "Все релизы",
  "catalog.emptyTitle": "Здесь пока ничего нет",
  "catalog.emptySearch": "В каталоге не нашлось — найди этот альбом в iTunes через поиск справа и добавь в один клик.",
  "catalog.emptySeedAfter": " или добавь альбом через поиск справа.",
  "catalog.prev": "← Назад",
  "catalog.next": "Вперёд →",
  "catalog.howTitle": "Как это работает",
  "catalog.howText": "Поиск идёт по реальной базе iTunes — метаданные, обложки и превью подтягиваются официальным API. Никаких мок-данных.",

  // импорт из iTunes
  "import.title": "Добавить альбом из iTunes",
  "import.placeholder": "Найди любой альбом или артиста…",
  "import.aria": "Поиск альбома в iTunes",
  "import.added": "Альбом добавлен в каталог ✅",
  "import.failed": "Не удалось импортировать",
  "import.add": "+ Добавить",

  // альбом
  "album.openApple": "Открыть в Apple Music ↗",
  "album.yourRating": "Ваша оценка",
  "album.tracklist": "Треклист",
  "album.pause": "Пауза",
  "album.preview": "Превью",
  "album.previewNote": "▶ — официальные 30-секундные превью (iTunes). Полные треки — по ссылкам выше.",

  // рецензии
  "reviews.title": "Рецензии",
  "reviews.sortNew": "Новые",
  "reviews.sortPopular": "Популярные",
  "reviews.empty": "Пока ни одной рецензии. Стань первым — выше есть форма 👆",
  "reviews.ratingOnly": "только оценка",
  "reviews.deleteAria": "Удалить рецензию",
  "like.add": "Поставить лайк",
  "like.remove": "Убрать лайк",
  "like.signIn": "Войди чтобы ставить лайки",

  // форма рецензии
  "form.title": "Написать рецензию",
  "form.signInBefore": "Чтобы оставить рецензию или оценку,",
  "form.signInLink": "войди в аккаунт",
  "form.ratingAria": "Оценка",
  "form.hintLyrics": "🎤 текст",
  "form.hintLyricsText": "Тексты здесь ",
  "form.hintBeat": "🥁 бит",
  "form.hintBeatText": "Бит и продакшн ",
  "form.hintMood": "🌫 атмосфера",
  "form.hintMoodText": "По атмосфере альбом напоминает ",
  "form.hintFor": "🎯 кому зайдёт",
  "form.hintForText": "Этот релиз стоит послушать тем, кто ",
  "form.placeholder": "Что ты думаешь об этом альбоме? Можно коротко, можно развёрнуто — или просто поставь оценку выше.",
  "form.textAria": "Текст рецензии",
  "form.realReview": "✓ Это уже настоящая рецензия",
  "form.moreToSay": "— можно ещё раскрыть",
  "form.ratingOnly": "Только оценка",
  "form.publishing": "Публикуем…",
  "form.publishReview": "Опубликовать рецензию",
  "form.publish": "Опубликовать",
  "form.savedRating": "Оценка сохранена ★",
  "form.published": "Рецензия опубликована 🎉",
  "form.failed": "Не получилось опубликовать — попробуй ещё раз",

  // плеер
  "player.prev": "Предыдущий",
  "player.next": "Следующий",
  "player.pause": "Пауза",
  "player.play": "Играть",
  "player.seek": "Перемотка",
  "player.note": "30-сек превью · iTunes",

  // слушатели
  "people.eyebrow": "Сообщество",
  "people.title": "Слушатели",
  "people.placeholder": "Найти слушателя…",
  "people.emptyTitle": "Никого не нашлось",
  "people.emptyText": "Попробуй другой запрос",

  // профиль
  "profile.opening": "Открываем профиль…",
  "profile.avgRating": "средняя оценка",
  "profile.favGenres": "любимые жанры",
  "profile.history": "История оценок",
  "profile.emptyTitle": "Пока пусто",
  "profile.emptyText": "Музыкальная идентичность строится из рецензий. Найди альбом в каталоге и напиши первую.",
  "profile.edit": "Редактировать профиль",
  "profile.namePlaceholder": "Имя",
  "profile.bioPlaceholder": "О себе (необязательно)",
  "follow.following": "Вы подписаны",
  "follow.follow": "Подписаться",

  // вход / регистрация
  "auth.signIn": "Войти",
  "auth.signingIn": "Входим…",
  "auth.badCredentials": "Неверный email или пароль",
  "auth.password": "Пароль",
  "auth.noAccount": "Нет аккаунта?",
  "auth.toRegister": "Зарегистрироваться",
  "auth.demoTitle": "Демо-аккаунты",
  "auth.demoHint": "Email: aidar@demo.reach2 · Пароль: demo123",
  "auth.register": "Регистрация",
  "auth.name": "Имя",
  "auth.passwordMin": "Пароль (минимум 6 символов)",
  "auth.creating": "Создаём…",
  "auth.create": "Создать аккаунт",
  "auth.haveAccount": "Уже есть аккаунт?",
  "auth.registerFailed": "Не получилось зарегистрироваться",

  // 404
  "nf.title": "Страница не найдена",
  "nf.text": "Такого адреса не существует — возможно, он изменился или был удалён.",
  "nf.home": "На главную",

  // ошибки API
  "api.fillAll": "Заполни все поля",
  "api.passwordShort": "Пароль — минимум 6 символов",
  "api.emailTaken": "Этот email уже зарегистрирован",
  "api.signInRequired": "Нужно войти в аккаунт",
  "api.signIn": "Нужно войти",
  "api.badRequest": "Некорректный запрос",
  "api.albumNotFound": "Альбом не найден",
  "api.ratingRange": "Оценка должна быть от 1 до 5",
  "api.alreadyRated": "Ты уже оценил этот альбом",
  "api.notFound": "Не найдено",
  "api.forbidden": "Нет доступа",
  "api.nameEmpty": "Имя не может быть пустым",
  "api.userNotFound": "Пользователь не найден",
  "api.selfFollow": "Нельзя подписаться на себя",
  "api.itunesDown": "iTunes недоступен",
  "api.noCollectionId": "Нет collectionId",
  "api.itunesAlbumNotFound": "Альбом не найден в iTunes",

  // время
  "time.justNow": "только что",
  "time.min": "{n} мин назад",
  "time.hour": "{n} ч назад",
  "time.yesterday": "вчера",
  "time.days": "{n} дн назад",
  "time.months": "{n} мес назад",

  // плюралы
  "n.reviews": { one: "{n} рецензия", few: "{n} рецензии", many: "{n} рецензий", other: "{n} рецензии" },
  "n.reviewsWord": { one: "рецензия", few: "рецензии", many: "рецензий", other: "рецензии" },
  "n.reviewsShort": "{n} рец.",
  "n.albums": { one: "{n} альбом", few: "{n} альбома", many: "{n} альбомов", other: "{n} альбома" },
  "n.critics": { one: "{n} критик", few: "{n} критика", many: "{n} критиков", other: "{n} критика" },
  "n.followersShort": "{n} подписч.",
  "n.followingWord": { one: "подписка", few: "подписки", many: "подписок", other: "подписки" },
  "n.followersWord": { one: "подписчик", few: "подписчика", many: "подписчиков", other: "подписчика" },
  "n.words": { one: "{n} слово", few: "{n} слова", many: "{n} слов", other: "{n} слова" },
};

const en = {
  "meta.description": "Real reviews of independent music. Rate albums, write reviews, follow your friends' taste.",
  "layout.skip": "Skip to content",

  "nav.aria": "Main navigation",
  "nav.mobileAria": "Navigation",
  "nav.home": "Home",
  "nav.catalog": "Catalog",
  "nav.people": "Listeners",
  "nav.myProfile": "My profile",
  "nav.profile": "Profile",
  "nav.tagline1": "Independent music.",
  "nav.tagline2": "Real reviews.",
  "lang.aria": "Interface language",

  "top.searchPlaceholder": "Search albums or artists…",
  "top.searchAria": "Search",
  "top.signOut": "Sign out",
  "top.signIn": "Sign in",

  "common.seeAll": "See all →",
  "common.all": "All",
  "common.cancel": "Cancel",
  "common.delete": "Delete",
  "common.save": "Save",
  "common.error": "Error",
  "common.searchFor": "Search: “{q}”",
  "common.anon": "Anonymous",
  "common.runSeedBefore": "Run ",
  "stars.of5": "{v} out of 5",

  "home.emptyTitle": "The catalog is empty",
  "home.emptyRunAfter": " — the script pulls real albums from iTunes,",
  "home.emptyManual": "or add an album manually on the “Catalog” page.",
  "home.albumOfWeek": "Album of the week",
  "home.listen": "▶ LISTEN",
  "home.readReviews": "Read reviews",
  "home.popularArtists": "Popular artists",
  "home.hotAlbums": "Hot albums",
  "home.hotWeek": "Hot this week",
  "home.feedFollowing": "Following feed",
  "home.feed": "Feed",
  "home.rated": "rated",
  "home.newReleases": "New releases",
  "home.topRated": "Top rated",
  "home.stats": "Stats",
  "home.addAlbum": "+ Add album",

  "catalog.eyebrow": "Catalog",
  "catalog.allReleases": "All releases",
  "catalog.emptyTitle": "Nothing here yet",
  "catalog.emptySearch": "Not in the catalog yet — find this album in iTunes using the search on the right and add it in one click.",
  "catalog.emptySeedAfter": " or add an album using the search on the right.",
  "catalog.prev": "← Previous",
  "catalog.next": "Next →",
  "catalog.howTitle": "How it works",
  "catalog.howText": "Search runs against the real iTunes database — metadata, covers and previews come from the official API. No mock data.",

  "import.title": "Add an album from iTunes",
  "import.placeholder": "Find any album or artist…",
  "import.aria": "Search iTunes albums",
  "import.added": "Album added to the catalog ✅",
  "import.failed": "Import failed",
  "import.add": "+ Add",

  "album.openApple": "Open in Apple Music ↗",
  "album.yourRating": "Your rating",
  "album.tracklist": "Tracklist",
  "album.pause": "Pause",
  "album.preview": "Preview",
  "album.previewNote": "▶ — official 30-second previews (iTunes). Full tracks via the links above.",

  "reviews.title": "Reviews",
  "reviews.sortNew": "Newest",
  "reviews.sortPopular": "Popular",
  "reviews.empty": "No reviews yet. Be the first — the form is right above 👆",
  "reviews.ratingOnly": "rating only",
  "reviews.deleteAria": "Delete review",
  "like.add": "Like",
  "like.remove": "Unlike",
  "like.signIn": "Sign in to like reviews",

  "form.title": "Write a review",
  "form.signInBefore": "To leave a review or a rating,",
  "form.signInLink": "sign in",
  "form.ratingAria": "Rating",
  "form.hintLyrics": "🎤 lyrics",
  "form.hintLyricsText": "The lyrics here ",
  "form.hintBeat": "🥁 beat",
  "form.hintBeatText": "The beat and production ",
  "form.hintMood": "🌫 mood",
  "form.hintMoodText": "The mood of the album reminds me of ",
  "form.hintFor": "🎯 who it's for",
  "form.hintForText": "This release is worth a listen if you ",
  "form.placeholder": "What do you think of this album? Keep it short or go deep — or just leave a rating above.",
  "form.textAria": "Review text",
  "form.realReview": "✓ Now that's a real review",
  "form.moreToSay": "— there's room to say more",
  "form.ratingOnly": "Rating only",
  "form.publishing": "Publishing…",
  "form.publishReview": "Publish review",
  "form.publish": "Publish",
  "form.savedRating": "Rating saved ★",
  "form.published": "Review published 🎉",
  "form.failed": "Couldn't publish — please try again",

  "player.prev": "Previous",
  "player.next": "Next",
  "player.pause": "Pause",
  "player.play": "Play",
  "player.seek": "Seek",
  "player.note": "30-sec preview · iTunes",

  "people.eyebrow": "Community",
  "people.title": "Listeners",
  "people.placeholder": "Find a listener…",
  "people.emptyTitle": "No one found",
  "people.emptyText": "Try a different search",

  "profile.opening": "Opening your profile…",
  "profile.avgRating": "average rating",
  "profile.favGenres": "favorite genres",
  "profile.history": "Rating history",
  "profile.emptyTitle": "Nothing here yet",
  "profile.emptyText": "Your music identity is built from reviews. Find an album in the catalog and write your first one.",
  "profile.edit": "Edit profile",
  "profile.namePlaceholder": "Name",
  "profile.bioPlaceholder": "About you (optional)",
  "follow.following": "Following",
  "follow.follow": "Follow",

  "auth.signIn": "Sign in",
  "auth.signingIn": "Signing in…",
  "auth.badCredentials": "Wrong email or password",
  "auth.password": "Password",
  "auth.noAccount": "No account?",
  "auth.toRegister": "Sign up",
  "auth.demoTitle": "Demo accounts",
  "auth.demoHint": "Email: aidar@demo.reach2 · Password: demo123",
  "auth.register": "Sign up",
  "auth.name": "Name",
  "auth.passwordMin": "Password (at least 6 characters)",
  "auth.creating": "Creating…",
  "auth.create": "Create account",
  "auth.haveAccount": "Already have an account?",
  "auth.registerFailed": "Couldn't sign up",

  "nf.title": "Page not found",
  "nf.text": "This address doesn't exist — it may have changed or been removed.",
  "nf.home": "Go home",

  "api.fillAll": "Please fill in all fields",
  "api.passwordShort": "Password must be at least 6 characters",
  "api.emailTaken": "This email is already registered",
  "api.signInRequired": "Please sign in",
  "api.signIn": "Please sign in",
  "api.badRequest": "Bad request",
  "api.albumNotFound": "Album not found",
  "api.ratingRange": "Rating must be between 1 and 5",
  "api.alreadyRated": "You have already rated this album",
  "api.notFound": "Not found",
  "api.forbidden": "Access denied",
  "api.nameEmpty": "Name can't be empty",
  "api.userNotFound": "User not found",
  "api.selfFollow": "You can't follow yourself",
  "api.itunesDown": "iTunes is unavailable",
  "api.noCollectionId": "Missing collectionId",
  "api.itunesAlbumNotFound": "Album not found in iTunes",

  "time.justNow": "just now",
  "time.min": "{n} min ago",
  "time.hour": "{n} h ago",
  "time.yesterday": "yesterday",
  "time.days": { one: "{n} day ago", other: "{n} days ago" },
  "time.months": { one: "{n} month ago", other: "{n} months ago" },

  "n.reviews": { one: "{n} review", other: "{n} reviews" },
  "n.reviewsWord": { one: "review", other: "reviews" },
  "n.reviewsShort": { one: "{n} review", other: "{n} reviews" },
  "n.albums": { one: "{n} album", other: "{n} albums" },
  "n.critics": { one: "{n} critic", other: "{n} critics" },
  "n.followersShort": { one: "{n} follower", other: "{n} followers" },
  "n.followingWord": { one: "following", other: "following" },
  "n.followersWord": { one: "follower", other: "followers" },
  "n.words": { one: "{n} word", other: "{n} words" },
};

export const dict = { ru, en };

export function normalizeLang(value) {
  const v = String(value || "").toLowerCase().slice(0, 2);
  return LANGS.includes(v) ? v : null;
}

// Язык из заголовка Accept-Language: первый по приоритету из поддерживаемых
export function langFromAcceptLanguage(header) {
  if (!header) return null;
  const prefs = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag, q: q ? parseFloat(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((p) => p.tag && p.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const p of prefs) {
    const lang = normalizeLang(p.tag);
    if (lang) return lang;
  }
  return null;
}

// Порядок: явный выбор (cookie) → DEMO_LANG=en → язык браузера → русский
export function detectLang({ cookie, acceptLanguage, demoLang } = {}) {
  return (
    normalizeLang(cookie) ||
    (demoLang === "en" ? "en" : null) ||
    langFromAcceptLanguage(acceptLanguage) ||
    DEFAULT_LANG
  );
}

const pluralRules = {};
function pluralForm(lang, n, forms) {
  if (typeof forms === "string") return forms;
  const rules = (pluralRules[lang] ||= new Intl.PluralRules(lang));
  const cat = rules.select(n);
  return forms[cat] ?? forms.other ?? forms.many ?? "";
}

function fill(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""));
}

export function makeT(lang) {
  const l = normalizeLang(lang) || DEFAULT_LANG;
  const table = dict[l];

  function raw(key) {
    return table[key] ?? dict[DEFAULT_LANG][key] ?? key;
  }

  // Обычная строка
  function t(key, vars) {
    const s = raw(key);
    return fill(typeof s === "string" ? s : pluralForm(l, 0, s), vars);
  }

  // Строка с числом и правильной формой множественного числа
  function tn(key, n, vars) {
    return fill(pluralForm(l, n, raw(key)), { n, ...vars });
  }

  function timeAgo(iso) {
    const diff = Date.now() - new Date(iso).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return t("time.justNow");
    if (m < 60) return tn("time.min", m);
    const h = Math.floor(m / 60);
    if (h < 24) return tn("time.hour", h);
    const d = Math.floor(h / 24);
    if (d === 1) return t("time.yesterday");
    if (d < 30) return tn("time.days", d);
    return tn("time.months", Math.floor(d / 30));
  }

  return { lang: l, t, tn, timeAgo };
}
