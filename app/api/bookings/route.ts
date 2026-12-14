import { NextResponse } from "next/server";
import { createBooking } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The booking could not be read." }, { status: 400 });
  }
  const result = createBooking(body);
  if (!result.ok) {
    const status = result.code === "slot_taken" ? 409 : 400;
    return NextResponse.json({ error: result.error, code: result.code }, { status });
  }
  return NextResponse.json({ booking: result.booking }, { status: 201 });
}
