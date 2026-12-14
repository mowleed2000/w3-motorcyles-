import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "w3_admin";

export function adminCookieName() {
  return COOKIE;
}

function secret() {
  return process.env.ADMIN_SECRET || "w3-local-demo-secret";
}

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "vale-workshop";
}

export function passwordsMatch(input: string) {
  const given = Buffer.from(input);
  const expected = Buffer.from(adminPassword());
  if (given.length !== expected.length) return false;
  return timingSafeEqual(given, expected);
}

export function makeAdminToken() {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 12;
  const body = `admin.${exp}`;
  const sig = createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function adminTokenValid(token: string | undefined) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expRaw, sig] = parts;
  if (role !== "admin") return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const body = `${role}.${expRaw}`;
  const expected = createHmac("sha256", secret()).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
