import { NextResponse } from "next/server";
import { HOURS } from "@/lib/business";
import { listOpenSlots } from "@/lib/db";
import { addIsoDays, BOOKING_WINDOW_DAYS, londonParts, type ServiceKind } from "@/lib/slots";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SERVICES = new Set<ServiceKind>(["mot", "service", "repair"]);

export async function GET(request: Request) {
  const service = new URL(request.url).searchParams.get("service") as ServiceKind;
  if (!SERVICES.has(service)) {
    return NextResponse.json({ error: "Choose an MOT, a service, or a repair." }, { status: 400 });
  }
  const now = new Date();
  const today = londonParts(now).iso;
  return NextResponse.json({
    timezone: "Europe/London",
    today,
    until: addIsoDays(today, BOOKING_WINDOW_DAYS - 1),
    hours: HOURS,
    slots: listOpenSlots(service, now),
  });
}
