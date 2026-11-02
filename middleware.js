import { NextResponse } from "next/server";
import { normalizeLang, LANG_COOKIE } from "./lib/i18n";

// ?lang=en / ?lang=ru — запоминаем выбор в cookie и убираем параметр из адреса
export function middleware(req) {
  const lang = normalizeLang(req.nextUrl.searchParams.get("lang"));
  if (!req.nextUrl.searchParams.has("lang")) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.searchParams.delete("lang");
  const res = NextResponse.redirect(url);
  if (lang) res.cookies.set(LANG_COOKIE, lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return res;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|logo.jpg|.*\.(?:png|jpg|svg)$).*)"],
};
