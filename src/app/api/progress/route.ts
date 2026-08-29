import { NextRequest, NextResponse } from "next/server";
import { parseUnlocked, UNLOCK_COOKIE } from "@/server/unlock";
import { ATTEMPT_COOKIE } from "@/server/attempt-limits";

export async function GET(request: NextRequest) {
  const unlocked = parseUnlocked(request.cookies.get("arcano_unlock")?.value);
  return NextResponse.json({ unlocked, completed: unlocked.filter((id) => id < Math.max(...unlocked)) }, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function DELETE() {
  const response = NextResponse.json({ reset: true });
  response.cookies.set(UNLOCK_COOKIE, "", { httpOnly: true, sameSite: "lax", maxAge: 0, path: "/" });
  response.cookies.set(ATTEMPT_COOKIE, "", { httpOnly: true, sameSite: "lax", maxAge: 0, path: "/" });
  return response;
}
