import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminCookieName, adminTokenValid } from "@/lib/auth";
import { cancelBooking, listBookings, listEnquiries } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

async function authorised() {
  const jar = await cookies();
  return adminTokenValid(jar.get(adminCookieName())?.value);
}

export async function GET() {
  if (!(await authorised())) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }
  return NextResponse.json({ bookings: listBookings(), enquiries: listEnquiries() });
}

export async function POST(request: Request) {
  if (!(await authorised())) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }
  let body: { id?: number };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Missing booking." }, { status: 400 });
  }
  const id = Number(body.id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Missing booking." }, { status: 400 });
  }
  const cancelled = cancelBooking(id);
  if (!cancelled) return NextResponse.json({ error: "That booking is already cancelled." }, { status: 409 });
  return NextResponse.json({ ok: true, bookings: listBookings() });
}
