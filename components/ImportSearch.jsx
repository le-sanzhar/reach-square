"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useT } from "./I18nProvider";

export default function ImportSearch() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(null);
  const [toast, setToast] = useState("");
  const router = useRouter();
  const params = useSearchParams();
  const { t } = useT();

  useEffect(() => {
    const init = params.get("q");
    if (init) setQ(init);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (q.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`/api/import?q=${encodeURIComponent(q)}`)
        .then((r) => r.json())
        .then((d) => setResults(d.results || []))
        .catch(() => setResults([]));
    }, 400);
    return () => clearTimeout(timer);
  }, [q]);

  async function add(col) {
    setBusy(col.collectionId);
    const res = await fetch("/api/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ collectionId: col.collectionId }),
    });
    setBusy(null);
    if (res.ok) {
      const { albumId } = await res.json();
      setToast(t("import.added"));
      setTimeout(() => setToast(""), 2000);
      setQ("");
      setResults([]);
      router.push(`/album/${albumId}`);
      router.refresh();
    } else {
      setToast(t("import.failed"));
      setTimeout(() => setToast(""), 2500);
    }
  }

  return (
    <div className="panel import-box">
      <div className="eyebrow">{t("import.title")}</div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("import.placeholder")}
        aria-label={t("import.aria")}
      />
      {results.map((r) => (
        <div className="import-result" key={r.collectionId}>
          <Image src={r.artworkUrl100} alt="" width={42} height={42} />
          <div className="meta">
            <div style={{ fontWeight: 600 }}>{r.collectionName}</div>
            <div className="muted">{r.artistName} · {r.primaryGenreName}</div>
          </div>
          <button
            className="btn btn-ghost"
            style={{ padding: "6px 14px", fontSize: 13 }}
            disabled={busy === r.collectionId}
            onClick={() => add(r)}
          >
            {busy === r.collectionId ? "…" : t("import.add")}
          </button>
        </div>
      ))}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
