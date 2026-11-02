import "./globals.css";
import Header from "../components/Header";
import Topbar from "../components/Topbar";
import PlayerBar from "../components/PlayerBar";
import BottomNav from "../components/BottomNav";
import AuthProvider from "../components/AuthProvider";
import I18nProvider from "../components/I18nProvider";
import { getT } from "../lib/i18n/server";

export function generateMetadata() {
  const { t } = getT();
  return {
    title: "Reach 2 — The Independent Music Platform",
    description: t("meta.description"),
  };
}

export default function RootLayout({ children }) {
  const { lang, t } = getT();
  return (
    <html lang={lang}>
      <head>
        <meta name="theme-color" content="#06060f" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">{t("layout.skip")}</a>
        <I18nProvider lang={lang}>
          <AuthProvider>
            <div className="app">
              <Header />
              <main className="main" id="main-content">
                <Topbar />
                {children}
              </main>
            </div>
            <PlayerBar />
            <BottomNav />
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
