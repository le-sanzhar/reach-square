// npm run dev:en — next dev с англоязычным демо-набором (DEMO_LANG=en → data/db.en.json, интерфейс по умолчанию EN).
// Отдельный скрипт, чтобы одинаково работало в PowerShell, cmd и bash.
import { spawn } from "child_process";
import path from "path";

const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [nextBin, "dev", ...process.argv.slice(2)], {
  stdio: "inherit",
  env: { ...process.env, DEMO_LANG: "en" },
});
child.on("exit", (code) => process.exit(code ?? 0));
