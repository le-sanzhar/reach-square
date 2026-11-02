"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useT } from "../../components/I18nProvider";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const { t } = useT();

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await signIn("credentials", { email, password, redirect: false });
    setBusy(false);
    if (res?.ok) {
      router.push("/");
      router.refresh();
    } else {
      setError(t("auth.badCredentials"));
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="h1">{t("auth.signIn")}</h1>
        <form onSubmit={submit} className="auth-form">
          <input
            type="email" name="email" autoComplete="email" spellCheck={false}
            placeholder="Email" aria-label="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} required
          />
          <input
            type="password" name="password" autoComplete="current-password"
            placeholder={t("auth.password")} aria-label={t("auth.password")}
            value={password} onChange={(e) => setPassword(e.target.value)} required
          />
          {error && <div className="auth-error">{error}</div>}
          <button className="btn" disabled={busy}>{busy ? t("auth.signingIn") : t("auth.signIn")}</button>
        </form>
        <div className="auth-link">
          {t("auth.noAccount")} <Link href="/register">{t("auth.toRegister")}</Link>
        </div>
        <div className="auth-demo">
          <div className="auth-demo-title">{t("auth.demoTitle")}</div>
          <div className="auth-demo-hint">{t("auth.demoHint")}</div>
        </div>
      </div>
    </div>
  );
}
