import { cookies, headers } from "next/headers";
import { detectLang, makeT, LANG_COOKIE } from "./index";

// Язык текущего запроса (server components и route handlers)
export function getLang() {
  return detectLang({
    cookie: cookies().get(LANG_COOKIE)?.value,
    acceptLanguage: headers().get("accept-language"),
    demoLang: process.env.DEMO_LANG,
  });
}

export function getT() {
  return makeT(getLang());
}
