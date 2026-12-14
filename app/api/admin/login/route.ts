import { NextResponse } from "next/server";
import { adminCookieName, adminTokenValid, makeAdminToken, passwordsMatch } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function secureCookie(request: Request) {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0].trim() === "https";
  return new URL(request.url).protocol === "https:";
}

export async function POST(request: Request) {
  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Missing password." }, { status: 400 });
  }
  if (!body.password || !passwordsMatch(body.password)) {
    return NextResponse.json({ error: "That password isn't right." }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName(), makeAdminToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookie(request),
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName(), "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}

export async function GET(request: Request) {
  const token = request.headers.get("cookie")?.match(/(?:^|;\s*)w3_admin=([^;]+)/)?.[1];
  return NextResponse.json({ ok: adminTokenValid(token ? decodeURIComponent(token) : undefined) });
}
