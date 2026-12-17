import { spawnSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const api = "app/api";
const hold = ".api-hold";
let code = 1;

try {
  if (existsSync(hold)) {
    throw new Error("Refusing to export: .api-hold already exists.");
  }
  renameSync(api, hold);
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      STATIC_EXPORT: "1",
      NEXT_PUBLIC_DEMO_MODE: "1",
      NEXT_PUBLIC_BASE_PATH: "/w3-motorcyles-",
      NEXT_PUBLIC_SITE_URL: "https://mowleed2000.github.io",
    },
  });
  code = result.status ?? 1;
} finally {
  if (existsSync(hold) && !existsSync(api)) renameSync(hold, api);
}

if (code === 0) {
  rmSync("_next", { recursive: true, force: true });
  for (const name of readdirSync("out")) {
    cpSync(join("out", name), join(".", name), { recursive: true, force: true });
  }
  writeFileSync(".nojekyll", "");
}

process.exit(code);
