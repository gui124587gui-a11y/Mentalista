import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCaseSecret } from "@/server/case-secrets";
import { parseUnlocked, UNLOCK_COOKIE } from "@/server/unlock";
import { rateLimit } from "@/server/security";

const schema = z.object({ level: z.number().int().min(1).max(3) });
export async function POST(request: NextRequest, context: RouteContext<"/api/cases/[id]/hint">) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  if (!rateLimit(`hint:${ip}`, 12, 60_000).allowed) return NextResponse.json({ error: "As pistas precisam de tempo para assentar." }, { status: 429 });
  const id = Number((await context.params).id);
  const secret = getCaseSecret(id);
  if (!secret) return NextResponse.json({ error: "Caso não encontrado." }, { status: 404 });
  if (!parseUnlocked(request.cookies.get(UNLOCK_COOKIE)?.value).includes(id)) return NextResponse.json({ error: "Caso bloqueado." }, { status: 403 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Nível de dica inválido." }, { status: 400 });
  return NextResponse.json({ hint: secret.hints[parsed.data.level - 1], level: parsed.data.level });
}
