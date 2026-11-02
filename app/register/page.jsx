"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useT } from "../../components/I18nProvider";

export default function RegisterPage() {
  const [name, setName] = useState("");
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
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setBusy(false);
      setError(data.error || t("auth.registerFailed"));
      return;
    }
    await signIn("credentials", { email, password, redirect: false });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h1 className="h1">{t("auth.register")}</h1>
        <form onSubmit={submit} className="auth-form">
          <input
            type="text" name="name" autoComplete="name"
            placeholder={t("auth.name")} aria-label={t("auth.name")}
            value={name} onChange={(e) => setName(e.target.value)} required
          />
          <input
            type="email" name="email" autoComplete="email" spellCheck={false}
            placeholder="Email" aria-label="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} required
          />
          <input
            type="password" name="password" autoComplete="new-password"
            placeholder={t("auth.passwordMin")} aria-label={t("auth.password")}
            value={password} onChange={(e) => setPassword(e.target.value)}
            required minLength={6}
          />
          {error && <div className="auth-error">{error}</div>}
          <button className="btn" disabled={busy}>{busy ? t("auth.creating") : t("auth.create")}</button>
        </form>
        <div className="auth-link">
          {t("auth.haveAccount")} <Link href="/login">{t("auth.signIn")}</Link>
        </div>
      </div>
    </div>
  );
}
